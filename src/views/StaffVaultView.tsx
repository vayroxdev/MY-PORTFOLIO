import React, { useState } from 'react';
import { NavPage, Inquiry, ClientOrder, ClientReview, PlanItem, PlanCategory } from '../types';
import { STAFF_MASTER_PASSWORD, STUDIO_INFO, ALL_UNIFIED_PLANS } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { sanitizeInput, checkRateLimit } from '../utils/seoAndSecurity';
import { 
  Lock, 
  Unlock, 
  ShieldCheck, 
  AlertTriangle, 
  Eye, 
  EyeOff, 
  KeyRound, 
  CheckCircle, 
  LogOut, 
  Mail, 
  Phone, 
  Calendar, 
  Trash2, 
  Download, 
  Activity, 
  Server, 
  Cpu, 
  ExternalLink,
  Search,
  Filter,
  ArrowLeft,
  Sparkles,
  Camera,
  CheckCircle2,
  User,
  Upload,
  Star,
  Package,
  FileCode2,
  Globe,
  PlusCircle,
  Check,
  Bot,
  Radar,
  FileText,
  CheckCheck,
  Copy,
  Radio,
  Layers,
  Flame,
  Tag,
  Edit3,
  RefreshCw,
  Workflow,
  Wrench,
  Clock,
  Save
} from 'lucide-react';

interface StaffVaultViewProps {
  onNavigate: (page: NavPage) => void;
  isDark: boolean;
  isAuthenticated: boolean;
  onSetAuthenticated: (authed: boolean) => void;
  inquiries: Inquiry[];
  onUpdateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  onDeleteInquiry: (id: string) => void;
  orders?: ClientOrder[];
  onUpdateOrderStatus?: (id: string, status: ClientOrder['status']) => void;
  onDeleteOrder?: (id: string) => void;
  reviews?: ClientReview[];
  onUpdateReviewStatus?: (id: string, status: 'approved' | 'pending' | 'hidden') => void;
  onDeleteReview?: (id: string) => void;
  plans?: PlanItem[];
  onAddPlan?: (plan: PlanItem) => void;
  onUpdatePlan?: (plan: PlanItem) => void;
  onDeletePlan?: (planId: string) => void;
  onResetPlans?: () => void;
}

