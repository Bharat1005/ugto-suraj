/**
 * Country Detection and Phone Formatting Utility for UGTO SURAJ
 * Automatically detects visitor's country via GeoIP + Timezone fallback
 * Provides full country dial codes and smart phone formatting.
 */

export const COUNTRIES = [
  { code: "+91", iso: "IN", name: "India", flag: "🇮🇳", format: "XXXXX XXXXX", minDigits: 10, maxDigits: 10 },
  { code: "+1", iso: "US", name: "USA", flag: "🇺🇸", format: "(XXX) XXX-XXXX", minDigits: 10, maxDigits: 10 },
  { code: "+44", iso: "GB", name: "UK", flag: "🇬🇧", format: "XXXX XXXXXX", minDigits: 10, maxDigits: 11 },
  { code: "+971", iso: "AE", name: "UAE", flag: "🇦🇪", format: "XX XXX XXXX", minDigits: 9, maxDigits: 9 },
  { code: "+1", iso: "CA", name: "Canada", flag: "🇨🇦", format: "(XXX) XXX-XXXX", minDigits: 10, maxDigits: 10 },
  { code: "+61", iso: "AU", name: "Australia", flag: "🇦🇺", format: "XXXX XXX XXX", minDigits: 9, maxDigits: 10 },
  { code: "+65", iso: "SG", name: "Singapore", flag: "🇸🇬", format: "XXXX XXXX", minDigits: 8, maxDigits: 8 },
  { code: "+966", iso: "SA", name: "Saudi Arabia", flag: "🇸🇦", format: "XX XXX XXXX", minDigits: 9, maxDigits: 9 },
  { code: "+974", iso: "QA", name: "Qatar", flag: "🇶🇦", format: "XXXX XXXX", minDigits: 8, maxDigits: 8 },
  { code: "+968", iso: "OM", name: "Oman", flag: "🇴🇲", format: "XXXX XXXX", minDigits: 8, maxDigits: 8 },
  { code: "+965", iso: "KW", name: "Kuwait", flag: "🇰🇼", format: "XXXX XXXX", minDigits: 8, maxDigits: 8 },
  { code: "+49", iso: "DE", name: "Germany", flag: "🇩🇪", format: "XXXX XXXXXX", minDigits: 10, maxDigits: 11 },
  { code: "+33", iso: "FR", name: "France", flag: "🇫🇷", format: "X XX XX XX XX", minDigits: 9, maxDigits: 10 },
  { code: "+64", iso: "NZ", name: "New Zealand", flag: "🇳🇿", format: "XX XXX XXXX", minDigits: 8, maxDigits: 10 },
  { code: "+27", iso: "ZA", name: "South Africa", flag: "🇿🇦", format: "XX XXX XXXX", minDigits: 9, maxDigits: 9 },
  { code: "+60", iso: "MY", name: "Malaysia", flag: "🇲🇾", format: "XX XXX XXXX", minDigits: 9, maxDigits: 10 },
  { code: "+977", iso: "NP", name: "Nepal", flag: "🇳🇵", format: "XXXXXXXXXX", minDigits: 10, maxDigits: 10 },
  { code: "+880", iso: "BD", name: "Bangladesh", flag: "🇧🇩", format: "XXXXX XXXXX", minDigits: 10, maxDigits: 10 },
  { code: "+94", iso: "LK", name: "Sri Lanka", flag: "🇱🇰", format: "XX XXX XXXX", minDigits: 9, maxDigits: 9 }
];

// Timezone to Country mapping for instantaneous (0ms) offline detection
const TIMEZONE_TO_COUNTRY = {
  "Asia/Calcutta": "IN",
  "Asia/Kolkata": "IN",
  "Asia/Dubai": "AE",
  "America/New_York": "US",
  "America/Chicago": "US",
  "America/Denver": "US",
  "America/Los_Angeles": "US",
  "America/Phoenix": "US",
  "Europe/London": "GB",
  "America/Toronto": "CA",
  "America/Vancouver": "CA",
  "Australia/Sydney": "AU",
  "Australia/Melbourne": "AU",
  "Australia/Brisbane": "AU",
  "Australia/Perth": "AU",
  "Asia/Singapore": "SG",
  "Asia/Riyadh": "SA",
  "Asia/Qatar": "QA",
  "Asia/Muscat": "OM",
  "Asia/Kuwait": "KW",
  "Europe/Berlin": "DE",
  "Europe/Paris": "FR",
  "Pacific/Auckland": "NZ",
  "Africa/Johannesburg": "ZA",
  "Asia/Kuala_Lumpur": "MY",
  "Asia/Kathmandu": "NP",
  "Asia/Dhaka": "BD",
  "Asia/Colombo": "LK"
};

