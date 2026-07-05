/**
 * Expresso Solutions — Contact form → Google Sheet logger
 * ---------------------------------------------------
 * This runs on Google's servers for free. It receives form submissions
 * and appends them as a new row in your Google Sheet.
 *
 * SETUP (one time, ~5 minutes):
 *  1. Create a new Google Sheet (sheet.new). Name the first tab "Leads".
 *  2. In the Sheet: Extensions → Apps Script.
 *  3. Delete any code there, paste ALL of this file, and Save.
 *  4. Click "Deploy" → "New deployment".
 *       - Type: "Web app"
 *       - Description: "Contact form"
 *       - Execute as: "Me"
 *       - Who has access: "Anyone"
 *     Click Deploy, authorize when prompted (allow access to your account).
 *  5. Copy the "Web app URL" it gives you (ends in /exec).
 *  6. Paste that URL into your project's .env.local (and Vercel env vars) as:
 *       NEXT_PUBLIC_SHEETS_URL=https://script.google.com/macros/s/..../exec
 *
 * To change the sheet columns later, edit the HEADERS array below.
 */

var SHEET_NAME = "Leads";
var HEADERS = [
  "submittedAt",
  "name",
  "email",
  "phone",
  "service",
  "budget",
  "message",
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Add header row if the sheet is empty.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    var row = HEADERS.map(function (key) {
      return data[key] || "";
    });
    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ success: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ success: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

// Lets you open the /exec URL in a browser to confirm it's live.
function doGet() {
  return ContentService.createTextOutput("Expresso Solutions form endpoint is live.");
}
