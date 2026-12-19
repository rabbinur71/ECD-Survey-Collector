const CONSOLIDATED_SHEET_NAME = 'Consolidated';

function refreshConsolidatedSheet() {
  const lock = LockService.getDocumentLock();
  lock.waitLock(30000);

  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

    if (!spreadsheet) {
      throw new Error('No active spreadsheet found.');
    }

    const records = collectCHWRecords(spreadsheet);
    const report = buildConsolidatedReport(records);

    let sheet = spreadsheet.getSheetByName(
      CONSOLIDATED_SHEET_NAME
    );

    if (!sheet) {
      sheet = spreadsheet.insertSheet(
        CONSOLIDATED_SHEET_NAME
      );
    }

    if (sheet.getFormUrl()) {
      throw new Error(
        'The consolidated worksheet cannot be a form response worksheet.'
      );
    }

    writeConsolidatedReport(sheet, report);

    SpreadsheetApp.flush();

    console.log(
      'Consolidated worksheet refreshed. Records: ' +
      records.length
    );
  } finally {
    lock.releaseLock();
  }
}

function collectCHWRecords(spreadsheet) {
  const properties = PropertiesService
    .getScriptProperties()
    .getProperties();

  const records = [];

  const chwKeys = Object.keys(properties)
    .filter(key => key.startsWith('CHW_'));

  chwKeys.forEach(key => {
    const chw = JSON.parse(properties[key]);

    const sheet = spreadsheet.getSheetById(chw.sheetId);

    if (!sheet) {
      throw new Error(
        'Response worksheet missing for CHW: ' + chw.name
      );
    }

    const lastRow = sheet.getLastRow();
    const lastColumn = sheet.getLastColumn();

    if (lastRow < 2) {
      return;
    }

    const range = sheet.getRange(
      1,
      1,
      lastRow,
      lastColumn
    );

    const values = range.getValues();
    const displayValues = range.getDisplayValues();

    const headers = displayValues[0];

    const requiredHeaders = [
      'Data Collection Date',
      'Place of Session',
      'Upazila',
      'Union/Camp No',
      'Ward No',
      'Village',
      'Household No',
      'Name of Mother',
      'Age of Mother',
      'NID/FCN No',
      'Beneficiary Mobile Number',
      'Date of LMP',
      'Date of EDD',
      'Name of Children',
      'Gender (Boy/Girl)',
      'Date of Birth',
      'Disability Status (Y/N)',
      "Father's Name",
      'Interest in Participating in ECD Group Sessions (Y/N)'
    ];

    requiredHeaders.forEach(header => {
      if (!headers.includes(header)) {
        throw new Error(
          'Missing column "' + header +
          '" in worksheet: ' + sheet.getName()
        );
      }
    });

    for (let index = 1; index < values.length; index++) {
      const row = values[index];
      const displayRow = displayValues[index];

      if (!row[0]) {
        continue;
      }

      const text = header => {
        const column = headers.indexOf(header);

        return column < 0 ? '' : displayRow[column];
      };

      const date = header => {
        const column = headers.indexOf(header);

        if (column < 0 || !row[column]) {
          return '';
        }

        return row[column] instanceof Date
          ? row[column]
          : consolidatedText(displayRow[column]);
      };

      records.push({
        group: text('Group').trim() || 'Unassigned Group',
        timestamp: row[0] instanceof Date
          ? row[0].getTime()
          : 0,
        sheetId: chw.sheetId,
        sourceRow: index + 1,

        columns: [
          date('Data Collection Date'),
          consolidatedText(chw.name),
          consolidatedText(chw.mobile),
          consolidatedText(text('Place of Session')),
          '',
          consolidatedText(text('Upazila')),
          consolidatedText(text('Union/Camp No')),
          consolidatedText(text('Ward No')),
          consolidatedText(text('Village')),
          consolidatedText(text('Household No')),
          consolidatedText(text('Name of Mother')),
          consolidatedText(text('Age of Mother')),
          consolidatedText(text('NID/FCN No')),
          consolidatedText(text('Beneficiary Mobile Number')),
          date('Date of LMP'),
          date('Date of EDD'),
          consolidatedText(text('Name of Children')),
          consolidatedText(text('Gender (Boy/Girl)')),
          date('Date of Birth'),
          '',
          consolidatedText(text('Disability Status (Y/N)')),
          consolidatedText(text("Father's Name")),
          consolidatedText(
            text('Interest in Participating in ECD Group Sessions (Y/N)')
          )
        ]
      });
    }
  });

  return records;
}

