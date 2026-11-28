/**
 * Vercel Serverless Function: /api/submit-lead
 * Captures all form submissions (Contact Us, Notify Me, VIP Circle)
 * Logs lead details with exact Source Page URL, IP address, and Timestamp.
 * Forwards directly into Google Sheets:
 * https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing
 */

// In-memory cache for recent leads during execution
const leadsStore = [];

export default async function handler(req, res) {
  // CORS Headers for seamless browser communication
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      status: 'active',
      service: 'UGTO SURAJ Lead Ingestion API',
      spreadsheet: 'https://docs.google.com/spreadsheets/d/1CA4r3gvnmFq6wdMejpXabbr8FagoAXV7YqvtPyOsyac/edit?usp=sharing',
      count: leadsStore.length,
      leads: leadsStore,
      timestamp: new Date().toISOString()
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Please use POST.' });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        body = {};
      }
    } else if (!body) {
      body = {};
    }

    const leadId = body.id || `LEAD-${Math.floor(100000 + Math.random() * 900000)}`;
    const timestamp = body.timestamp || new Date().toLocaleString("en-IN", { 
      timeZone: "Asia/Kolkata", 
      dateStyle: "medium", 
      timeStyle: "short" 
    });

    const pageUrl = body.pageUrl || req.headers.referer || req.headers.origin || '';
    const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
    const pageName = body.pageName || (
      pageUrl.includes('/contact') ? 'Contact Us Page' :
      pageUrl.includes('/product') ? `Product Page (${body.productName || 'Apparel'})` :
      pageUrl.includes('/shop') ? 'Collection Shop Page' :
      'Home Page'
    );

    const payload = {
      id: leadId,
      timestamp,
      pageName,
      pageUrl,
      sourcePage: body.sourcePage || '',
      leadType: body.leadType || 'Contact Inquiry',
      productName: body.productName || 'General Inquiry',
      productId: body.productId || '',
      size: body.size || 'N/A',
      name: body.name || '',
      phone: body.phone || '',
      email: body.email || '',
      consent: body.consent || (body.marketingConsent ? 'Yes (WhatsApp, SMS, Email)' : 'No'),
      marketingConsent: body.marketingConsent !== undefined ? body.marketingConsent : true,
      message: body.message || '',
      ip
    };

    console.log('[UGTO SURAJ BACKEND LEAD CAPTURED]:', JSON.stringify(payload, null, 2));

    // Store in backend in-memory registry
    leadsStore.unshift(payload);
    if (leadsStore.length > 200) leadsStore.pop();

    // Forward to Google Apps Script Webhook ONLY if client hasn't already forwarded (prevents duplicates)
    const googleWebhookUrl = process.env.VITE_GOOGLE_APPS_SCRIPT_URL || 
      process.env.GOOGLE_APPS_SCRIPT_URL || 
      'https://script.google.com/macros/s/AKfycbx64yA33KwYhm1KRfwUQibWMVZnC1oKq7Mo6_31kMnI2tQPcqrTy2rm-Bk2gIcTcLM/exec';
    let forwardedToGoogle = false;

    if (googleWebhookUrl && !body.clientForwarded) {
      try {
        const response = await fetch(googleWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        forwardedToGoogle = true;
        console.log('[GOOGLE SHEETS FORWARD SUCCESS]:', response.status);
      } catch (googleErr) {
        console.warn('[GOOGLE SHEETS FORWARD WARNING]:', googleErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      id: leadId,
      forwardedToGoogle,
      lead: payload,
      message: 'Lead received and recorded in backend successfully.'
    });

  } catch (err) {
    console.error('[API ERROR]:', err);
    return res.status(500).json({
      success: false,
      error: 'Internal Server Error',
      message: err.message
    });
  }
}
