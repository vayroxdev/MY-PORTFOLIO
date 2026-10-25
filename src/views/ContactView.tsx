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
  ShieldCheck, 
  AlertCircle,
  Clock,
  ArrowRight,
  Package,
  Copy,
  Check,
  MessageSquare,
  ArrowUpRight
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
  const [honeypot, setHoneypot] = useState('');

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
    if (!email.trim() && !phone.trim()) {
      newErrors.email = 'Please provide either an email or WhatsApp / phone number.';
    } else if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRateLimitError('');

    if (honeypot) return;

    const rateCheck = checkRateLimit('contact_form_inquiry', 5, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      setRateLimitError(`Rate limit reached: Please wait ${rateCheck.retryAfterSeconds} seconds before sending another project inquiry.`);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const cleanName = sanitizeInput(name);
      const cleanEmail = sanitizeInput(email);
      const cleanPhone = phone ? sanitizeInput(phone) : undefined;
      const cleanMessage = sanitizeInput(message);

      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
          selectedPlan,
          selectedAddons,
          message: cleanMessage
        })
      });

      if (!res.ok) {
        throw new Error('Failed to register inquiry on server');
      }

      const data = await res.json();
      const newInquiry: Inquiry = data.inquiry;
      const newOrder: ClientOrder = data.order;

      if (onAddOrder) {
        onAddOrder(newOrder);
      }

      setGeneratedOrder(newOrder);
      onAddInquiry(newInquiry);
      setSubmittedInquiry(newInquiry);
      setIsSubmitting(false);

      trackGAEvent('generate_lead', {
        plan: selectedPlan,
        addons_count: selectedAddons.length
      });

      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setRateLimitError(err.message || 'An error occurred while submitting. Please try WhatsApp or email directly.');
    }
  };

  return (
    <div className="w-full pb-20">
      <Breadcrumbs
        items={[{ name: 'Start Your Project Conversation', page: 'contact' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[#E7E3DD] dark:border-[#2B2927] bg-[#F4F1EA] dark:bg-[#1A1918] text-[#6E6861] dark:text-[#9E978E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B96545]" />
            <span>Direct Studio Line &bull; 4-Hour Response Target</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#191919] dark:text-[#FAF9F6] tracking-tight leading-tight">
            Start your project conversation.
          </h1>

          <p className="text-sm sm:text-base text-[#6E6861] dark:text-[#A7A196] leading-relaxed max-w-2xl font-normal">
            Reach out directly to Huzaif and Muhammad. Share your goals, business needs, and timeframe. We will reply with an honest technical assessment and transparent scope proposal.
          </p>
        </div>

        {rateLimitError && (
          <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs flex items-center gap-2 font-mono">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{rateLimitError}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Contact Information & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`p-6 sm:p-8 rounded-xl border space-y-6 ${
              isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#FFFFFF] border-[#E7E3DD] shadow-xs'
            }`}>
              <h2 className="font-serif text-2xl text-[#191919] dark:text-[#FAF9F6]">
                Direct Studio Channels
              </h2>

              <div className="space-y-4 text-xs font-mono">
                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#B96545]/15 border border-[#B96545]/30 text-[#B96545] flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#827C74] uppercase text-[10px] block">WhatsApp / Phone</span>
                    <a
                      href={STUDIO_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#191919] dark:text-[#FAF9F6] hover:text-[#B96545] transition-colors"
                    >
                      {STUDIO_INFO.phoneFormatted}
                    </a>
                    <div className="flex items-center gap-2 mt-1">
                      <a
                        href={STUDIO_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-[#B96545] hover:underline flex items-center gap-1 font-semibold"
                      >
                        <span>Chat on WhatsApp</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#B96545]/15 border border-[#B96545]/30 text-[#B96545] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#827C74] uppercase text-[10px] block">Studio Inbox</span>
                    <a
                      href={`mailto:${STUDIO_INFO.email}`}
                      className="font-semibold text-[#191919] dark:text-[#FAF9F6] hover:text-[#B96545] transition-colors break-all"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Response speed */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#B96545]/15 border border-[#B96545]/30 text-[#B96545] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#827C74] uppercase text-[10px] block">Response Commitment</span>
                    <p className="text-[#504B45] dark:text-[#D8D2C7]">
                      Within 4 hours during active studio hours
                    </p>
                  </div>
                </div>

                {/* Direct craftsmanship */}
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#B96545]/15 border border-[#B96545]/30 text-[#B96545] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#827C74] uppercase text-[10px] block">Direct Craftsmanship</span>
                    <p className="text-[#504B45] dark:text-[#D8D2C7]">
                      Handled directly by Huzaif &amp; Muhammad
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
              isDark ? 'bg-[#171615] border-[#2B2927] text-[#9E978E]' : 'bg-[#F4F1EA] border-[#E7E3DD] text-[#6E6861]'
            }`}>
              Prefer writing directly via your email client?{' '}
              <a
                href={`mailto:${STUDIO_INFO.email}?subject=Project%20Scope%20Inquiry%20-%20Vayrox`}
                className="text-[#B96545] font-semibold underline hover:opacity-80"
              >
                Open an email draft
              </a>.
            </div>
          </div>

          {/* Right Side: Form or Submission Confirmation */}
          <div className="lg:col-span-7">
            {submittedInquiry ? (
              <div
                className={`p-8 sm:p-10 rounded-xl border text-center space-y-6 ${
                  isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#FFFFFF] border-[#E7E3DD] shadow-xs'
                }`}
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#B96545]/15 text-[#B96545] flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-mono font-semibold uppercase bg-[#B96545]/10 text-[#B96545] border border-[#B96545]/20">
                    <Package className="w-3.5 h-3.5" />
                    Project Scope Ticket Registered
                  </span>
                  <h3 className="font-serif text-3xl text-[#191919] dark:text-[#FAF9F6]">
                    Thank you, {submittedInquiry.name}.
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6861] dark:text-[#9E978E] max-w-md mx-auto leading-relaxed">
                    Your specifications have been logged into our ledger. Huzaif and Muhammad will review the scope and reply to <strong className="text-[#191919] dark:text-[#FAF9F6]">{submittedInquiry.email}</strong> shortly.
                  </p>
                </div>

                {/* Ticket Details */}
                {generatedOrder && (
                  <div className={`p-5 rounded-lg border text-left text-xs font-mono space-y-3 max-w-md mx-auto ${
                    isDark ? 'bg-[#1F1E1C] border-[#2B2927]' : 'bg-[#F4F1EA] border-[#E7E3DD]'
                  }`}>
                    <div className="flex items-center justify-between pb-2 border-b border-[#E7E3DD] dark:border-[#2B2927]">
                      <div>
                        <span className="text-[10px] text-[#827C74] uppercase block">Ticket ID:</span>
                        <div className="font-bold text-sm text-[#B96545] flex items-center gap-2">
                          <span>{generatedOrder.id}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard.writeText(generatedOrder.id);
                              setCopiedTicket(true);
                              setTimeout(() => setCopiedTicket(false), 2000);
                            }}
                            className="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 text-[#827C74] cursor-pointer"
                            title="Copy Ticket ID"
                          >
                            {copiedTicket ? <Check className="w-3.5 h-3.5 text-[#B96545]" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded text-[10px] uppercase bg-[#B96545]/15 text-[#B96545] border border-[#B96545]/30">
                        Quote Registered
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-[#827C74]">Package:</span>
                        <strong className="text-[#191919] dark:text-[#FAF9F6]">{generatedOrder.plan}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#827C74]">Estimated Price:</span>
                        <strong className="text-[#B96545]">{generatedOrder.priceUSD} ({generatedOrder.pricePKR})</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#827C74]">Complimentary 1-Yr Hosting:</span>
                        <span className="text-[#B96545]">Included Free</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/923278280873?text=Hi%20Huzaif%20and%20Muhammad,%20I%20just%20submitted%20Quote%20Ticket%20${encodeURIComponent(
                      generatedOrder?.id || ''
                    )}%20for%20the%20${encodeURIComponent(submittedInquiry.selectedPlan)}%20plan.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <span>Follow Up on WhatsApp</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onNavigate('portal')}
                    className={`px-4 py-2.5 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                      isDark ? 'border-[#2B2927] hover:bg-[#201F1D] text-[#FAF9F6]' : 'border-[#E7E3DD] hover:bg-[#F4F1EA] text-[#191919]'
                    }`}
                  >
                    View in Client Care Ledger
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className={`p-6 sm:p-8 rounded-xl border space-y-6 ${
                  isDark ? 'bg-[#171615] border-[#2B2927]' : 'bg-[#FFFFFF] border-[#E7E3DD] shadow-xs'
                }`}
              >
                {/* Honeypot */}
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#827C74]">
                      Your Name / Company <span className="text-[#B96545]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Alex Morgan"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-[#B96545] transition-all ${
                        errors.name
                          ? 'border-red-500 bg-red-500/5'
                          : isDark
                          ? 'bg-[#1E1D1B] border-[#2B2927] text-white placeholder-[#827C74]'
                          : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919] placeholder-[#827C74]'
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#827C74]">
                      Email Address <span className="text-xs font-normal text-[#AAA69F]/80 lowercase">(optional if phone provided)</span>
                    </label>
                    <input
                      type="email"
                      placeholder="alex@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-[#B96545] transition-all ${
                        errors.email
                          ? 'border-red-500 bg-red-500/5'
                          : isDark
                          ? 'bg-[#1E1D1B] border-[#2B2927] text-white placeholder-[#827C74]'
                          : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919] placeholder-[#827C74]'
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

                {/* Phone */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone-input" className="text-xs font-mono uppercase tracking-wider text-[#827C74]">
                    Phone / WhatsApp (Optional)
                  </label>
                  <PhoneCountryInput
                    id="contact-phone-input"
                    value={phone}
                    onChange={(val) => setPhone(val)}
                    isDark={isDark}
                  />
                </div>

                {/* Plan Selection Buttons */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#827C74]">
                    Select Package
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PLAN_TIERS.map((tier) => {
                      const isSelected = selectedPlan.toLowerCase() === tier.name.toLowerCase();
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedPlan(tier.name)}
                          className={`py-2 px-2.5 rounded-lg text-xs font-mono border transition-all cursor-pointer text-left ${
                            isSelected
                              ? 'bg-[#B96545] text-white border-[#B96545]'
                              : isDark
                              ? 'bg-[#1E1D1B] border-[#2B2927] text-[#FAF9F6] hover:bg-[#252422]'
                              : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919] hover:bg-[#EBE7DF]'
                          }`}
                        >
                          <div className="font-semibold truncate">{tier.name}</div>
                          <div className={`text-[10px] ${isSelected ? 'text-white/80' : 'text-[#827C74]'}`}>
                            {tier.pricePKR}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#827C74]">
                    Project Overview <span className="text-[#B96545]">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us what your website needs, preferred launch timeframe, or any special functionality..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-[#B96545] transition-all ${
                      errors.message
                        ? 'border-red-500 bg-red-500/5'
                        : isDark
                        ? 'bg-[#1E1D1B] border-[#2B2927] text-white placeholder-[#827C74]'
                        : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919] placeholder-[#827C74]'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] disabled:opacity-60 text-white transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Transmitting Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Request Free Project Scope &amp; Quote</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
