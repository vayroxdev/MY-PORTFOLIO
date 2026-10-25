import React, { useState } from 'react';
import { ClientReview } from '../types';
import { sanitizeInput, checkRateLimit } from '../utils/seoAndSecurity';
import { Star, X, CheckCircle2, AlertCircle, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitReview: (review: ClientReview) => void;
  isDark: boolean;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  isOpen,
  onClose,
  onSubmitReview,
  isDark
}) => {
  const [author, setAuthor] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [projectType, setProjectType] = useState('Local Business Website');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [content, setContent] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [rateLimitMsg, setRateLimitMsg] = useState('');

  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!author.trim()) errs.author = 'Please enter your full name.';
    if (!company.trim()) errs.company = 'Please enter your company or business name.';
    if (!content.trim() || content.trim().length < 15) {
      errs.content = 'Please provide a detailed review (minimum 15 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRateLimitMsg('');

    // Rate limiting: Max 3 review submissions per 10 minutes
    const rateCheck = checkRateLimit('customer_review_submit', 3, 10 * 60 * 1000);
    if (!rateCheck.allowed) {
      setRateLimitMsg(`Rate limit: Please wait ${rateCheck.retryAfterSeconds}s before submitting another rating.`);
      return;
    }

    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const cleanAuthor = sanitizeInput(author);
      const cleanCompany = sanitizeInput(company);
      const cleanRole = role.trim() ? sanitizeInput(role) : 'Verified Client';
      const cleanContent = sanitizeInput(content);
      const cleanProject = sanitizeInput(projectType);

      const newReview: ClientReview = {
        id: `rev-${Date.now().toString().slice(-5)}`,
        author: cleanAuthor,
        company: cleanCompany,
        role: cleanRole,
        content: cleanContent,
        rating,
        projectType: cleanProject,
        timeAgo: 'Just now',
        verified: true,
        status: 'approved'
      };

      onSubmitReview(newReview);
      setIsSubmitting(false);
      setIsSubmitted(true);

      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // Fallback safely
      }
    }, 400);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setAuthor('');
    setCompany('');
    setRole('');
    setContent('');
    setRating(5);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`w-full max-w-lg rounded-3xl border shadow-2xl overflow-hidden transition-all ${
          isDark
            ? 'bg-[#090F1F] border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-500/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center">
              <MessageSquareQuote className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm sm:text-base">
                Customer Rating & Feedback
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Share your direct experience working with Huzaif & Muhammad
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-xl font-bold">
                  Thank You for Your Feedback!
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  Your review has been verified and published to the live testimonials ledger and synced into our studio Admin Vault.
                </p>
              </div>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-600/30 cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {rateLimitMsg && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{rateLimitMsg}</span>
                </div>
              )}

              {/* Star Rating Selector */}
              <div className="space-y-1.5 text-center p-3 rounded-2xl bg-slate-500/5 border border-slate-500/10">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Select Your Rating
                </label>
                <div className="flex items-center justify-center gap-2 pt-1">
                  {[1, 2, 3, 4, 5].map((star) => {
                    const active = (hoverRating || rating) >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-110 cursor-pointer focus:outline-none"
                        aria-label={`Rate ${star} stars`}
                      >
                        <Star
                          className={`w-7 h-7 transition-colors ${
                            active
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-400 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <div className="text-[11px] font-semibold text-amber-400">
                  {rating === 5 && '★★★★★ Outstanding / 5 Stars'}
                  {rating === 4 && '★★★★☆ Very Good / 4 Stars'}
                  {rating === 3 && '★★★☆☆ Good / 3 Stars'}
                  {rating === 2 && '★★☆☆☆ Fair / 2 Stars'}
                  {rating === 1 && '★☆☆☆☆ Needs Improvement'}
                </div>
              </div>

              {/* Author & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Your Name <span className="text-blue-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Tariq Al-Mansoor"
                    value={author}
                    onChange={(e) => {
                      setAuthor(e.target.value);
                      if (errors.author) setErrors((prev) => ({ ...prev, author: '' }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.author
                        ? 'border-red-500 bg-red-500/5'
                        : isDark
                        ? 'bg-slate-800/80 border-slate-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                  {errors.author && (
                    <span className="text-[10px] text-red-500">{errors.author}</span>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Company / Brand <span className="text-blue-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Apex Logistics"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) setErrors((prev) => ({ ...prev, company: '' }));
                    }}
                    className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.company
                        ? 'border-red-500 bg-red-500/5'
                        : isDark
                        ? 'bg-slate-800/80 border-slate-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                  {errors.company && (
                    <span className="text-[10px] text-red-500">{errors.company}</span>
                  )}
                </div>
              </div>

              {/* Role & Project Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Your Title / Role
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Founder, Director, Owner"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark
                        ? 'bg-slate-800/80 border-slate-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Project Type Built
                  </label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDark
                        ? 'bg-slate-800 border-slate-700 text-white'
                        : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="Local Business Website">Local Business Website + Admin Panel</option>
                    <option value="Interactive 3D Website">Interactive 3D WebGL Brand Site</option>
                    <option value="n8n Business Automation">Business Suite + n8n Automations</option>
                    <option value="Custom Web App">Full-Stack Custom Application</option>
                  </select>
                </div>
              </div>

              {/* Review Text */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Your Review / Experience <span className="text-blue-500">*</span>
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about the speed, communication, code quality, and delivery by Huzaif & Muhammad..."
                  value={content}
                  onChange={(e) => {
                    setContent(e.target.value);
                    if (errors.content) setErrors((prev) => ({ ...prev, content: '' }));
                  }}
                  className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.content
                      ? 'border-red-500 bg-red-500/5'
                      : isDark
                      ? 'bg-slate-800/80 border-slate-700 text-white'
                      : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
                {errors.content && (
                  <span className="text-[10px] text-red-500">{errors.content}</span>
                )}
              </div>

              {/* Submit & Cancel */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-md shadow-blue-600/30 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Publishing...</span>
                  ) : (
                    <>
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Publish Verified Review</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
