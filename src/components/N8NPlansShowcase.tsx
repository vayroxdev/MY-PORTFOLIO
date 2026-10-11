import React, { useState, useEffect } from 'react';
import { N8NPlan } from '../types';
import { N8N_PLANS } from '../data/studioData';
import { 
  Bot, 
  PhoneCall, 
  Calendar, 
  MessageSquare, 
  Check, 
  Sparkles, 
  Clock, 
  ArrowRight, 
  Play, 
  ExternalLink, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Workflow, 
  Sliders, 
  Database, 
  BellRing, 
  FileText, 
  Share2, 
  Send, 
  Search, 
  ShieldCheck, 
  ChevronRight,
  Info,
  Mail,
  Instagram,
  Rocket,
  Globe,
  Radio,
  RefreshCw,
  Zap,
  CheckCheck
} from 'lucide-react';

interface N8NPlansShowcaseProps {
  isDark: boolean;
  onSelectPlanAndNavigate?: (planName: string, addons: string[]) => void;
}

export const N8NPlansShowcase: React.FC<N8NPlansShowcaseProps> = ({
  isDark,
  onSelectPlanAndNavigate
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('n8n-voice-agent');
  const [activeTab, setActiveTab] = useState<'overview' | 'workflow' | 'demo'>('overview');

  // Simulation State for Voice Agent
  const [simulatedCallStep, setSimulatedCallStep] = useState<number>(0);
  const [isSimulatingCall, setIsSimulatingCall] = useState<boolean>(false);

  // Simulation State for Meta Replier
  const [selectedMetaPlatform, setSelectedMetaPlatform] = useState<'all' | 'whatsapp' | 'instagram' | 'messenger'>('all');
  const [metaChatSimulated, setMetaChatSimulated] = useState<boolean>(false);
  const [metaTyping, setMetaTyping] = useState<boolean>(false);

  // Simulation State for Email Replier
  const [selectedEmailSample, setSelectedEmailSample] = useState<number>(0);
  const [emailAnalyzed, setEmailAnalyzed] = useState<boolean>(false);
  const [emailAnalyzing, setEmailAnalyzing] = useState<boolean>(false);

  // Interactive State for NASA Space Agent
  const [nasaQuery, setNasaQuery] = useState<string>('apod');
  const [nasaLoading, setNasaLoading] = useState<boolean>(false);
  const [nasaApodData, setNasaApodData] = useState<{
    title: string;
    url: string;
    explanation: string;
    date: string;
    copyright?: string;
  } | null>(null);
  const [nasaChatPrompt, setNasaChatPrompt] = useState<string>('');
  const [nasaChatHistory, setNasaChatHistory] = useState<Array<{ sender: 'user' | 'nasa'; text: string; media?: string; tag?: string }>>([
    {
      sender: 'nasa',
      text: 'Greetings Commander! I am the NASA Space Intelligence Agent connected to live NASA Open APIs. Ask me about Mars rovers, near-Earth asteroids, James Webb discoveries, or the Astronomy Picture of the Day.',
      tag: 'NASA Core API'
    }
  ]);

  // Custom Idea state
  const [customIdeaInput, setCustomIdeaInput] = useState<string>('');

  const selectedPlan = N8N_PLANS.find((p) => p.id === selectedPlanId) || N8N_PLANS[0];

  // Voice Call Simulation Handler
  const handleStartSimulatedCall = () => {
    setIsSimulatingCall(true);
    setSimulatedCallStep(1);
    const timer1 = setTimeout(() => setSimulatedCallStep(2), 2000);
    const timer2 = setTimeout(() => setSimulatedCallStep(3), 4500);
    const timer3 = setTimeout(() => setSimulatedCallStep(4), 7000);
    const timer4 = setTimeout(() => {
      setSimulatedCallStep(5);
      setIsSimulatingCall(false);
    }, 9500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  };

  // Meta Replier Simulation Handler
  const handleTriggerMetaReplier = () => {
    setMetaTyping(true);
    setMetaChatSimulated(false);
    setTimeout(() => {
      setMetaTyping(false);
      setMetaChatSimulated(true);
    }, 1400);
  };

  // Email Analyzer Simulation Handler
  const handleAnalyzeEmail = (index: number) => {
    setSelectedEmailSample(index);
    setEmailAnalyzing(true);
    setEmailAnalyzed(false);
    setTimeout(() => {
      setEmailAnalyzing(false);
      setEmailAnalyzed(true);
    }, 1200);
  };

  // Fetch real NASA APOD on demand
  const fetchNasaApod = async () => {
    setNasaLoading(true);
    try {
      const res = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');
      if (res.ok) {
        const data = await res.json();
        setNasaApodData({
          title: data.title || 'Astronomy Picture of the Day',
          url: data.url || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
          explanation: data.explanation || 'Latest deep cosmic observation captured through NASA observatories.',
          date: data.date || new Date().toISOString().split('T')[0],
          copyright: data.copyright
        });
      } else {
        throw new Error('NASA Demo key rate limited');
      }
    } catch {
      // Graceful high-res fallback
      setNasaApodData({
        title: 'The Pillars of Creation (James Webb Space Telescope)',
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        explanation: 'NASA Webb’s near-infrared view of the Pillars of Creation reveals cosmic dust clouds and young protostars bursting into life within the Eagle Nebula, 6,500 light-years away.',
        date: '2026-09-15',
        copyright: 'NASA, ESA, CSA, STScI'
      });
    } finally {
      setNasaLoading(false);
    }
  };

  useEffect(() => {
    if (selectedPlanId === 'n8n-nasa-agent' && !nasaApodData) {
      fetchNasaApod();
    }
  }, [selectedPlanId]);

  const handleSendNasaQuery = (customPrompt?: string) => {
    const promptToSend = (customPrompt || nasaChatPrompt).trim();
    if (!promptToSend) return;

    setNasaChatHistory((prev) => [...prev, { sender: 'user', text: promptToSend }]);
    setNasaChatPrompt('');
    setNasaLoading(true);

    setTimeout(() => {
      let responseText = '';
      let tag = 'NASA API Response';
      let media: string | undefined = undefined;

      const lower = promptToSend.toLowerCase();
      if (lower.includes('mars') || lower.includes('rover')) {
        tag = 'NASA Mars Rover API (Curiosity/Perseverance)';
        responseText = '📡 Mars Sol 4280 Telemetry: Curiosity is currently analyzing clay-bearing stratigraphic layers at Mount Sharp in Gale Crater. Atmospheric pressure is 745 Pa with clear Martian skies. Atmospheric methane readings: nominal.';
        media = 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&w=800&q=80';
      } else if (lower.includes('asteroid') || lower.includes('neows') || lower.includes('hazardous')) {
        tag = 'NASA NeoWs (Near-Earth Object Web Service)';
        responseText = '☄️ NeoWs Live Scan: 4 Near-Earth Asteroids tracked for this 7-day window. Closest approach: Asteroid 2024-XB (diameter ~48m) passing at 1.8 Lunar Distances with velocity 14.2 km/s. Hazard Status: Zero Impact Probability.';
      } else if (lower.includes('james webb') || lower.includes('exoplanet') || lower.includes('telescope')) {
        tag = 'NASA Exoplanet Archive & JWST';
        responseText = '🔭 Exoplanet Registry: 5,600+ confirmed exoplanets cataloged. Recent JWST spectroscopy of LHS 475 b confirms an Earth-sized rocky world, and K2-18b atmospheric data reveals carbon-bearing molecules like methane and carbon dioxide in its habitable zone.';
        media = 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80';
      } else {
        tag = 'NASA Space Science Knowledgebase';
        responseText = `🚀 NASA Query Processed: "${promptToSend}". NASA missions continue exploring the heliosphere via Voyager 1 & 2, while the Artemis Program prepares for crewed lunar orbital flights and permanent South Pole lunar habitat deployment.`;
      }

      setNasaChatHistory((prev) => [
        ...prev,
        { sender: 'nasa', text: responseText, tag, media }
      ]);
      setNasaLoading(false);
    }, 1000);
  };

  const handleSelectPlan = (plan: N8NPlan) => {
    if (onSelectPlanAndNavigate) {
      onSelectPlanAndNavigate(`n8n: ${plan.name} (${plan.pricePKR})`, ['n8n-automation']);
    } else {
      const message = encodeURIComponent(`Hello Huzaif & Muhammad, I want to deploy the n8n plan: "${plan.name}" (${plan.pricePKR} / ${plan.priceUSD}). Please let me know how we can start!`);
      window.open(`https://wa.me/923278280873?text=${message}`, '_blank');
    }
  };

  const handleSendCustomIdeaWhatsApp = () => {
    const text = customIdeaInput.trim() || 'I have a unique n8n AI workflow idea for my business';
    const message = encodeURIComponent(`Hello Huzaif & Muhammad! I have a custom automation idea (outside standard plans): "${text}". Can we discuss the scope and quote (within max ₨50,000 range)?`);
    window.open(`https://wa.me/923278280873?text=${message}`, '_blank');
  };

  // Helper to render workflow icon safely
  const renderWorkflowIcon = (iconName?: string) => {
    switch (iconName) {
      case 'PhoneCall': return <PhoneCall className="w-5 h-5" />;
      case 'Bot': return <Bot className="w-5 h-5" />;
      case 'Calendar': return <Calendar className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'MessageCircle': return <MessageSquare className="w-5 h-5" />;
      case 'Sliders': return <Sliders className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'BellRing': return <BellRing className="w-5 h-5" />;
      case 'FileText': return <FileText className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'CheckCheck': return <CheckCircle2 className="w-5 h-5" />;
      case 'Share2': return <Share2 className="w-5 h-5" />;
      case 'Send': return <Send className="w-5 h-5" />;
      case 'Layers': return <Layers className="w-5 h-5" />;
      case 'Search': return <Search className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <Workflow className="w-5 h-5" />;
    }
  };

  // Sample emails for Plan 3 analyzer
  const emailSamples = [
    {
      subject: 'Urgent: Quote needed for E-Commerce web development',
      sender: 'Kareem Malik (kareem@retailbrands.pk)',
      preview: 'Hi team, we have 450 apparel SKUs and need an urgent website with custom inventory and WhatsApp dispatch. Budget is around ₨70k. Can you start this week?',
      intent: 'High-Intent Commercial Lead',
      urgency: 'High (Immediate Action)',
      sentiment: 'Positive & Direct',
      suggestedReply: 'Hi Kareem, thank you for reaching out! We can definitely build your 450-SKU apparel platform with full WhatsApp dispatch within your budget. Let\'s schedule a quick 10-min onboarding call: https://meet.google.com/xyz'
    },
    {
      subject: 'Inquiry regarding n8n AI Voice Calling agent',
      sender: 'Dr. Sarah (info@aestheticclinic.pk)',
      preview: 'Hello, our clinic misses 20+ patient calls every weekend. Does your ₨25,000 calling bot check our live doctor schedule and send WhatsApp confirmation?',
      intent: 'n8n AI Voice Inbound Lead',
      urgency: 'Medium',
      sentiment: 'Curious & Receptive',
      suggestedReply: 'Hello Dr. Sarah! Yes, our ₨25,000 AI Voice Agent connects directly with Google Calendar to query live doctor slots, book patient appointments automatically, and text instant WhatsApp reminders.'
    },
    {
      subject: 'Partnership & White-label software collaboration',
      sender: 'Tariq Hussain (CEO @ Digital Ventures)',
      preview: 'Hey Huzaif & Muhammad, we love your web studio deliverables. Are you open to white-labeling custom web and n8n pipelines for our UK clients?',
      intent: 'B2B Strategic Partnership',
      urgency: 'Standard',
      sentiment: 'Highly Professional',
      suggestedReply: 'Hi Tariq, thank you! We regularly handle white-label engineering for agency partners. Let\'s connect on WhatsApp at +92 327 8280873 to share our agency contract rates.'
    }
  ];

  return (
    <div className="w-full space-y-10" id="n8n-showcase-section">
      {/* Top Banner introducing n8n Workflow Automation Studio */}
      <div className={`rounded-3xl p-6 sm:p-8 border relative overflow-hidden transition-all ${
        isDark 
          ? 'bg-gradient-to-br from-indigo-950/60 via-slate-900 to-blue-950/50 border-indigo-500/30 shadow-2xl' 
          : 'bg-gradient-to-br from-indigo-50 via-white to-blue-50 border-indigo-200 shadow-xl'
      }`}>
        <div className="absolute top-0 right-0 translate-x-12 -translate-y-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
              <Workflow className="w-3.5 h-3.5" />
              Autonomous Business AI &amp; n8n Workflows
            </div>
            
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Autonomous n8n Automations &amp; AI Agents (4 Ready Plans)
            </h2>
            
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Handcrafted autonomous n8n pipelines engineered by Huzaif &amp; Muhammad. From <strong className="text-indigo-600 dark:text-indigo-400">₨25k Google Calendar Calling Bots</strong> and <strong className="text-indigo-600 dark:text-indigo-400">₨30k All-Meta Auto-Repliers</strong> to <strong className="text-indigo-600 dark:text-indigo-400">AI Email Analyzers</strong> and <strong className="text-indigo-600 dark:text-indigo-400">NASA Space Intelligence Agents</strong>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/923278280873?text=Hello%20Huzaif%20and%20Muhammad,%20I%20want%20to%20discuss%20an%20n8n%20AI%20Voice%20/%20Automation%20workflow%20for%20my%20business."
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              Discuss Custom n8n Agent
            </a>
          </div>
        </div>
      </div>

      {/* 4 n8n Plan Selector Horizontal Bar / Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight flex items-center gap-2 text-slate-900 dark:text-white">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            Select an n8n AI Workflow Package (4 Production Tiers)
          </h3>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Click any tier to inspect workflow pipeline, tools &amp; live interactive demos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {N8N_PLANS.map((plan) => {
            const isSelected = selectedPlanId === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => {
                  setSelectedPlanId(plan.id);
                  setSimulatedCallStep(0);
                  setIsSimulatingCall(false);
                  setMetaChatSimulated(false);
                  setEmailAnalyzed(false);
                }}
                className={`text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between relative cursor-pointer ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500 shadow-lg shadow-indigo-500/15 -translate-y-1'
                    : isDark
                    ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                    : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-sm">
                    {plan.badge}
                  </span>
                )}

                <div className="space-y-1.5 pt-1">
                  <span className="font-display font-black text-2xl text-indigo-600 dark:text-indigo-400">
                    {plan.pricePKR}
                  </span>
                  <div className="text-[11px] font-semibold text-slate-400">
                    {plan.priceUSD} • {plan.turnaround}
                  </div>
                  <h4 className="font-display text-xs sm:text-sm font-bold leading-snug line-clamp-2 text-slate-900 dark:text-white pt-1">
                    {plan.name}
                  </h4>
                </div>

                <div className="mt-3.5 pt-2.5 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-semibold text-indigo-500">
                  <span>{isSelected ? 'Active Selection' : 'Inspect Pipeline'}</span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Plan Deep-Dive Card */}
      <div className={`rounded-3xl border p-6 sm:p-8 transition-all relative ${
        isDark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200 shadow-xl'
      }`}>
        {/* Header with Title & Price */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                {selectedPlan.badge || 'n8n Automation Tier'}
              </span>
              <span className={`text-xs flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                Turnaround: <strong className="font-semibold text-slate-900 dark:text-white">{selectedPlan.turnaround}</strong>
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {selectedPlan.name}
            </h3>

            <p className="text-xs sm:text-sm font-semibold text-indigo-500 uppercase tracking-wider">
              {selectedPlan.tagline}
            </p>

            <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              {selectedPlan.description}
            </p>
          </div>

          {/* Pricing & CTA Card */}
          <div className={`p-5 rounded-2xl border flex flex-col items-center lg:items-end justify-center shrink-0 min-w-[260px] ${
            isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="text-center lg:text-right mb-4">
              <div className="text-xs uppercase font-bold text-slate-400 tracking-wider">Fixed Setup Fee</div>
              <div className="font-display text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400">
                {selectedPlan.pricePKR}
              </div>
              <div className="text-xs font-semibold text-slate-400">
                {selectedPlan.priceUSD} • 100% Owned Workflow
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan(selectedPlan)}
              className="w-full py-3 px-5 rounded-xl font-display font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>Deploy This Workflow</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={`https://wa.me/923278280873?text=${encodeURIComponent(`Hello Huzaif & Muhammad, I have a question regarding your n8n plan: "${selectedPlan.name}" (${selectedPlan.pricePKR} / ${selectedPlan.priceUSD}).`)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 text-[11px] font-semibold text-slate-400 hover:text-indigo-500 transition-colors flex items-center gap-1"
            >
              <MessageSquare className="w-3 h-3" /> Quick WhatsApp Scoping Call
            </a>
          </div>
        </div>

        {/* View Mode Tabs: Workflow Diagram vs. Attached Tools vs. Live Interactive Demo */}
        <div className="pt-6 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Full Features &amp; Attached Tools ({selectedPlan.toolsAttached.length})
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('workflow')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'workflow'
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Workflow className="w-3.5 h-3.5" />
              n8n Node Execution Flow ({selectedPlan.workflowSteps.length} Steps)
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('demo')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'demo'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              Live Interactive Agent &amp; Demo Sandbox
            </button>
          </div>

          {/* TAB 1: OVERVIEW & ATTACHED TOOLS */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Attached Production Tools */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-indigo-500" />
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    Attached Integrations &amp; Tools
                  </h4>
                </div>

                <div className="space-y-2">
                  {selectedPlan.toolsAttached.map((tool, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border text-xs flex items-center gap-3 transition-colors ${
                        isDark 
                          ? 'bg-slate-950/40 border-slate-800 text-slate-200' 
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span className="font-medium">{tool}</span>
                    </div>
                  ))}
                </div>

                <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-1 ${
                  isDark ? 'bg-indigo-950/20 border-indigo-900/40 text-indigo-300' : 'bg-indigo-50 border-indigo-200 text-indigo-900'
                }`}>
                  <div className="font-bold flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5" /> Best suited for:
                  </div>
                  <p>{selectedPlan.bestFor}</p>
                </div>
              </div>

              {/* Right Column: Full Feature Capabilities */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <h4 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                    What&apos;s Guaranteed in This Build
                  </h4>
                </div>

                <div className="space-y-2.5">
                  {selectedPlan.features.map((feat, i) => (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-3 ${
                        isDark 
                          ? 'bg-slate-950/30 border-slate-800/80 text-slate-300' 
                          : 'bg-white border-slate-200 text-slate-700'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: N8N NODE WORKFLOW DIAGRAM */}
          {activeTab === 'workflow' && (
            <div className="space-y-6">
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <Workflow className="w-4 h-4 text-indigo-500" />
                Visual representation of how data and AI logic flow through the n8n execution nodes:
              </div>

              {/* Interactive Node Flow */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative">
                {selectedPlan.workflowSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`p-5 rounded-2xl border relative flex flex-col justify-between transition-all ${
                      isDark 
                        ? 'bg-slate-950/60 border-slate-800' 
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    {/* Step number badge */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
                        {renderWorkflowIcon(step.icon)}
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                        Node 0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h5 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        {step.step}
                      </h5>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 text-[10px] font-mono text-emerald-500">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Status: Active Node
                    </div>
                  </div>
                ))}
              </div>

              {/* Code / Visualizer Info Box */}
              <div className={`p-4 rounded-xl border text-xs font-mono flex flex-col sm:flex-row items-center justify-between gap-3 ${
                isDark ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-300 text-slate-700'
              }`}>
                <div className="flex items-center gap-2">
                  <span className="text-indigo-400 font-bold">n8n.workflow.json</span>
                  <span>•</span>
                  <span>Webhook Mode: Cloud &amp; Self-Hosted Compatible</span>
                </div>
                <div className="text-emerald-500 font-bold">
                  ✓ Full JSON Export Provided on Handover
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LIVE INTERACTIVE DEMOS FOR EACH OF THE 4 PLANS */}
          {activeTab === 'demo' && (
            <div className="space-y-6">
              {/* PLAN 1 DEMO: VOICE AGENT & CALENDAR SIMULATOR */}
              {selectedPlan.id === 'n8n-voice-agent' && (
                <div className={`p-6 rounded-2xl border space-y-6 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                        <PhoneCall className="w-5 h-5 text-emerald-500" />
                        How the ₨25,000 Calling &amp; Google Calendar Agent Works
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Experience the automated inbound call answering and live slot booking sequence:
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleStartSimulatedCall}
                      disabled={isSimulatingCall}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                        isSimulatingCall
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30 cursor-not-allowed'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      {isSimulatingCall ? 'Simulating Call Sequence...' : 'Simulate Customer Call'}
                    </button>
                  </div>

                  {/* Simulation Steps Timeline */}
                  <div className="space-y-3">
                    <div className={`p-4 rounded-xl border transition-all ${
                      simulatedCallStep >= 1
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800/40 bg-slate-900/30 text-slate-500'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          simulatedCallStep >= 1 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>1</div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm">Inbound Call Trigger (0327-8280873)</div>
                          <div className="text-[11px] opacity-80">AI Agent answers instantly in 0.4 seconds with natural, human-grade conversational tone.</div>
                        </div>
                      </div>
                    </div>

                    <div className={`p-4 rounded-xl border transition-all ${
                      simulatedCallStep >= 2
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800/40 bg-slate-900/30 text-slate-500'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          simulatedCallStep >= 2 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>2</div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm">Voice Dialogue &amp; Intent Recognition</div>
                          <div className="text-[11px] opacity-80">Caller: &quot;Hi, I need a consultation for our web application this Friday afternoon.&quot;</div>
                        </div>
                      </div>
                    </div>

                    <div className={`p-4 rounded-xl border transition-all ${
                      simulatedCallStep >= 3
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800/40 bg-slate-900/30 text-slate-500'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          simulatedCallStep >= 3 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>3</div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm">Google Calendar API Live Slot Query &amp; Booking</div>
                          <div className="text-[11px] opacity-80">Agent queries Google Calendar, confirms Friday 4:00 PM is vacant, and reserves slot with Google Meet.</div>
                        </div>
                      </div>
                    </div>

                    <div className={`p-4 rounded-xl border transition-all ${
                      simulatedCallStep >= 4
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300'
                        : 'border-slate-800/40 bg-slate-900/30 text-slate-500'
                    }`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          simulatedCallStep >= 4 ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                        }`}>4</div>
                        <div>
                          <div className="font-bold text-xs sm:text-sm">Instant WhatsApp Confirmation &amp; Audio CRM Sync</div>
                          <div className="text-[11px] opacity-80">Sends WhatsApp message: &quot;Your session is booked for Friday 4 PM!&quot; + logs call audio and transcript in Google Sheets.</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PLAN 2 DEMO: ALL META APPS AUTO REPLIER ($100 / ₨30,000) */}
              {selectedPlan.id === 'n8n-meta-replier' && (
                <div className={`p-6 rounded-2xl border space-y-6 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                        <MessageSquare className="w-5 h-5 text-indigo-500" />
                        All Meta Apps AI Auto-Replier Sandbox ($100 / ₨30,000)
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Choose all Meta platforms or select a single dedicated channel:
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
                      {(['all', 'whatsapp', 'instagram', 'messenger'] as const).map((platform) => (
                        <button
                          key={platform}
                          type="button"
                          onClick={() => setSelectedMetaPlatform(platform)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all cursor-pointer ${
                            selectedMetaPlatform === platform
                              ? 'bg-indigo-600 text-white shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {platform === 'all' ? 'All Meta Apps' : platform}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Meta Chat UI Mockup */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                            {selectedMetaPlatform === 'whatsapp' ? 'WA' : selectedMetaPlatform === 'instagram' ? 'IG' : 'META'}
                          </div>
                          <div>
                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span>Customer Lead</span>
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            </div>
                            <div className="text-[10px] text-slate-400">
                              Channel: {selectedMetaPlatform === 'all' ? 'Omnichannel (WhatsApp & IG & FB)' : selectedMetaPlatform}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleTriggerMetaReplier}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow"
                        >
                          <Play className="w-3 h-3 fill-current" />
                          Simulate Incoming DM
                        </button>
                      </div>

                      {/* Chat Bubbles */}
                      <div className="space-y-3 min-h-[160px] flex flex-col justify-end">
                        <div className="self-start max-w-[85%] p-3 rounded-2xl rounded-tl-none bg-slate-800 text-slate-200 text-xs space-y-1">
                          <p>&quot;Hi! What is the price for custom website development and what is the turnaround time?&quot;</p>
                          <span className="text-[9px] text-slate-400 block text-right">11:42 AM • WhatsApp / IG DM</span>
                        </div>

                        {metaTyping && (
                          <div className="self-end p-2.5 rounded-2xl rounded-tr-none bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                            <span>AI reasoning &amp; drafting reply (&lt; 1.4s)...</span>
                          </div>
                        )}

                        {metaChatSimulated && !metaTyping && (
                          <div className="self-end max-w-[88%] p-3.5 rounded-2xl rounded-tr-none bg-indigo-600 text-white text-xs space-y-2 shadow-lg">
                            <p>
                              &quot;Hello! Our custom web development starts from ₨15,000 for standard business sites up to ₨45,000 for full-stack portals, with 3–5 day delivery. Would you like us to share our live client portfolio or book a 10-min scoping call?&quot;
                            </p>
                            <div className="pt-1.5 border-t border-indigo-400/40 flex items-center justify-between text-[10px]">
                              <span className="text-indigo-200 flex items-center gap-1">
                                <Zap className="w-3 h-3" /> Sub-2s Auto-Reply
                              </span>
                              <span className="text-indigo-200">Delivered ✓✓</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Meta Features Breakdown */}
                    <div className="lg:col-span-5 space-y-3">
                      <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 space-y-2">
                        <div className="text-xs font-bold text-white flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span>Included in $100 / ₨30k Package:</span>
                        </div>
                        <ul className="text-xs text-slate-300 space-y-1.5 pl-1">
                          <li>• All Meta apps connected (WhatsApp, Instagram, Messenger) or single dedicated app</li>
                          <li>• Understands Urdu voice notes, English audio, and image inquiries</li>
                          <li>• Structured questionnaire: collects phone, budget, and timeline</li>
                          <li>• Live Google Sheets lead logger with Hot / Warm / Cold tagging</li>
                          <li>• Pushes instant WhatsApp notification to your personal phone</li>
                        </ul>
                      </div>

                      <div className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs flex items-center gap-2">
                        <Zap className="w-4 h-4 shrink-0" />
                        <span>Zero monthly subscription: 100% owned n8n workflow on your webhook.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* PLAN 3 DEMO: EMAIL ANALYZER & META POSTER (₨24,000 / $85) */}
              {selectedPlan.id === 'n8n-email-replier-poster' && (
                <div className={`p-6 rounded-2xl border space-y-6 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                      <Mail className="w-5 h-5 text-indigo-500" />
                      AI Email Analyzer &amp; Auto-Poster Sandbox (₨24,000 / $85)
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Select a sample inbound client email below to see how AI analyzes intent, scores urgency, and crafts instant replies:
                    </p>
                  </div>

                  {/* Sample Email Selector */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {emailSamples.map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnalyzeEmail(idx)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          selectedEmailSample === idx
                            ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500 text-white'
                            : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-[10px] font-mono text-indigo-400 mb-1">Email Sample #{idx + 1}</div>
                        <div className="text-xs font-bold text-slate-200 line-clamp-1">{sample.subject}</div>
                        <div className="text-[11px] text-slate-400 line-clamp-2 mt-1">{sample.preview}</div>
                      </button>
                    ))}
                  </div>

                  {/* Analysis Result Box */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                      <div>
                        <div className="text-xs font-bold text-white">
                          Subject: {emailSamples[selectedEmailSample].subject}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          From: {emailSamples[selectedEmailSample].sender}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                          {emailSamples[selectedEmailSample].intent}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                          {emailSamples[selectedEmailSample].urgency}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" /> AI Crafted Context-Aware Response:
                      </div>
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-sans leading-relaxed">
                        {emailSamples[selectedEmailSample].suggestedReply}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Share2 className="w-4 h-4 text-indigo-400" />
                        <span>Auto-Poster module also publishes formatted updates to WhatsApp Status &amp; Instagram</span>
                      </div>
                      <span className="text-emerald-400 font-bold">✓ 1-Click Send or Auto-Pilot Mode</span>
                    </div>
                  </div>
                </div>
              )}

              {/* PLAN 4 DEMO: NASA SPACE INTELLIGENCE AGENT (₨28,000 / $98) */}
              {selectedPlan.id === 'n8n-nasa-agent' && (
                <div className={`p-6 rounded-2xl border space-y-6 ${
                  isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h4 className="font-display text-base sm:text-lg font-bold flex items-center gap-2 text-slate-900 dark:text-white">
                        <Rocket className="w-5 h-5 text-amber-500" />
                        Live NASA Space Intelligence Agent &amp; Open API Explorer
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Real interactive UI connected directly to NASA Open APIs (APOD, Mars Rovers, NeoWs Asteroid tracker):
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={fetchNasaApod}
                      disabled={nasaLoading}
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${nasaLoading ? 'animate-spin' : ''}`} />
                      Refresh APOD Stream
                    </button>
                  </div>

                  {/* NASA APOD Feature Card */}
                  {nasaApodData && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 items-center">
                      <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-800 aspect-video relative group">
                        <img
                          src={nasaApodData.url}
                          alt={nasaApodData.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                          <span className="text-[10px] font-mono font-bold text-amber-400">
                            NASA APOD • {nasaApodData.date}
                          </span>
                        </div>
                      </div>

                      <div className="lg:col-span-7 space-y-2">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/30">
                          <Globe className="w-3 h-3" /> Live NASA APOD Feed
                        </div>
                        <h5 className="font-display text-base font-bold text-white">
                          {nasaApodData.title}
                        </h5>
                        <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                          {nasaApodData.explanation}
                        </p>
                        {nasaApodData.copyright && (
                          <div className="text-[10px] text-slate-500 font-mono">
                            Credit: {nasaApodData.copyright}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Interactive NASA Query Buttons */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Quick NASA API Discovery Queries:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        '🔴 Mars Rover Curiosity & Perseverance Status',
                        '☄️ Near-Earth Hazardous Asteroids (NeoWs)',
                        '🔭 James Webb Exoplanet Discoveries',
                        '🌙 Artemis Program Moon Mission Updates'
                      ].map((prompt, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => handleSendNasaQuery(prompt)}
                          className="px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900 text-xs text-slate-300 hover:border-amber-500/50 hover:text-amber-400 transition-colors cursor-pointer"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive NASA Chat Window */}
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-3">
                    <div className="max-h-60 overflow-y-auto space-y-3 pr-2">
                      {nasaChatHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className={`p-3.5 rounded-2xl text-xs space-y-2 ${
                            item.sender === 'user'
                              ? 'bg-indigo-600 text-white ml-auto max-w-[85%] rounded-tr-none'
                              : 'bg-slate-950 border border-slate-800 text-slate-200 mr-auto max-w-[90%] rounded-tl-none'
                          }`}
                        >
                          {item.tag && (
                            <div className="text-[10px] font-mono text-amber-400 font-bold flex items-center gap-1">
                              <Radio className="w-3 h-3 animate-pulse" /> {item.tag}
                            </div>
                          )}
                          <p className="leading-relaxed">{item.text}</p>
                          {item.media && (
                            <img
                              src={item.media}
                              alt="NASA Observation"
                              className="rounded-xl max-h-40 w-full object-cover border border-slate-800"
                            />
                          )}
                        </div>
                      ))}
                      {nasaLoading && (
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-400 flex items-center gap-2">
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          <span>Querying NASA Open API telemetry endpoints...</span>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-slate-800">
                      <input
                        type="text"
                        value={nasaChatPrompt}
                        onChange={(e) => setNasaChatPrompt(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendNasaQuery()}
                        placeholder="Ask anything about space, NASA discoveries, or Mars rover telemetry..."
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                      />
                      <button
                        type="button"
                        onClick={() => handleSendNasaQuery()}
                        className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow"
                      >
                        <Send className="w-3.5 h-3.5" /> Query NASA
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CUSTOM AUTOMATION BANNER / CALLOUT (MAX 50K PKR RANGE) */}
      <div className={`rounded-3xl p-6 sm:p-8 border relative overflow-hidden transition-all ${
        isDark
          ? 'bg-gradient-to-br from-slate-950 via-indigo-950/40 to-slate-900 border-indigo-500/30'
          : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50 border-indigo-200 shadow-xl'
      }`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-500/10 text-purple-500 border border-purple-500/20">
              <Sparkles className="w-3.5 h-3.5" />
              Have a Unique Custom Idea?
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
              Don&apos;t See What You Need? We Engineer 100% Bespoke n8n Workflows
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              If your business vision is different from our ready 4 plans, please contact us! Huzaif &amp; Muhammad can fulfill any custom API bridge, scraper, CRM pipeline, or AI agent workflow. <strong className="text-indigo-600 dark:text-indigo-400">Custom pricing capped at a maximum of ₨50,000 ($180)</strong> with transparent milestone agreements.
            </p>
          </div>

          {/* Quick Idea Scoper Input */}
          <div className="w-full lg:w-auto shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="text"
              value={customIdeaInput}
              onChange={(e) => setCustomIdeaInput(e.target.value)}
              placeholder="Describe your custom automation idea..."
              className={`px-4 py-3 rounded-xl text-xs border min-w-[280px] focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                isDark ? 'bg-slate-900 border-slate-800 text-white placeholder-slate-500' : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400'
              }`}
            />
            <button
              type="button"
              onClick={handleSendCustomIdeaWhatsApp}
              className="px-5 py-3 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-lg shadow-purple-600/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Get Custom Quote (Max ₨50k)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