function buildConsolidatedReport(records) {
  const rows = Array.from(
    { length: 5 },
    () => Array(23).fill('')
  );

  const groupRows = [];

  // Report titles

  rows[0][0] = 'Early Childhood Development (ECD)';

  rows[1][0] =
    "Children Survey Format (Children's information for 0-3 years age group & pregnant mother)";

  // Row 4: Primary column headings

  rows[3] = [
    'Data Collection Date',
    'Name of CHW',
    'Mobile Number',
    'Place of Session',
    'Sl No-',
    'Upazila',
    'Union/Camp No',
    'Ward No',
    'Village',
    'House hold No-',
    'Name of Mother',
    'Age',
    'NID/FCN No',
    'Mobile Number',
    'If the Mother Is Pregnant',
    '',
    'Child',
    'Gender (Boy/Girl)',
    'Date of Birth',
    'Age',
    'Disability Status (Y/N)',
    "Father's Name",
    'Interest in Participating in ECD Group Sessions (Y/N)'
  ];

  // Row 5: Secondary column headings

  rows[4][14] = 'Date of LMP';
  rows[4][15] = 'Date of EDD';
  rows[4][16] = 'Name of Children';

  // Sort records by group and submission time.

  records.sort((first, second) => {
    if (first.group !== second.group) {
      if (first.group === 'Unassigned Group') {
        return 1;
      }

      if (second.group === 'Unassigned Group') {
        return -1;
      }

      return first.group.localeCompare(
        second.group,
        undefined,
        { numeric: true }
      );
    }

    return (
      first.timestamp - second.timestamp ||
      first.sheetId - second.sheetId ||
      first.sourceRow - second.sourceRow
    );
  });

  let currentGroup = null;
  let serial = 0;

  records.forEach(record => {
    // Create a heading when a new group begins.

    if (record.group !== currentGroup) {
      currentGroup = record.group;
      serial = 0;

      const groupRow = Array(23).fill('');

      groupRow[0] = consolidatedText(currentGroup);

      rows.push(groupRow);
      groupRows.push(rows.length);
    }

    serial++;

    const dataRow = record.columns.slice();

    dataRow[4] = serial;

    const rowNumber = rows.length + 1;

    // Dynamic child age based on DOB in column S.

    dataRow[19] = childAgeFormula(rowNumber);

    rows.push(dataRow);
  });

  return {
    rows: rows,
    groupRows: groupRows
  };
}

function childAgeFormula(rowNumber) {
  const dob = 'S' + rowNumber;

  return (
    '=IFERROR(' +
      'IF(OR(' + dob + '="",NOT(ISNUMBER(' + dob +
      ')),' + dob + '>TODAY()),"",' +
      'DATEDIF(' + dob + ',TODAY(),"Y")&" years "&' +
      'DATEDIF(' + dob + ',TODAY(),"YM")&" months "&' +
      'DATEDIF(' + dob + ',TODAY(),"MD")&" days"' +
      '),"")'
  );
}

