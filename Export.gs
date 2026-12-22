const XLSX_MIME_TYPE =
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('ECD Survey')
    .addItem(
      'Assign CHW',
      'showAssignmentDialog'
    )
    .addSeparator()
    .addItem(
      'Refresh Consolidated',
      'refreshConsolidatedSheet'
    )
    .addSeparator()
    .addItem(
      'Download Consolidated Excel',
      'exportConsolidatedExcel'
    )
    .addToUi();
}

function showAssignmentDialog() {
  const html = HtmlService
    .createHtmlOutputFromFile('AssignmentDialog')
    .setWidth(620)
    .setHeight(650);

  SpreadsheetApp.getUi().showModalDialog(
    html,
    'CHW Assignment'
  );
}

function exportConsolidatedExcel() {
  // Require all OAuth permissions before performing any operations.

  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

  if (!spreadsheet) {
    throw new Error('No active spreadsheet found.');
  }

  // Ensure that the report contains the latest data.

  refreshConsolidatedSheet();

  let temporaryWorkbookId = null;
  let excelBlob;
  let exportError = null;

  try {
    const lock = LockService.getDocumentLock();

    lock.waitLock(30000);

    try {
      const consolidated = spreadsheet.getSheetByName(
        CONSOLIDATED_SHEET_NAME
      );

      if (!consolidated) {
        throw new Error('Consolidated worksheet not found.');
      }

      // Create an independent temporary workbook.

      const temporaryWorkbook = SpreadsheetApp.create(
        'ECD Temporary Export'
      );

      temporaryWorkbookId = temporaryWorkbook.getId();

      console.log('Temporary workbook created.');

      temporaryWorkbook.setSpreadsheetLocale(
        spreadsheet.getSpreadsheetLocale()
      );

      temporaryWorkbook.setSpreadsheetTimeZone(
        spreadsheet.getSpreadsheetTimeZone()
      );

      const defaultSheet = temporaryWorkbook.getSheets()[0];

      // Copy only the consolidated worksheet.

      const exportedSheet = consolidated.copyTo(
        temporaryWorkbook
      );

      exportedSheet.setName('Consolidated');

      // Remove the temporary workbook's default blank worksheet.

      temporaryWorkbook.deleteSheet(defaultSheet);

      SpreadsheetApp.flush();

    } finally {
      lock.releaseLock();
    }

    // Export the temporary workbook as Excel.

    excelBlob = fetchExcelFile(temporaryWorkbookId);

    console.log('Excel file generated successfully.');

  } catch (error) {
    exportError = error;

    console.error('Export failed: ' + error.message);

    throw error;

  } finally {
    // Clean up only the temporary workbook.

    if (temporaryWorkbookId) {
      try {
        DriveApp.getFileById(temporaryWorkbookId)
          .setTrashed(true);

        console.log('Temporary workbook moved to Trash.');

      } catch (cleanupError) {
        console.error(
          'Temporary workbook cleanup failed: ' +
          cleanupError.message
        );

        console.error(
          'Temporary workbook ID: ' + temporaryWorkbookId
        );

        // Do not replace an existing export error.

        if (!exportError) {
          throw new Error(
            'Excel export succeeded, but temporary workbook cleanup failed.'
          );
        }
      }
    }
  }

  // Give the exported file a date-based filename.

  const timestamp = Utilities.formatDate(
    new Date(),
    spreadsheet.getSpreadsheetTimeZone(),
    'yyyy-MM-dd_HHmmss'
  );

  const filename =
    'ECD-Consolidated-' + timestamp + '.xlsx';

  excelBlob.setName(filename);

  // Create a private downloadable Excel file in Google Drive.

  const excelFile = DriveApp.createFile(excelBlob);

  console.log('Excel file saved: ' + filename);

  showExcelDownloadDialog(excelFile, filename);
}

function fetchExcelFile(spreadsheetId) {
  const url =
    'https://www.googleapis.com/drive/v3/files/' +
    encodeURIComponent(spreadsheetId) +
    '/export?mimeType=' +
    encodeURIComponent(XLSX_MIME_TYPE);

  const response = UrlFetchApp.fetch(url, {
    method: 'get',

    headers: {
      Authorization: 'Bearer ' + ScriptApp.getOAuthToken()
    },

    muteHttpExceptions: true
  });

  const status = response.getResponseCode();

  if (status !== 200) {
    let details = '';

    try {
      const result = JSON.parse(response.getContentText());

      details = result.error?.message || '';

    } catch (error) {
      details = '';
    }

    throw new Error(
      'Excel export failed. HTTP status: ' +
      status +
      (details ? '. ' + details : '')
    );
  }

  const blob = response.getBlob();
  const bytes = blob.getBytes();

  // Confirm that the response resembles an XLSX archive.

  if (
    bytes.length < 4 ||
    bytes[0] !== 80 ||
    bytes[1] !== 75
  ) {
    throw new Error(
      'The exported file is not a valid Excel archive.'
    );
  }

  return blob.setContentType(XLSX_MIME_TYPE);
}

function showExcelDownloadDialog(file, filename) {
  const downloadUrl = file.getDownloadUrl()
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const html = HtmlService.createHtmlOutput(`
    <!DOCTYPE html>
    <html>
      <head>
        <base target="_blank">

        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 20px;
            color: #202124;
          }

          p {
            font-size: 14px;
            line-height: 1.5;
          }

          .filename {
            overflow-wrap: anywhere;
            color: #5f6368;
          }

          a {
            display: inline-block;
            background: #1a73e8;
            color: white;
            padding: 12px 20px;
            border-radius: 5px;
            text-decoration: none;
            font-size: 14px;
            margin-top: 10px;
          }
        </style>
      </head>

      <body>
        <p>Your consolidated Excel file is ready.</p>

        <p class="filename">${filename}</p>

        <a
          href="${downloadUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Download Excel
        </a>
      </body>
    </html>
  `);

  html.setWidth(420);
  html.setHeight(220);

  SpreadsheetApp.getUi().showModalDialog(
    html,
    'Download Consolidated Excel'
  );
}