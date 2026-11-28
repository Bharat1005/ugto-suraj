/**
 * GOOGLE APPS SCRIPT CODE FOR UGTO SURAJ LEADS & CONTACT INQUIRIES
 * Spreadsheet URL: https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing
 * 
 * =========================================================================
 * 30-SECOND SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet in browser:
 *    https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing
 * 
 * 2. In the top menu bar, click:
 *    Extensions  ->  Apps Script
 * 
 * 3. Delete any default text in the editor, copy-paste this ENTIRE code,
 *    and click Save (Ctrl + S).
 * 
 * 4. In the top right, click:
 *    Deploy  ->  New deployment
 * 
 * 5. Click the gear icon next to "Select type" and choose: "Web app"
 * 
 * 6. Set the following fields:
 *    - Description: "Ugto Suraj Leads Webhook"
 *    - Execute as: "Me" (your Google account)
 *    - Who has access: "Anyone"   <--- (CRITICAL: Select "Anyone")
 * 
 * 7. Click "Deploy", grant permissions when asked.
 * 
 * 8. Copy the Web App URL provided (e.g. https://script.google.com/macros/s/.../exec)
 *    and paste it into .env or browser localStorage.
 * =========================================================================
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Set headers if first row is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Lead ID", 
        "Timestamp (IST)", 
        "Page Name (કયા પેજ પરથી ફોર્મ ભર્યું)",
        "Page URL (પેજ લિંક)", 
        "Lead Type (ફોર્મનો પ્રકાર)", 
        "Product / Inquiry Topic", 
        "Size / Order ID", 
        "Customer Name", 
        "Phone Number", 
        "Email Address", 
        "Customer Message / Details",
        "Consent (WhatsApp, SMS, Email)"
      ]);
      // Format header row with Ugto Suraj Vermilion Red & White bold text
      sheet.getRange(1, 1, 1, 12)
        .setFontWeight("bold")
        .setBackground("#BF3B2C")
        .setFontColor("#FFFFFF")
        .setHorizontalAlignment("center");
      sheet.setFrozenRows(1);
    }
    
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (jsonErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }
    
    // Clean phone number: prevent Google Sheets from interpreting '+' as a formula (prevents #ERROR!)
    var phoneVal = data.phone ? String(data.phone).trim() : "";
    if (phoneVal && (phoneVal.charAt(0) === '+' || phoneVal.charAt(0) === '=')) {
      phoneVal = "'" + phoneVal;
    }

    // Append the lead row into the sheet with exact Page Name
    sheet.appendRow([
      data.id || ("LEAD-" + Math.floor(100000 + Math.random() * 900000)),
      data.timestamp || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      data.pageName || data.sourcePage || "Website",
      data.pageUrl || "",
      data.leadType || "Contact Inquiry",
      data.productName || "",
      data.size || data.productId || "",
      data.name || "",
      phoneVal,
      data.email || "",
      data.message || "",
      data.consent || (data.marketingConsent ? "Yes (WhatsApp, SMS, Email)" : "No")
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "success", 
      id: data.id, 
      message: "Lead recorded successfully in Google Sheet" 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ 
      status: "error", 
      message: err.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({ 
    status: "active", 
    service: "Ugto Suraj Google Sheets Webhook",
    spreadsheet: "https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing"
  })).setMimeType(ContentService.MimeType.JSON);
}
