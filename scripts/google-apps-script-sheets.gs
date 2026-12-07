/**
 * Google Apps Script — Multi-Tab Sheet Receiver for OperateServices
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a Google Sheet (e.g. "OperateServices Master Lead Hub").
 * 2. Open Extensions -> Apps Script -> Paste this entire file.
 * 3. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and add to .env on your server / DigitalOcean Droplet:
 *    GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec"
 *
 * Automatically creates & routes rows into separate tabs:
 *   Quote_Requests, Contact_Inquiries, Compliance_Audits, ITI_Trade_Leads,
 *   Worker_Onboarding, Job_Applications, WhatsApp_Leads, WhatsApp_Group_Joins, Email_Leads, Call_Clicks
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var tabName = data.sheetTab || 'General_Leads';
    var sheet = ss.getSheetByName(tabName);

    if (!sheet) {
      sheet = ss.insertSheet(tabName);
    }

    var baseKeys = [
      'referenceId',
      'timestampIST',
      'userType',
      'workCategory',
      'sourcePath',
      'name',
      'fullName',
      'firstName',
      'lastName',
      'company',
      'companyName',
      'companyOrCandidateName',
      'phone',
      'contactPhone',
      'email',
      'businessEmail',
      'workEmail',
      'city',
      'cityName',
      'location',
      'postalCode',
      'service',
      'workTypeTitle',
      'tradeSlug',
      'headcount',
      'headcountOrExperience',
      'yearsExperience',
      'qualification',
      'availability',
      'inquiryType',
      'areaOfNeed',
      'subject',
      'message',
      'notes',
      'comments',
      'formattedMessage',
      'emailBody',
      'mode',
      'jobId',
      'jobTitle',
      'phoneCalled',
      'triggerSource',
    ];

    var extraKeys = Object.keys(data).filter(function (k) {
      return (
        baseKeys.indexOf(k) === -1 &&
        k !== 'sheetTab' &&
        k !== 'timestampISO' &&
        k !== 'brand'
      );
    });

    // Read existing header row or create headers from populated fields + base
    var lastCol = sheet.getLastColumn();
    var headers = [];

    if (lastCol === 0) {
      headers = [
        'referenceId',
        'timestampIST',
        'userType',
        'workCategory',
        'sourcePath',
      ].concat(
        Object.keys(data).filter(function (k) {
          return (
            ['referenceId', 'timestampIST', 'userType', 'workCategory', 'sourcePath', 'sheetTab', 'timestampISO', 'brand'].indexOf(k) === -1
          );
        })
      );
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
    } else {
      headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
      // Append any new field keys dynamically if a future form adds fields
      var allKeys = Object.keys(data);
      for (var i = 0; i < allKeys.length; i++) {
        var key = allKeys[i];
        if (
          ['sheetTab', 'timestampISO', 'brand'].indexOf(key) === -1 &&
          headers.indexOf(key) === -1
        ) {
          headers.push(key);
          sheet.getRange(1, headers.length).setValue(key);
        }
      }
    }

    var row = headers.map(function (h) {
      var v = data[h];
      if (v === undefined || v === null) return '';
      if (typeof v === 'object') return JSON.stringify(v);
      return String(v);
    });

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, tab: tabName, referenceId: data.referenceId || '' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
