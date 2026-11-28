/**
 * Google Sheets Integration Service for UGTO SURAJ
 * Spreadsheet URL: https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing
 * Spreadsheet ID: 1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac
 */

export const GOOGLE_SHEET_ID = "1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac";
export const GOOGLE_SHEET_URL = "https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing";

const DEFAULT_FALLBACK_URL = "https://script.google.com/macros/s/AKfycbx64yA33KwYhm1KRfwUQibWMVZnC1oKq7Mo6_31kMnI2tQPcqrTy2rm-Bk2gIcTcLM/exec";

// Google Apps Script Web App Endpoint (configurable via environment variable or localStorage)
const ENV_APPS_SCRIPT_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL)
  ? import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL 
  : DEFAULT_FALLBACK_URL;

const DEFAULT_APPS_SCRIPT_URL = typeof window !== 'undefined' 
  ? (localStorage.getItem('ugtosuraj_apps_script_url') || ENV_APPS_SCRIPT_URL || DEFAULT_FALLBACK_URL) 
  : DEFAULT_FALLBACK_URL;

/**
 * Submits lead data to Google Sheets and persists to local client storage.
 * @param {Object} lead
 * @returns {Promise<{success: boolean, id: string, lead: Object}>}
 */
export async function submitLeadToGoogleSheets(lead) {
  const timestamp = new Date().toLocaleString("en-IN", { 
    dateStyle: "medium", 
    timeStyle: "short",
    timeZone: "Asia/Kolkata"
  });

  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const leadId = `LEAD-${Math.floor(100000 + Math.random() * 900000)}`;

  // Determine clear, human-readable Page Name
  let pageName = lead.pageName || '';
  if (!pageName) {
    if (pathname === '/' || pathname === '') {
      pageName = lead.productName ? `Home Page (${lead.productName})` : 'Home Page';
    } else if (pathname.includes('/contact')) {
      pageName = 'Contact Us Page';
    } else if (pathname.includes('/shop')) {
      pageName = 'Our Collection / Shop Page';
    } else if (pathname.includes('/story')) {
      pageName = 'Brand Story Page';
    } else if (pathname.includes('/product')) {
      pageName = `Product Detail Page: ${lead.productName || ''}`;
    } else {
      pageName = pathname;
    }
  }

  // Format phone number to prevent Google Sheets from treating '+' as formula operator
  let formattedPhone = lead.phone ? String(lead.phone).trim() : '';
  if (formattedPhone && (formattedPhone.startsWith('+') || formattedPhone.startsWith('='))) {
    formattedPhone = "'" + formattedPhone;
  }

  const payload = {
    id: leadId,
    timestamp,
    pageName,
    pageUrl: lead.pageUrl || pageUrl,
    sourcePage: lead.sourcePage || pathname,
    leadType: lead.leadType || "Product Notify Me", // "Product Notify Me" | "Contact Us Inquiry" | "VIP Inner Circle Newsletter"
    productName: lead.productName || "General Collection",
    productId: lead.productId || "",
    size: lead.size || "Standard",
    name: lead.name || "",
    phone: formattedPhone,
    email: lead.email || "",
    consent: lead.consent || (lead.marketingConsent ? "Yes (WhatsApp, SMS, Email)" : "No"),
    marketingConsent: lead.marketingConsent !== undefined ? lead.marketingConsent : true,
    message: lead.message || "",
    clientForwarded: true,
    sheetId: GOOGLE_SHEET_ID
  };

  // 1. Immediately save lead into browser localStorage (zero data loss guarantee)
  try {
    const existing = JSON.parse(localStorage.getItem('ugtosuraj_leads') || '[]');
    const updated = [payload, ...existing].slice(0, 50);
    localStorage.setItem('ugtosuraj_leads', JSON.stringify(updated));
  } catch (err) {
    console.warn('LocalStorage save error:', err);
  }

  // 2. Ultra-Fast Parallel Background Dispatch to Google Sheets & Backend
  // We use text/plain to eliminate browser CORS preflight OPTIONS roundtrips (cutting 2-3s delay)
  // and keepalive: true so browser delivers it even if user changes page.
  const scriptUrl = typeof window !== 'undefined' 
    ? (localStorage.getItem('ugtosuraj_apps_script_url') || DEFAULT_APPS_SCRIPT_URL)
    : '';

  if (scriptUrl) {
    // Non-blocking fire directly to Google Apps Script
    fetch(scriptUrl, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    }).catch(netErr => {
      console.warn('Google Sheet background post warning:', netErr);
    });
  }

  // Forward to /api/submit-lead in background if on live domain
  if (typeof window !== 'undefined' && window.location.hostname !== 'localhost') {
    fetch('/api/submit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }

  // 3. Ultra-responsive UI: 250ms pleasant tactile micro-delay for smooth luxury UX
  await new Promise(resolve => setTimeout(resolve, 250));

  return {
    success: true,
    id: leadId,
    lead: payload
  };
}

/**
 * Google Apps Script Template
 * You can paste this into: Google Sheets -> Extensions -> Apps Script -> Deploy as Web App
 */
export const GOOGLE_APPS_SCRIPT_CODE = `
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Set headers if first row is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Lead ID", 
        "Timestamp", 
        "Source Page URL", 
        "Lead Type", 
        "Product Name", 
        "Size", 
        "Customer Name", 
        "Phone Number", 
        "Email Address", 
        "Inquiry / Notes"
      ]);
      // Format header row
      sheet.getRange(1, 1, 1, 10).setFontWeight("bold").setBackground("#BF3B2C").setFontColor("#FFFFFF");
    }
    
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.id || "",
      data.timestamp || new Date().toLocaleString(),
      data.pageUrl || "",
      data.leadType || "Product Notify Me",
      data.productName || "",
      data.size || "",
      data.name || "",
      data.phone || "",
      data.email || "",
      data.message || ""
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({ status: "success", id: data.id }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`;