function consolidatedText(value) {
  const text = String(value ?? '');

  // Prevent submitted text from becoming a formula.

  return /^[=+\-@']/.test(text)
    ? "'" + text
    : text;
}

function writeConsolidatedReport(sheet, report) {
  const rowCount = report.rows.length;

  // Make sufficient space for the report.

  if (sheet.getMaxRows() < rowCount) {
    sheet.insertRowsAfter(
      sheet.getMaxRows(),
      rowCount - sheet.getMaxRows()
    );
  }

  if (sheet.getMaxColumns() < 23) {
    sheet.insertColumnsAfter(
      sheet.getMaxColumns(),
      23 - sheet.getMaxColumns()
    );
  }

  // Clear only the generated consolidated worksheet.

  sheet.getDataRange().breakApart();
  sheet.clear();

  const reportRange = sheet.getRange(
    1,
    1,
    rowCount,
    23
  );

  reportRange
    .setFontFamily('Calibri')
    .setFontSize(14)
    .setVerticalAlignment('middle');

  // Configure data formats before writing values.

  if (rowCount > 5) {
    const dataRowCount = rowCount - 5;

    sheet.getRange(6, 1, dataRowCount, 23)
      .setNumberFormat('@')
      .setWrap(true);

    [1, 15, 16, 19].forEach(column => {
      sheet.getRange(6, column, dataRowCount, 1)
        .setNumberFormat('dd/mm/yyyy');
    });

    // Serial number

    sheet.getRange(6, 5, dataRowCount, 1)
      .setNumberFormat('0');

    // Calculated child age

    sheet.getRange(6, 20, dataRowCount, 1)
      .setNumberFormat('General');
  }

  reportRange.setValues(report.rows);

  // Reproduce merged header structure.

  const mergedHeaderColumns = [
    1, 2, 3, 4, 5, 6, 7,
    8, 9, 10, 11, 12, 13, 14,
    18, 19, 20, 21, 23
  ];

  mergedHeaderColumns.forEach(column => {
    sheet.getRange(4, column, 2, 1).merge();
  });

  sheet.getRange('O4:P4').merge();

  // Header formatting

  const headerRange = sheet.getRange('A4:W5');

  headerRange
    .setBackground('#A9D18E')
    .setFontWeight('bold')
    .setHorizontalAlignment('center')
    .setVerticalAlignment('middle')
    .setWrap(true);

  sheet.getRange('O4:P5')
    .setHorizontalAlignment('right');

  // Borders

  sheet.getRange(4, 1, rowCount - 3, 23)
    .setBorder(
      true,
      true,
      true,
      true,
      true,
      true
    );

  // Group heading formatting

  report.groupRows.forEach(rowNumber => {
    sheet.getRange(rowNumber, 1, 1, 7)
      .merge()
      .setBackground('#FFD966')
      .setFontSize(18)
      .setFontWeight('bold')
      .setHorizontalAlignment('left');

    sheet.setRowHeight(rowNumber, 36);
  });

  // Column widths in pixels

  const columnWidths = [
    150, // A - Data Collection Date
    180, // B - Name of CHW
    160, // C - Mobile Number
    200, // D - Place of Session
    115, // E - Serial Number
    150, // F - Upazila
    170, // G - Union/Camp No
    115, // H - Ward No
    170, // I - Village
    140, // J - Household No
    200, // K - Name of Mother
    115, // L - Mother's Age
    200, // M - NID/FCN No
    160, // N - Mobile Number
    150, // O - Date of LMP
    150, // P - Date of EDD
    200, // Q - Name of Children
    145, // R - Gender
    150, // S - Date of Birth
    280, // T - Child Age
    155, // U - Disability Status
    200, // V - Father's Name
    240  // W - ECD Participation Interest
  ];

  columnWidths.forEach((width, index) => {
    sheet.setColumnWidth(index + 1, width);
  });

  sheet.setRowHeights(1, 3, 28);
  sheet.setRowHeights(4, 2, 60);

  if (rowCount > 5) {
    sheet.autoResizeRows(6, rowCount - 5);
  }

  report.groupRows.forEach(rowNumber => {
    sheet.setRowHeight(rowNumber, 36);
  });

  sheet.setFrozenRows(5);
}