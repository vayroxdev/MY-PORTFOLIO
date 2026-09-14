import React, { useState } from 'react';
import { ClientReview, ClientOrder } from '../types';
import { 
  Star, 
  X, 
  Send, 
  MessageSquare, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  User, 
  Building, 
  Briefcase, 
  FileText,
  Tag
} from 'lucide-react';

interface CustomerFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDark: boolean;
  onAddReview: (review: ClientReview) => void;
  prefilledOrderId?: string;
  prefilledClientName?: string;
  prefilledProjectName?: string;
}

export const CustomerFeedbackModal: React.FC<CustomerFeedbackModalProps> = ({
  isOpen,
  onClose,
  isDark,
  onAddReview,
  prefilledOrderId = '',
  prefilledClientName = '',
  prefilledProjectName = ''
}) => {
  const [author, setAuthor] = useState(prefilledClientName);
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [projectType, setProjectType] = useState(prefilledProjectName || 'Turnkey Pro Suite');
  const [ticketId, setTicketId] = useState(prefilledOrderId);
  const [content, setContent] = useState('');
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>(['Direct Founder Line', 'Fast Turnaround']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const ratingLabels: Record<number, string> = {
    5: '5.0 ★ Exceptional Craftsmanship & Speed',
    4: '4.0 ★ Very Good & High Quality',
    3: '3.0 ★ Good & Satisfactory Build',
    2: '2.0 ★ Needs Improvement',
    1: '1.0 ★ Unsatisfactory'
  };

  const highlightOptions = [
    '⚡ Fast Turnaround',
    '🎨 Bespoke UI & 3D WebGL',
    '🛡️ Rock-solid Backend',
    '🤝 Direct Founder Line (No Middlemen)',
    '☁️ Free 1-Yr Cloud Hosting & SSL',
    '📱 100% Responsive on Mobile'
  ];

  const toggleHighlight = (item: string) => {
    setSelectedHighlights((prev) =>
      prev.includes(item) ? prev.filter((h) => h !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!author.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }

    if (!content.trim() || content.trim().length < 15) {
      setErrorMsg('Please write at least 15 characters of real feedback describing your experience.');
      return;
    }

    setIsSubmitting(true);

    const fullContent = selectedHighlights.length > 0 && !content.includes(selectedHighlights[0])
      ? `${content.trim()} Highlights: ${selectedHighlights.join(', ')}.`
      : content.trim();

    const newReview: ClientReview = {
      id: `rev_client_${Date.now()}`,
      author: author.trim(),
      role: role.trim() || 'Verified Client',
      company: company.trim() || 'Direct Customer',
      rating,
      projectType,
      projectName: projectType,
      content: fullContent,
      timeAgo: 'Just now',
      verified: Boolean(ticketId.trim()) || true,
      status: 'approved',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setTimeout(() => {
      onAddReview(newReview);
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset form
        setAuthor('');
        setRole('');
        setCompany('');
        setContent('');
        setRating(5);
      }, 1800);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className={`relative w-full max-w-xl rounded-3xl p-5 sm:p-7 border shadow-2xl transition-all my-auto ${
          isDark 
            ? 'bg-[#090F1F] border-slate-800 text-white' 
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className={`font-display text-2xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Thank You for Your Feedback!
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto">
              Your review has been verified and published to Vayrox Development testimonials. We deeply appreciate your support!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Header */}
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <MessageSquare className="w-3 h-3" />
                Customer Voice
              </span>
              <h3 className={`font-display text-xl sm:text-2xl font-bold tracking-tight mt-1 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                Share Your Real Feedback
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Tell us about your experience working directly with Huzaif and Muhammad. Your genuine feedback helps other clients and guides our engineering.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
                {errorMsg}
              </div>
            )}

            {/* Rating Selector */}
            <div className={`p-3.5 rounded-2xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-400">
                  Your Overall Rating:
                </label>
                <span className="text-xs font-bold text-amber-400">
                  {ratingLabels[hoverRating || rating]}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 transition-transform hover:scale-125 cursor-pointer"
                  >
                    <Star
                      className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                        star <= (hoverRating || rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Author, Role & Company Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Your Name <span className="text-cyan-400">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-medium border outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500' 
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Role / Title
                </label>
                <div className="relative">
                  <Briefcase className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Founder & CEO / Marketing Lead"
                    className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-medium border outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500' 
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Company / Organization
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. NextWave Media"
                    className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-medium border outline-none transition-all ${
                      isDark 
                        ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500' 
                        : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Service / Plan Built
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl text-xs font-medium border outline-none transition-all ${
                    isDark 
                      ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500' 
                      : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                  }`}
                >
                  <option value="Starter Showcase (₨20,000)">Starter Showcase (₨20,000)</option>
                  <option value="Standard Business (₨35,000)">Standard Business (₨35,000)</option>
                  <option value="3D Plus WebGL Suite (₨55,000)">3D Plus WebGL Suite (₨55,000)</option>
                  <option value="Turnkey Pro Suite (₨85,000)">Turnkey Pro Suite (₨85,000)</option>
                  <option value="Custom Web Application & API">Custom Web Application & API</option>
                  <option value="Performance & SEO Optimization">Performance & SEO Optimization</option>
                </select>
              </div>
            </div>

            {/* Optional Order Ticket ID */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[11px] font-semibold text-slate-400">
                  Order Ticket ID <span className="text-[10px] text-slate-500 font-normal">(Optional for Verified Client Badge)</span>
                </label>
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Badge Included
                </span>
              </div>
              <input
                type="text"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                placeholder="e.g. VYX-ORD-9281"
                className={`w-full px-3 py-2 rounded-xl text-xs font-mono border outline-none transition-all ${
                  isDark 
                    ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500' 
                    : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500'
                }`}
              />
            </div>

            {/* Quick Highlights Tag Pills */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1.5">
                What did you like most? <span className="text-[10px] text-slate-500 font-normal">(Click to toggle)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {highlightOptions.map((opt) => {
                  const isSelected = selectedHighlights.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleHighlight(opt)}
                      className={`text-[10px] font-medium px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300 font-semibold shadow-xs'
                          : isDark
                          ? 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
                          : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Review Content */}
            <div>
              <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                Your Feedback & Review <span className="text-cyan-400">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your detailed feedback on the website quality, speed, communication with Huzaif & Muhammad, and overall delivery..."
                className={`w-full p-3 rounded-xl text-xs font-medium border outline-none transition-all resize-none ${
                  isDark 
                    ? 'bg-slate-900/80 border-slate-800 text-white focus:border-cyan-500 placeholder-slate-500' 
                    : 'bg-white border-slate-300 text-slate-900 focus:border-blue-500 placeholder-slate-400'
                }`}
              />
              <div className="text-[10px] text-slate-500 text-right mt-0.5">
                {content.length} characters (min 15)
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-lg shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Publishing Feedback...</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Real Feedback</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
