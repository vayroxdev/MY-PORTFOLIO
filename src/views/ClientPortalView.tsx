import React, { useState } from 'react';
import { NavPage, ClientOrder, ClientReview } from '../types';
import { STUDIO_INFO, INITIAL_ORDERS } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
import { 
  Package, 
  Search, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Download, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles, 
  Printer, 
  MessageSquare, 
  ArrowRight,
  ChevronRight,
  Globe,
  Server,
  Lock,
  Zap,
  HelpCircle,
  Star
} from 'lucide-react';

interface ClientPortalViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  orders: ClientOrder[];
  onAddReview?: (review: ClientReview) => void;
}

export const ClientPortalView: React.FC<ClientPortalViewProps> = ({
  onNavigate,
  isDark,
  orders,
  onAddReview
}) => {
  const [searchTicket, setSearchTicket] = useState('');
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string>(
    orders[0]?.id || 'VYX-ORD-9281'
  );

  const activeOrder = orders.find(
    (o) =>
      o.id.toLowerCase() === selectedOrderId.toLowerCase() ||
      o.customerEmail.toLowerCase() === selectedOrderId.toLowerCase()
  ) || orders[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTicket.trim()) return;
    const match = orders.find(
      (o) =>
        o.id.toLowerCase().includes(searchTicket.trim().toLowerCase()) ||
        o.customerEmail.toLowerCase().includes(searchTicket.trim().toLowerCase()) ||
        o.customerName.toLowerCase().includes(searchTicket.trim().toLowerCase())
    );
    if (match) {
      setSelectedOrderId(match.id);
    }
  };

  const steps = [
    { key: 'quote_generated', label: '1. Official Quote Generated', desc: 'Scope analyzed & price ticket issued' },
    { key: 'order_confirmed', label: '2. Specification Approved', desc: 'Technical stack & wireframes locked' },
    { key: 'in_development', label: '3. Handcrafted Development', desc: 'React, Tailwind & 3D WebGL build' },
    { key: 'testing_and_hosting', label: '4. Domain, SSL & Cloud Hosting', desc: 'Configuring 1-yr free domain & edge CDN' },
    { key: 'completed', label: '5. Handover & Admin Panel Ready', desc: 'Live deployment & credentials transferred' }
  ];

  const getStepIndex = (status: ClientOrder['status']) => {
    switch (status) {
      case 'quote_generated': return 0;
      case 'order_confirmed': return 1;
      case 'in_development': return 2;
      case 'testing_and_hosting': return 3;
      case 'completed': return 4;
      default: return 0;
    }
  };

  const activeStepIdx = activeOrder ? getStepIndex(activeOrder.status) : 0;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Customer Care & Project Order Ledger', page: 'portal' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Package className="w-3.5 h-3.5" />
            Client Care & Live Project Ledger
          </span>
          <h1 className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            Track Your Web Build & Official Quotes
          </h1>
          <p className={`text-xs sm:text-sm leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}>
            No Google account signup required. Simply look up your official Order Ticket ID or client email to view project specifications, milestones, and hosting credentials.
          </p>

          {/* Quick Auto Return & Navigation Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-colors cursor-pointer"
              title="Auto Return to Staff Admin Vault"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Auto Return to Admin Section</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>

        {/* Ticket Search Bar */}
        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Order Ticket ID (e.g. VYX-ORD-9281) or Email..."
                value={searchTicket}
                onChange={(e) => setSearchTicket(e.target.value)}
                className={`w-full pl-9 pr-4 py-2.5 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                  isDark
                    ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
                }`}
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all cursor-pointer shrink-0"
            >
              Lookup Ticket
            </button>
          </form>
        </div>

        {/* Available Orders Switcher Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap text-xs">
          <span className="text-slate-400 text-[11px] font-semibold">Active Client Records:</span>
          {orders.map((ord) => (
            <button
              key={ord.id}
              type="button"
              onClick={() => setSelectedOrderId(ord.id)}
              className={`px-3 py-1 rounded-xl text-[11px] font-mono font-medium transition-all cursor-pointer ${
                activeOrder?.id === ord.id
                  ? 'bg-blue-600 text-white shadow-sm'
                  : isDark
                  ? 'bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-slate-500'
                  : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'
              }`}
            >
              {ord.id} ({ord.customerName})
            </button>
          ))}
        </div>

        {activeOrder ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Milestone Timeline & Status */}
            <div className={`lg:col-span-7 rounded-3xl p-6 sm:p-8 border space-y-6 ${
              isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-bold">
                    Official Project Ticket
                  </span>
                  <h3 className={`font-display font-bold text-xl ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {activeOrder.id}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Client: <strong className="text-slate-700 dark:text-slate-200">{activeOrder.customerName}</strong> ({activeOrder.customerEmail})
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {activeOrder.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Progress Milestones Tracker */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Engineering & Delivery Milestones
                </h4>

                <div className="space-y-3">
                  {steps.map((step, idx) => {
                    const isDone = idx <= activeStepIdx;
                    const isCurrent = idx === activeStepIdx;

                    return (
                      <div
                        key={step.key}
                        className={`p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 ${
                          isCurrent
                            ? 'bg-blue-600/10 border-blue-500/40 text-blue-400'
                            : isDone
                            ? isDark
                              ? 'bg-slate-800/40 border-slate-700/60 text-slate-300'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                            : isDark
                            ? 'bg-slate-900/40 border-slate-800/60 opacity-40'
                            : 'bg-slate-50/50 border-slate-100 opacity-40'
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
                            isDone
                              ? 'bg-emerald-500 text-slate-950 font-black'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center justify-between">
                            <span>{step.label}</span>
                            {isCurrent && (
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500 text-white font-bold animate-pulse">
                                In Progress
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Direct WhatsApp Follow-up */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">💬</span>
                  <div>
                    <div className="font-bold text-xs text-emerald-400">
                      Need live updates or revisions?
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Chat directly with Huzaif & Muhammad on WhatsApp citing ticket #{activeOrder.id}
                    </div>
                  </div>
                </div>

                <a
                  href={`https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20am%20checking%20the%20status%20of%20my%20order%20ticket%20${encodeURIComponent(
                    activeOrder.id
                  )}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors shrink-0"
                >
                  WhatsApp Update →
                </a>
              </div>
            </div>

            {/* Right: Itemized Printable Quote & Invoicing Summary */}
            <div className={`lg:col-span-5 rounded-3xl p-6 sm:p-8 border space-y-6 ${
              isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-md'
            }`}>
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <h4 className="font-display font-bold text-sm">Official Quote Summary</h4>
                </div>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-700 hover:bg-slate-800 text-slate-300 flex items-center gap-1.5 cursor-pointer"
                  title="Print / Save PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print PDF</span>
                </button>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-3 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-slate-400">Selected Package:</span>
                  <strong className="text-slate-900 dark:text-white font-bold">{activeOrder.plan}</strong>
                </div>

                <div className="py-1.5 border-b border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-slate-400">Add-ons Configured:</span>
                  {activeOrder.addons.length > 0 ? (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {activeOrder.addons.map((a) => (
                        <span
                          key={a}
                          className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-medium border border-blue-500/20"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-slate-500">Standard Tier Inclusions</div>
                  )}
                </div>

                {/* Free Included Perks */}
                <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Included Complimentary Assets ($150+ Value):
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>1 Full Year Free Custom Domain (.com / .pk / .net)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>1 Full Year Cloud Edge Hosting & Auto SSL</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Custom Built-in Admin Control Panel</span>
                  </div>
                </div>

                {/* Price Total */}
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-semibold">Total Estimated Value:</span>
                  <div className="text-right">
                    <div className="font-display font-black text-xl text-emerald-400">
                      {activeOrder.priceUSD || '$180'}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      PKR Equiv: {activeOrder.pricePKR || '₨50,000'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Scope Notes */}
              <div className="p-3 rounded-xl bg-slate-500/5 border border-slate-500/10 text-xs space-y-1">
                <span className="font-bold text-slate-400 uppercase text-[10px]">Project Scope Notes:</span>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[11px]">
                  {activeOrder.scopeDetails}
                </p>
              </div>

              {/* Action Buttons: Feedback & New Quote */}
              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={() => setIsFeedbackOpen(true)}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Star className="w-3.5 h-3.5 fill-cyan-400 text-cyan-400" />
                  <span>Leave Feedback for Ticket #{activeOrder.id}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-600/30 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Build Another Project Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm text-slate-400">No matching client order ticket found.</p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white"
            >
              Generate a New Project Quote
            </button>
          </div>
        )}
      </div>

      {/* Customer Feedback Modal */}
      {activeOrder && (
        <CustomerFeedbackModal
          isOpen={isFeedbackOpen}
          onClose={() => setIsFeedbackOpen(false)}
          isDark={isDark}
          onAddReview={(rev) => {
            if (onAddReview) onAddReview(rev);
          }}
          prefilledOrderId={activeOrder.id}
          prefilledClientName={activeOrder.customerName}
          prefilledProjectName={activeOrder.plan}
        />
      )}
    </div>
  );
};
