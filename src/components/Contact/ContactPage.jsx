import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Clock, 
  ChevronRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Calendar, 
  Send, 
  Copy, 
  Check, 
  ExternalLink,
  AlertCircle,
  ArrowRight,
  RefreshCw,
  HelpCircle,
  ChevronDown,
  User,
  ShoppingBag,
  Compass
} from 'lucide-react';
import InnerPageBanner from '../Common/InnerPageBanner';
import { submitLeadToGoogleSheets } from '../../utils/googleSheetsService';
import { COUNTRIES, getInitialCountry, detectCountryAsync, formatPhoneNumber } from '../../utils/countryService';

export default function ContactPage({ onNavigate, onNavigateHome }) {
  const initialCountry = getInitialCountry();
  const [selectedCountry, setSelectedCountry] = useState(initialCountry);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: initialCountry.code,
    phone: '',
    orderId: '',
    queryType: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState(null);
  const [copiedTicket, setCopiedTicket] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState([]);
  const [activeFaq, setActiveFaq] = useState(null);

  // Auto-detect visitor's country on mount
  useEffect(() => {
    detectCountryAsync((country) => {
      setSelectedCountry(country);
      setFormData(prev => ({ ...prev, countryCode: country.code }));
    });
  }, []);

  // Load prior inquiries from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('ugtosuraj_inquiries');
      if (stored) {
        setSavedInquiries(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not load stored inquiries:', e);
    }
  }, []);

  const queryOptions = [
    "Delivery Status",
    "Return / Exchange",
    "Sizing & Fit Advice",
    "New Order Placement",
    "Bespoke / Cultural Craft Inquiries",
    "Bulk Orders & Artisan Collaborations",
    "Refund Status",
    "Other"
  ];

  const countryCodes = COUNTRIES.map(c => ({
    code: c.code,
    label: `${c.flag} ${c.code} (${c.name})`,
    name: c.name,
    flag: c.flag
  }));

  const offlineExhibitions = [
    {
      id: 1,
      city: "Ahmedabad",
      dates: "05 - 06",
      month: "DECEMBER",
      timing: "10:00 AM – 8:00 PM",
      venue: "Courtyard by Marriott, Ramdevnagar",
      state: "Gujarat",
      image: "/hero-fashion.jpg",
      note: "Exclusive Indian Streetwear Atelier showcase with live block print demo."
    },
    {
      id: 2,
      city: "Mumbai",
      dates: "12 - 13",
      month: "DECEMBER",
      timing: "10:00 AM – 8:30 PM",
      venue: "The Canvas Atelier, Kala Ghoda Arts Precinct",
      state: "Maharashtra",
      image: "/story-craft.jpg",
      note: "Full runway drop: Solar Mandala, Ajrakh crests, and oversized drape fits."
    },
    {
      id: 3,
      city: "Delhi NCR",
      dates: "19 - 20",
      month: "DECEMBER",
      timing: "10:00 AM – 8:00 PM",
      venue: "India Habitat Centre, Lodhi Road",
      state: "New Delhi",
      image: "/story-journey.jpg",
      note: "Special winter heavyweight combed cotton collection preview."
    },
    {
      id: 4,
      city: "Bengaluru",
      dates: "26 - 27",
      month: "DECEMBER",
      timing: "10:00 AM – 8:00 PM",
      venue: "Bangalore International Centre, Domlur",
      state: "Karnataka",
      image: "/story-founder.jpg",
      note: "Meet our artisan collective & experience 100% pure combed cotton fabrics."
    }
  ];

  const faqs = [
    {
      q: "How soon will my order be dispatched?",
      a: "Orders are processed within 24 to 48 hours from our Ahmedabad atelier. Standard delivery across India takes 3 to 5 business days, with express air dispatch taking 2 to 3 days."
    },
    {
      q: "What is your return & exchange policy?",
      a: "We offer an easy 7-day hassle-free exchange and return policy on all unworn, unwashed garments with original tags intact. Sizing exchanges are free of reverse-shipping charges."
    },
    {
      q: "How do I choose the right oversized fit?",
      a: "Our streetwear silhouettes feature a relaxed, dropped-shoulder cut with generous chest drape. If you prefer a tailored fit, choose one size down. Check our size chart on any product page for exact centimetre and inch chest measurements."
    },
    {
      q: "How should I wash and care for pure combed cotton garments?",
      a: "Machine wash cold inside-out with gentle cycle and like colours. Do not bleach. Air dry in the shade to preserve natural dye vibrancy and iron on reverse side of high-density graphics."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleCountryChange = (e) => {
    const code = e.target.value;
    const match = COUNTRIES.find(c => c.code === code);
    if (match) setSelectedCountry(match);
    setFormData(prev => ({
      ...prev,
      countryCode: code,
      phone: formatPhoneNumber(prev.phone, code)
    }));
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value, formData.countryCode);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email ID";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.queryType) {
      newErrors.queryType = "Please select an inquiry category";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message or query details";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const fullPhone = `${formData.countryCode} ${formData.phone}`.trim();
      const result = await submitLeadToGoogleSheets({
        leadType: "Contact Us Inquiry",
        productName: `Inquiry: ${formData.queryType}`,
        productId: formData.orderId || "Contact-Page",
        size: "N/A",
        name: formData.name.trim(),
        phone: fullPhone,
        email: formData.email.trim(),
        message: `${formData.queryType}: ${formData.message.trim()}${formData.orderId ? ` | Order ID: ${formData.orderId}` : ''}`,
        pageName: "Contact Us Page",
        pageUrl: window.location.href,
        sourcePage: window.location.pathname
      });

      const newInquiry = {
        id: result.id,
        ...formData,
        phone: fullPhone,
        timestamp: result.lead.timestamp,
        status: "Transmitted to Atelier & Google Sheet"
      };

      setSubmittedInquiry(newInquiry);

      // Reset form
      setFormData({
        name: '',
        email: '',
        countryCode: '+91',
        phone: '',
        orderId: '',
        queryType: '',
        message: ''
      });
    } catch (err) {
      console.error('Contact submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyTicket = (ticketId) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ticketId);
      setCopiedTicket(true);
      setTimeout(() => setCopiedTicket(false), 2500);
    }
  };

  return (
    <div className="bg-[#FCFAF7] min-h-screen pt-24 sm:pt-28 pb-24 text-neutral-800">

      {/* 0. TOP INNER SPLIT BANNER (Cloned styling from Farida Gupta & UGTO SURAJ Inner Theme) */}
      <InnerPageBanner
        title="Contact Us"
        description="Whether you need help with an order, sizing, exchange, custom craft collaboration, or product care, our atelier team is here to assist you."
        image="/banner-editorial-lifestyle.jpg"
        alt="Ugto Suraj Customer Care & Atelier"
      />

      {/* Breadcrumb Navigation Bar */}
      <div className="border-b border-neutral-200/80 bg-white shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <nav className="flex items-center gap-2 text-xs text-neutral-500">
            <button 
              onClick={onNavigateHome} 
              className="hover:text-[#BF3B2C] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <span className="text-neutral-400">Pages</span>
            <span>/</span>
            <span className="text-neutral-900 font-semibold">Contact Us</span>
          </nav>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#BF3B2C] hidden sm:block">
            Atelier Customer Concierge · સહાયતા કેન્દ્ર
          </span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">

        {/* ======================================================== */}
        {/* SECTION HEADER (Luxury Boutique Contact Heading) */}
        {/* ======================================================== */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] mb-2.5">
            <span className="w-2 h-2 rounded-full bg-[#BF3B2C] animate-pulse" />
            Atelier Concierge · સહાયતા કેન્દ્ર
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal tracking-tight">
            Connect With Our Ahmedabad Atelier
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            Have a question about your order, sizing fit, or custom craft collaborations? Reach out directly to our dedicated customer care team and artisan designers.
          </p>
        </div>

        {/* ======================================================== */}
        {/* MAIN 2-COLUMN LUXURY CONTACT WRAPPER */}
        {/* ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* LEFT COLUMN: Contact Details & Headquarters (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 1. Official Headquarters & Contact Info */}
            <div className="bg-white rounded-xl p-6 sm:p-7 border border-neutral-200/90 shadow-sm space-y-5">
              
              {/* Headquarters & Design Atelier */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF4EB] border border-[#DEAF5D]/30 flex items-center justify-center text-[#BF3B2C] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 stroke-[1.6]" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#BF3B2C] block">
                    Headquarters & Design Atelier
                  </span>
                  <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-light">
                    <strong className="font-medium text-neutral-900 block">UGTO SURAJ Cultural Apparel Pvt. Ltd.</strong>
                    Sun Temple Heritage Quarter, Sarkhej Highway,<br />
                    Ahmedabad, Gujarat – 380015, India
                  </div>
                  <a 
                    href="https://maps.google.com/?q=Ahmedabad+Gujarat" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-[#BF3B2C] hover:underline font-medium mt-1"
                  >
                    <span>View Location on Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-neutral-100" />

              {/* Email Support */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#FAF4EB] border border-[#DEAF5D]/30 flex items-center justify-center text-[#BF3B2C] shrink-0 mt-0.5">
                  <Mail className="w-5 h-5 stroke-[1.6]" />
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-900 block">
                    Official Email Support
                  </span>
                  <div className="space-y-0.5">
                    <a 
                      href="mailto:ugtosuraj@gmail.com" 
                      className="text-xs sm:text-sm font-semibold text-neutral-900 hover:text-[#BF3B2C] transition-colors block font-mono"
                    >
                      ugtosuraj@gmail.com
                    </a>
                    <span className="text-xs text-neutral-500 font-light block">
                      Direct inquiries, sizing recommendations & artisan collaborations
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* 3. Atelier Guarantees Card */}
            <div className="bg-gradient-to-br from-[#FAF4EB] via-[#FAF4EB] to-[#F5EAD6] p-5 rounded-xl border border-[#DEAF5D]/40 space-y-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-900 block">
                Atelier Service Guarantees
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#BF3B2C] shrink-0" />
                  <span>24–48h Ticket Resolution</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#DEAF5D] shrink-0" />
                  <span>100% Authentic Indian Craft</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#BF3B2C] shrink-0" />
                  <span>One-on-One Sizing Advisory</span>
                </div>
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#DEAF5D] shrink-0" />
                  <span>Direct Artisan Support</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Modern Luxury Contact Form (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-neutral-200/90 shadow-sm relative">
            
            {/* SUCCESS / INQUIRY CONFIRMATION STATE */}
            {submittedInquiry ? (
              <div className="space-y-6 text-center py-6 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9 stroke-[1.8]" />
                </div>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#BF3B2C] font-semibold">
                    Inquiry Transmitted Successfully
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-neutral-900">
                    Thank You, {submittedInquiry.name}!
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been registered with our Ahmedabad Atelier Concierge and logged securely. Our team will review your query and respond to <strong className="text-neutral-900 font-semibold">{submittedInquiry.email}</strong> within 24 business hours.
                  </p>
                </div>

                {/* Ticket Reference Badge */}
                <div className="bg-[#FAF4EB]/60 border border-[#DEAF5D]/40 p-5 rounded-xl max-w-md mx-auto text-left space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-200/80">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500 block">
                        Tracking Reference ID
                      </span>
                      <span className="font-mono text-base font-bold text-[#BF3B2C]">
                        {submittedInquiry.id}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyTicket(submittedInquiry.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-neutral-700 hover:text-neutral-900 bg-white border border-neutral-300 px-3 py-1.5 rounded-md transition-all shadow-xs cursor-pointer"
                      title="Copy Reference ID"
                    >
                      {copiedTicket ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-medium">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-neutral-500 block text-[10.5px] uppercase font-semibold">Category</span>
                      <span className="text-neutral-900 font-medium">{submittedInquiry.queryType}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 block text-[10.5px] uppercase font-semibold">Time Logged</span>
                      <span className="text-neutral-900 font-mono text-[11px]">{submittedInquiry.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                  <a
                    href={`mailto:ugtosuraj@gmail.com?subject=Inquiry%20Follow-up%20(Ticket:%20${submittedInquiry.id})`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs font-semibold px-5 py-3 rounded-lg transition-all shadow-xs"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Follow Up via Email (ugtosuraj@gmail.com)</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedInquiry(null)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-medium px-5 py-3 rounded-lg transition-all cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Submit Another Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (

              /* THE REFINED LUXURY FORM */
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                {/* Form Title & Instruction */}
                <div className="border-b border-neutral-100 pb-4">
                  <h3 className="font-serif text-xl font-medium text-neutral-900">
                    Send Inquiry to the Atelier
                  </h3>
                  <p className="text-xs text-neutral-500 mt-1 font-light">
                    Select a category and fill in your details. Required fields are marked with (<span className="text-[#BF3B2C] font-semibold">*</span>).
                  </p>
                </div>

                {/* 1. Quick Category Tag Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-800 mb-2.5">
                    What can we help you with? <span className="text-[#BF3B2C]">*</span>
                  </label>
                  
                  {/* Interactive Category Pills */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {[
                      { id: "Sizing & Fit Advice", label: "👕 Sizing & Fit Advice" },
                      { id: "Delivery Status", label: "📦 Order & Delivery" },
                      { id: "Return / Exchange", label: "🔄 Return / Exchange" },
                      { id: "Bespoke / Cultural Craft Inquiries", label: "🎨 Cultural Craft & Custom" },
                      { id: "Bulk Orders & Artisan Collaborations", label: "💼 Artisans & Wholesale" },
                      { id: "Other", label: "💬 General Inquiry" }
                    ].map((pill) => {
                      const isSelected = formData.queryType === pill.id;
                      return (
                        <button
                          key={pill.id}
                          type="button"
                          onClick={() => {
                            setFormData(prev => ({ ...prev, queryType: pill.id }));
                            if (errors.queryType) setErrors(prev => ({ ...prev, queryType: null }));
                          }}
                          className={`text-xs px-3.5 py-2 rounded-full font-medium transition-all border cursor-pointer ${
                            isSelected
                              ? 'bg-[#BF3B2C] text-white border-[#BF3B2C] shadow-xs ring-2 ring-[#BF3B2C]/20'
                              : 'bg-[#FAF4EB]/50 text-neutral-700 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50'
                          }`}
                        >
                          {pill.label}
                        </button>
                      );
                    })}
                  </div>

                  {errors.queryType && (
                    <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1.5">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.queryType}</span>
                    </p>
                  )}
                </div>

                {/* 2. Two-Column Inputs: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-semibold text-neutral-800">
                      Full Name <span className="text-[#BF3B2C]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Aarav Patel"
                        className={`w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF4EB]/20 border ${
                          errors.name ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C] focus:bg-white'
                        } rounded-lg outline-none transition-all`}
                      />
                      <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.name && (
                      <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-semibold text-neutral-800">
                      Email Address <span className="text-[#BF3B2C]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. name@example.com"
                        className={`w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF4EB]/20 border ${
                          errors.email ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C] focus:bg-white'
                        } rounded-lg outline-none transition-all`}
                      />
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    {errors.email && (
                      <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                </div>

                {/* 3. Phone Input with Auto-Detected Country Selector */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="phone" className="block text-xs font-semibold text-neutral-800">
                      Contact / WhatsApp Number (Optional)
                    </label>
                    <span className="text-[10.5px] text-neutral-500 font-medium">
                      Auto-detected: <span className="font-semibold text-neutral-800">{selectedCountry.flag} {selectedCountry.name}</span>
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <select
                      id="countryCode"
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleCountryChange}
                      className="w-32 sm:w-36 px-2 py-2.5 text-xs bg-[#FAF4EB]/20 border border-neutral-300 rounded-lg outline-none focus:border-[#BF3B2C] focus:bg-white cursor-pointer font-mono shrink-0"
                      title="Select Country Code"
                    >
                      {countryCodes.map(c => (
                        <option key={c.code} value={c.code}>{c.label}</option>
                      ))}
                    </select>

                    <div className="relative flex-1">
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        placeholder={selectedCountry.format || "99999 99999"}
                        maxLength={16}
                        className="w-full pl-9 pr-3.5 py-2.5 text-xs sm:text-sm bg-[#FAF4EB]/20 border border-neutral-300 rounded-lg outline-none focus:border-[#BF3B2C] focus:bg-white transition-all font-mono"
                      />
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* 4. Message / Details */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="message" className="block text-xs font-semibold text-neutral-800">
                      Message / Inquiries Details <span className="text-[#BF3B2C]">*</span>
                    </label>
                    <span className="text-[11px] text-neutral-400 font-mono">
                      {formData.message.length}/500
                    </span>
                  </div>
                  <div className="relative">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      maxLength={500}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please share details of your query, product sizing questions, custom order requirements, or feedback..."
                      className={`w-full p-3.5 text-xs sm:text-sm bg-[#FAF4EB]/20 border ${
                        errors.message ? 'border-red-500 bg-red-50/20' : 'border-neutral-300 focus:border-[#BF3B2C] focus:bg-white'
                      } rounded-lg outline-none transition-all resize-y`}
                    />
                  </div>
                  {errors.message && (
                    <p className="text-[11px] text-red-600 flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* 5. Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#BF3B2C] hover:bg-[#992E22] text-white text-xs sm:text-sm font-bold tracking-[0.16em] uppercase py-3.5 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-wait shadow-sm hover:shadow-md"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Logging Inquiry with Atelier...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Inquiry to Concierge</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Privacy protected · Connected directly to Atelier Google Sheets</span>
                </div>

              </form>
            )}

            {/* PREVIOUS INQUIRIES DRAWER (For convenience if user submitted earlier) */}
            {savedInquiries.length > 0 && !submittedInquiry && (
              <div className="mt-8 pt-6 border-t border-neutral-100">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-500 block mb-2">
                  Your Recent Inquiries ({savedInquiries.length})
                </span>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {savedInquiries.slice(0, 3).map((inq) => (
                    <div 
                      key={inq.id}
                      className="flex items-center justify-between text-xs p-2.5 bg-[#FCFAF7] border border-neutral-200"
                    >
                      <div className="truncate pr-2">
                        <span className="font-mono font-bold text-[#BF3B2C] block text-[11px]">{inq.id}</span>
                        <span className="text-neutral-600 truncate block text-[11px]">{inq.queryType} · {inq.timestamp}</span>
                      </div>
                      <span className="shrink-0 text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 border border-emerald-200 font-medium">
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* ======================================================== */}
        {/* SECTION: SHOP OUR PRODUCTS OFFLINE (Farida Gupta Pop-Up Exhibition Reel) */}
        {/* ======================================================== */}
        <div className="mt-24 sm:mt-32 pt-16 border-t border-neutral-200/80">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.25em] text-[#BF3B2C] block mb-2">
              Pop-Up Exhibitions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
              Experience Ugto Suraj Offline
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
              Experience the world of Ugto Suraj brought to life in an exclusive single-brand cultural streetwear exhibition. Touch the 100% pure combed cotton fabrics, inspect high-density archival prints, and get custom sizing advice from our designers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offlineExhibitions.map((ex) => (
              <div 
                key={ex.id}
                className="group bg-white border border-neutral-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-neutral-100">
                  <img
                    src={ex.image}
                    alt={ex.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-white text-xs font-semibold uppercase tracking-wider font-mono">
                    {ex.state}
                  </span>
                </div>

                {/* Content Panel */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    {/* Date Badge */}
                    <div className="flex items-center gap-2 pb-2 border-b border-neutral-100">
                      <span className="font-serif text-xl font-bold text-[#BF3B2C] leading-none">
                        {ex.dates}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 font-sans">
                        {ex.month}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-lg font-medium text-neutral-900">
                        {ex.city}
                      </h3>
                      <p className="text-[11px] font-mono text-[#DEAF5D] mt-0.5">
                        {ex.timing}
                      </p>
                      <p className="text-xs text-neutral-600 mt-1 line-clamp-2">
                        {ex.venue}
                      </p>
                    </div>

                    <p className="text-[11px] text-neutral-500 font-light italic">
                      {ex.note}
                    </p>
                  </div>

                  <div className="pt-4 mt-3 border-t border-neutral-100">
                    <a
                      href={`mailto:ugtosuraj@gmail.com?subject=Exhibition%20RSVP%20-%20${encodeURIComponent(ex.city)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BF3B2C] hover:text-[#992E22] transition-colors"
                    >
                      <span>RSVP for Guest List</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

        {/* ======================================================== */}
        {/* QUICK FAQ ACCORDION (Common inquiries solved instantly) */}
        {/* ======================================================== */}
        <div className="mt-20 sm:mt-24 bg-white border border-neutral-200/80 p-8 sm:p-12 shadow-xs">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#BF3B2C] block mb-2">
              Common Questions
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-neutral-900">
              Frequently Asked Questions
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1">
              Find immediate answers regarding orders, sizing, fabrics, and shipping.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="border border-neutral-200/80 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-[#FCFAF7] hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <span className="font-medium text-xs sm:text-sm text-neutral-900 pr-4">
                      {faq.q}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-neutral-500 transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#BF3B2C]' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white border-t border-neutral-200 text-xs sm:text-sm text-neutral-600 leading-relaxed font-light">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM BRAND ASSURANCE STRIP */}
        <div className="mt-14 text-center">
          <p className="text-xs text-neutral-500">
            UGTO SURAJ (ઊગતો સૂરજ) · Authentic Indian Cultural Streetwear · Old art, new morning.
          </p>
        </div>

      </div>

    </div>
  );
}
