import React, { useState, useEffect } from 'react';
import { 
  X, 
  Bell, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Send, 
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  RefreshCw,
  Mail,
  Globe
} from 'lucide-react';
import { submitLeadToGoogleSheets, GOOGLE_SHEET_URL } from '../../utils/googleSheetsService';
import { COUNTRIES, getInitialCountry, detectCountryAsync, formatPhoneNumber } from '../../utils/countryService';

export default function NotifyMeModal({ 
  isOpen, 
  onClose, 
  product, 
  selectedSize = "L" 
}) {
  const [selectedCountry, setSelectedCountry] = useState(getInitialCountry);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    size: selectedSize || 'L',
    note: '',
    marketingConsent: true
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [copiedId, setCopiedId] = useState(false);

  // Auto-detect visitor's country on mount
  useEffect(() => {
    detectCountryAsync((country) => {
      setSelectedCountry(country);
    });
  }, []);

  useEffect(() => {
    if (selectedSize) {
      setFormData(prev => ({ ...prev, size: selectedSize }));
    }
  }, [selectedSize]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      setSubmittedLead(null);
      setErrors({});
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value, selectedCountry.code);
    setFormData(prev => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors(prev => ({ ...prev, phone: null }));
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = "Please enter your name";
    
    const digitsOnly = formData.phone.trim().replace(/\D/g, '');
    const minDigits = selectedCountry.minDigits || 8;
    if (!formData.phone.trim()) {
      errs.phone = "Please enter your contact number";
    } else if (digitsOnly.length < minDigits) {
      errs.phone = `Enter a valid ${minDigits}-digit mobile number`;
    }

    if (!formData.email.trim()) {
      errs.email = "Please enter your email ID";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const fullPhone = `${selectedCountry.code} ${formData.phone.trim()}`;
      const result = await submitLeadToGoogleSheets({
        leadType: "Product Drop Notification",
        productName: product.name,
        productId: product.id,
        size: formData.size,
        name: formData.name.trim(),
        phone: fullPhone,
        email: formData.email.trim(),
        consent: formData.marketingConsent ? "Yes (WhatsApp, SMS, Email)" : "No Consent",
        marketingConsent: formData.marketingConsent,
        message: formData.note 
          ? `Note: ${formData.note} | Country: ${selectedCountry.name} (${selectedCountry.flag})` 
          : `Reserved Size: ${formData.size} | Country: ${selectedCountry.name} (${selectedCountry.flag})`,
        pageName: `Product Page: ${product.name} (${product.id})`,
        pageUrl: window.location.href,
        sourcePage: window.location.pathname
      });

      setSubmittedLead(result.lead);
    } catch (err) {
      console.error('Lead submission failed:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyId = (id) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white border border-neutral-200 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header Strip */}
        <div className="bg-[#1E1E1E] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#BF3B2C] flex items-center justify-center">
              <Bell className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-serif text-base sm:text-lg font-medium leading-none">
                Reserve Early Access
              </h3>
              <span className="text-[10px] text-neutral-400 font-mono tracking-wider uppercase">
                UGTO SURAJ Cultural Streetwear Atelier
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">

          {submittedLead ? (
            /* Confirmation View */
            <div className="text-center py-4 space-y-5 animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 stroke-[1.8]" />
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#BF3B2C]">
                  Drop Reservation Confirmed
                </span>
                <h4 className="font-serif text-2xl text-neutral-900 font-normal">
                  Thank You, {submittedLead.name}!
                </h4>
                <p className="text-xs text-neutral-600 max-w-sm mx-auto leading-relaxed">
                  Your reservation for <strong className="text-neutral-900">{product.name} (Size: {submittedLead.size})</strong> has been saved. We will notify you at <strong className="text-neutral-900">{submittedLead.email}</strong> and <strong className="text-neutral-900">{submittedLead.phone}</strong> the moment this drop is ready.
                </p>
              </div>

              {/* Reference Lead Card */}
              <div className="bg-[#FCFAF7] border border-neutral-200 p-4 text-left max-w-sm mx-auto space-y-2 text-xs">
                <div className="flex items-center justify-between pb-2 border-b border-neutral-200">
                  <span className="text-[10px] uppercase font-semibold text-neutral-400">Reservation Ref ID</span>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-[#BF3B2C]">{submittedLead.id}</span>
                    <button
                      onClick={() => handleCopyId(submittedLead.id)}
                      className="p-1 hover:text-black text-neutral-400 cursor-pointer"
                      title="Copy ID"
                    >
                      {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600">
                  <div>
                    <span className="text-neutral-400 block text-[9px] uppercase font-semibold">Product</span>
                    <span className="truncate block font-medium text-neutral-900">{submittedLead.productName}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block text-[9px] uppercase font-semibold">Reserved Size</span>
                    <span className="font-mono font-bold text-[#BF3B2C]">{submittedLead.size}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-200 text-[10px] text-neutral-500 flex items-center justify-between">
                  <span>Source URL Recorded</span>
                  <span className="font-mono text-emerald-700">Google Sheet Synced ✓</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2">
                <a
                  href={`mailto:ugtosuraj@gmail.com?subject=Launch%20Reservation%20Inquiry%20-%20${encodeURIComponent(product.name)}%20(Ref:%20${submittedLead.id})`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-semibold px-4 py-2.5 uppercase tracking-wider"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Support (ugtosuraj@gmail.com)</span>
                </a>
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium cursor-pointer"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* The Reservation Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              
              {/* Product Preview Card */}
              <div className="flex items-center gap-3.5 p-3 bg-[#FCFAF7] border border-neutral-200">
                <img
                  src={product.frontImage}
                  alt={product.name}
                  className="w-14 h-18 object-cover rounded-none bg-neutral-200 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#BF3B2C] font-semibold block">
                    {product.themeWorld || 'Cultural Drop'}
                  </span>
                  <h4 className="font-serif text-sm font-medium text-neutral-900 truncate">
                    {product.name}
                  </h4>
                  <p className="text-[11px] text-neutral-500 font-light truncate mt-0.5">
                    {product.craft}
                  </p>
                  <span className="inline-block mt-1 text-[10px] bg-[#DEAF5D]/20 text-[#8C6D23] px-2 py-0.5 font-semibold uppercase tracking-wider">
                    Opening Soon For Orders
                  </span>
                </div>
              </div>

              {/* Size Selector */}
              <div>
                <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                  Select Your Preferred Size <span className="text-[#BF3B2C]">*</span>
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {["S", "M", "L", "XL", "XXL"].map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, size: sz }))}
                      className={`py-1.5 text-xs font-mono font-semibold border transition-all cursor-pointer ${
                        formData.size === sz
                          ? 'bg-[#BF3B2C] text-white border-[#BF3B2C] shadow-xs'
                          : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div className="space-y-1">
                <label htmlFor="modal-name" className="block text-xs font-medium text-neutral-700">
                  Full Name <span className="text-[#BF3B2C]">*</span>
                </label>
                <input
                  id="modal-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Aarav Patel"
                  className={`w-full px-3 py-2 text-xs bg-[#FCFAF7] border ${
                    errors.name ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C]'
                  } rounded-none outline-none`}
                />
                {errors.name && (
                  <p className="text-[10px] text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone / WhatsApp with Auto-Detected Country Selector */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label htmlFor="modal-phone" className="block text-xs font-medium text-neutral-700">
                    Contact / WhatsApp Number <span className="text-[#BF3B2C]">*</span>
                  </label>
                  <span className="text-[10px] text-neutral-500 font-medium">
                    Auto-detected: <span className="font-semibold text-neutral-800">{selectedCountry.flag} {selectedCountry.name}</span>
                  </span>
                </div>

                <div className="flex gap-2">
                  <div className="relative shrink-0">
                    <select
                      value={selectedCountry.code}
                      onChange={(e) => {
                        const match = COUNTRIES.find(c => c.code === e.target.value);
                        if (match) setSelectedCountry(match);
                      }}
                      className="h-full px-2 py-2 text-xs bg-neutral-100 border border-neutral-300 text-neutral-800 rounded-none outline-none focus:border-[#BF3B2C] cursor-pointer font-mono"
                      title="Select Country Dial Code"
                    >
                      {COUNTRIES.map(c => (
                        <option key={`${c.iso}-${c.code}`} value={c.code}>
                          {c.flag} {c.code} ({c.iso})
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    id="modal-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    placeholder={selectedCountry.format || "99999 99999"}
                    maxLength={16}
                    className={`flex-1 px-3 py-2 text-xs bg-[#FCFAF7] border ${
                      errors.phone ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C]'
                    } rounded-none outline-none font-mono`}
                  />
                </div>
                {errors.phone && (
                  <p className="text-[10px] text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label htmlFor="modal-email" className="block text-xs font-medium text-neutral-700">
                  Email Address <span className="text-[#BF3B2C]">*</span>
                </label>
                <input
                  id="modal-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className={`w-full px-3 py-2 text-xs bg-[#FCFAF7] border ${
                    errors.email ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C]'
                  } rounded-none outline-none`}
                />
                {errors.email && (
                  <p className="text-[10px] text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Marketing & Launch Consent Checkbox */}
              <div className="pt-1 pb-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none group p-2 bg-[#FAF4EB]/60 border border-[#DEAF5D]/30 rounded-xs hover:border-[#DEAF5D]/60 transition-colors">
                  <input
                    type="checkbox"
                    name="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={(e) => setFormData(prev => ({ ...prev, marketingConsent: e.target.checked }))}
                    className="mt-0.5 w-4 h-4 rounded-xs border-neutral-300 text-[#BF3B2C] focus:ring-[#BF3B2C] accent-[#BF3B2C] cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] text-neutral-700 group-hover:text-neutral-900 leading-snug">
                    I'd like to receive offers, updates, and launch announcements via WhatsApp, SMS, and Email.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-bold tracking-[0.16em] uppercase py-3 px-4 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Transmitting to Reservation Sheet...</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span>Notify Me On Drop</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[10px] text-neutral-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#DEAF5D]" />
                <span>Zero Spam · Pure Indian Cultural Streetwear Early Access</span>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