export const StaffVaultView: React.FC<StaffVaultViewProps> = ({
  onNavigate,
  isDark,
  isAuthenticated,
  onSetAuthenticated,
  inquiries,
  onUpdateInquiryStatus,
  onDeleteInquiry,
  orders = [],
  onUpdateOrderStatus,
  onDeleteOrder,
  reviews = [],
  onUpdateReviewStatus,
  onDeleteReview,
  plans = ALL_UNIFIED_PLANS,
  onAddPlan,
  onUpdatePlan,
  onDeletePlan,
  onResetPlans
}) => {
  // Single Master Password State
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'orders' | 'plans' | 'photos' | 'seo'>('inquiries');
  
  // Search & Filter for Inquiries
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Plan Management States
  const [planCategoryFilter, setPlanCategoryFilter] = useState<'all' | 'web' | 'n8n'>('all');
  const [planSearch, setPlanSearch] = useState('');
  const [isEditingPlan, setIsEditingPlan] = useState(false);
  const [editingPlanId, setEditingPlanId] = useState<string | null>(null);

  // Plan Form State
  const [formPlanName, setFormPlanName] = useState('');
  const [formCategory, setFormCategory] = useState<PlanCategory>('web');
  const [formTagline, setFormTagline] = useState('');
  const [formBadge, setFormBadge] = useState('');
  const [formBestFor, setFormBestFor] = useState('Businesses & automated operations');
  const [formOriginalPKR, setFormOriginalPKR] = useState('');
  const [formOriginalUSD, setFormOriginalUSD] = useState('');
  const [formDiscountPercent, setFormDiscountPercent] = useState<number>(30);
  const [formPricePKR, setFormPricePKR] = useState('');
  const [formPriceUSD, setFormPriceUSD] = useState('');
  const [formTurnaround, setFormTurnaround] = useState('3–5 Days');
  const [formDescription, setFormDescription] = useState('');
  const [formFeaturesText, setFormFeaturesText] = useState('');
  const [formToolsText, setFormToolsText] = useState('');
  const [planSaveSuccess, setPlanSaveSuccess] = useState('');

  // Founder Exact Photo states
  const [huzaifPhoto, setHuzaifPhoto] = useState<string | null>(() => localStorage.getItem('vayrox_exact_photo_huzaif'));
  const [muhammadPhoto, setMuhammadPhoto] = useState<string | null>(() => localStorage.getItem('vayrox_exact_photo_muhammad'));
  const [photoWipeSuccess, setPhotoWipeSuccess] = useState(false);

  // Crawler & Indexing Simulator State
  const [selectedBot, setSelectedBot] = useState<'googlebot' | 'bingbot' | 'gptbot' | 'whatsapp'>('googlebot');
  const [simulatedPath, setSimulatedPath] = useState<string>('/');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(label);
    setTimeout(() => setCopiedFile(null), 2500);
  };

  const handleFounderPhotoUpload = (founderName: 'huzaif' | 'muhammad', file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      if (dataUrl) {
        localStorage.setItem(`vayrox_exact_photo_${founderName}`, dataUrl);
        if (founderName === 'huzaif') setHuzaifPhoto(dataUrl);
        if (founderName === 'muhammad') setMuhammadPhoto(dataUrl);
        window.dispatchEvent(new Event('vayrox_photo_updated'));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFounderPhotoRemove = (founderName: 'huzaif' | 'muhammad') => {
    localStorage.removeItem(`vayrox_exact_photo_${founderName}`);
    if (founderName === 'huzaif') setHuzaifPhoto(null);
    if (founderName === 'muhammad') setMuhammadPhoto(null);
    window.dispatchEvent(new Event('vayrox_photo_updated'));
  };

  const handleWipeAllFounderPhotos = () => {
    localStorage.removeItem('vayrox_exact_photo_huzaif');
    localStorage.removeItem('vayrox_exact_photo_muhammad');
    setHuzaifPhoto(null);
    setMuhammadPhoto(null);
    localStorage.setItem('vayrox_founder_avatar_mode', 'vector');
    window.dispatchEvent(new Event('vayrox_photo_updated'));
    setPhotoWipeSuccess(true);
    setTimeout(() => setPhotoWipeSuccess(false), 3000);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Rate limiting (5 attempts per 5 minutes)
    const rateCheck = checkRateLimit('staff_vault_pin', 5, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      setErrorMessage(`Too many incorrect attempts. Please wait ${rateCheck.retryAfterSeconds} seconds.`);
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      const cleanInput = sanitizeInput(password.trim()).toLowerCase();
      if (cleanInput === STAFF_MASTER_PASSWORD.toLowerCase()) {
        onSetAuthenticated(true);
        setErrorMessage('');
      } else {
        setErrorMessage('Incorrect password. Access is only for Huzaif and Muhammad.');
      }
      setIsVerifying(false);
    }, 350);
  };

  const handleLogout = () => {
    onSetAuthenticated(false);
    setPassword('');
  };

  // Export Inquiries as JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(inquiries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `vayrox-inquiries-${new Date().toISOString().slice(0,10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Start Editing a Plan
  const handleStartEditPlan = (plan: PlanItem) => {
    setEditingPlanId(plan.id);
    setFormPlanName(plan.name);
    setFormCategory(plan.category);
    setFormTagline(plan.tagline);
    setFormBadge(plan.badge || '');
    setFormBestFor(plan.bestFor || 'Ideal for businesses and automated scaling');
    setFormOriginalPKR(plan.originalPricePKR || '');
    setFormOriginalUSD(plan.originalPriceUSD || '');
    setFormDiscountPercent(plan.discountPercent || 30);
    setFormPricePKR(plan.pricePKR);
    setFormPriceUSD(plan.priceUSD || '');
    setFormTurnaround(plan.turnaround);
    setFormDescription(plan.description);
    setFormFeaturesText(plan.features.join('\n'));
    setFormToolsText(plan.toolsAttached ? plan.toolsAttached.join(', ') : '');
    setIsEditingPlan(true);
    window.scrollTo({ top: 350, behavior: 'smooth' });
  };

  // Start Adding a New Plan
  const handleStartAddPlan = () => {
    setEditingPlanId(null);
    setFormPlanName('');
    setFormCategory('web');
    setFormTagline('');
    setFormBadge('30% OFF Limited Offer');
    setFormBestFor('Businesses, startups & e-commerce brands');
    setFormOriginalPKR('₨35,000');
    setFormOriginalUSD('$125');
    setFormDiscountPercent(30);
    setFormPricePKR('₨24,500');
    setFormPriceUSD('$87');
    setFormTurnaround('3–5 Days');
    setFormDescription('High performance bespoke deliverable engineered directly by Huzaif & Muhammad.');
    setFormFeaturesText('FREE 1 Year High-Speed Cloud Hosting & SSL\nSub-second Loading Speed\nDirect Developer Line\nFull Source Code Handover');
    setFormToolsText('');
    setIsEditingPlan(true);
  };

  // Save Plan (Add or Update)
  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formPlanName.trim() || !formPricePKR.trim()) return;

    const parsedFeatures = formFeaturesText
      .split('\n')
      .map(f => f.trim())
      .filter(Boolean);

    const parsedTools = formToolsText
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const planToSave: PlanItem = {
      id: editingPlanId || `plan-${Date.now()}`,
      name: sanitizeInput(formPlanName.trim()),
      category: formCategory,
      tagline: sanitizeInput(formTagline.trim() || 'Custom Studio Package'),
      badge: formBadge.trim() ? sanitizeInput(formBadge.trim()) : undefined,
      originalPricePKR: formOriginalPKR.trim() || undefined,
      originalPriceUSD: formOriginalUSD.trim() || undefined,
      discountPercent: formDiscountPercent,
      pricePKR: sanitizeInput(formPricePKR.trim()),
      priceUSD: formPriceUSD.trim() || '$100',
      turnaround: sanitizeInput(formTurnaround.trim() || '3–5 Days'),
      bestFor: sanitizeInput(formBestFor.trim() || 'Ideal for businesses & automated scaling'),
      description: sanitizeInput(formDescription.trim()),
      features: parsedFeatures.length > 0 ? parsedFeatures : ['High performance build', '1 Year Free Hosting'],
      toolsAttached: parsedTools.length > 0 ? parsedTools : undefined
    };

    if (editingPlanId && onUpdatePlan) {
      onUpdatePlan(planToSave);
      setPlanSaveSuccess(`Plan "${planToSave.name}" updated successfully!`);
    } else if (onAddPlan) {
      onAddPlan(planToSave);
      setPlanSaveSuccess(`New plan "${planToSave.name}" added to public catalog!`);
    }

    setIsEditingPlan(false);
    setEditingPlanId(null);
    setTimeout(() => setPlanSaveSuccess(''), 3000);
  };

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.selectedPlan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredPlans = plans.filter((p) => {
    const matchesCategory = planCategoryFilter === 'all' || p.category === planCategoryFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(planSearch.toLowerCase()) ||
      p.tagline.toLowerCase().includes(planSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(planSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Staff Vault & Pipeline CRM', page: 'staff' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* If Not Authenticated: Display the Single Password Gate */}
      {!isAuthenticated ? (
        <div className="max-w-md mx-auto space-y-6">
          {/* Header */}
          <div className="text-center space-y-2.5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <Lock className="w-7 h-7" />
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border border-cyan-500/20">
              Staff Only
            </span>

            <h1 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Staff Admin Login
            </h1>

            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              This area is for <strong className="text-cyan-500">Huzaif &amp; Muhammad</strong>. Please type your master password to continue.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleVerify}
            className={`p-6 sm:p-7 rounded-2xl border space-y-4 ${
              isDark ? 'bg-[#090F1F] border-slate-800 shadow-2xl' : 'bg-white border-slate-200 shadow-xl'
            }`}
          >
            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className={`font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  Admin Password
                </label>
                <span className="text-[10px] text-cyan-500 font-mono">Private</span>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Type your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  autoFocus
                  className={`w-full pl-4 pr-11 py-2.5 rounded-xl text-xs font-mono border focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                    isDark
                      ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500'
                      : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'
                  }`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying || !password.trim()}
              className="w-full py-2.5 rounded-xl font-display font-bold text-xs bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md shadow-cyan-500/20"
            >
              {isVerifying ? (
                <span>Unlocking Vault...</span>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>Enter Staff Vault</span>
                </>
              )}
            </button>
          </form>
        </div>
      ) : (
        /* Authenticated Staff Vault UI */
        <div className="space-y-6">
          {/* Top Bar with Logout & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <h1 className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Staff Command Center &amp; Vault
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Master Key Verified
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Authenticated session for <strong className="text-cyan-400">Huzaif &amp; Muhammad</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('portal')}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Jump directly to Customer Care Portal"
              >
                <Package className="w-3.5 h-3.5" />
                <span>Customer Care</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
                title="Return to Public Website"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Website</span>
              </button>

              <button
                type="button"
                onClick={handleExportJSON}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 cursor-pointer ${
                  isDark
                    ? 'border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                <Download className="w-3.5 h-3.5 text-cyan-400" />
                Export Leads
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Lock
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'inquiries'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Leads &amp; Inquiries</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{inquiries.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Orders &amp; Quotes Ledger</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{orders.length}</span>
            </button>

            {/* TAB 3: PLANS & OFFERS MANAGER */}
            <button
              type="button"
              onClick={() => setActiveTab('plans')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'plans'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-rose-400" />
              <span>Plans &amp; Offers Suite (30% OFF)</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{plans.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('photos')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'photos'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Founder Photos &amp; Privacy</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('seo')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'seo'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Google SERP &amp; Crawlers</span>
            </button>
          </div>

          {/* TAB 1: INQUIRIES */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              {/* Quick Metrics Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className={`p-4 rounded-xl border ${
                  isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-[11px] font-semibold text-slate-400">Total Client Leads</div>
                  <div className={`font-display text-2xl font-black mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {inquiries.length}
                  </div>
                  <div className="text-[10px] text-cyan-400 mt-0.5">Direct intake requests</div>
                </div>

                <div className={`p-4 rounded-xl border ${
                  isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-[11px] font-semibold text-slate-400">Target Email Receiver</div>
                  <div className="font-mono text-xs font-bold text-cyan-400 mt-1 truncate">
                    {STUDIO_INFO.email}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Active Studio Dispatch</div>
                </div>

                <div className={`p-4 rounded-xl border ${
                  isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                }`}>
                  <div className="text-[11px] font-semibold text-slate-400">Founders on Duty</div>
                  <div className={`font-display text-sm font-bold mt-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Huzaif &amp; Muhammad
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">Available for scoping</div>
                </div>
              </div>

              {/* Inquiry List & Management */}
              <div className={`rounded-2xl border p-4 sm:p-6 ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Client Inquiries &amp; Briefs
                    </h3>
                    <p className="text-xs text-slate-400">Manage client proposals, scopes, and direct contacts.</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 sm:w-56">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search leads..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-cyan-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                        }`}
                      />
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs border focus:outline-none cursor-pointer ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="all">All Status</option>
                      <option value="new">New</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="scoped">Scoped</option>
                      <option value="contacted">Contacted</option>
                    </select>
                  </div>
                </div>

                {filteredInquiries.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-400">
                    No matching inquiries found.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors ${
                          isDark ? 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {inq.name}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                              {inq.selectedPlan} Tier
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              inq.status === 'new' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-500/15 text-slate-400'
                            }`}>
                              {inq.status}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <span className="flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-400" /> {inq.email}
                            </span>
                            {inq.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3 text-slate-400" /> {inq.phone}
                              </span>
                            )}
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-slate-400" /> {inq.createdAt}
                            </span>
                          </div>

                          <p className="text-xs text-slate-300 italic pt-1">
                            "{inq.message}"
                          </p>

                          {inq.selectedAddons && inq.selectedAddons.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {inq.selectedAddons.map((add, aIdx) => (
                                <span key={aIdx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                  +{add}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={inq.status}
                            onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value as Inquiry['status'])}
                            className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                            }`}
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="scoped">Scoped</option>
                            <option value="contacted">Contacted</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => onDeleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
                            title="Delete lead"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS & QUOTES LEDGER */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Active Client Orders &amp; Milestones
                    </h3>
                    <p className="text-xs text-slate-400">Track and update active web and automation projects for clients.</p>
                  </div>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-400">
                    No active orders logged yet.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className={`p-4 sm:p-5 rounded-xl border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-all ${
                          isDark ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="space-y-2 flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-black text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                              {order.id}
                            </span>
                            <span className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {order.customerName}
                            </span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/10 text-blue-400">
                              {order.plan} Tier
                            </span>
                            <span className="font-mono text-xs font-bold text-emerald-400">
                              {order.priceUSD} ({order.pricePKR})
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                            <span>Email: <strong className="text-slate-200">{order.customerEmail}</strong></span>
                            {order.customerPhone && <span>Phone: {order.customerPhone}</span>}
                            <span>Created: {order.createdAt}</span>
                            {order.domainName && <span className="text-cyan-400 font-mono">Domain: {order.domainName}</span>}
                          </div>

                          {order.scopeDetails && (
                            <p className="text-xs text-slate-300 italic">
                              "{order.scopeDetails}"
                            </p>
                          )}

                          {order.addons && order.addons.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {order.addons.map((addon, aIdx) => (
                                <span key={aIdx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                  {addon}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Status Updater & Controls */}
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="space-y-1 text-right">
                            <label className="block text-[10px] text-slate-400 uppercase font-mono">Milestone Status:</label>
                            <select
                              value={order.status}
                              onChange={(e) => onUpdateOrderStatus && onUpdateOrderStatus(order.id, e.target.value as ClientOrder['status'])}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                              }`}
                            >
                              <option value="quote_generated">1. Quote Generated</option>
                              <option value="order_confirmed">2. Order Confirmed</option>
                              <option value="in_development">3. In Development</option>
                              <option value="testing_and_hosting">4. Testing &amp; Cloud Hosting</option>
                              <option value="completed">5. Live &amp; Handed Over</option>
                            </select>
                          </div>

                          {onDeleteOrder && (
                            <button
                              type="button"
                              onClick={() => onDeleteOrder(order.id)}
                              className="p-2 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer self-end mb-0.5"
                              title="Delete order"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PLANS MANAGEMENT SUITE */}
          {activeTab === 'plans' && (
            <div className="space-y-8">
              {/* SECTION: ADD / EDIT PLAN MODAL / FORM */}
              {isEditingPlan && (
                <div className={`p-5 sm:p-7 rounded-2xl border ${
                  isDark ? 'bg-[#090F1F] border-blue-500/40 ring-2 ring-blue-500/20' : 'bg-white border-blue-300 shadow-xl'
                }`}>
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-center gap-2">
                      <Edit3 className="w-5 h-5 text-blue-500" />
                      <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {editingPlanId ? `Edit Plan: ${formPlanName}` : 'Add New Website / Automation Plan'}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingPlan(false);
                        setEditingPlanId(null);
                      }}
                      className="px-3 py-1 text-xs rounded-lg border border-slate-700 text-slate-400 hover:text-white cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <form onSubmit={handleSavePlan} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">Plan Name</label>
                        <input
                          type="text"
                          value={formPlanName}
                          onChange={(e) => setFormPlanName(e.target.value)}
                          placeholder="e.g. AI Voice & Calling Agent"
                          className={`w-full px-3 py-2 rounded-xl text-xs border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">Plan Category</label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value as 'web' | 'n8n')}
                          className={`w-full px-3 py-2 rounded-xl text-xs border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        >
                          <option value="web">Web Application + Admin Panel</option>
                          <option value="n8n">n8n AI Workflow Automation</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">Badge Tag (Optional)</label>
                        <input
                          type="text"
                          value={formBadge}
                          onChange={(e) => setFormBadge(e.target.value)}
                          placeholder="e.g. 30% OFF Limited Offer"
                          className={`w-full px-3 py-2 rounded-xl text-xs border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">Tagline</label>
                        <input
                          type="text"
                          value={formTagline}
                          onChange={(e) => setFormTagline(e.target.value)}
                          placeholder="e.g. Inbound Voice AI with Live Calendar Scheduling"
                          className={`w-full px-3 py-2 rounded-xl text-xs border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">Estimated Turnaround</label>
                        <input
                          type="text"
                          value={formTurnaround}
                          onChange={(e) => setFormTurnaround(e.target.value)}
                          placeholder="e.g. 3–5 Days"
                          className={`w-full px-3 py-2 rounded-xl text-xs border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                          required
                        />
                      </div>
                    </div>

                    {/* Pricing Grid */}
                    <div className="p-4 rounded-xl border bg-slate-950/40 border-slate-800 space-y-3">
                      <div className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5" /> Pakistani Market Pricing &amp; Strikethrough Discount
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <div>
                          <label className="block text-[10px] text-slate-400 mb-1">Original Price (PKR)</label>
                          <input
                            type="text"
                            value={formOriginalPKR}
                            onChange={(e) => setFormOriginalPKR(e.target.value)}
                            placeholder="e.g. ₨40,000"
                            className={`w-full px-3 py-1.5 rounded-lg text-xs font-mono line-through border ${
                              isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-700'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-slate-400 mb-1">Original Price (USD)</label>
                          <input
                            type="text"
                            value={formOriginalUSD}
                            onChange={(e) => setFormOriginalUSD(e.target.value)}
                            placeholder="e.g. $145"
                            className={`w-full px-3 py-1.5 rounded-lg text-xs font-mono line-through border ${
                              isDark ? 'bg-slate-900 border-slate-700 text-slate-300' : 'bg-slate-50 border-slate-300 text-slate-700'
                            }`}
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-rose-400 font-bold mb-1">Discounted 30% Price (PKR)</label>
                          <input
                            type="text"
                            value={formPricePKR}
                            onChange={(e) => setFormPricePKR(e.target.value)}
                            placeholder="e.g. ₨28,000"
                            className={`w-full px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-rose-500/40 ${
                              isDark ? 'bg-slate-900 text-cyan-400' : 'bg-slate-50 text-cyan-600'
                            }`}
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-rose-400 font-bold mb-1">Discounted 30% Price (USD)</label>
                          <input
                            type="text"
                            value={formPriceUSD}
                            onChange={(e) => setFormPriceUSD(e.target.value)}
                            placeholder="e.g. $100"
                            className={`w-full px-3 py-1.5 rounded-lg text-xs font-mono font-bold border border-rose-500/40 ${
                              isDark ? 'bg-slate-900 text-cyan-400' : 'bg-slate-50 text-cyan-600'
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Plan Description</label>
                      <textarea
                        rows={2}
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        placeholder="Brief summary of what this deliverable achieves for the client..."
                        className={`w-full px-3 py-2 rounded-xl text-xs border ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                          Included Capabilities (One feature per line)
                        </label>
                        <textarea
                          rows={4}
                          value={formFeaturesText}
                          onChange={(e) => setFormFeaturesText(e.target.value)}
                          placeholder="FREE 1 Year High-Speed Cloud Hosting & SSL&#10;Sub-second load times&#10;Full Source Code Handover"
                          className={`w-full px-3 py-2 rounded-xl text-xs font-mono border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                          Attached Tools / APIs (Comma-separated, for n8n or integrations)
                        </label>
                        <textarea
                          rows={4}
                          value={formToolsText}
                          onChange={(e) => setFormToolsText(e.target.value)}
                          placeholder="Google Calendar Tool, Twilio Voice AI, WhatsApp Cloud API, Retell Voice Node"
                          className={`w-full px-3 py-2 rounded-xl text-xs font-mono border ${
                            isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl font-display font-bold text-xs bg-blue-600 hover:bg-blue-500 text-white transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-blue-600/20"
                      >
                        <Check className="w-4 h-4" />
                        <span>{editingPlanId ? 'Save Changes to Plan' : 'Publish Plan to Website'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsEditingPlan(false);
                          setEditingPlanId(null);
                        }}
                        className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* SECTION C: LIVE PLANS CATALOG MANAGER */}
              <div className={`p-5 sm:p-7 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Active Plans Catalog ({plans.length} Live Plans)
                    </h3>
                    <p className="text-xs text-slate-400">
                      Unified catalog formatted with the exact same box design across web platforms and n8n automations.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={handleStartAddPlan}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-all flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-600/20"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>+ Add New Plan</span>
                    </button>

                    {onResetPlans && (
                      <button
                        type="button"
                        onClick={onResetPlans}
                        className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                        title="Reset catalog to factory default 30% OFF pricing"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Reset Defaults</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Filter and Search Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPlanCategoryFilter('all')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        planCategoryFilter === 'all'
                          ? 'bg-blue-600 text-white'
                          : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      All ({plans.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlanCategoryFilter('web')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        planCategoryFilter === 'web'
                          ? 'bg-cyan-600 text-white'
                          : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      <Globe className="w-3 h-3" />
                      Web ({plans.filter(p => p.category === 'web').length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlanCategoryFilter('n8n')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                        planCategoryFilter === 'n8n'
                          ? 'bg-indigo-600 text-white'
                          : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      <Workflow className="w-3 h-3" />
                      n8n AI ({plans.filter(p => p.category === 'n8n').length})
                    </button>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search plans..."
                      value={planSearch}
                      onChange={(e) => setPlanSearch(e.target.value)}
                      className={`w-full pl-8 pr-3 py-1.5 rounded-lg text-xs border ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>
                </div>

                {/* Plan List Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 sm:p-5 rounded-2xl border flex flex-col justify-between transition-all ${
                        isDark ? 'bg-slate-900/70 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200 shadow-xs'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                            plan.category === 'n8n'
                              ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                              : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                          }`}>
                            {plan.category === 'n8n' ? <Workflow className="w-2.5 h-2.5" /> : <Globe className="w-2.5 h-2.5" />}
                            {plan.category === 'n8n' ? 'n8n AI Plan' : 'Web App Plan'}
                          </span>

                          {plan.badge && (
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                              {plan.badge}
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className={`font-display text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {plan.name}
                          </h4>
                          <p className="text-xs text-slate-400">
                            {plan.tagline}
                          </p>
                        </div>

                        {/* Price Row */}
                        <div className="flex items-center gap-2 pt-1">
                          {plan.originalPricePKR && (
                            <span className="line-through text-slate-400 text-xs font-bold">
                              {plan.originalPricePKR}
                            </span>
                          )}
                          <span className="font-display text-lg font-black text-cyan-400">
                            {plan.pricePKR}
                          </span>
                          {plan.priceUSD && (
                            <span className="text-xs text-slate-400">
                              / {plan.priceUSD}
                            </span>
                          )}
                          <span className="ml-auto text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-blue-400" /> {plan.turnaround}
                          </span>
                        </div>

                        {/* Attached Tools if any */}
                        {plan.toolsAttached && plan.toolsAttached.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {plan.toolsAttached.map((t, idx) => (
                              <span key={idx} className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="text-[11px] text-slate-400 line-clamp-2 pt-1">
                          {plan.features.slice(0, 3).join(' • ')}
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-4 mt-3 border-t border-slate-800/60">
                        <button
                          type="button"
                          onClick={() => handleStartEditPlan(plan)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                          <span>Edit Plan</span>
                        </button>

                        {onDeletePlan && (
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Delete plan "${plan.name}" from public website?`)) {
                                onDeletePlan(plan.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
                            title="Delete plan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION D: REAL CUSTOMER FEEDBACK MODERATION */}
              <div className={`p-5 sm:p-7 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className={`font-display text-base font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Public Customer Feedback &amp; Submissions ({reviews.length})
                    </h4>
                    <p className="text-xs text-slate-400">
                      Direct reviews submitted by real clients via the public website feedback modal.
                    </p>
                  </div>
                </div>

                {reviews.length === 0 ? (
                  <div className="text-center py-6 text-xs text-slate-400">
                    No customer submissions yet.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className={`p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                          isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${
                                    i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-600'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className={`font-bold text-xs ${isDark ? 'text-white' : 'text-slate-900'}`}>
                              {rev.author}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              • {rev.role}, {rev.company}
                            </span>
                            {rev.verified && (
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                Verified
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-slate-300 italic">
                            "{rev.content}"
                          </p>
                          <div className="text-[10px] text-slate-400">
                            Project: {rev.projectName} • Date: {rev.date}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {onUpdateReviewStatus && (
                            <select
                              value={rev.status}
                              onChange={(e) => onUpdateReviewStatus(rev.id, e.target.value as 'approved' | 'pending' | 'hidden')}
                              className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                                isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                              }`}
                            >
                              <option value="approved">Approved &amp; Live</option>
                              <option value="pending">Pending</option>
                              <option value="hidden">Hidden</option>
                            </select>
                          )}

                          {onDeleteReview && (
                            <button
                              type="button"
                              onClick={() => onDeleteReview(rev.id)}
                              className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
                              title="Delete review"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: FOUNDER PHOTOS & PRIVACY CONTROL */}
          {activeTab === 'photos' && (
            <div className="space-y-6">
              <div className={`rounded-2xl border p-4 sm:p-6 ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-cyan-400" />
                      <h3 className={`font-display text-base sm:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Founders Real Photos &amp; Privacy Controls
                      </h3>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Upload your exact camera photos or remove all photos with one click to keep the site in clean minimal vector badge mode.
                    </p>
                  </div>

                  {/* One-click photo removal button */}
                  <button
                    type="button"
                    onClick={handleWipeAllFounderPhotos}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                    title="Remove all custom founder photos and switch to vector avatars"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove All Photos &amp; Revert to Vectors</span>
                  </button>
                </div>

                {photoWipeSuccess && (
                  <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>All custom founder photos removed successfully. Website switched to clean vector avatars!</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  {/* Huzaif Photo Control */}
                  <div className={`p-4 rounded-xl border flex items-center gap-4 ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 border-cyan-500/40 bg-slate-950 flex items-center justify-center">
                      {huzaifPhoto ? (
                        <img src={huzaifPhoto} alt="Huzaif" className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-display font-black text-xl text-cyan-400">H</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          Huzaif
                        </h4>
                        {huzaifPhoto && (
                          <span className="text-[10px] font-medium text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Photo Active
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400">Backend, Database &amp; Automations</p>

                      <div className="flex items-center gap-2 mt-2">
                        <label className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 cursor-pointer transition-colors flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFounderPhotoUpload('huzaif', file);
                            }}
                          />
                        </label>

                        {huzaifPhoto && (
                          <button
                            type="button"
                            onClick={() => handleFounderPhotoRemove('huzaif')}
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 cursor-pointer transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Muhammad Photo Control */}
                  <div className={`p-4 rounded-xl border flex items-center gap-4 ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 border-cyan-500/40 bg-slate-950 flex items-center justify-center">
                      {muhammadPhoto ? (
                        <img src={muhammadPhoto} alt="Muhammad" className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-display font-black text-xl text-cyan-400">M</span>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-display font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                          Muhammad
                        </h4>
                        {muhammadPhoto && (
                          <span className="text-[10px] font-medium text-emerald-400 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Photo Active
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400">UI/UX, 3D Canvas &amp; Hosting</p>

                      <div className="flex items-center gap-2 mt-2">
                        <label className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 cursor-pointer transition-colors flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) handleFounderPhotoUpload('muhammad', file);
                            }}
                          />
                        </label>

                        {muhammadPhoto && (
                          <button
                            type="button"
                            onClick={() => handleFounderPhotoRemove('muhammad')}
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 cursor-pointer transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: GOOGLE SERP & CRAWLER SIMULATOR */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <Radar className="w-5 h-5 text-cyan-400 animate-pulse" />
                  <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Google SERP, Bots &amp; AI Crawlers Hub
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mb-6">
                  Inspect how search engines (Googlebot, Bingbot), AI agents (GPTBot, Perplexity), and WhatsApp social scrapers index Vayrox Development.
                </p>

                {/* Direct Static Files Access Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {/* robots.txt Card */}
                  <div className={`p-4 rounded-xl border flex flex-col justify-between ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                          <FileText className="w-4 h-4" /> /robots.txt
                        </span>
                        <span className="text-[10px] text-emerald-400 font-semibold">Ready &amp; Validated</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mb-3">
                        Allows Googlebot, Bingbot, and AI scrapers while protecting /staff private vault route.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayroxdevelopment.com/robots.txt', 'robots')}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedFile === 'robots' ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedFile === 'robots' ? 'Copied!' : 'Copy URL'}</span>
                      </button>
                      <a
                        href="/robots.txt"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>View Raw</span>
                      </a>
                    </div>
                  </div>

                  {/* sitemap.xml Card */}
                  <div className={`p-4 rounded-xl border flex flex-col justify-between ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                          <Layers className="w-4 h-4" /> /sitemap.xml
                        </span>
                        <span className="text-[10px] text-emerald-400 font-semibold">8 URLs Indexed</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mb-3">
                        Includes Home, Services, Work, About, Portal, Contact, Privacy, and Terms with daily &amp; weekly frequencies.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayroxdevelopment.com/sitemap.xml', 'sitemap')}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedFile === 'sitemap' ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedFile === 'sitemap' ? 'Copied!' : 'Copy URL'}</span>
                      </button>
                      <a
                        href="/sitemap.xml"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>View Raw</span>
                      </a>
                    </div>
                  </div>

                  {/* llms.txt Card */}
                  <div className={`p-4 rounded-xl border flex flex-col justify-between ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                          <Bot className="w-4 h-4" /> /llms.txt
                        </span>
                        <span className="text-[10px] text-purple-400 font-semibold">AI Search Standard</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mb-3">
                        Context file giving Perplexity, ChatGPT, and Claude full knowledge about Vayrox, pricing, and founders.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayroxdevelopment.com/llms.txt', 'llms')}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-purple-600/20 text-purple-400 hover:bg-purple-600/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedFile === 'llms' ? <CheckCheck className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedFile === 'llms' ? 'Copied!' : 'Copy URL'}</span>
                      </button>
                      <a
                        href="/llms.txt"
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>View Raw</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Direct Google & Search Engine Submission Links */}
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                  <div className="text-xs text-blue-300">
                    <span className="font-bold">Pro-tip for instant indexing:</span> Submit your sitemap directly to Google Search Console or ping Google's crawler.
                  </div>
                  <a
                    href="https://search.google.com/search-console"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 shrink-0"
                  >
                    <span>Open Google Search Console</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      </div>
    </div>
  );
};
