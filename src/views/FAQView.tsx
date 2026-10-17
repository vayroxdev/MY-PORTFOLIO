import React, { useState, useEffect } from 'react';
import { NavPage } from '../types';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Search, ChevronDown, ChevronUp, MessageSquare, ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface FAQViewProps {
  onNavigate: (page: NavPage) => void;
}

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
  updatedAt: string;
}

export const FAQView: React.FC<FAQViewProps> = ({ onNavigate }) => {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/faqs')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setFaqs(data);
          if (data.length > 0) setOpenId(data[0].id);
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const categories = ['All', ...Array.from(new Set(faqs.map(f => f.category)))];

  const filteredFaqs = faqs.filter(f => {
    const matchesCat = selectedCategory === 'All' || f.category === selectedCategory;
    const matchesQuery = !search.trim() || 
      f.question.toLowerCase().includes(search.toLowerCase()) || 
      f.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="w-full pb-20 bg-[#171715] text-[#F4F0E8] min-h-screen">
      <Breadcrumbs
        items={[{ name: 'FAQ', page: 'faq' as any }]}
        onNavigate={onNavigate}
        isDark={true}
      />

      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-10">
        {/* Header */}
        <div className="max-w-3xl space-y-4 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide border border-[rgba(196,119,72,0.3)] bg-[#20201D] text-[#C47748]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
            <span>Studio Answers &bull; Knowledge Base</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-[#F4F0E8] tracking-tight leading-tight">
            Frequently asked questions.
          </h1>

          <p className="text-sm sm:text-base text-[#AAA69F] leading-relaxed max-w-2xl font-normal">
            Everything you need to know about our web packages, 1-year free cloud hosting, direct communication, and our project delivery process.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#AAA69F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-xs font-mono border border-[rgba(244,240,232,0.12)] bg-[#20201D] text-[#F4F0E8] placeholder-[#AAA69F] outline-none transition-all focus:border-[#C47748]"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#C47748] text-[#F4F0E8]'
                    : 'bg-[#20201D] text-[#AAA69F] hover:text-[#F4F0E8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {loading ? (
            <div className="py-12 text-center text-xs font-mono text-[#AAA69F]">Loading...</div>
          ) : filteredFaqs.length === 0 ? (
            <div className="py-12 text-center text-xs font-mono text-[#AAA69F]">No questions found.</div>
          ) : (
            filteredFaqs.map((faq, i) => (
              <div key={`${faq.id}-${i}`} className="border border-[rgba(244,240,232,0.12)] rounded-lg overflow-hidden bg-[#20201D]">
                <button
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left text-sm font-medium text-[#F4F0E8]"
                >
                  {faq.question}
                  {openId === faq.id ? <ChevronUp className="w-4 h-4 text-[#C47748]" /> : <ChevronDown className="w-4 h-4 text-[#AAA69F]" />}
                </button>
                {openId === faq.id && (
                  <div className="px-6 pb-4 text-xs sm:text-sm text-[#AAA69F] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Callout */}
        <div className="p-8 rounded-xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <h3 className="font-serif text-xl text-[#F4F0E8]">Still have questions?</h3>
            <p className="text-xs text-[#AAA69F]">Chat directly on WhatsApp.</p>
          </div>
          <a
            href={STUDIO_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-lg text-xs font-semibold bg-[#C47748] text-[#F4F0E8] transition-all flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
