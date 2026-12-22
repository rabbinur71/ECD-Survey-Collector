function createSurveyForm(input) {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);

  const config = validateCHWConfig_(input);

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('No active spreadsheet found.');
  }

  const sheetName = ('CHW - ' + config.name)
    .replace(/[:\\\/?*\[\]]/g, '-')
    .substring(0, 100);

  const properties = PropertiesService.getScriptProperties();

  const assignmentKey =
    'ECD_ASSIGNMENT_' + sheetName.toLowerCase();

  const lock = LockService.getDocumentLock();

  lock.waitLock(30000);

  let form = null;

  try {
    // Prevent duplicate or incomplete assignment recreation.

    if (spreadsheet.getSheetByName(sheetName)) {
      throw new Error(
        'A worksheet with this CHW name already exists.'
      );
    }

    if (properties.getProperty(assignmentKey)) {
      throw new Error(
        'An assignment already exists or requires inspection.'
      );
    }

    properties.setProperty(assignmentKey, 'PREPARING');

    // Create the Form without publishing it.

    form = FormApp.create(
      'ECD Child Survey - ' + config.name,
      false
    );

    const formId = form.getId();

    properties.setProperty(
      assignmentKey,
      'FORM_CREATED:' + formId
    );

    console.log('Form edit URL: ' + form.getEditUrl());

    if (
      form.isPublished() ||
      !form.supportsAdvancedResponderPermissions()
    ) {
      throw new Error('Unable to safely provision the Form.');
    }

    form.setDescription(
      'Early Childhood Development (ECD) Child Survey'
    );

    // Configure verified email collection.

    form.setCollectEmail(true);

    form.setEmailCollectionType(
      FormApp.EmailCollectionType.VERIFIED
    );

    form.setAllowResponseEdits(false);
    form.setLimitOneResponsePerUser(false);

    // Survey questions.

    form.addDateItem()
      .setTitle('Data Collection Date')
      .setIncludesYear(true);

    form.addTextItem()
      .setTitle('Place of Session');

    form.addListItem()
      .setTitle('Upazila')
      .setChoiceValues(config.upazilas);

    form.addListItem()
      .setTitle('Union/Camp No')
      .setChoiceValues(config.unions);

    form.addListItem()
      .setTitle('Ward No')
      .setChoiceValues(config.wards);

    form.addListItem()
      .setTitle('Group')
      .setChoiceValues(config.groups);

    form.addTextItem()
      .setTitle('Village');

    form.addTextItem()
      .setTitle('Household No');

    form.addTextItem()
      .setTitle('Name of Mother');

    form.addTextItem()
      .setTitle('Age of Mother');

    form.addTextItem()
      .setTitle('NID/FCN No');

    form.addTextItem()
      .setTitle('Beneficiary Mobile Number');

    form.addDateItem()
      .setTitle('Date of LMP')
      .setIncludesYear(true);

    form.addDateItem()
      .setTitle('Date of EDD')
      .setIncludesYear(true);

    form.addTextItem()
      .setTitle('Name of Children');

    form.addMultipleChoiceItem()
      .setTitle('Gender (Boy/Girl)')
      .setChoiceValues(['Boy', 'Girl']);

    form.addDateItem()
      .setTitle('Date of Birth')
      .setIncludesYear(true);

    form.addMultipleChoiceItem()
      .setTitle('Disability Status (Y/N)')
      .setChoiceValues(['Y', 'N']);

    form.addTextItem()
      .setTitle("Father's Name");

    form.addMultipleChoiceItem()
      .setTitle(
        'Interest in Participating in ECD Group Sessions (Y/N)'
      )
      .setChoiceValues(['Y', 'N']);

    // Establish restricted responder access.

    const ownerId = restrictFormAccess_(
      formId,
      config.email
    );

    // Connect the Form to the workbook.

    form.setDestination(
      FormApp.DestinationType.SPREADSHEET,
      spreadsheet.getId()
    );

    // Prepare the response worksheet.

    const sheet = findResponseSheet(spreadsheet, form);

    formatResponseSheet(sheet);

    sheet.setName(sheetName);
    sheet.setFrozenRows(1);

    // Preserve the information used by consolidation.

    const chwMetadata = {
      name: config.name,
      mobile: config.mobile,
      email: config.email,
      sheetId: sheet.getSheetId()
    };

    properties.setProperty(
      'CHW_' + formId,
      JSON.stringify(chwMetadata)
    );

    SpreadsheetApp.flush();

    // Verify permissions before publishing.

    verifyFormAccess_(
      formId,
      ownerId,
      config.email
    );

    form.setPublished(true);

    if (!form.isPublished()) {
      throw new Error('Form publication failed.');
    }

    // Re-establish verified email mode after publication.

    form.setEmailCollectionType(
      FormApp.EmailCollectionType.VERIFIED
    );

    verifyFormAccess_(
      formId,
      ownerId,
      config.email
    );

    if (!form.isAcceptingResponses()) {
      form.setAcceptingResponses(true);
    }

    if (!form.isAcceptingResponses()) {
      throw new Error('Form is not accepting responses.');
    }

    verifyFormAccess_(
      formId,
      ownerId,
      config.email
    );

    // Save the completed assignment and responder link.

    const responderUrl = form.getPublishedUrl();

    if (!responderUrl) {
      throw new Error('Responder URL could not be obtained.');
    }

    chwMetadata.responderUrl = responderUrl;

    properties.setProperty(
      'CHW_' + formId,
      JSON.stringify(chwMetadata)
    );

    properties.setProperty(
      assignmentKey,
      'READY:' + formId
    );

    console.log('CHW assignment created successfully.');
    console.log('Response worksheet: ' + sheet.getName());
    console.log('Responder URL: ' + responderUrl);

    return {
      name: config.name,
      email: config.email,
      sheetName: sheet.getName(),
      responderUrl: responderUrl
    };

  } catch (error) {
    // Keep an incomplete Form unavailable for collection.

    if (form) {
      try {
        form.setPublished(false);

        if (form.isPublished()) {
          throw new Error('Form remains published.');
        }

        console.log('Incomplete Form unpublished.');

      } catch (cleanupError) {
        console.error(
          'Unable to unpublish Form: ' +
          cleanupError.message
        );

        throw new Error(
          'Assignment failed. Immediately inspect Form: ' +
          form.getEditUrl()
        );
      }
    }

    throw error;

  } finally {
    lock.releaseLock();
  }
}

