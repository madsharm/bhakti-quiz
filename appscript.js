/**
 * Bhakti Quiz — Google Apps Script (standalone project)
 *
 * Setup:
 * 1. Go to script.google.com → New project
 * 2. Paste this code
 * 3. Replace the SHEET_URL below with your sheet URL
 * 4. Save, then Deploy → New deployment → Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy deployment URL into index.html
 */

var SHEET_URL = 'https://docs.google.com/spreadsheets/d/1PWl6l46xs2UZI8B-RLzoOB8GWPLIAhmlgfaTvJPiFfE/edit';

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.openByUrl(SHEET_URL).getActiveSheet();

    sheet.appendRow([new Date(), data.quiz || '', data.name || '', data.email || '', data.score || 0, data.total || 5]);

    return ContentService.createTextOutput(JSON.stringify({ result: 'success' })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', message: err.toString() })).setMimeType(
      ContentService.MimeType.JSON
    );
  }
}

function doGet(e) {
  try {
    /* Accept quiz submissions via GET params (CORS workaround) */
    if (e.parameter.quiz) {
      var sheet = SpreadsheetApp.openByUrl(SHEET_URL).getActiveSheet();
      sheet.appendRow([
        new Date(),
        e.parameter.quiz || '',
        e.parameter.name || '',
        e.parameter.email || '',
        Number(e.parameter.score) || 0,
        Number(e.parameter.total) || 5,
      ]);
      return ContentService.createTextOutput(JSON.stringify({ result: 'success' })).setMimeType(
        ContentService.MimeType.JSON
      );
    }

    return ContentService.createTextOutput(JSON.stringify({ status: 'Bhakti Quiz endpoint is active' })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: 'error', message: err.toString() })).setMimeType(
      ContentService.MimeType.JSON
    );
  }
}
