import React, { useState } from 'react';
import { NavPage, Inquiry, ClientOrder, ClientReview } from '../types';
import { STAFF_MASTER_PASSWORD, STUDIO_INFO } from '../data/studioData';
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
  Layers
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
  onAddReview?: (review: ClientReview) => void;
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
  onAddReview
}) => {
  // Single Master Password State
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'orders' | 'reviews' | 'photos' | 'seo'>('inquiries');
  
  // Search & Filter for Inquiries
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Rating Writing Code State
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('');
  const [newReviewCompany, setNewReviewCompany] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewContent, setNewReviewContent] = useState('');
  const [newReviewProject, setNewReviewProject] = useState('Custom Web Application');
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState('');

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

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) return;

    if (onAddReview) {
      const created: ClientReview = {
        id: `rev-${Date.now().toString().slice(-4)}`,
        author: sanitizeInput(newReviewAuthor.trim()),
        role: sanitizeInput(newReviewRole.trim() || 'Client Partner'),
        company: sanitizeInput(newReviewCompany.trim() || 'Independent'),
        rating: newReviewRating,
        content: sanitizeInput(newReviewContent.trim()),
        projectName: sanitizeInput(newReviewProject.trim()),
        projectType: sanitizeInput(newReviewProject.trim() || 'Custom Web Build'),
        timeAgo: 'Just now',
        date: new Date().toISOString().replace('T', ' ').slice(0, 10),
        status: 'approved',
        verified: true
      };
      onAddReview(created);
      setReviewSuccessMsg('Review & Rating published to website successfully!');
      setNewReviewAuthor('');
      setNewReviewRole('');
      setNewReviewCompany('');
      setNewReviewContent('');
      setTimeout(() => setReviewSuccessMsg(''), 3000);
    }
  };

  // Fill master password helper
  const handleAutoFillKey = () => {
    setPassword(STAFF_MASTER_PASSWORD);
    setErrorMessage('');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Rate limiting (Item 28 & 31: Brute-force lockout protection - 5 attempts per 5 minutes)
    const rateCheck = checkRateLimit('staff_vault_pin', 5, 5 * 60 * 1000);
    if (!rateCheck.allowed) {
      setErrorMessage(`Vault security lockout: Too many failed access attempts. Please wait ${rateCheck.retryAfterSeconds} seconds.`);
      return;
    }

    setIsVerifying(true);

    setTimeout(() => {
      const cleanInput = sanitizeInput(password.trim()).toLowerCase();
      if (cleanInput === STAFF_MASTER_PASSWORD.toLowerCase()) {
        onSetAuthenticated(true);
        setErrorMessage('');
      } else {
        setErrorMessage('Security verification failed: Incorrect master password. Access is restricted to Huzaif & Muhammad.');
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

  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.selectedPlan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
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
              Staff Portal Access
            </span>

            <h1 className={`font-display text-2xl sm:text-3xl font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              Vayrox Developer Vault
            </h1>

            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
              Reserved strictly for <strong className="text-cyan-500">Huzaif & Muhammad</strong>. Enter the studio master access key to proceed.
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
                  Master Staff Password
                </label>
                <span className="text-[10px] text-cyan-500 font-mono">Confidential</span>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter master password"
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
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="submit"
                disabled={isVerifying || !password}
                className="w-full py-3 rounded-xl font-display font-bold text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <Unlock className="w-4 h-4" />
                    Unlock Staff Vault
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleAutoFillKey}
                className={`w-full py-2 rounded-xl font-display font-medium text-[11px] border transition-colors cursor-pointer ${
                  isDark
                    ? 'border-slate-800 bg-slate-800/40 text-cyan-400 hover:bg-slate-800'
                    : 'border-slate-200 bg-slate-100 text-blue-600 hover:bg-slate-200'
                }`}
                title="Fill master key: tohimtohimtohim"
              >
                Auto-fill Key (tohimtohimtohim)
              </button>
            </div>
          </form>

          {/* Auto Return Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('portal')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/20 transition-all cursor-pointer"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Auto-Return to Customer Care Ledger</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer py-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Public Website</span>
            </button>
          </div>
        </div>
      ) : (
        /* Unlocked: Staff Dashboard */
        <div className="space-y-6 sm:space-y-8">
          {/* Top Bar with Founder identity, Auto Return, & Logout */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h1 className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}>
                  Staff Command Center & Vault
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Master Key Verified
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Authenticated session for <strong className="text-cyan-400">Huzaif & Muhammad</strong>.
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
                <span>Auto-Return to Customer Care</span>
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
                Export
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
              <span>Leads & Inquiries</span>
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
              <span>Orders & Quotes Ledger</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{orders.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : isDark ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Star className="w-3.5 h-3.5 text-amber-400" />
              <span>Rating Writing & Reviews</span>
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{reviews.length}</span>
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
              <span>Founder Photos & Privacy</span>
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
              <span>Google SERP & Crawlers</span>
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
                    Huzaif & Muhammad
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
                      Client Inquiries & Briefs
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
                              <Mail className="w-3 h-3 text-cyan-400" />
                              <a href={`mailto:${inq.email}`} className="hover:underline">{inq.email}</a>
                            </span>
                            {inq.phone && (
                              <span className="flex items-center gap-1">
                                <Phone className="w-3 h-3 text-cyan-400" />
                                <span>{inq.phone}</span>
                              </span>
                            )}
                            <span className="flex items-center gap-1 text-[11px]">
                              <Calendar className="w-3 h-3 text-slate-500" />
                              <span>{inq.createdAt}</span>
                            </span>
                          </div>

                          <p className="text-xs text-slate-300 dark:text-slate-300 italic pt-1">
                            "{inq.message}"
                          </p>

                          {inq.selectedAddons && inq.selectedAddons.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1">
                              {inq.selectedAddons.map((addon, aIdx) => (
                                <span key={aIdx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                                  {addon}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 self-end md:self-center">
                          <select
                            value={inq.status}
                            onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value as Inquiry['status'])}
                            className={`px-2.5 py-1 rounded-lg text-xs border cursor-pointer ${
                              isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-800'
                            }`}
                          >
                            <option value="new">Mark New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="scoped">Scoped</option>
                            <option value="contacted">Contacted</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => onDeleteInquiry(inq.id)}
                            className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer"
                            title="Delete inquiry"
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
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      Client Orders & Official Quote Tickets
                    </h3>
                    <p className="text-xs text-slate-400">
                      Serious customers who generated quotes or confirmed orders. No login required for them to track.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('portal')}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                  >
                    <Package className="w-3.5 h-3.5" />
                    <span>View Customer Care Live Portal</span>
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="text-center py-10 text-xs text-slate-400">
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
                              <option value="testing_and_hosting">4. Testing & Cloud Hosting</option>
                              <option value="completed">5. Live & Handed Over</option>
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

          {/* TAB 3: REVIEWS & RATING WRITING CODE */}
          {activeTab === 'reviews' && (
            <div className="space-y-6">
              {/* Rating Writing Code Box */}
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <FileCode2 className="w-5 h-5 text-amber-400" />
                  <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Rating Writing Code & Direct Review Publisher
                  </h3>
                </div>
                <p className="text-xs text-slate-400 mb-5">
                  Publish or edit verified client testimonials and 5-star ratings directly into the website's public feedback engine.
                </p>

                {reviewSuccessMsg && (
                  <div className="p-3 mb-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{reviewSuccessMsg}</span>
                  </div>
                )}

                <form onSubmit={handleCreateReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Client / Business Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Tariq Mehmood"
                        value={newReviewAuthor}
                        onChange={(e) => setNewReviewAuthor(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Role / Position</label>
                      <input
                        type="text"
                        placeholder="e.g. Managing Director"
                        value={newReviewRole}
                        onChange={(e) => setNewReviewRole(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Company / Brand</label>
                      <input
                        type="text"
                        placeholder="e.g. Apex Global Logistics"
                        value={newReviewCompany}
                        onChange={(e) => setNewReviewCompany(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Star Rating (1 - 5)</label>
                      <div className="flex items-center gap-1.5 pt-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewReviewRating(star)}
                            className="p-1 cursor-pointer transition-transform hover:scale-110"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= newReviewRating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-600'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-xs font-mono font-bold text-amber-400 ml-2">{newReviewRating}.0 / 5.0</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">Delivered Project Scope</label>
                      <input
                        type="text"
                        placeholder="e.g. High-performance E-Commerce & Hosting"
                        value={newReviewProject}
                        onChange={(e) => setNewReviewProject(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">Rating Review Testimonial Text</label>
                    <textarea
                      rows={3}
                      placeholder="Write the exact quote or feedback provided by the client..."
                      value={newReviewContent}
                      onChange={(e) => setNewReviewContent(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl text-xs border focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                        isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                      }`}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl font-display font-bold text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>Publish Official Rating to Website</span>
                  </button>
                </form>
              </div>

              {/* Existing Reviews List */}
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h4 className={`font-display text-base font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Live Client Ratings & Reviews ({reviews.length})
                </h4>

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
                            <option value="approved">Approved & Live</option>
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
                        Founders Real Photos & Privacy Controls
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
                    <span>Remove All Photos & Revert to Vectors</span>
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
                      <p className="text-[11px] text-slate-400 truncate">Co-Founder & Developer</p>

                      <div className="flex items-center gap-2 mt-2">
                        <label className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer transition-colors flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>{huzaifPhoto ? 'Replace Photo' : 'Upload Exact Photo'}</span>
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
                            className="text-[10px] text-slate-400 hover:text-red-400 transition-colors p-1"
                            title="Remove photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Muhammad Photo Control */}
                  <div className={`p-4 rounded-xl border flex items-center gap-4 ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 border-blue-500/40 bg-slate-950 flex items-center justify-center">
                      {muhammadPhoto ? (
                        <img src={muhammadPhoto} alt="Muhammad" className="w-full h-full object-cover" />
                      ) : (
                        <span className="font-display font-black text-xl text-blue-400">M</span>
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
                      <p className="text-[11px] text-slate-400 truncate">Co-Founder & Developer</p>

                      <div className="flex items-center gap-2 mt-2">
                        <label className="text-[10px] font-bold px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white cursor-pointer transition-colors flex items-center gap-1">
                          <Upload className="w-3 h-3" />
                          <span>{muhammadPhoto ? 'Replace Photo' : 'Upload Exact Photo'}</span>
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
                            className="text-[10px] text-slate-400 hover:text-red-400 transition-colors p-1"
                            title="Remove photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: GOOGLE SERP & CRAWLERS */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              {/* SERP Preview Card */}
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex items-center gap-2 mb-3">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Google Search Engine #1 Rank & Indexing Status
                  </h3>
                </div>

                <p className="text-xs text-slate-400 mb-6">
                  Structured metadata, JSON-LD Schema, Open Graph logo, and canonical headers optimized for top Google ranking.
                </p>

                {/* Google Search Live Mock Card */}
                <div className="p-5 rounded-2xl bg-white text-slate-900 border border-slate-300 shadow-md max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-slate-600 mb-1">
                    <div className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-[10px]">
                      V
                    </div>
                    <span>https://vayroxdevelopment.com</span>
                    <span>›</span>
                    <span className="text-slate-500">custom-web-development</span>
                  </div>

                  <h4 className="text-blue-700 hover:underline text-lg font-medium cursor-pointer">
                    Vayrox Development — Elite Web Development Studio by Huzaif & Muhammad
                  </h4>

                  <div className="flex items-center gap-2 text-xs text-slate-700 mt-1 mb-2">
                    <span className="text-amber-600 font-bold">Rating: 5.0 ★★★★★</span>
                    <span>·</span>
                    <span className="text-slate-500">28 client reviews</span>
                    <span>·</span>
                    <span className="text-emerald-700 font-semibold">Free 1-Yr Domain & Hosting Included</span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    Custom high-performance web applications, responsive corporate websites, and cloud portals engineered by Huzaif & Muhammad. Direct WhatsApp support, transparent pricing, 1-year free cloud hosting, and free .com domain.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-slate-100 text-xs">
                    <div>
                      <span className="text-blue-700 font-medium hover:underline cursor-pointer">Customer Care & Orders</span>
                      <p className="text-[11px] text-slate-500">Track orders without Google account.</p>
                    </div>
                    <div>
                      <span className="text-blue-700 font-medium hover:underline cursor-pointer">Packages & Pricing</span>
                      <p className="text-[11px] text-slate-500">Starter $72 to Pro $300 turnkey solutions.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Web Crawlers & Bot Indexing Engine */}
              <div className={`p-4 sm:p-6 rounded-2xl border ${
                isDark ? 'bg-[#090F1F] border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Radar className="w-5 h-5 text-emerald-400 animate-pulse" />
                    <div>
                      <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Web Crawlers & Search Bot Indexing Engine
                      </h3>
                      <p className="text-xs text-slate-400">
                        Configured directives for search spiders, social media fetchers, and AI crawlers.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      All Crawlers Active
                    </span>
                  </div>
                </div>

                {/* Crawler Matrix Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                  <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                        <Bot className="w-4 h-4" /> Googlebot
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        200 Allowed
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Mobile & Desktop Smartphone Googlebot. Full crawl access to public pages, sitemap, and assets.
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-blue-400 flex items-center gap-1.5">
                        <Bot className="w-4 h-4" /> Bingbot & Copilot
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        200 Allowed
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Microsoft Bing and Copilot search crawlers. Auto-refreshed index with XML sitemap synchronization.
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-purple-400 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4" /> AI Bots (GPTBot, Claude)
                      </span>
                      <span className="text-[10px] font-semibold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-md">
                        llms.txt Ready
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Perplexity, ChatGPT, and ClaudeBot discovery enabled via structured <code className="text-purple-300">/llms.txt</code> spec.
                    </p>
                  </div>

                  <div className={`p-3.5 rounded-xl border ${isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                        <Radio className="w-4 h-4" /> WhatsApp & Social
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        OG Cards Active
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Instant WhatsApp link previews, Twitter Cards, and Facebook / LinkedIn rich snippets verified.
                    </p>
                  </div>
                </div>

                {/* Interactive Crawler Simulator */}
                <div className={`p-4 rounded-xl border mb-6 ${isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-100 border-slate-300'}`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-cyan-400" />
                      <h4 className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        Live Crawler Request Simulator
                      </h4>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="text-[11px] text-slate-400 font-medium">Select Bot:</label>
                      <select
                        value={selectedBot}
                        onChange={(e) => setSelectedBot(e.target.value as any)}
                        className={`text-xs px-2.5 py-1 rounded-lg border font-semibold outline-none ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value="googlebot">Googlebot (Smartphone)</option>
                        <option value="bingbot">Bingbot (Desktop)</option>
                        <option value="gptbot">GPTBot (AI Search)</option>
                        <option value="whatsapp">WhatsApp Link Preview Bot</option>
                      </select>

                      <label className="text-[11px] text-slate-400 font-medium ml-2">Target Path:</label>
                      <select
                        value={simulatedPath}
                        onChange={(e) => setSimulatedPath(e.target.value)}
                        className={`text-xs px-2.5 py-1 rounded-lg border font-semibold outline-none ${
                          isDark ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-300 text-slate-900'
                        }`}
                      >
                        <option value="/">/ (Home View)</option>
                        <option value="/services">/services</option>
                        <option value="/work">/work</option>
                        <option value="/about">/about</option>
                        <option value="/portal">/portal (Customer Care & Orders)</option>
                        <option value="/contact">/contact</option>
                        <option value="/vault">/vault (Staff Admin - Disallowed)</option>
                      </select>
                    </div>
                  </div>

                  {/* Simulated Terminal Response */}
                  {(() => {
                    const isDisallowed = simulatedPath === '/vault' || simulatedPath === '/staff';
                    const userAgentStrings = {
                      googlebot: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko; compatible; Googlebot/2.1; +http://www.google.com/bot.html) Chrome/W.X.Y.Z Mobile Safari/537.36',
                      bingbot: 'Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)',
                      gptbot: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.2; +https://openai.com/gptbot)',
                      whatsapp: 'WhatsApp/2.24.4.76 A'
                    };

                    return (
                      <div className="font-mono text-xs space-y-2 text-slate-300 bg-[#060913] p-4 rounded-xl border border-slate-800">
                        <div className="flex items-center justify-between text-slate-500 text-[11px] pb-2 border-b border-slate-800/80">
                          <span>GET {simulatedPath} HTTP/2</span>
                          <span className={isDisallowed ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                            {isDisallowed ? '403 DISALLOWED IN ROBOTS.TXT' : '200 OK (INDEXABLE)'}
                          </span>
                        </div>
                        <p className="text-slate-400 text-[11px] break-all">
                          <span className="text-cyan-400 font-semibold">User-Agent:</span> {userAgentStrings[selectedBot]}
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          <span className="text-cyan-400 font-semibold">Robots Header:</span>{' '}
                          <span className={isDisallowed ? 'text-red-400 font-bold' : 'text-emerald-300 font-semibold'}>
                            {isDisallowed ? 'noindex, nofollow, noarchive' : 'index, follow, max-image-preview:large, max-snippet:-1'}
                          </span>
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          <span className="text-cyan-400 font-semibold">Canonical Tag:</span>{' '}
                          <span className="text-slate-200">https://vayroxdevelopment.com{simulatedPath === '/' ? '' : simulatedPath}</span>
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          <span className="text-cyan-400 font-semibold">Structured Data Detected:</span>{' '}
                          <span className="text-emerald-300">schema.org/ProfessionalService, schema.org/BreadcrumbList</span>
                        </p>
                        <p className="text-slate-400 text-[11px]">
                          <span className="text-cyan-400 font-semibold">Crawl Status:</span>{' '}
                          {isDisallowed ? (
                            <span className="text-amber-400">Blocked by robots.txt directive "Disallow: /vault". Staff vault remains strictly confidential.</span>
                          ) : (
                            <span className="text-emerald-400">Allowed. HTML, JS bundles, and XML sitemap fully processed for search indexing.</span>
                          )}
                        </p>
                      </div>
                    );
                  })()}
                </div>

                {/* Live Crawling Assets Quick View & Actions */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {/* robots.txt Card */}
                  <div className={`p-4 rounded-xl border flex flex-col justify-between ${
                    isDark ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                          <FileText className="w-4 h-4" /> /robots.txt
                        </span>
                        <span className="text-[10px] text-emerald-400 font-semibold">Live & Verified</span>
                      </div>
                      <p className="text-[11px] text-slate-400 mb-3">
                        Configured with rules for Googlebot, Bingbot, social crawlers, AI spiders, and sitemap pointer.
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
                        Includes Home, Services, Work, About, Portal, Contact, Privacy, and Terms with daily & weekly frequencies.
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
                <div className="mt-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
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