function validateCHWConfig_(input) {
  if (!input || typeof input !== 'object') {
    throw new Error('CHW configuration is required.');
  }

  const name = String(input.name || '').trim();

  const mobile = String(input.mobile || '').trim();

  const email = String(input.email || '')
    .trim()
    .toLowerCase();

  if (!name || !mobile) {
    throw new Error('CHW name and mobile number are required.');
  }

  if (!/^[^\s@]+@gmail\.com$/.test(email)) {
    throw new Error('A valid CHW Gmail address is required.');
  }

  const config = {
    name: name,
    mobile: mobile,
    email: email
  };

  const listFields = [
    'upazilas',
    'unions',
    'wards',
    'groups'
  ];

  listFields.forEach(field => {
    if (!Array.isArray(input[field])) {
      throw new Error('Invalid configuration: ' + field);
    }

    const values = input[field]
      .map(value => String(value).trim())
      .filter(Boolean);

    if (!values.length) {
      throw new Error('Configuration required: ' + field);
    }

    config[field] = [...new Set(values)];
  });

  return config;
}

function restrictFormAccess_(formId, email) {
  const permissions = getFormPermissions_(formId);

  const owners = permissions.filter(permission =>
    permission.type === 'user' &&
    permission.role === 'owner' &&
    !permission.view
  );

  if (owners.length !== 1) {
    throw new Error('Expected exactly one Form owner.');
  }

  const owner = owners[0];

  if (
    String(owner.emailAddress || '').toLowerCase() === email
  ) {
    throw new Error(
      'The CHW Gmail must differ from the Form owner.'
    );
  }

  // Remove default public responder access.

  permissions.forEach(permission => {
    if (permission.id === owner.id) {
      return;
    }

    if (
      permission.type === 'anyone' &&
      permission.role === 'reader' &&
      permission.view === 'published'
    ) {
      Drive.Permissions.remove(
        formId,
        permission.id
      );

      return;
    }

    throw new Error(
      'Unexpected initial Form permission detected.'
    );
  });

  const restrictedPermissions = getFormPermissions_(formId);

  if (
    restrictedPermissions.length !== 1 ||
    restrictedPermissions[0].id !== owner.id
  ) {
    throw new Error('Public responder access was not removed.');
  }

  // Give responder access to the assigned CHW only.

  Drive.Permissions.create(
    {
      type: 'user',
      role: 'reader',
      view: 'published',
      emailAddress: email
    },
    formId,
    {
      sendNotificationEmail: false
    }
  );

  verifyFormAccess_(formId, owner.id, email);

  return owner.id;
}

