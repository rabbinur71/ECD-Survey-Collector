const CHW_CONFIG = {
  name: '',
  mobile: '',
  upazilas: [],
  unions: [],
  wards: [],
  groups: []
};

function createSurveyForm() {
  const config = CHW_CONFIG;

  if (
    !config.name ||
    !config.mobile ||
    !config.upazilas.length ||
    !config.unions.length ||
    !config.wards.length ||
    !config.groups.length
  ) {
    throw new Error('Complete the CHW configuration first.');
  }

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('No active spreadsheet found.');
  }

  const sheetName = ('CHW - ' + config.name)
    .replace(/[:\\\/?*\[\]]/g, '-')
    .substring(0, 100);

  if (spreadsheet.getSheetByName(sheetName)) {
    throw new Error('A worksheet with this CHW name already exists.');
  }

  const form = FormApp.create(
    'ECD Child Survey - ' + config.name,
    false
  );

  console.log('Form edit URL: ' + form.getEditUrl());

  form.setDescription(
    'Early Childhood Development (ECD) Child Survey'
  );

  form.setCollectEmail(true);
  form.setAllowResponseEdits(false);

  // Survey questions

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
    .setTitle('Interest in Participating in ECD Group Sessions (Y/N)')
    .setChoiceValues(['Y', 'N']);

  // Connect the form to the workbook.

  form.setDestination(
    FormApp.DestinationType.SPREADSHEET,
    spreadsheet.getId()
  );

  // Identify and prepare the response worksheet.

  const sheet = findResponseSheet(spreadsheet, form);

  formatResponseSheet(sheet);

  sheet.setName(sheetName);
  sheet.setFrozenRows(1);

  // Preserve CHW information for consolidation.

  PropertiesService.getScriptProperties().setProperty(
    'CHW_' + form.getId(),
    JSON.stringify({
      name: config.name,
      mobile: config.mobile,
      sheetId: sheet.getSheetId()
    })
  );

  console.log('Form created successfully.');
  console.log('Response worksheet: ' + sheet.getName());
  console.log('Form remains unpublished.');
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
      throw new Error('Multiple response worksheets found for the form.');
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