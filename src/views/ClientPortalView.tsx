import React, { useState } from 'react';
import { NavPage, ClientOrder, ClientReview } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CustomerFeedbackModal } from '../components/CustomerFeedbackModal';
import { 
  Package, 
  Search, 
  CheckCircle2, 
  FileText, 
  Printer, 
  ArrowRight, 
  Star,
  Clock
} from 'lucide-react';

interface ClientPortalViewProps {
  onNavigate: (page: NavPage) => void;
  orders: ClientOrder[];
  onAddReview?: (review: ClientReview) => void;
}

export const ClientPortalView: React.FC<ClientPortalViewProps> = ({
  onNavigate,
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
    { key: 'testing_and_hosting', label: '4. SSL & Cloud Hosting', desc: 'Configuring 1-yr cloud hosting & edge CDN' },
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
    <div className="w-full pb-20 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'Client Care & Project Ledger', page: 'portal' }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(196,119,72,0.3)] bg-[#20201D] text-[#C47748]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
            <span>Client Care &bull; Live Project Ledger</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#F4F0E8] tracking-tight leading-tight">
            Track your project build &amp; quote.
          </h1>

          <p className="text-sm sm:text-base text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            Every quote and active build receives a dedicated live ledger. Monitor development milestones, review your selected deliverables, and access direct communication with Huzaif &amp; Muhammad.
          </p>
        </div>

        {/* Search Bar */}
        <div className="p-6 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] space-y-4">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-[#AAA69F] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Order Ticket ID (e.g. VYX-ORD-9281) or Email..."
                value={searchTicket}
                onChange={(e) => setSearchTicket(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-lg text-xs font-mono border border-[rgba(244,240,232,0.12)] bg-[#171715] text-[#F4F0E8] placeholder-[#AAA69F] outline-none transition-all focus:border-[#C47748]"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all shadow-sm cursor-pointer shrink-0"
            >
              Lookup Ticket
            </button>
          </form>

          {/* Quick Order Selector Chips */}
          <div className="flex items-center gap-2 flex-wrap pt-2">
            <span className="text-[11px] font-mono text-[#AAA69F]">Sample Active Tickets:</span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.id}
                type="button"
                onClick={() => setSelectedOrderId(o.id)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                  activeOrder?.id === o.id
                    ? 'bg-[#C47748] text-[#F4F0E8] font-medium'
                    : 'bg-[#171715] text-[#AAA69F] border border-[rgba(244,240,232,0.1)] hover:text-[#F4F0E8]'
                }`}
              >
                {o.id} ({o.customerName})
              </button>
            ))}
          </div>
        </div>

        {/* Active Order Details */}
        {activeOrder ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Milestone Progress */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(244,240,232,0.1)] pb-6">
                <div>
                  <div className="text-xs font-mono text-[#C47748] uppercase tracking-wider">
                    Ticket #{activeOrder.id}
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8]">
                    {activeOrder.plan} Package Build
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono border border-[rgba(244,240,232,0.15)] bg-[#171715] text-[#AAA69F] hover:text-[#F4F0E8] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Invoice</span>
                </button>
              </div>

              {/* Steps Progress Bar */}
              <div className="space-y-6">
                <h3 className="text-xs font-mono uppercase tracking-wider text-[#AAA69F]">
                  Milestone Progress
                </h3>
                <div className="space-y-4">
                  {steps.map((step, idx) => {
                    const isPassed = idx <= activeStepIdx;
                    const isCurrent = idx === activeStepIdx;
                    return (
                      <div key={step.key} className="flex items-start gap-3.5">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono ${
                          isPassed
                            ? 'bg-[#C47748] text-white'
                            : 'bg-[#171715] text-[#AAA69F] border border-[rgba(244,240,232,0.15)]'
                        }`}>
                          {isPassed ? <CheckCircle2 className="w-3.5 h-3.5" /> : idx + 1}
                        </div>
                        <div className="space-y-0.5">
                          <div className={`text-sm font-medium ${isCurrent ? 'text-[#C47748]' : isPassed ? 'text-[#F4F0E8]' : 'text-[#AAA69F]'}`}>
                            {step.label}
                          </div>
                          <div className="text-xs text-[#AAA69F]">
                            {step.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary & Client Info */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="border-b border-[rgba(244,240,232,0.1)] pb-4">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#AAA69F] mb-3">
                    Client &amp; Contact Information
                  </h3>
                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between">
                      <span className="text-[#AAA69F]">Client Name:</span>
                      <span className="text-[#F4F0E8] font-medium">{activeOrder.customerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#AAA69F]">Email:</span>
                      <span className="text-[#F4F0E8]">{activeOrder.customerEmail}</span>
                    </div>
                    {activeOrder.customerPhone && (
                      <div className="flex justify-between">
                        <span className="text-[#AAA69F]">Phone / WhatsApp:</span>
                        <span className="text-[#F4F0E8]">{activeOrder.customerPhone}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#AAA69F]">Date Issued:</span>
                      <span className="text-[#F4F0E8]">{activeOrder.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Selected Addons */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#AAA69F]">
                    Selected Scope &amp; Add-ons
                  </h3>
                  {activeOrder.addons && activeOrder.addons.length > 0 ? (
                    <div className="space-y-1">
                      {activeOrder.addons.map((addon, idx) => (
                        <span key={idx} className="inline-block mr-1.5 mb-1.5 px-2.5 py-1 rounded text-[11px] font-mono bg-[#171715] text-[#C47748] border border-[rgba(244,240,232,0.1)]">
                          {addon}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-xs text-[#AAA69F]">Standard Tier Scope</div>
                  )}
                </div>

                {/* Complimentary Perks */}
                <div className="p-3 rounded-lg bg-[#171715] border border-[rgba(244,240,232,0.1)] space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#C47748] block font-semibold">
                    Included Complimentary:
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#AAA69F]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C47748] shrink-0" />
                    <span>1 Full Year Cloud Edge Hosting &amp; SSL</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#AAA69F]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C47748] shrink-0" />
                    <span>Custom Built-in Admin Control Panel</span>
                  </div>
                </div>

                {/* Price Total */}
                <div className="pt-2 flex items-center justify-between border-t border-[rgba(244,240,232,0.1)] pt-4">
                  <span className="text-xs text-[#AAA69F]">Estimated Total:</span>
                  <div className="text-right">
                    <div className="font-serif text-2xl text-[#C47748]">
                      {activeOrder.priceUSD || '$180'}
                    </div>
                    <div className="text-[10px] font-mono text-[#AAA69F]">
                      {activeOrder.pricePKR || '₨50,000'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setIsFeedbackOpen(true)}
                  className="w-full py-2.5 rounded-lg text-xs font-semibold border border-[rgba(244,240,232,0.15)] hover:border-[#C47748] text-[#F4F0E8] transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-[#171715]"
                >
                  <Star className="w-3.5 h-3.5 text-[#C47748]" />
                  <span>Leave Feedback for Ticket #{activeOrder.id}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full py-2.5 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Build Another Project Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 space-y-3">
            <p className="text-sm text-[#AAA69F]">No matching client order ticket found.</p>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#C47748] text-white"
            >
              Generate a New Project Quote
            </button>
          </div>
        )}
      </div>

      {activeOrder && (
        <CustomerFeedbackModal
          isOpen={isFeedbackOpen}
          onClose={() => setIsFeedbackOpen(false)}
          isDark={true}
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