function getFormPermissions_(formId) {
  const result = Drive.Permissions.list(
    formId,
    {
      includePermissionsForView: 'published',
      pageSize: 100,
      fields:
        'nextPageToken,permissions(id,type,role,view,emailAddress,deleted)'
    }
  );

  if (
    !Array.isArray(result.permissions) ||
    result.nextPageToken
  ) {
    throw new Error(
      'Unable to verify complete Form permissions.'
    );
  }

  return result.permissions.filter(permission =>
    permission.deleted !== true
  );
}

function verifyFormAccess_(formId, ownerId, expectedEmail) {
  const permissions = getFormPermissions_(formId);

  const owners = permissions.filter(permission =>
    permission.id === ownerId &&
    permission.type === 'user' &&
    permission.role === 'owner' &&
    !permission.view
  );

  const responders = permissions.filter(permission =>
    permission.type === 'user' &&
    permission.role === 'reader' &&
    permission.view === 'published' &&
    String(permission.emailAddress || '')
      .toLowerCase() === expectedEmail
  );

  if (
    permissions.length !== 2 ||
    owners.length !== 1 ||
    responders.length !== 1
  ) {
    throw new Error(
      'Form permissions do not match the intended assignment.'
    );
  }
}

function findResponseSheet(spreadsheet, form) {
  const formIds = [
    form.getId(),
    extractFormId(form.getPublishedUrl())
  ].filter(Boolean);

  for (let attempt = 0; attempt < 5; attempt++) {
    SpreadsheetApp.flush();

    const matches = spreadsheet.getSheets().filter(sheet => {
      const url = sheet.getFormUrl();

      return url && formIds.includes(extractFormId(url));
    });

    if (matches.length === 1 && matches[0].getLastColumn() > 0) {
      return matches[0];
    }

    if (matches.length > 1) {
      throw new Error(
        'Multiple response worksheets found for the form.'
      );
    }

    Utilities.sleep(1000);
  }

  throw new Error('Response worksheet could not be identified.');
}

function extractFormId(url) {
  const match = String(url || '').match(
    /\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?([^/?#]+)/
  );

  return match ? match[1] : null;
}

function formatResponseSheet(sheet) {
  const headers = sheet.getRange(
    1,
    1,
    1,
    sheet.getLastColumn()
  ).getValues()[0];

  const textFields = [
    'Household No',
    'NID/FCN No',
    'Beneficiary Mobile Number'
  ];

  const dateFields = [
    'Data Collection Date',
    'Date of LMP',
    'Date of EDD',
    'Date of Birth'
  ];

  const rowCount = sheet.getMaxRows() - 1;

  textFields.forEach(field => {
    const column = headers.indexOf(field) + 1;

    if (!column) {
      throw new Error('Missing response column: ' + field);
    }

    sheet.getRange(2, column, rowCount, 1)
      .setNumberFormat('@');
  });

  dateFields.forEach(field => {
    const column = headers.indexOf(field) + 1;

    if (!column) {
      throw new Error('Missing response column: ' + field);
    }

    sheet.getRange(2, column, rowCount, 1)
      .setNumberFormat('dd/mm/yyyy');
  });

  // Google Forms submission timestamp.

  sheet.getRange(2, 1, rowCount, 1)
    .setNumberFormat('dd/mm/yyyy hh:mm:ss');
}