/**
 * Detects visitor country synchronously using Timezone & Locale first,
 * then asynchronously checks GeoIP service to confirm.
 * @returns {Object} Country object from COUNTRIES
 */
export function getInitialCountry() {
  if (typeof window === "undefined") return COUNTRIES[0];

  try {
    // 1. Check cached detection in sessionStorage
    const cachedIso = sessionStorage.getItem("ugtosuraj_detected_country");
    if (cachedIso) {
      const match = COUNTRIES.find(c => c.iso === cachedIso);
      if (match) return match;
    }

    // 2. Instant TimeZone matching (0ms)
    const tz = Intl?.DateTimeFormat?.().resolvedOptions?.().timeZone || "";
    if (tz) {
      const iso = TIMEZONE_TO_COUNTRY[tz];
      if (iso) {
        const match = COUNTRIES.find(c => c.iso === iso);
        if (match) return match;
      }
      if (tz.startsWith("Asia/")) {
        const match = COUNTRIES.find(c => c.iso === "IN");
        if (match) return match;
      }
      if (tz.startsWith("America/")) {
        const match = COUNTRIES.find(c => c.iso === "US");
        if (match) return match;
      }
      if (tz.startsWith("Europe/")) {
        const match = COUNTRIES.find(c => c.iso === "GB");
        if (match) return match;
      }
      if (tz.startsWith("Australia/")) {
        const match = COUNTRIES.find(c => c.iso === "AU");
        if (match) return match;
      }
    }

    // 3. Browser locale check (e.g. "en-IN", "gu-IN", "en-US")
    const lang = navigator.language || "";
    const langParts = lang.split("-");
    if (langParts.length > 1) {
      const localeIso = langParts[1].toUpperCase();
      const match = COUNTRIES.find(c => c.iso === localeIso);
      if (match) return match;
    }
  } catch (err) {
    console.warn("Timezone country detection notice:", err);
  }

  // Default to India (+91)
  return COUNTRIES[0];
}

/**
 * Asynchronously attempts GeoIP detection to refine country detection.
 * Callback is invoked if a different country is verified via IP.
 */
export async function detectCountryAsync(onDetected) {
  if (typeof window === "undefined" || !onDetected) return;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    // Free, lightweight HTTPS IP country lookup
    const res = await fetch("https://api.country.is", { signal: controller.signal }).catch(() => null);
    clearTimeout(timeoutId);

    if (res && res.ok) {
      const data = await res.json();
      if (data && data.country) {
        const match = COUNTRIES.find(c => c.iso === data.country.toUpperCase());
        if (match) {
          sessionStorage.setItem("ugtosuraj_detected_country", match.iso);
          onDetected(match);
        }
      }
    }
  } catch (err) {
    // Silent fallback to timezone detection
  }
}

/**
 * Formats user phone input cleanly as they type.
 * Removes unwanted characters and strips duplicate country code if user typed/pasted it.
 */
export function formatPhoneNumber(rawValue, countryCode = "+91") {
  if (!rawValue) return "";

  // Strip non-digits
  let digits = rawValue.replace(/\D/g, "");

  // If user pasted with leading country code (e.g. typed 919876543210 while code is +91)
  const cleanCode = countryCode.replace(/\D/g, "");
  if (cleanCode && digits.startsWith(cleanCode) && digits.length > 10) {
    digits = digits.slice(cleanCode.length);
  }

  // If user typed leading 0 (e.g. 09876543210 in India or 07... in UK)
  if (digits.startsWith("0") && digits.length > 10) {
    digits = digits.slice(1);
  }

  // Format nicely for Indian 10-digit numbers: 98765 43210
  if (countryCode === "+91") {
    if (digits.length <= 5) return digits;
    return `${digits.slice(0, 5)} ${digits.slice(5, 10)}`;
  }

  // Format for US/Canada 10-digit: (555) 000-0000
  if (countryCode === "+1") {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  }

  // Format for UAE / UK / others: chunks of 3 or 4
  if (digits.length > 4 && digits.length <= 8) {
    return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  } else if (digits.length > 8) {
    return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7, 11)}`;
  }

  return digits;
}
