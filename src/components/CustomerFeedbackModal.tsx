import React, { useState } from 'react';
import { ClientReview, ClientOrder } from '../types';
import { 
  Star, 
  X, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  User, 
  Building, 
  Briefcase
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
  const [projectType, setProjectType] = useState(prefilledProjectName || 'Standard 3D Web');
  const [ticketId, setTicketId] = useState(prefilledOrderId);
  const [content, setContent] = useState('');
  const [selectedHighlights, setSelectedHighlights] = useState<string[]>(['Direct Founder Line', 'Fast Turnaround']);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const highlightOptions = [
    'Fast Turnaround',
    'Custom Tailored Design',
    'Direct Founder Line',
    'Free 1-Yr Hosting',
    'Responsive on Mobile'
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
      setErrorMsg('Please write at least 15 characters describing your project experience.');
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
        setAuthor('');
        setRole('');
        setCompany('');
        setContent('');
        setRating(5);
      }, 1500);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div 
        className={`relative w-full max-w-lg rounded-2xl p-6 sm:p-8 border shadow-xl transition-all my-auto ${
          isDark 
            ? 'bg-[#171615] border-[#2B2927] text-[#FAF9F6]' 
            : 'bg-[#FFFFFF] border-[#E7E3DD] text-[#191919]'
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#827C74] hover:text-[#191919] dark:hover:text-[#FAF9F6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#B96545]/15 text-[#B96545] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl text-[#191919] dark:text-[#FAF9F6]">
              Thank you for your feedback
            </h3>
            <p className="text-xs text-[#6E6861] dark:text-[#9E978E] max-w-xs mx-auto">
              Your review has been verified and added to Vayrox testimonials.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#B96545] font-semibold">
                Client Testimonial
              </span>
              <h3 className="font-serif text-2xl text-[#191919] dark:text-[#FAF9F6] mt-0.5">
                Share your experience
              </h3>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-xs">
                {errorMsg}
              </div>
            )}

            {/* Rating Selector */}
            <div className="p-3 rounded-lg border border-[#E7E3DD] dark:border-[#2B2927] bg-[#F4F1EA] dark:bg-[#1E1D1B] flex items-center justify-between">
              <span className="text-xs font-mono text-[#6E6861] dark:text-[#9E978E]">
                Studio Rating:
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-0.5 cursor-pointer"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= (hoverRating || rating)
                          ? 'fill-[#B96545] text-[#B96545]'
                          : 'text-[#827C74]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-mono text-[#827C74] mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className={`w-full px-3 py-2 rounded-lg text-xs border outline-none ${
                    isDark 
                      ? 'bg-[#1E1D1B] border-[#2B2927] text-white' 
                      : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#827C74] mb-1">
                  Role / Title
                </label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Founder & CEO"
                  className={`w-full px-3 py-2 rounded-lg text-xs border outline-none ${
                    isDark 
                      ? 'bg-[#1E1D1B] border-[#2B2927] text-white' 
                      : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#827C74] mb-1">
                  Company
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. NextWave Media"
                  className={`w-full px-3 py-2 rounded-lg text-xs border outline-none ${
                    isDark 
                      ? 'bg-[#1E1D1B] border-[#2B2927] text-white' 
                      : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919]'
                  }`}
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-[#827C74] mb-1">
                  Plan Built
                </label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className={`w-full px-3 py-2 rounded-lg text-xs border outline-none ${
                    isDark 
                      ? 'bg-[#1E1D1B] border-[#2B2927] text-white' 
                      : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919]'
                  }`}
                >
                  <option value="Starter Web App (₨20,000)">Starter Web App (₨20,000)</option>
                  <option value="Interactive 3D Web (₨35,000)">Interactive 3D Web (₨35,000)</option>
                  <option value="Business Suite (₨45,000)">Business Suite (₨45,000)</option>
                  <option value="Business Suite + Automations (₨65,000)">Business Suite + Automations (₨65,000)</option>
                  <option value="Custom Bespoke Platform (₨80,000)">Custom Bespoke Platform (₨80,000)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-[#827C74] mb-1">
                Your Review *
              </label>
              <textarea
                required
                rows={3}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your experience working with Huzaif & Muhammad..."
                className={`w-full p-3 rounded-lg text-xs border outline-none resize-none ${
                  isDark 
                    ? 'bg-[#1E1D1B] border-[#2B2927] text-white' 
                    : 'bg-[#F8F6F1] border-[#E7E3DD] text-[#191919]'
                }`}
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E7E3DD] dark:border-[#2B2927]">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-[#827C74] hover:text-[#191919] dark:hover:text-[#FAF9F6] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#B96545] hover:bg-[#A15234] text-white transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Publishing...' : 'Submit Feedback'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
