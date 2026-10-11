import React, { useState } from 'react';
import { NavPage, Inquiry, ClientOrder } from '../types';
import { STUDIO_INFO, PLAN_TIERS, SERVICE_ADDONS, N8N_PLANS } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PhoneCountryInput } from '../components/PhoneCountryInput';
import { sanitizeInput, checkRateLimit, getOrCreateCSRFToken, trackGAEvent } from '../utils/seoAndSecurity';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  AlertCircle,
  Clock,
  ArrowRight,
  Package,
  FileText,
  Printer,
  Copy,
  Check
} from 'lucide-react';

interface ContactViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  prefilledPlan?: string;
  prefilledAddons?: string[];
  onAddInquiry: (inquiry: Inquiry) => void;
  onAddOrder?: (order: ClientOrder) => void;
}

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigate,
  isDark,
  prefilledPlan = 'Plus',
  prefilledAddons = ['Search Engine Optimization (SEO)', 'Managed Cloud Hosting & SSL'],
  onAddInquiry,
  onAddOrder
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(prefilledPlan);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(prefilledAddons);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState(''); // Anti-bot honeypot

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<Inquiry | null>(null);
  const [generatedOrder, setGeneratedOrder] = useState<ClientOrder | null>(null);
  const [copiedTicket, setCopiedTicket] = useState(false);

  const toggleAddon = (title: string) => {
    setSelectedAddons((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Please provide your name or business name.';
    if (!email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!message.trim() || message.trim().length < 10) {
      newErrors.message = 'Please provide a brief description of your project (min 10 characters).';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [rateLimitError, setRateLimitError] = useState<string>('');
  const csrfToken = getOrCreateCSRFToken();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRateLimitError('');

    // Honeypot spam trap
    if (honeypot) {
      return;
    }

    // Client-side rate limiting (Item 31: Max 5 inquiries per 15 minutes)
    const rateCheck = checkRateLimit('contact_form_inquiry', 5, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      setRateLimitError(`Rate limit reached: Please wait ${rateCheck.retryAfterSeconds} seconds before sending another project inquiry.`);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Sanitize all inputs against HTML/Script injection (Item 27)
      const cleanName = sanitizeInput(name);
      const cleanEmail = sanitizeInput(email);
      const cleanPhone = phone ? sanitizeInput(phone) : undefined;
      const cleanMessage = sanitizeInput(message);

      const newInquiry: Inquiry = {
        id: `inq-${Date.now().toString().slice(-4)}`,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        selectedPlan,
        selectedAddons,
        message: cleanMessage,
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
        status: 'new'
      };

      // Calculate approximate price based on plan and addons
      let usd = 180;
      let pkr = '₨50,000';
      if (selectedPlan.toLowerCase() === 'starter') {
        usd = 72; pkr = '₨20,000';
      } else if (selectedPlan.toLowerCase() === 'standard') {
        usd = 125; pkr = '₨35,000';
      } else if (selectedPlan.toLowerCase() === 'plus') {
        usd = 180; pkr = '₨50,000';
      } else if (selectedPlan.toLowerCase() === 'pro') {
        usd = 300; pkr = '₨85,000';
      }

      // Addons bump
      if (selectedAddons.length > 0) {
        usd += selectedAddons.length * 35;
      }

      const orderTicketId = `VYX-ORD-${Math.floor(1000 + Math.random() * 9000)}`;

      const newOrder: ClientOrder = {
        id: orderTicketId,
        customerName: cleanName,
        customerEmail: cleanEmail,
        customerPhone: cleanPhone,
        plan: selectedPlan,
        addons: selectedAddons,
        status: 'quote_generated',
        createdAt: new Date().toISOString().replace('T', ' ').slice(0, 10),
        priceUSD: `$${usd}`,
        pricePKR: pkr,
        scopeDetails: cleanMessage,
        freeHostingIncluded: true,
        domainIncluded: false
      };

      if (onAddOrder) {
        onAddOrder(newOrder);
      }

      setGeneratedOrder(newOrder);
      onAddInquiry(newInquiry);
      setSubmittedInquiry(newInquiry);
      setIsSubmitting(false);

      // Track conversion event (Item 57)
      trackGAEvent('generate_lead', {
        plan: selectedPlan,
        addons_count: selectedAddons.length
      });

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback silently if canvas-confetti is restricted
      }
    }, 600);
  };

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Start Your Project Conversation', page: 'contact' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <Mail className="w-3.5 h-3.5" />
            Direct Developer Line
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Start Your Project Conversation
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            Reach out to Huzaif and Muhammad directly. We evaluate your scope and reply within 24 hours with an actionable architecture plan.
          </p>
        </div>

        {rateLimitError && (
          <div className="max-w-xl mx-auto p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center gap-2 font-medium">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{rateLimitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          {/* Left Side: Contact Information & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className={`p-8 rounded-2xl border space-y-6 ${
              isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Studio Communication Channels
              </h2>

            <div className="space-y-4 text-sm">
              {/* WhatsApp Direct Chat Card */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <span className="text-lg">💬</span>
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">WhatsApp / Direct Call</span>
                  <a
                    href={STUDIO_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    {STUDIO_INFO.phoneFormatted} ({STUDIO_INFO.phoneInternational})
                  </a>
                  <div className="flex items-center gap-2 mt-1.5">
                    <a
                      href={STUDIO_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors inline-flex items-center gap-1"
                    >
                      Chat on WhatsApp →
                    </a>
                    <a
                      href={`tel:${STUDIO_INFO.phoneInternational.replace(/\s+/g, '')}`}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-medium border border-slate-700 hover:bg-slate-800 text-slate-300 transition-colors"
                    >
                      Call
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Direct Studio Inbox</span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}?subject=Project%20Inquiry%20-%20Vayrox%20Development`}
                    className="block font-semibold text-cyan-400 hover:text-cyan-300 transition-colors break-all"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Turnaround Time</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Fast response on WhatsApp within hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-500 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-slate-400 font-medium">Direct Engineering</span>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Handled personally by Huzaif & Muhammad
                  </p>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              isDark ? 'bg-slate-800/40 border-slate-700 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
            }`}>
              Prefer writing directly via your email client?{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}?subject=Custom%20Website%20Inquiry`}
                className="text-blue-500 font-semibold underline hover:text-blue-400"
              >
                Click to open email draft
              </a>.
            </div>
          </div>
        </div>

        {/* Right Side: Form or Submission Confirmation */}
        <div className="lg:col-span-7">
          {submittedInquiry ? (
            <div
              className={`p-8 sm:p-10 rounded-2xl border text-center space-y-6 ${
                isDark ? 'bg-slate-900 border-blue-900/50' : 'bg-white border-blue-200 shadow-xl'
              }`}
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Package className="w-3.5 h-3.5" />
                  Official Project Quote Ticket Generated
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Order Scope Registered!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Thank you, <strong className="text-blue-500">{submittedInquiry.name}</strong>. Your official quote and specifications have been logged. Huzaif and Muhammad will review the scope and reply to <span className="font-semibold text-slate-900 dark:text-white">{submittedInquiry.email}</span> within hours.
                </p>
              </div>

              {/* Official Quote Ticket Card */}
              {generatedOrder && (
                <div className={`p-5 rounded-2xl border text-left text-xs space-y-3 max-w-md mx-auto ${
                  isDark ? 'bg-[#090F1F] border-slate-700/80' : 'bg-slate-50 border-slate-200 shadow-sm'
                }`}>
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase">Order Ticket ID:</span>
                      <div className="font-mono font-black text-sm text-cyan-400 flex items-center gap-2">
                        <span>{generatedOrder.id}</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(generatedOrder.id);
                            setCopiedTicket(true);
                            setTimeout(() => setCopiedTicket(false), 2000);
                          }}
                          className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                          title="Copy Ticket ID"
                        >
                          {copiedTicket ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      Quote Generated
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Selected Plan:</span>
                      <strong className="text-slate-900 dark:text-white">{generatedOrder.plan} Tier</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Estimated Value:</span>
                      <strong className="text-emerald-400">{generatedOrder.priceUSD} ({generatedOrder.pricePKR})</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Complimentary 1-Yr Cloud Hosting:</span>
                      <span className="text-emerald-400 font-semibold">Included Free</span>
                    </div>
                  </div>

                  {/* No Google Signup Reassurance */}
                  <div className="p-2.5 rounded-xl bg-cyan-500/5 border border-cyan-500/15 text-[11px] text-slate-400 leading-relaxed">
                    <span className="text-cyan-400 font-bold">No Google account required:</span> You do not need to sign up or log in. You can track this build anytime in our Client Care portal using ticket #{generatedOrder.id}.
                  </div>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="px-6 py-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-md shadow-blue-600/30 flex items-center gap-2 cursor-pointer"
                >
                  <Package className="w-4 h-4" />
                  <span>Open in Customer Care & Order Ledger</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/923278280873?text=Hi%20Huzaif%20and%20Muhammad,%20I%20just%20generated%20Quote%20Ticket%20${encodeURIComponent(
                    generatedOrder?.id || ''
                  )}%20for%20the%20${encodeURIComponent(submittedInquiry.selectedPlan)}%20tier.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl font-display font-semibold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedInquiry(null);
                    setGeneratedOrder(null);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className={`px-5 py-3 rounded-xl font-display font-semibold text-xs border transition-colors cursor-pointer ${
                    isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  Start Another Quote
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className={`p-8 sm:p-10 rounded-2xl border space-y-6 ${
                isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-xl'
              }`}
            >
              {/* Anti-spam honeypot (hidden from real users) */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="company_website_url"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  autoComplete="off"
                />
                <input
                  type="hidden"
                  name="_csrf_token"
                  value={csrfToken}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Your Name / Company <span className="text-blue-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      errors.name
                        ? 'border-red-500 bg-red-500/5'
                        : isDark
                        ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {errors.name && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Work Email <span className="text-blue-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="alex@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                      errors.email
                        ? 'border-red-500 bg-red-500/5'
                        : isDark
                        ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  {errors.email && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Phone / WhatsApp with Country Selector */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="contact-phone-input" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Phone / WhatsApp (Optional)
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">
                    Select your country code
                  </span>
                </div>
                <PhoneCountryInput
                  id="contact-phone-input"
                  value={phone}
                  onChange={(val) => setPhone(val)}
                  isDark={isDark}
                />
              </div>

              {/* Plan Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Select Desired Package / Service
                  </label>
                  <span className="text-[11px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                    🎁 Free 1-Yr Cloud Hosting included on Web
                  </span>
                </div>

                {/* Web Plans */}
                <div>
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1.5 flex items-center gap-1">
                    <span>🌐 Custom Web Applications ({PLAN_TIERS.length} Tiers)</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                    {PLAN_TIERS.map((tier) => {
                      const isSelected = selectedPlan.toLowerCase() === tier.name.toLowerCase();
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedPlan(tier.name)}
                          className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-0.5 ${
                            isSelected
                              ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                              : isDark
                              ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          <span className="leading-tight">{tier.name}</span>
                          <span className={`text-[10px] font-medium ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}>
                            {tier.pricePKR}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* n8n Automation Plans */}
                <div>
                  <div className="text-[10px] uppercase font-bold text-indigo-400 mb-1.5 flex items-center gap-1">
                    <span>⚡ n8n AI &amp; Workflow Automations (5 Plans)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    {N8N_PLANS.map((nPlan) => {
                      const isSelected = selectedPlan.toLowerCase().includes(nPlan.name.toLowerCase()) || selectedPlan === nPlan.name;
                      return (
                        <button
                          key={nPlan.id}
                          type="button"
                          onClick={() => setSelectedPlan(nPlan.name)}
                          className={`py-2 px-2.5 rounded-xl text-left border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md'
                              : isDark
                              ? 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                              : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          <div className="truncate">
                            <div className="text-xs font-bold truncate leading-tight">{nPlan.name}</div>
                            <div className={`text-[10px] font-mono ${isSelected ? 'text-indigo-100' : 'text-indigo-400'}`}>
                              {nPlan.pricePKR} ({nPlan.priceUSD})
                            </div>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Addons Selection Checkboxes */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Include Studio Add-Ons
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICE_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.title);
                    return (
                      <label
                        key={addon.id}
                        onClick={() => toggleAddon(addon.title)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                          checked
                            ? 'border-blue-500 bg-blue-500/10 text-blue-500 font-semibold'
                            : isDark
                            ? 'border-slate-800 bg-slate-800/40 text-slate-300'
                            : 'border-slate-200 bg-slate-50 text-slate-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {}}
                          className="rounded text-blue-600 focus:ring-blue-500 pointer-events-none"
                        />
                        <span className="truncate">{addon.title}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Project Scope & Details */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Project Scope & Details <span className="text-blue-500">*</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Share a brief overview of what your website needs, preferred launch timeframe, or any special functionality..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                    errors.message
                      ? 'border-red-500 bg-red-500/5'
                      : isDark
                      ? 'bg-slate-800/80 border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />
                {errors.message && (
                  <span className="text-xs text-red-500 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Reassurance & Objection Handling Before CTA */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center gap-1 font-semibold text-emerald-500">
                  <Check className="w-3.5 h-3.5 text-emerald-500 stroke-[3]" />
                  100% Free Consultation
                </span>
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-blue-500 stroke-[3]" />
                  Direct Reply From Huzaif &amp; Muhammad
                </span>
                <span>No spam or locked commitments</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-display font-bold text-sm bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white transition-all shadow-xl shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Transmitting Inquiry...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Request Free Project Scope &amp; Quote
                  </>
                )}
              </button>
              <p className="text-[10px] text-center text-slate-400">
                You will receive a clear timeline and milestone breakdown on WhatsApp or Email within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  </div>
  );
};
