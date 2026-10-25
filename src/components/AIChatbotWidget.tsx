import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  PhoneCall, 
  Calendar, 
  Check, 
  ArrowRight, 
  RotateCcw, 
  MessageSquare, 
  Phone, 
  ExternalLink, 
  HelpCircle, 
  ChevronRight,
  ShieldCheck,
  Zap,
  Globe,
  Mail,
  Rocket
} from 'lucide-react';
import { N8N_PLANS, PLAN_TIERS, STUDIO_INFO } from '../data/studioData';
import { NavPage } from '../types';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  options?: { label: string; value: string; icon?: string }[];
  recommendation?: {
    title: string;
    pricePKR: string;
    priceUSD: string;
    badge: string;
    description: string;
    tools: string[];
    turnaround: string;
    planType: 'n8n' | 'web';
  };
}

interface AIChatbotWidgetProps {
  isDark: boolean;
  onNavigate: (page: NavPage) => void;
  onSelectPlanAndNavigate?: (planName: string, addons: string[]) => void;
}

export const AIChatbotWidget: React.FC<AIChatbotWidgetProps> = ({
  isDark,
  onNavigate,
  onSelectPlanAndNavigate
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputVal, setInputVal] = useState<string>('');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<{
    goal?: string;
    serviceType?: string;
    calendarToolNeeded?: string;
    budget?: string;
  }>({});
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initialBotMessage: Message = {
    id: 'msg-init',
    sender: 'bot',
    text: "Hi! I'm the Vayrox AI Assistant. I can help you explore our business websites, AI automations, and custom software workflows. What are you looking to build today?",
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    options: [
      { label: '📞 AI Voice Calling Agent', value: 'n8n-voice-agent' },
      { label: '💬 All Meta Apps Auto-Replier', value: 'n8n-meta-replier' },
      { label: '✉️ AI Email Replier & Meta Poster', value: 'n8n-email-replier-poster' },
      { label: '🚀 NASA Space Intelligence Agent', value: 'n8n-nasa-agent' },
      { label: '🌐 High-Speed Custom Website', value: 'web-platform' },
      { label: '💡 Custom Business Automation', value: 'custom-idea' }
    ]
  };

  const [messages, setMessages] = useState<Message[]>([initialBotMessage]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleRestart = () => {
    setCurrentStep(0);
    setUserAnswers({});
    setMessages([
      {
        ...initialBotMessage,
        id: `msg-restart-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const addBotReply = (text: string, options?: Message['options'], recommendation?: Message['recommendation']) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-bot-${Date.now()}`,
          sender: 'bot',
          text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          options,
          recommendation
        }
      ]);
      setIsTyping(false);
    }, 550);
  };

  const handleSelectOption = (option: { label: string; value: string }) => {
    // 1. Add user message
    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: option.label,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);

    // 2. Guided questionnaire state machine
    if (currentStep === 0) {
      if (option.value === 'n8n-voice-agent') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'n8n-voice-agent' }));
        setCurrentStep(1);
        addBotReply(
          "Excellent! The Autonomous AI Voice Agent (₨25,000 / $90) answers incoming caller phone calls with natural voice dialogue. Would you like Google Calendar attached for live autonomous slot bookings?",
          [
            { label: '📅 Yes, attach Google Calendar for live bookings', value: 'calendar-yes' },
            { label: '💬 Both Google Calendar + Instant WhatsApp Alert', value: 'calendar-whatsapp-both' },
            { label: '🎙️ Just answer FAQs & save call audio transcripts', value: 'faq-only' }
          ]
        );
      } else if (option.value === 'n8n-meta-replier') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'n8n-meta-replier' }));
        setCurrentStep(1);
        addBotReply(
          "Great choice! The All Meta Apps AI Auto-Replier ($100 / ₨30,000) answers incoming customer DMs in under 2 seconds. Which channels would you like active?",
          [
            { label: '🌐 All Meta Apps (WhatsApp, Instagram & Messenger)', value: 'meta-all' },
            { label: '🟢 WhatsApp Business Cloud API only', value: 'whatsapp-only' },
            { label: '📸 Instagram DMs & Comment Replier only', value: 'instagram-only' }
          ]
        );
      } else if (option.value === 'n8n-email-replier-poster') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'n8n-email-replier-poster' }));
        setCurrentStep(1);
        addBotReply(
          "The AI Email Analyzer & Meta Auto-Poster (₨24,000 / $85) analyzes client emails, scores intent, and drafts/sends replies, plus auto-publishes social updates to WhatsApp Status & Instagram. What is your primary priority?",
          [
            { label: '✉️ Gmail/Outlook Auto-Triage & Human Replies', value: 'email-priority' },
            { label: '📢 Auto-Poster to WhatsApp Channels & Meta', value: 'poster-priority' },
            { label: '⚡ Both Dual-Power Automations', value: 'both-priority' }
          ]
        );
      } else if (option.value === 'n8n-nasa-agent') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'n8n-nasa-agent' }));
        setCurrentStep(1);
        addBotReply(
          "The NASA Space Intelligence Agent (₨28,000 / $98) provides a custom React chat UI connected to NASA Open APIs (APOD daily cosmic imagery, Mars Rover photos, NeoWs asteroids & Exoplanets). Where will you deploy it?",
          [
            { label: '🚀 Embedded on our platform / website', value: 'embed-nasa' },
            { label: '📱 Standalone Space Science & Education App', value: 'standalone-nasa' },
            { label: '🔬 Research / Creator Interactive Tool', value: 'creator-nasa' }
          ]
        );
      } else if (option.value === 'custom-idea') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'custom-idea' }));
        setCurrentStep(1);
        addBotReply(
          "Huzaif & Muhammad engineer 100% custom n8n workflows and AI tools. Custom project quotes range up to a maximum of ₨50,000 ($180). What is the core function of your custom idea?",
          [
            { label: '📊 Custom CRM / ERP Database Bridge', value: 'crm-bridge' },
            { label: '🤖 Custom AI Knowledge / Scraper Bot', value: 'ai-scraper' },
            { label: '💬 Talk directly to Huzaif & Muhammad', value: 'whatsapp-direct' }
          ]
        );
      } else if (option.value === 'web-platform') {
        setUserAnswers((prev) => ({ ...prev, serviceType: 'web-platform' }));
        setCurrentStep(1);
        addBotReply(
          "All Vayrox web builds include 1 Year Free High-Speed Cloud Edge Hosting & SSL Certificate. What scale of website do you need?",
          [
            { label: '🚀 Starter Business Site (₨20,000)', value: 'starter-web' },
            { label: '✨ 3D WebGL Graphics & Admin Panel (₨35,000)', value: '3d-web' },
            { label: '💼 Business Suite + Automations (₨50,000)', value: 'plus-web' },
            { label: '🏢 Bespoke Web Application / Portal (₨75,000+)', value: 'pro-web' }
          ]
        );
      } else {
        addBotReply(
          "Feel free to ask any question below! You can ask about our ₨25k AI Voice Calling Agent, $100 Meta Auto-Replier, NASA Space Explorer, web plans, or custom automation quotes up to ₨50k."
        );
      }
    } else if (currentStep === 1) {
      if (option.value === 'whatsapp-direct') {
        window.open('https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20want%20to%20discuss%20a%20custom%20AI%20/%20n8n%20automation%20workflow.', '_blank');
        return;
      }
      setUserAnswers((prev) => ({ ...prev, goal: option.value }));
      setCurrentStep(2);
      addBotReply(
        "Got it! What is your ideal launch timeline?",
        [
          { label: '⚡ Urgent (Launch in 3–5 Days)', value: 'urgent' },
          { label: '📅 In the next 1–2 weeks', value: 'standard-time' },
          { label: '💡 Exploring options for this month', value: 'exploring' }
        ]
      );
    } else if (currentStep === 2) {
      setUserAnswers((prev) => ({ ...prev, budget: option.value }));
      setCurrentStep(3);

      const sType = userAnswers.serviceType;
      if (sType === 'n8n-voice-agent') {
        const plan = N8N_PLANS[0];
        addBotReply(
          "Based on your requirements, here is your tailored AI Voice Calling Agent package:",
          undefined,
          {
            title: plan.name,
            pricePKR: plan.pricePKR,
            priceUSD: plan.priceUSD,
            badge: plan.badge || 'Most Popular',
            description: plan.description,
            tools: plan.toolsAttached,
            turnaround: plan.turnaround,
            planType: 'n8n'
          }
        );
      } else if (sType === 'n8n-meta-replier') {
        const plan = N8N_PLANS[1];
        addBotReply(
          "Here is your All Meta Apps Auto-Replier package recommendation ($100 / ₨30,000):",
          undefined,
          {
            title: plan.name,
            pricePKR: plan.pricePKR,
            priceUSD: plan.priceUSD,
            badge: plan.badge || 'Meta Certified',
            description: plan.description,
            tools: plan.toolsAttached,
            turnaround: plan.turnaround,
            planType: 'n8n'
          }
        );
      } else if (sType === 'n8n-email-replier-poster') {
        const plan = N8N_PLANS[2];
        addBotReply(
          "Here is your AI Email Analyzer & Meta Auto-Poster recommendation (₨24,000 / $85):",
          undefined,
          {
            title: plan.name,
            pricePKR: plan.pricePKR,
            priceUSD: plan.priceUSD,
            badge: plan.badge || 'High ROI',
            description: plan.description,
            tools: plan.toolsAttached,
            turnaround: plan.turnaround,
            planType: 'n8n'
          }
        );
      } else if (sType === 'n8n-nasa-agent') {
        const plan = N8N_PLANS[3];
        addBotReply(
          "Here is your NASA Space Intelligence Agent & Explorer recommendation (₨28,000 / $98):",
          undefined,
          {
            title: plan.name,
            pricePKR: plan.pricePKR,
            priceUSD: plan.priceUSD,
            badge: plan.badge || 'NASA Open API',
            description: plan.description,
            tools: plan.toolsAttached,
            turnaround: plan.turnaround,
            planType: 'n8n'
          }
        );
      } else if (sType === 'custom-idea') {
        addBotReply(
          "Here is your custom automation scoping plan with Huzaif & Muhammad (Max ₨50,000):",
          undefined,
          {
            title: 'Custom n8n Workflow & Bespoke AI Engineering',
            pricePKR: '₨30k–₨50,000 (Max)',
            priceUSD: '$100–$180 (Max)',
            badge: 'Bespoke Engineering',
            description: 'Custom-built n8n pipeline tailored to your exact database, API, scraper, or AI agent needs with zero recurring fees.',
            tools: ['Custom n8n Workflow JSON', 'API & Webhook Integration', 'Google Sheets / SQL Sync', 'WhatsApp Alert Bot', 'Developer Support'],
            turnaround: '4–7 Days',
            planType: 'n8n'
          }
        );
      } else {
        const plan = PLAN_TIERS[2]; // Plus
        addBotReply(
          "Here is your tailored web application & admin dashboard recommendation:",
          undefined,
          {
            title: plan.name,
            pricePKR: plan.pricePKR || '₨50,000',
            priceUSD: plan.priceUSD || '$180',
            badge: plan.badge || 'Best Value',
            description: `${plan.description} Includes 1 full year free high-speed cloud hosting and SSL security.`,
            tools: ['Custom React & Tailwind', 'Admin Panel Inbox', 'WhatsApp Instant Alert', 'Google Sheets CRM Sync', '1-Yr Free Cloud Hosting'],
            turnaround: plan.turnaround,
            planType: 'web'
          }
        );
      }
    }
  };

  const handleSendCustomMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    setInputVal('');

    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);

    const lower = userText.toLowerCase();

    // Contextual keyword analysis
    if (lower.includes('call') || lower.includes('voice') || lower.includes('phone') || lower.includes('25') || lower.includes('25k')) {
      const plan = N8N_PLANS[0];
      addBotReply(
        "Our ₨25,000 ($90) AI Voice Calling Agent answers your customer phone calls automatically 24/7. It attaches live Google Calendar tools to check open slots and schedule meetings, and sends instant WhatsApp confirmations.",
        [
          { label: '🚀 Deploy Voice Calling Agent (₨25k)', value: 'n8n-voice-agent' },
          { label: '📞 Speak with Huzaif & Muhammad', value: 'whatsapp-direct' }
        ],
        {
          title: plan.name,
          pricePKR: plan.pricePKR,
          priceUSD: plan.priceUSD,
          badge: 'Most Popular AI Agent',
          description: plan.description,
          tools: plan.toolsAttached,
          turnaround: plan.turnaround,
          planType: 'n8n'
        }
      );
    } else if (lower.includes('meta') || lower.includes('replier') || lower.includes('instagram') || lower.includes('whatsapp') || lower.includes('100') || lower.includes('30k')) {
      const plan = N8N_PLANS[1];
      addBotReply(
        "Our All Meta Apps Auto-Replier ($100 / ₨30,000) handles WhatsApp, Instagram DMs, and Facebook Messenger in under 2 seconds. You can choose all Meta apps or a single dedicated channel (like WhatsApp only).",
        [
          { label: '💬 Choose Meta Auto-Replier ($100 / ₨30k)', value: 'n8n-meta-replier' },
          { label: '📞 Chat on WhatsApp', value: 'whatsapp-direct' }
        ],
        {
          title: plan.name,
          pricePKR: plan.pricePKR,
          priceUSD: plan.priceUSD,
          badge: 'Meta Certified 💬',
          description: plan.description,
          tools: plan.toolsAttached,
          turnaround: plan.turnaround,
          planType: 'n8n'
        }
      );
    } else if (lower.includes('email') || lower.includes('poster') || lower.includes('draft') || lower.includes('24k')) {
      const plan = N8N_PLANS[2];
      addBotReply(
        "Our AI Email Analyzer, Smart Auto-Replier & Meta Poster (₨24,000 / $85) evaluates customer emails for intent & urgency, drafts human-grade replies, and automatically publishes formatted updates to WhatsApp Status & Instagram.",
        [
          { label: '✉️ Choose Email Replier & Poster (₨24k)', value: 'n8n-email-replier-poster' },
          { label: '📞 Contact Huzaif & Muhammad', value: 'whatsapp-direct' }
        ],
        {
          title: plan.name,
          pricePKR: plan.pricePKR,
          priceUSD: plan.priceUSD,
          badge: 'High ROI ✉️',
          description: plan.description,
          tools: plan.toolsAttached,
          turnaround: plan.turnaround,
          planType: 'n8n'
        }
      );
    } else if (lower.includes('nasa') || lower.includes('space') || lower.includes('apod') || lower.includes('mars') || lower.includes('28k')) {
      const plan = N8N_PLANS[3];
      addBotReply(
        "Our NASA Space Intelligence Agent (₨28,000 / $98) gives you an interactive React chat UI connected to live NASA Open APIs (APOD cosmic pictures, Mars Rover photos, NeoWs Asteroid tracking, and James Webb exoplanet discoveries).",
        [
          { label: '🚀 Deploy NASA Space Agent (₨28k)', value: 'n8n-nasa-agent' },
          { label: '📞 Contact Developers', value: 'whatsapp-direct' }
        ],
        {
          title: plan.name,
          pricePKR: plan.pricePKR,
          priceUSD: plan.priceUSD,
          badge: 'NASA Open API 🚀',
          description: plan.description,
          tools: plan.toolsAttached,
          turnaround: plan.turnaround,
          planType: 'n8n'
        }
      );
    } else if (lower.includes('custom') || lower.includes('other') || lower.includes('50k') || lower.includes('wish') || lower.includes('idea')) {
      addBotReply(
        "If you have a unique automation idea outside our ready 4 plans, Huzaif & Muhammad can build any custom n8n workflow or AI agent for you. Our custom quotes are strictly capped at a maximum of ₨50,000 ($180)!",
        [
          { label: '💬 Send Custom Idea on WhatsApp', value: 'whatsapp-direct' },
          { label: '💡 Scope Custom Idea', value: 'custom-idea' }
        ]
      );
    } else if (lower.includes('calendar') || lower.includes('booking') || lower.includes('schedule')) {
      addBotReply(
        "Yes! We attach Google Calendar API directly to the n8n voice and chat agents. When a client inquires, the AI queries your calendar in real-time, finds available slots, reserves the meeting with a Google Meet link, and sends WhatsApp confirmation."
      );
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('pkr')) {
      addBotReply(
        "Here are our 4 n8n Automations & Web plans:\n• 📞 AI Voice Calling & Calendar Agent: ₨25,000 ($90)\n• 💬 All Meta Apps Auto-Replier: ₨30,000 ($100)\n• ✉️ AI Email Replier & Meta Auto-Poster: ₨24,000 ($85)\n• 🚀 NASA Space Intelligence Agent: ₨28,000 ($98)\n• 💡 Custom Workflow Idea: Capped at Max ₨50,000 ($180)\n• 🌐 Web Applications: ₨20k to ₨50k (Includes 1-Yr Free Cloud Hosting & SSL).",
        [
          { label: '📋 View All Plans', value: 'view-plans' },
          { label: '📞 WhatsApp Developers', value: 'whatsapp-direct' }
        ]
      );
    } else if (lower.includes('huzaif') || lower.includes('muhammad') || lower.includes('team') || lower.includes('who')) {
      addBotReply(
        "Vayrox is founded and run by Huzaif & Muhammad. Huzaif specializes in backend architecture, n8n automations, custom admin panels, and databases. Muhammad specializes in frontend UI, 3D graphics, and cloud deployments. You work directly with them with zero agency overhead!"
      );
    } else {
      addBotReply(
        "Thanks for reaching out! We can build any custom web app or n8n AI automation workflow. Would you like to check our 4 n8n plans, explore custom ideas (max ₨50k), or speak directly with Huzaif & Muhammad on WhatsApp?",
        [
          { label: '📞 AI Voice & Calling Agent (₨25k)', value: 'n8n-voice-agent' },
          { label: '💬 All Meta Apps Auto-Replier ($100 / ₨30k)', value: 'n8n-meta-replier' },
          { label: '✉️ AI Email Replier & Poster (₨24k)', value: 'n8n-email-replier-poster' },
          { label: '🚀 NASA Space Agent (₨28k)', value: 'n8n-nasa-agent' },
          { label: '💬 Chat on WhatsApp', value: 'whatsapp-direct' }
        ]
      );
    }
  };

  const handleRecommendationAction = (rec: NonNullable<Message['recommendation']>) => {
    if (onSelectPlanAndNavigate) {
      onSelectPlanAndNavigate(`${rec.title} (${rec.pricePKR})`, ['n8n-automation']);
      setIsOpen(false);
    } else {
      const text = encodeURIComponent(`Hello Huzaif & Muhammad, I used your AI Assistant and I want to deploy: "${rec.title}" (${rec.pricePKR} / ${rec.priceUSD}).`);
      window.open(`https://wa.me/923278280873?text=${text}`, '_blank');
    }
  };

  return (
    <>
      {/* Floating Launcher Button (F6: 'Ask our AI assistant', routes to WhatsApp until AI backend exists) */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
        {!isOpen && (
          <button
            type="button"
            onClick={() => {
              // F6: Until AI backend exists, clicking it opens WhatsApp chat
              const prefilled = encodeURIComponent("Hi Vayrox, I'd like to ask your AI assistant / team about building a website or automation.");
              window.open(`https://wa.me/923278280873?text=${prefilled}`, '_blank');
            }}
            className="group relative flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#20201D] text-[#F4F0E8] shadow-2xl border border-[rgba(244,240,232,0.18)] hover:border-[#C47748] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            aria-label="Ask our AI assistant on WhatsApp"
          >
            {/* Ambient Pulse Ring */}
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C47748] opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#C47748] border-2 border-[#171715]" />
            </span>

            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#C47748]/15 border border-[#C47748]/30 flex items-center justify-center text-[#C47748]">
              <Bot className="w-4 h-4 text-[#C47748]" />
            </div>

            <div className="text-left pr-1">
              <div className="text-[11px] sm:text-xs font-semibold text-[#F4F0E8] flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#C47748]" />
                Ask our AI assistant
              </div>
            </div>
          </button>
        )}
      </div>

      {/* Chat Window Modal / Drawer */}
      {isOpen && (
        <div className="fixed bottom-5 right-5 z-50 w-[95vw] sm:w-[420px] h-[580px] max-h-[85vh] flex flex-col rounded-3xl shadow-2xl border overflow-hidden backdrop-blur-xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-5 bg-slate-900/95 border-slate-700 text-slate-100">
          {/* Header */}
          <div className="px-5 py-4 bg-gradient-to-r from-indigo-900/90 via-slate-900 to-blue-900/90 border-b border-slate-700/80 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-indigo-600/30 border border-indigo-400/40 text-indigo-400 flex items-center justify-center shadow-inner">
                  <Bot className="w-6 h-6 text-indigo-300" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
              </div>

              <div>
                <h3 className="font-display font-extrabold text-sm text-white flex items-center gap-1.5">
                  Vayrox AI Assistant
                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    Live
                  </span>
                </h3>
                <p className="text-[11px] text-slate-400">
                  Questions &amp; Recommends Best n8n / Web Plan
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleRestart}
                title="Restart conversation"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} space-y-2`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-line ${
                      isBot
                        ? 'bg-slate-800/90 border border-slate-700/70 text-slate-200 rounded-tl-none shadow-sm'
                        : 'bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-600/30'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Recommendation Card */}
                  {msg.recommendation && (
                    <div className="w-full rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-blue-950/80 p-4 space-y-3 shadow-xl mt-2 animate-in fade-in">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                          {msg.recommendation.badge}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Turnaround: {msg.recommendation.turnaround}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-display font-extrabold text-sm text-white">
                          {msg.recommendation.title}
                        </h4>
                        <div className="flex items-baseline gap-2 mt-1">
                          <span className="font-display font-black text-xl text-indigo-400">
                            {msg.recommendation.pricePKR}
                          </span>
                          <span className="text-[11px] text-slate-400 font-semibold">
                            {msg.recommendation.priceUSD}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-3">
                        {msg.recommendation.description}
                      </p>

                      <div className="space-y-1 pt-1 border-t border-slate-800">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Attached Production Tools:
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {msg.recommendation.tools.slice(0, 4).map((t, idx) => (
                            <span
                              key={`rec-tool-${t}-${idx}`}
                              className="px-2 py-0.5 rounded-md bg-slate-800/80 border border-slate-700 text-[10px] text-slate-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRecommendationAction(msg.recommendation!)}
                        className="w-full py-2.5 px-4 rounded-xl font-display font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Select Plan &amp; Request Build</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* Interactive Quick-Response Buttons */}
                  {msg.options && msg.options.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1 max-w-[95%]">
                      {msg.options.map((opt, optIdx) => (
                        <button
                          key={`${msg.id}-opt-${opt.value}-${optIdx}`}
                          type="button"
                          onClick={() => {
                            if (opt.value === 'view-plans') {
                              onNavigate('services');
                              setIsOpen(false);
                            } else if (opt.value === 'whatsapp-direct') {
                              window.open('https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20have%20a%20question%20regarding%20your%20n8n%20AI%20Voice%20/%20Web%20services.', '_blank');
                            } else {
                              handleSelectOption(opt);
                            }
                          }}
                          className="px-3 py-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white text-indigo-300 text-[11px] font-medium transition-all text-left cursor-pointer flex items-center gap-1.5 shadow-sm"
                        >
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[9px] text-slate-500 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs p-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]" />
                <span className="text-[11px] font-medium text-slate-400">Vayrox AI is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Footer Links */}
          <div className="px-4 py-2 bg-slate-950/60 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onNavigate('services');
                  setIsOpen(false);
                }}
                className="hover:text-indigo-400 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Zap className="w-3 h-3 text-indigo-400" /> 4 n8n Plans
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  setIsOpen(false);
                }}
                className="hover:text-indigo-400 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Globe className="w-3 h-3 text-indigo-400" /> Custom Scope
              </button>
            </div>
            <a
              href="https://wa.me/923278280873"
              target="_blank"
              rel="noreferrer"
              className="text-emerald-400 hover:underline flex items-center gap-1 font-bold"
            >
              <MessageSquare className="w-3 h-3" /> WhatsApp
            </a>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSendCustomMessage}
            className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Ask about ₨25k bot, Meta replier, NASA agent, or custom ideas..."
              className="flex-1 bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-all"
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-all cursor-pointer shrink-0"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
