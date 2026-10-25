import React, { useState, useEffect } from 'react';
import { NavPage, Inquiry, ClientOrder, ClientReview, PlanItem, PlanCategory, AuditLog } from '../types';
import { STAFF_MASTER_PASSWORD, STUDIO_INFO, ALL_UNIFIED_PLANS } from '../data/studioData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { sanitizeInput, checkRateLimit } from '../utils/seoAndSecurity';
import { AdminConfirmationModal } from '../components/AdminConfirmationModal';
import { ToastNotification, ToastItem } from '../components/ToastNotification';
import { exportToCSV } from '../utils/csvExport';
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
  Save,
  MessageSquare,
  History,
  FileSpreadsheet,
  XCircle,
  HelpCircle,
  Send,
  SlidersHorizontal,
  Key
} from 'lucide-react';

interface StaffVaultViewProps {
  onNavigate: (page: NavPage) => void;
  isAuthenticated: boolean;
  onSetAuthenticated: (authed: boolean) => void;
  inquiries: Inquiry[];
  onUpdateInquiryStatus: (id: string, status: Inquiry['status']) => void;
  onDeleteInquiry: (id: string) => void;
  onUpdateInquiryNotes?: (id: string, notes: string) => void;
  orders?: ClientOrder[];
  onUpdateOrderStatus?: (id: string, status: ClientOrder['status']) => void;
  onDeleteOrder?: (id: string) => void;
  reviews?: ClientReview[];
  onUpdateReviewStatus?: (id: string, status: 'approved' | 'pending' | 'hidden') => void;
  onToggleReviewVerified?: (id: string, verified: boolean) => void;
  onAddReview?: (review: ClientReview) => void;
  onDeleteReview?: (id: string) => void;
  plans?: PlanItem[];
  onAddPlan?: (plan: PlanItem) => void;
  onUpdatePlan?: (plan: PlanItem) => void;
  onDeletePlan?: (planId: string) => void;
  onResetPlans?: () => void;
}

export const StaffVaultView: React.FC<StaffVaultViewProps> = ({
  onNavigate,
  isAuthenticated,
  onSetAuthenticated,
  inquiries,
  onUpdateInquiryStatus,
  onDeleteInquiry,
  onUpdateInquiryNotes,
  orders = [],
  onUpdateOrderStatus,
  onDeleteOrder,
  reviews = [],
  onUpdateReviewStatus,
  onToggleReviewVerified,
  onAddReview,
  onDeleteReview,
  plans = ALL_UNIFIED_PLANS,
  onAddPlan,
  onUpdatePlan,
  onDeletePlan,
  onResetPlans
}) => {
  const isDark = true;

  // Single Master Password State & Rate Limiting
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [attemptsRemaining, setAttemptsRemaining] = useState<number | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number | null>(null);

  // Active Tab State (8 tabs for Phase 2)
  const [activeTab, setActiveTab] = useState<'inquiries' | 'orders' | 'reviews' | 'audit' | 'plans' | 'photos' | 'security' | 'seo'>('inquiries');

  // A6: Toast Notification System
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToasts((prev) => [...prev, { id: `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, message }]);
  };
  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // A1: Delete Confirmation Modal State
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // A2: Audit Logs State
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    {
      id: 'log-sys-init',
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      action: 'SYSTEM_BOOT',
      targetType: 'system',
      adminName: 'System Engine',
      details: 'Studio storage engine initialized with audit logging & secure authentication tracking.'
    }
  ]);
  const [auditFilter, setAuditFilter] = useState<string>('all');
  const [auditSearch, setAuditSearch] = useState<string>('');

  // Fetch Audit Logs from Backend
  const fetchAuditLogs = async () => {
    try {
      const token = sessionStorage.getItem('vayrox_staff_token');
      const res = await fetch('/api/admin/audit-logs', {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setAuditLogs(data);
        }
      }
    } catch {
      // Offline fallback: keep local audit logs
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchAuditLogs();
    }
  }, [isAuthenticated, activeTab]);

  // Record Audit Log Helper (local and backend)
  const logAuditAction = async (action: string, targetType: AuditLog['targetType'], details: string, targetId?: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      action,
      targetType,
      targetId,
      adminName: 'Huzaif & Muhammad',
      details
    };
    setAuditLogs((prev) => [newLog, ...prev]);

    try {
      const token = sessionStorage.getItem('vayrox_staff_token');
      await fetch('/api/admin/audit-logs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          action,
          targetType,
          targetId,
          adminName: 'Huzaif & Muhammad',
          details
        })
      });
    } catch {
      // Network silent fail
    }
  };

  // Inquiries State & CRM Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [notesContent, setNotesContent] = useState<string>('');

  // Orders State & Filters
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');

  // Reviews Engine State & Filters (Rule F1)
  const [reviewSearchQuery, setReviewSearchQuery] = useState('');
  const [reviewStatusFilter, setReviewStatusFilter] = useState<string>('all');
  const [isAddReviewModalOpen, setIsAddReviewModalOpen] = useState(false);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewCompany, setNewReviewCompany] = useState('');
  const [newReviewRole, setNewReviewRole] = useState('Client');
  const [newReviewContent, setNewReviewContent] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewProjectType, setNewReviewProjectType] = useState('Business Website');
  const [newReviewVerified, setNewReviewVerified] = useState(true);
  const [newReviewStatus, setNewReviewStatus] = useState<'approved' | 'pending' | 'hidden'>('approved');

  // Security / Password Change State (A5)
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordChangeError, setPasswordChangeError] = useState('');
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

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

  // Founder Exact Photo states
  const [huzaifPhoto, setHuzaifPhoto] = useState<string | null>(() => localStorage.getItem('vayrox_exact_photo_huzaif'));
  const [muhammadPhoto, setMuhammadPhoto] = useState<string | null>(() => localStorage.getItem('vayrox_exact_photo_muhammad'));
  const [photoWipeSuccess, setPhotoWipeSuccess] = useState(false);

  // Crawler & Indexing Simulator State
  const [selectedBot, setSelectedBot] = useState<'googlebot' | 'bingbot' | 'gptbot' | 'whatsapp'>('googlebot');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFile(label);
    showToast(`Copied ${label} to clipboard!`, 'info');
    setTimeout(() => setCopiedFile(null), 2500);
  };

  // Lockout countdown timer
  useEffect(() => {
    if (!lockoutSeconds || lockoutSeconds <= 0) return;
    const interval = setInterval(() => {
      setLockoutSeconds((prev) => {
        if (!prev || prev <= 1) {
          clearInterval(interval);
          setErrorMessage('');
          return null;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutSeconds]);

  // A4: Login Handler with Server & Client Rate Limiting
  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Check client rate limiting as safety
    const rateCheck = checkRateLimit('staff_vault_pin', 5, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      setLockoutSeconds(rateCheck.retryAfterSeconds);
      setErrorMessage(`Too many incorrect attempts. Account locked for ${rateCheck.retryAfterSeconds} seconds.`);
      return;
    }

    setIsVerifying(true);

    try {
      // Attempt backend verification with real rate-limiting and audit log
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: password.trim(),
          adminName: 'Huzaif & Muhammad'
        })
      });

      const data = await res.json();

      if (res.status === 429) {
        setLockoutSeconds(data.retryAfterSeconds || 15 * 60);
        setErrorMessage(data.error || 'Terminal locked due to excessive failed attempts.');
        setIsVerifying(false);
        return;
      }

      if (res.ok && data.success) {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('vayrox_staff_authed', 'true');
          if (data.token) {
            sessionStorage.setItem('vayrox_staff_token', data.token);
          }
        }
        onSetAuthenticated(true);
        setErrorMessage('');
        showToast('Vault unlocked. Welcome Huzaif & Muhammad.', 'success');
      } else {
        const remaining = data.remainingAttempts !== undefined ? data.remainingAttempts : rateCheck.attemptsLeft;
        setAttemptsRemaining(remaining);
        setErrorMessage(data.error || `Incorrect password. ${remaining} attempt(s) remaining.`);
      }
    } catch {
      // Offline fallback: check against hardcoded key
      const cleanInput = sanitizeInput(password.trim()).toLowerCase();
      if (cleanInput === STAFF_MASTER_PASSWORD.toLowerCase()) {
        if (typeof window !== 'undefined') {
          sessionStorage.setItem('vayrox_staff_authed', 'true');
        }
        onSetAuthenticated(true);
        setErrorMessage('');
        showToast('Vault unlocked in offline mode.', 'success');
      } else {
        setErrorMessage(`Incorrect password. ${rateCheck.attemptsLeft} attempt(s) remaining.`);
        setAttemptsRemaining(rateCheck.attemptsLeft);
      }
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogout = async () => {
    const token = sessionStorage.getItem('vayrox_staff_token');
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch {
        // network ignore
      }
    }
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('vayrox_staff_authed');
      sessionStorage.removeItem('vayrox_staff_token');
    }
    onSetAuthenticated(false);
    setPassword('');
    showToast('Terminal session locked safely.', 'info');
  };

  // A5: Password Change Form Handler
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordChangeError('');
    setPasswordChangeSuccess('');

    if (!currentPasswordInput) {
      setPasswordChangeError('Please enter your current master password.');
      return;
    }
    if (newPasswordInput.length < 8) {
      setPasswordChangeError('New master password must be at least 8 characters long.');
      return;
    }
    if (newPasswordInput !== confirmPasswordInput) {
      setPasswordChangeError('New passwords do not match. Please verify both fields.');
      return;
    }

    setIsChangingPassword(true);
    const token = sessionStorage.getItem('vayrox_staff_token');

    try {
      const res = await fetch('/api/admin/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          currentPassword: currentPasswordInput.trim(),
          newPassword: newPasswordInput.trim(),
          adminName: 'Huzaif & Muhammad'
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setPasswordChangeSuccess('Master password changed and saved to studio database!');
        setCurrentPasswordInput('');
        setNewPasswordInput('');
        setConfirmPasswordInput('');
        showToast('Master password successfully updated!', 'success');
        logAuditAction('PASSWORD_CHANGED', 'auth', 'Studio master password changed via settings.');
      } else {
        setPasswordChangeError(data.error || 'Failed to update password.');
      }
    } catch (err: any) {
      setPasswordChangeError(err.message || 'Network error updating password.');
    } finally {
      setIsChangingPassword(false);
    }
  };

  // A8: Export Handlers
  const handleExportInquiriesCSV = () => {
    exportToCSV(
      inquiries.map((i) => ({
        id: i.id,
        name: i.name,
        email: i.email,
        phone: i.phone || 'N/A',
        plan: i.selectedPlan,
        status: i.status,
        createdAt: i.createdAt,
        message: i.message,
        notes: i.notes || 'None'
      })),
      [
        { key: 'id', label: 'Inquiry ID' },
        { key: 'name', label: 'Lead Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'plan', label: 'Selected Plan' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Received At' },
        { key: 'message', label: 'Client Message' },
        { key: 'notes', label: 'Internal Notes' }
      ],
      'vayrox-leads'
    );
    showToast('Inquiries exported to CSV.', 'success');
    logAuditAction('DATA_EXPORT', 'inquiry', 'Exported inquiries to CSV.');
  };

  const handleExportInquiriesJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(inquiries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `vayrox-inquiries-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast('Inquiries exported to JSON.', 'success');
    logAuditAction('DATA_EXPORT', 'inquiry', 'Exported inquiries to JSON.');
  };

  const handleExportReviewsCSV = () => {
    exportToCSV(
      reviews.map((r) => ({
        id: r.id,
        author: r.author,
        company: r.company,
        role: r.role,
        rating: r.rating,
        verified: r.verified ? 'YES' : 'NO',
        status: r.status,
        date: r.date || 'N/A',
        content: r.content
      })),
      [
        { key: 'id', label: 'Review ID' },
        { key: 'author', label: 'Author Name' },
        { key: 'company', label: 'Company' },
        { key: 'role', label: 'Role' },
        { key: 'rating', label: 'Stars' },
        { key: 'verified', label: 'Verified by Admin' },
        { key: 'status', label: 'Publication Status' },
        { key: 'date', label: 'Date' },
        { key: 'content', label: 'Review Text' }
      ],
      'vayrox-reviews'
    );
    showToast('Reviews exported to CSV.', 'success');
    logAuditAction('DATA_EXPORT', 'review', 'Exported reviews ledger to CSV.');
  };

  const handleExportOrdersCSV = () => {
    exportToCSV(
      orders.map((o) => ({
        id: o.id,
        customerName: o.customerName,
        customerEmail: o.customerEmail,
        plan: o.plan,
        pricePKR: o.pricePKR || 'N/A',
        priceUSD: o.priceUSD || 'N/A',
        status: o.status,
        createdAt: o.createdAt,
        freeHosting: o.freeHostingIncluded ? 'Included' : 'No'
      })),
      [
        { key: 'id', label: 'Order ID' },
        { key: 'customerName', label: 'Client Name' },
        { key: 'customerEmail', label: 'Email' },
        { key: 'plan', label: 'Plan' },
        { key: 'pricePKR', label: 'Price (PKR)' },
        { key: 'priceUSD', label: 'Price (USD)' },
        { key: 'status', label: 'Status' },
        { key: 'createdAt', label: 'Created At' },
        { key: 'freeHosting', label: 'Free Hosting' }
      ],
      'vayrox-orders'
    );
    showToast('Orders exported to CSV.', 'success');
  };

  // Inquiry Notes Save
  const handleSaveInquiryNotes = (id: string) => {
    if (onUpdateInquiryNotes) {
      onUpdateInquiryNotes(id, notesContent);
    }
    setEditingNotesId(null);
    showToast('Internal note saved.', 'success');
    logAuditAction('INQUIRY_NOTE_SAVED', 'inquiry', `Saved internal note on lead #${id}.`, id);
  };

  // F1: Add Verified Review
  const handleCreateReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewAuthor.trim() || !newReviewContent.trim()) {
      showToast('Author name and review content are required.', 'error');
      return;
    }

    const reviewToAdd: ClientReview = {
      id: `rev-${Date.now()}`,
      author: sanitizeInput(newReviewAuthor.trim()),
      company: sanitizeInput(newReviewCompany.trim() || 'Verified Client'),
      role: sanitizeInput(newReviewRole.trim() || 'Client'),
      content: sanitizeInput(newReviewContent.trim()),
      rating: newReviewRating,
      projectType: sanitizeInput(newReviewProjectType.trim() || 'Web Platform'),
      timeAgo: 'Just now',
      verified: newReviewVerified,
      status: newReviewStatus,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    if (onAddReview) {
      onAddReview(reviewToAdd);
    }

    // Also sync to backend API
    const token = sessionStorage.getItem('vayrox_staff_token');
    fetch('/api/admin/reviews', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(reviewToAdd)
    }).catch(() => {});

    showToast(
      newReviewVerified && newReviewStatus === 'approved'
        ? `Review by "${reviewToAdd.author}" verified and published publicly!`
        : `Review by "${reviewToAdd.author}" saved to vault.`,
      'success'
    );

    logAuditAction(
      'REVIEW_CREATED',
      'review',
      `Added review from "${reviewToAdd.author}" (Verified: ${reviewToAdd.verified}, Status: ${reviewToAdd.status}).`,
      reviewToAdd.id
    );

    setIsAddReviewModalOpen(false);
    setNewReviewAuthor('');
    setNewReviewCompany('');
    setNewReviewRole('Client');
    setNewReviewContent('');
    setNewReviewRating(5);
  };

  // Toggle Review Verified (F1)
  const handleToggleVerified = (rev: ClientReview) => {
    const nextVerified = !rev.verified;
    if (onToggleReviewVerified) {
      onToggleReviewVerified(rev.id, nextVerified);
    }

    // Sync to backend
    const token = sessionStorage.getItem('vayrox_staff_token');
    fetch(`/api/admin/reviews/${rev.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ verified: nextVerified })
    }).catch(() => {});

    showToast(
      nextVerified
        ? `Marked "${rev.author}" as VERIFIED (eligible for public display if approved).`
        : `Marked "${rev.author}" as UNVERIFIED (hidden from public site).`,
      'info'
    );

    logAuditAction(
      'REVIEW_VERIFICATION_TOGGLED',
      'review',
      `Changed verification status of review #${rev.id} to ${nextVerified ? 'VERIFIED' : 'UNVERIFIED'}.`,
      rev.id
    );
  };

  // Change Review Status (F1)
  const handleChangeReviewStatus = (id: string, status: 'approved' | 'pending' | 'hidden') => {
    if (onUpdateReviewStatus) {
      onUpdateReviewStatus(id, status);
    }
    const token = sessionStorage.getItem('vayrox_staff_token');
    fetch(`/api/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ status })
    }).catch(() => {});

    showToast(`Review status updated to ${status}.`, 'info');
    logAuditAction('REVIEW_STATUS_CHANGED', 'review', `Changed review #${id} status to "${status}".`, id);
  };

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inq.selectedPlan.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (inq.phone && inq.phone.includes(searchQuery));
    const matchesStatus = statusFilter === 'all' || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Orders
  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.customerName.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      o.customerEmail.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      o.id.toLowerCase().includes(orderSearchQuery.toLowerCase());
    const matchesStatus = orderStatusFilter === 'all' || o.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Filtered Reviews
  const filteredReviews = reviews.filter((r) => {
    const matchesSearch =
      r.author.toLowerCase().includes(reviewSearchQuery.toLowerCase()) ||
      r.company.toLowerCase().includes(reviewSearchQuery.toLowerCase()) ||
      r.content.toLowerCase().includes(reviewSearchQuery.toLowerCase());
    
    if (reviewStatusFilter === 'verified_only') return matchesSearch && r.verified === true;
    if (reviewStatusFilter === 'unverified_only') return matchesSearch && !r.verified;
    if (reviewStatusFilter === 'approved') return matchesSearch && r.status === 'approved';
    if (reviewStatusFilter === 'pending') return matchesSearch && r.status === 'pending';
    if (reviewStatusFilter === 'hidden') return matchesSearch && r.status === 'hidden';
    return matchesSearch;
  });

  // Filtered Audit Logs
  const filteredAuditLogs = auditLogs.filter((log) => {
    const matchesCategory = auditFilter === 'all' || log.targetType === auditFilter;
    const matchesSearch =
      log.action.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.details.toLowerCase().includes(auditSearch.toLowerCase()) ||
      log.adminName.toLowerCase().includes(auditSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Filtered Plans
  const filteredPlans = plans.filter((p) => {
    const matchesCategory = planCategoryFilter === 'all' || p.category === planCategoryFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(planSearch.toLowerCase()) ||
      p.tagline.toLowerCase().includes(planSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(planSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Metrics Calculations
  const verifiedReviewsCount = reviews.filter((r) => r.verified === true && r.status === 'approved').length;
  const pendingReviewsCount = reviews.filter((r) => r.status === 'pending').length;
  const newLeadsCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Staff Vault & Pipeline CRM', page: 'staff' }]}
        onNavigate={onNavigate}
        isDark={isDark}
      />

      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-10 space-y-8">
        {/* If Not Authenticated: Display the Single Password Gate with Rate Limiting */}
        {!isAuthenticated ? (
          <div className="max-w-md mx-auto space-y-6">
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C47748]/15 border border-[#C47748]/30 text-[#C47748] flex items-center justify-center shadow-lg shadow-black/40">
                <Lock className="w-7 h-7" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-mono font-medium tracking-wide bg-[#20201D] text-[#C47748] border border-[#C47748]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C47748]" />
                <span>Private Gate &bull; /admin/hm</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] tracking-tight">
                Staff Admin Login
              </h1>

              <p className="font-sans text-xs sm:text-sm text-[#AAA69F] max-w-sm mx-auto leading-relaxed">
                Command center restricted to <strong className="text-[#C47748]">Huzaif &amp; Muhammad</strong>. Enter your master password to unlock pipeline controls.
              </p>
            </div>

            {/* Form */}
            <form
              onSubmit={handleVerify}
              className="p-6 sm:p-8 rounded-3xl border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#F4F0E8] shadow-2xl space-y-4"
            >
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2 font-mono">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {lockoutSeconds !== null && lockoutSeconds > 0 && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2 font-mono">
                  <Clock className="w-4 h-4 shrink-0 animate-spin" />
                  <span>Terminal locked: retry in {lockoutSeconds} seconds</span>
                </div>
              )}

              <div className="space-y-1.5 text-left">
                <div className="flex items-center justify-between text-xs font-mono">
                  <label className="text-[#AAA69F]">
                    Admin Master Key
                  </label>
                  <span className="text-[10px] text-[#C47748]">
                    {attemptsRemaining !== null ? `${attemptsRemaining} attempts left` : '5 attempts max'}
                  </span>
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter master password..."
                    value={password}
                    disabled={lockoutSeconds !== null && lockoutSeconds > 0}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMessage) setErrorMessage('');
                    }}
                    autoFocus
                    className="w-full pl-4 pr-11 py-3 rounded-xl text-sm font-mono border border-[rgba(244,240,232,0.16)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748] focus:ring-1 focus:ring-[#C47748] transition-all disabled:opacity-50"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#AAA69F] hover:text-[#F4F0E8] p-1 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifying || !password.trim() || (lockoutSeconds !== null && lockoutSeconds > 0)}
                className="w-full py-3.5 px-5 rounded-xl font-sans font-semibold text-xs sm:text-sm bg-[#C47748] hover:bg-[#B0653B] text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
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

              <div className="pt-2 text-center text-[11px] text-[#827C74] font-mono">
                A4 Rate Guard: 5 failed attempts locks terminal for 15m.
              </div>
            </form>
          </div>
        ) : (
          /* Authenticated Staff Vault UI */
          <div className="space-y-6">
            {/* Top Bar with Logout & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[rgba(244,240,232,0.1)]">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#F4F0E8]">
                    Staff Command Center &amp; Vault
                  </h1>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Session Active
                  </span>
                </div>
                <p className="text-xs text-[#AAA69F] mt-0.5">
                  Authenticated session for <strong className="text-[#C47748]">Huzaif &amp; Muhammad</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('portal')}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#C47748]/10 border border-[#C47748]/25 text-[#C47748] hover:bg-[#C47748]/20 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Jump directly to Customer Care Portal"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Customer Care</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[rgba(244,240,232,0.15)] bg-[#20201D] text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#252421] transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#C47748]" />
                  <span>Website</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Lock Vault</span>
                </button>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
                <div className="text-[11px] font-semibold text-[#AAA69F]">Total Leads</div>
                <div className="font-serif text-2xl font-bold mt-1 text-[#F4F0E8]">
                  {inquiries.length}
                </div>
                <div className="text-[10px] text-emerald-400 mt-0.5 font-mono">
                  {newLeadsCount} new requiring reply
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
                <div className="text-[11px] font-semibold text-[#AAA69F]">Active Orders</div>
                <div className="font-serif text-2xl font-bold mt-1 text-[#F4F0E8]">
                  {orders.length}
                </div>
                <div className="text-[10px] text-[#C47748] mt-0.5">Tracking quotes &amp; builds</div>
              </div>

              <div className="p-4 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
                <div className="text-[11px] font-semibold text-[#AAA69F]">Client Testimonials (F1)</div>
                <div className="font-serif text-2xl font-bold mt-1 text-[#F4F0E8]">
                  {verifiedReviewsCount}
                </div>
                <div className={`text-[10px] mt-0.5 ${verifiedReviewsCount > 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {verifiedReviewsCount > 0 ? 'Showing on public site' : 'Hidden publicly (Rule F1)'}
                </div>
              </div>

              <div className="p-4 rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D]">
                <div className="text-[11px] font-semibold text-[#AAA69F]">Studio Security</div>
                <div className="font-serif text-base font-bold mt-1 text-[#F4F0E8] truncate">
                  Master Encrypted
                </div>
                <div className="text-[10px] text-emerald-400 mt-0.5 font-mono">
                  Audit Logging ON
                </div>
              </div>
            </div>

            {/* Tab Navigation (8 Tabs) */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-[rgba(244,240,232,0.1)] pb-3">
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'inquiries'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Leads &amp; Inquiries</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{inquiries.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'orders'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>Orders &amp; Quotes</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{orders.length}</span>
              </button>

              {/* TAB 3: REVIEWS ENGINE (F1) */}
              <button
                type="button"
                onClick={() => setActiveTab('reviews')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                <span>Reviews &amp; Verification</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${verifiedReviewsCount > 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-black/20 text-[#AAA69F]'}`}>
                  {reviews.length}
                </span>
              </button>

              {/* TAB 4: AUDIT LEDGER (A2) */}
              <button
                type="button"
                onClick={() => setActiveTab('audit')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'audit'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <History className="w-3.5 h-3.5" />
                <span>Audit Ledger</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{auditLogs.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('plans')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'plans'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Plans &amp; Offers</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20">{plans.length}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('photos')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'photos'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Founders</span>
              </button>

              {/* TAB 7: SECURITY & SETTINGS (A5) */}
              <button
                type="button"
                onClick={() => setActiveTab('security')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'security'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Key className="w-3.5 h-3.5" />
                <span>Security &amp; Key</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('seo')}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'seo'
                    ? 'bg-[#C47748] text-white shadow-md shadow-[#C47748]/20'
                    : 'text-[#AAA69F] hover:text-[#F4F0E8] hover:bg-[#20201D]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>SEO &amp; Crawlers</span>
              </button>
            </div>

            {/* TAB 1: INQUIRIES / LEADS CRM */}
            {activeTab === 'inquiries' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                        Client Inquiries &amp; Project Briefs
                      </h2>
                      <p className="text-xs text-[#AAA69F]">Review scopes, manage follow-ups, and add internal notes.</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportInquiriesCSV}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#171715] hover:bg-[#252421] text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] transition-colors flex items-center gap-1.5 cursor-pointer"
                        title="Download leads as CSV spreadsheet"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Export CSV</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleExportInquiriesJSON}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#171715] hover:bg-[#252421] text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 text-[#C47748]" />
                        <span>JSON</span>
                      </button>
                    </div>
                  </div>

                  {/* Filters Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA69F]" />
                      <input
                        type="text"
                        placeholder="Search leads by name, email, plan, phone..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748]"
                      />
                    </div>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] focus:outline-none focus:border-[#C47748] cursor-pointer"
                    >
                      <option value="all">All Statuses ({inquiries.length})</option>
                      <option value="new">New ({inquiries.filter((i) => i.status === 'new').length})</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="scoped">Scoped</option>
                      <option value="contacted">Contacted</option>
                    </select>
                  </div>

                  {/* Leads List */}
                  {filteredInquiries.length === 0 ? (
                    /* A7: Empty State */
                    <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[rgba(244,240,232,0.1)] space-y-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[#171715] flex items-center justify-center text-[#AAA69F]">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="font-serif text-base font-bold text-[#F4F0E8]">No matching leads</div>
                      <p className="text-xs text-[#AAA69F] max-w-sm mx-auto">
                        {searchQuery || statusFilter !== 'all'
                          ? 'No inquiries match the current search or status filter. Try resetting filters.'
                          : 'No client proposals have been submitted yet. Submissions from the contact form appear here.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredInquiries.map((inq) => {
                        const cleanPhone = inq.phone ? inq.phone.replace(/[^0-9]/g, '') : '';
                        const isEditingThisNote = editingNotesId === inq.id;

                        return (
                          <div
                            key={inq.id}
                            className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] hover:border-[rgba(244,240,232,0.2)] transition-all space-y-3"
                          >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                              <div className="space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-serif font-bold text-base text-[#F4F0E8]">
                                    {inq.name}
                                  </span>
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#C47748]/15 text-[#C47748] border border-[#C47748]/30">
                                    {inq.selectedPlan}
                                  </span>
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                                    inq.status === 'new'
                                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                      : inq.status === 'contacted'
                                      ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                                      : 'bg-slate-500/15 text-slate-300 border border-slate-700'
                                  }`}>
                                    {inq.status}
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-3 text-xs text-[#AAA69F]">
                                  <a
                                    href={`mailto:${inq.email}?subject=Vayrox%20Development%20Proposal%20for%20${encodeURIComponent(inq.selectedPlan)}`}
                                    className="flex items-center gap-1 hover:text-[#C47748] transition-colors"
                                  >
                                    <Mail className="w-3 h-3 text-[#C47748]" /> {inq.email}
                                  </a>

                                  {inq.phone && (
                                    <span className="flex items-center gap-1">
                                      <Phone className="w-3 h-3 text-emerald-400" /> {inq.phone}
                                    </span>
                                  )}

                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-[#AAA69F]" /> {inq.createdAt}
                                  </span>
                                </div>

                                <p className="text-xs text-[#E5E1D8] bg-[#20201D] p-3 rounded-xl border border-[rgba(244,240,232,0.06)] leading-relaxed italic">
                                  "{inq.message}"
                                </p>

                                {inq.selectedAddons && inq.selectedAddons.length > 0 && (
                                  <div className="flex flex-wrap gap-1 pt-1">
                                    {inq.selectedAddons.map((add, aIdx) => (
                                      <span key={aIdx} className="text-[10px] px-2 py-0.5 rounded bg-[#20201D] text-[#AAA69F] border border-[rgba(244,240,232,0.1)]">
                                        +{add}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>

                              {/* Controls */}
                              <div className="flex flex-row md:flex-col items-end gap-2 shrink-0">
                                <div className="flex items-center gap-1.5">
                                  {/* Quick WhatsApp Link */}
                                  {cleanPhone && (
                                    <a
                                      href={`https://wa.me/${cleanPhone}?text=Hi%20${encodeURIComponent(inq.name)},%20this%20is%20Huzaif%20and%20Muhammad%20from%20Vayrox%20Development%20following%20up%20on%20your%20${encodeURIComponent(inq.selectedPlan)}%20inquiry.`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-colors flex items-center gap-1"
                                      title="Open chat on WhatsApp"
                                    >
                                      <Send className="w-3 h-3" />
                                      <span>WhatsApp</span>
                                    </a>
                                  )}

                                  {/* Email button */}
                                  <a
                                    href={`mailto:${inq.email}?subject=Vayrox%20Development%20Proposal%20for%20${encodeURIComponent(inq.selectedPlan)}`}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] hover:bg-[#252421] transition-colors flex items-center gap-1"
                                    title="Send proposal email"
                                  >
                                    <Mail className="w-3 h-3 text-[#C47748]" />
                                    <span>Email</span>
                                  </a>
                                </div>

                                <div className="flex items-center gap-2">
                                  <select
                                    value={inq.status}
                                    onChange={(e) => {
                                      const nextStatus = e.target.value as Inquiry['status'];
                                      onUpdateInquiryStatus(inq.id, nextStatus);
                                      showToast(`Inquiry marked as ${nextStatus}.`, 'info');
                                      logAuditAction('INQUIRY_STATUS_CHANGED', 'inquiry', `Changed lead #${inq.id} status to ${nextStatus}.`, inq.id);
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#F4F0E8] cursor-pointer focus:outline-none focus:border-[#C47748]"
                                  >
                                    <option value="new">New</option>
                                    <option value="reviewed">Reviewed</option>
                                    <option value="scoped">Scoped</option>
                                    <option value="contacted">Contacted</option>
                                  </select>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setConfirmModal({
                                        isOpen: true,
                                        title: 'Delete Client Inquiry',
                                        message: `Are you sure you want to delete the inquiry from "${inq.name}" (${inq.email})? This action cannot be undone.`,
                                        confirmLabel: 'Delete Lead',
                                        onConfirm: () => {
                                          onDeleteInquiry(inq.id);
                                          showToast(`Deleted inquiry #${inq.id}.`, 'info');
                                          logAuditAction('INQUIRY_DELETED', 'inquiry', `Deleted inquiry from ${inq.name} (${inq.email}).`, inq.id);
                                        }
                                      });
                                    }}
                                    className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer transition-colors"
                                    title="Delete lead"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>

                            {/* Internal Notes CRM Field */}
                            <div className="pt-2 border-t border-[rgba(244,240,232,0.06)]">
                              {isEditingThisNote ? (
                                <div className="space-y-2">
                                  <textarea
                                    value={notesContent}
                                    onChange={(e) => setNotesContent(e.target.value)}
                                    placeholder="Add private note for Huzaif & Muhammad (e.g. Quoted ₨35,000, call scheduled for Tuesday)..."
                                    rows={2}
                                    className="w-full p-2.5 rounded-xl text-xs font-sans border border-[rgba(244,240,232,0.16)] bg-[#20201D] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748]"
                                  />
                                  <div className="flex items-center gap-2 justify-end">
                                    <button
                                      type="button"
                                      onClick={() => setEditingNotesId(null)}
                                      className="px-2.5 py-1 rounded-lg text-xs text-[#AAA69F] hover:text-[#F4F0E8] cursor-pointer"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleSaveInquiryNotes(inq.id)}
                                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-colors cursor-pointer flex items-center gap-1"
                                    >
                                      <Save className="w-3 h-3" />
                                      <span>Save Note</span>
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="flex items-center justify-between gap-2 text-xs">
                                  <div className="text-[#AAA69F] truncate">
                                    <span className="font-semibold text-[#827C74]">Internal Note:</span>{' '}
                                    {inq.notes ? (
                                      <span className="text-[#F4F0E8] italic">{inq.notes}</span>
                                    ) : (
                                      <span className="text-[#827C74] italic">No notes added</span>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingNotesId(inq.id);
                                      setNotesContent(inq.notes || '');
                                    }}
                                    className="text-[11px] font-semibold text-[#C47748] hover:underline cursor-pointer shrink-0"
                                  >
                                    {inq.notes ? 'Edit' : '+ Add Note'}
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: ORDERS & QUOTES LEDGER */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                        Client Orders &amp; Project Ledger
                      </h2>
                      <p className="text-xs text-[#AAA69F]">Production milestones, quote tickets, and delivery tracking.</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleExportOrdersCSV}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#171715] hover:bg-[#252421] text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Export Orders CSV</span>
                    </button>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA69F]" />
                      <input
                        type="text"
                        placeholder="Search orders by customer or ID..."
                        value={orderSearchQuery}
                        onChange={(e) => setOrderSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748]"
                      />
                    </div>

                    <select
                      value={orderStatusFilter}
                      onChange={(e) => setOrderStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] focus:outline-none focus:border-[#C47748] cursor-pointer"
                    >
                      <option value="all">All Orders ({orders.length})</option>
                      <option value="quote_generated">Quote Generated</option>
                      <option value="order_confirmed">Confirmed</option>
                      <option value="in_development">In Development</option>
                      <option value="testing_and_hosting">Testing &amp; Hosting</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {filteredOrders.length === 0 ? (
                    <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[rgba(244,240,232,0.1)] space-y-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[#171715] flex items-center justify-center text-[#AAA69F]">
                        <Package className="w-5 h-5" />
                      </div>
                      <div className="font-serif text-base font-bold text-[#F4F0E8]">No orders found</div>
                      <p className="text-xs text-[#AAA69F] max-w-sm mx-auto">
                        New orders are automatically generated when clients submit a proposal request through the website.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredOrders.map((ord) => (
                        <div
                          key={ord.id}
                          className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] hover:border-[rgba(244,240,232,0.2)] transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#C47748]">
                                {ord.id}
                              </span>
                              <span className="font-serif font-bold text-sm text-[#F4F0E8]">
                                {ord.customerName}
                              </span>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#C47748]/15 text-[#C47748] border border-[#C47748]/30">
                                {ord.plan}
                              </span>
                              {ord.pricePKR && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                  {ord.pricePKR} ({ord.priceUSD || '$125'})
                                </span>
                              )}
                            </div>

                            <div className="text-xs text-[#AAA69F] flex flex-wrap items-center gap-3">
                              <span>{ord.customerEmail}</span>
                              {ord.customerPhone && <span>{ord.customerPhone}</span>}
                              <span>Created: {ord.createdAt}</span>
                              <span className="text-emerald-400">1 Year Free Hosting Included</span>
                            </div>

                            <p className="text-xs text-[#E5E1D8] italic pt-0.5">
                              "{ord.scopeDetails}"
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {onUpdateOrderStatus && (
                              <select
                                value={ord.status}
                                onChange={(e) => {
                                  const nextStatus = e.target.value as ClientOrder['status'];
                                  onUpdateOrderStatus(ord.id, nextStatus);
                                  showToast(`Order status updated to ${nextStatus}.`, 'info');
                                  logAuditAction('ORDER_STATUS_CHANGED', 'order', `Order #${ord.id} changed to "${nextStatus}".`, ord.id);
                                }}
                                className="px-2.5 py-1.5 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#F4F0E8] cursor-pointer focus:outline-none focus:border-[#C47748]"
                              >
                                <option value="quote_generated">Quote Generated</option>
                                <option value="order_confirmed">Order Confirmed</option>
                                <option value="in_development">In Development</option>
                                <option value="testing_and_hosting">Testing &amp; Hosting</option>
                                <option value="completed">Completed</option>
                              </select>
                            )}

                            {onDeleteOrder && (
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmModal({
                                    isOpen: true,
                                    title: 'Delete Order Record',
                                    message: `Are you sure you want to delete order ${ord.id} for "${ord.customerName}"?`,
                                    confirmLabel: 'Delete Order',
                                    onConfirm: () => {
                                      onDeleteOrder(ord.id);
                                      showToast(`Order ${ord.id} deleted.`, 'info');
                                      logAuditAction('ORDER_DELETED', 'order', `Deleted order ${ord.id}.`, ord.id);
                                    }
                                  });
                                }}
                                className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer transition-colors"
                                title="Delete order"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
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

            {/* TAB 3: REVIEWS & TESTIMONIALS ENGINE (Rule F1) */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Honesty Rule F1 Banner */}
                <div className="p-4 rounded-2xl bg-[#20201D] border border-[#C47748]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#C47748]" />
                      <h3 className="font-serif font-bold text-sm text-[#F4F0E8]">
                        Studio Rule F1: Verified Client Reviews Only
                      </h3>
                      <span className="px-2 py-0.2 rounded text-[10px] font-mono bg-[#C47748]/20 text-[#C47748]">
                        Zero Fake Testimonials
                      </span>
                    </div>
                    <p className="text-xs text-[#AAA69F] leading-relaxed max-w-2xl">
                      The public testimonials section on the home page is <strong className="text-[#F4F0E8]">automatically hidden</strong> unless at least one review has been marked <span className="text-emerald-400 font-bold">Approved &amp; Verified</span> by an admin.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsAddReviewModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-colors flex items-center gap-1.5 cursor-pointer shrink-0 shadow-md"
                  >
                    <PlusCircle className="w-3.5 h-3.5" />
                    <span>Add Verified Review</span>
                  </button>
                </div>

                {/* Reviews List & Controls */}
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                        Reviews Vault ({reviews.length})
                      </h2>
                      <p className="text-xs text-[#AAA69F]">
                        {verifiedReviewsCount} verified &amp; approved (currently public on home page)
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleExportReviewsCSV}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#171715] hover:bg-[#252421] text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  {/* Filter and Search Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA69F]" />
                      <input
                        type="text"
                        placeholder="Search reviews by client or company..."
                        value={reviewSearchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748]"
                      />
                    </div>

                    <select
                      value={reviewStatusFilter}
                      onChange={(e) => setReviewStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] focus:outline-none focus:border-[#C47748] cursor-pointer"
                    >
                      <option value="all">All Reviews ({reviews.length})</option>
                      <option value="verified_only">Verified Only ({reviews.filter((r) => r.verified).length})</option>
                      <option value="unverified_only">Unverified Only ({reviews.filter((r) => !r.verified).length})</option>
                      <option value="approved">Approved</option>
                      <option value="pending">Pending</option>
                      <option value="hidden">Hidden</option>
                    </select>
                  </div>

                  {filteredReviews.length === 0 ? (
                    <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[rgba(244,240,232,0.1)] space-y-2">
                      <div className="w-10 h-10 mx-auto rounded-full bg-[#171715] flex items-center justify-center text-[#AAA69F]">
                        <Star className="w-5 h-5 text-amber-400" />
                      </div>
                      <div className="font-serif text-base font-bold text-[#F4F0E8]">No client reviews currently in vault</div>
                      <p className="text-xs text-[#AAA69F] max-w-sm mx-auto">
                        In accordance with rule F1, unverified placeholder testimonials have been cleared. Click "Add Verified Review" once you deliver a project and receive feedback from a client.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredReviews.map((rev) => (
                        <div
                          key={rev.id}
                          className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] hover:border-[rgba(244,240,232,0.2)] transition-all space-y-3"
                        >
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-serif font-bold text-base text-[#F4F0E8]">
                                  {rev.author}
                                </span>
                                <span className="text-xs text-[#AAA69F]">
                                  &bull; {rev.role}, {rev.company}
                                </span>

                                {/* Verification Badge */}
                                <button
                                  type="button"
                                  onClick={() => handleToggleVerified(rev)}
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
                                    rev.verified
                                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                      : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                  }`}
                                  title="Click to toggle verified status"
                                >
                                  {rev.verified ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                                  <span>{rev.verified ? 'Verified Client' : 'Unverified (Click to Verify)'}</span>
                                </button>

                                {/* Publication Status Pill */}
                                <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                                  rev.status === 'approved'
                                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                                    : rev.status === 'pending'
                                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                    : 'bg-zinc-700 text-zinc-300'
                                }`}>
                                  {rev.status}
                                </span>
                              </div>

                              {/* Star Rating */}
                              <div className="flex items-center gap-1 text-amber-400 py-0.5">
                                {[...Array(rev.rating || 5)].map((_, i) => (
                                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                                ))}
                                <span className="text-[11px] text-[#AAA69F] ml-1">
                                  {rev.projectType} &bull; {rev.date || 'Recent'}
                                </span>
                              </div>

                              <p className="text-xs text-[#E5E1D8] leading-relaxed italic bg-[#20201D] p-3 rounded-xl border border-[rgba(244,240,232,0.06)]">
                                "{rev.content}"
                              </p>
                            </div>

                            {/* Actions */}
                            <div className="flex items-center gap-2 shrink-0">
                              <select
                                value={rev.status}
                                onChange={(e) => handleChangeReviewStatus(rev.id, e.target.value as any)}
                                className="px-2.5 py-1 rounded-lg text-xs border border-[rgba(244,240,232,0.14)] bg-[#20201D] text-[#F4F0E8] cursor-pointer focus:outline-none focus:border-[#C47748]"
                              >
                                <option value="approved">Approved</option>
                                <option value="pending">Pending</option>
                                <option value="hidden">Hidden</option>
                              </select>

                              {onDeleteReview && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setConfirmModal({
                                      isOpen: true,
                                      title: 'Delete Review',
                                      message: `Are you sure you want to delete the review by "${rev.author}"?`,
                                      confirmLabel: 'Delete Review',
                                      onConfirm: () => {
                                        onDeleteReview(rev.id);
                                        showToast(`Deleted review #${rev.id}.`, 'info');
                                        logAuditAction('REVIEW_DELETED', 'review', `Deleted review by ${rev.author}.`, rev.id);
                                      }
                                    });
                                  }}
                                  className="p-1.5 rounded-lg text-red-400 hover:bg-red-500/10 cursor-pointer transition-colors"
                                  title="Delete review"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: AUDIT LEDGER (Rule A2) */}
            {activeTab === 'audit' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                        Studio Administrative Audit Ledger (A2)
                      </h2>
                      <p className="text-xs text-[#AAA69F]">
                        Chronological record of logins, lead updates, review verifications, and system events.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={fetchAuditLogs}
                      className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#171715] hover:bg-[#252421] text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-[#C47748]" />
                      <span>Refresh Ledger</span>
                    </button>
                  </div>

                  {/* Filter & Search Bar */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#AAA69F]" />
                      <input
                        type="text"
                        placeholder="Search audit actions, admins, or details..."
                        value={auditSearch}
                        onChange={(e) => setAuditSearch(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] placeholder-[#827C74] focus:outline-none focus:border-[#C47748]"
                      />
                    </div>

                    <select
                      value={auditFilter}
                      onChange={(e) => setAuditFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl text-xs border border-[rgba(244,240,232,0.14)] bg-[#171715] text-[#F4F0E8] focus:outline-none focus:border-[#C47748] cursor-pointer"
                    >
                      <option value="all">All Event Types ({auditLogs.length})</option>
                      <option value="auth">Authentication &amp; Keys</option>
                      <option value="inquiry">Client Inquiries</option>
                      <option value="review">Reviews &amp; Verification</option>
                      <option value="order">Orders Ledger</option>
                      <option value="system">System Boot &amp; Engine</option>
                    </select>
                  </div>

                  {filteredAuditLogs.length === 0 ? (
                    <div className="text-center py-12 px-4 rounded-xl border border-dashed border-[rgba(244,240,232,0.1)] space-y-2">
                      <History className="w-8 h-8 text-[#AAA69F] mx-auto" />
                      <div className="font-serif text-base font-bold text-[#F4F0E8]">No audit records match</div>
                      <p className="text-xs text-[#AAA69F]">Try clearing the filter or search keyword.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {filteredAuditLogs.map((log) => (
                        <div
                          key={log.id}
                          className="p-3.5 rounded-xl border border-[rgba(244,240,232,0.08)] bg-[#171715] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <div className="flex items-start sm:items-center gap-2.5">
                            <span className="font-mono text-[10px] text-[#827C74] shrink-0 pt-0.5 sm:pt-0">
                              {log.timestamp}
                            </span>

                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase shrink-0 ${
                              log.targetType === 'auth'
                                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                : log.targetType === 'review'
                                ? 'bg-purple-500/15 text-purple-400 border border-purple-500/30'
                                : log.targetType === 'inquiry'
                                ? 'bg-blue-500/15 text-blue-400 border border-blue-500/30'
                                : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            }`}>
                              {log.action}
                            </span>

                            <span className="text-[#F4F0E8] leading-relaxed">
                              {log.details}
                            </span>
                          </div>

                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#20201D] text-[#C47748] border border-[#C47748]/20 self-start sm:self-auto shrink-0">
                            {log.adminName}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 5: PLANS & OFFERS SUITE */}
            {activeTab === 'plans' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                        Plans, Pricing &amp; Offers Suite
                      </h2>
                      <p className="text-xs text-[#AAA69F]">Configure public package rates, 30% OFF campaign, and deliverables.</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingPlanId(null);
                        setFormPlanName('');
                        setFormCategory('web');
                        setFormTagline('');
                        setFormBadge('30% OFF Limited Offer');
                        setFormPricePKR('₨24,500');
                        setFormPriceUSD('$87');
                        setFormOriginalPKR('₨35,000');
                        setFormOriginalUSD('$125');
                        setFormDiscountPercent(30);
                        setFormTurnaround('3–5 Days');
                        setFormDescription('Bespoke web platform engineered directly by Huzaif & Muhammad.');
                        setFormFeaturesText('1 Year Free Cloud Hosting & SSL\nSub-second Loading Speed\nCustom Admin Control Panel');
                        setIsEditingPlan(true);
                      }}
                      className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-colors flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>+ Create Custom Plan</span>
                    </button>
                  </div>

                  {/* Plan Edit Modal / Form */}
                  {isEditingPlan && (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!formPlanName.trim() || !formPricePKR.trim()) return;

                        const planObj: PlanItem = {
                          id: editingPlanId || `plan-${Date.now()}`,
                          name: sanitizeInput(formPlanName.trim()),
                          category: formCategory,
                          tagline: sanitizeInput(formTagline.trim() || 'Studio Package'),
                          badge: formBadge.trim() ? sanitizeInput(formBadge.trim()) : undefined,
                          pricePKR: sanitizeInput(formPricePKR.trim()),
                          priceUSD: formPriceUSD.trim() || '$100',
                          originalPricePKR: formOriginalPKR.trim() || undefined,
                          originalPriceUSD: formOriginalUSD.trim() || undefined,
                          discountPercent: formDiscountPercent,
                          turnaround: sanitizeInput(formTurnaround.trim()),
                          bestFor: sanitizeInput(formBestFor.trim()),
                          description: sanitizeInput(formDescription.trim()),
                          features: formFeaturesText.split('\n').map((f) => f.trim()).filter(Boolean)
                        };

                        if (editingPlanId && onUpdatePlan) {
                          onUpdatePlan(planObj);
                          showToast(`Plan "${planObj.name}" updated!`, 'success');
                          logAuditAction('PLAN_UPDATED', 'plan', `Updated plan "${planObj.name}".`, planObj.id);
                        } else if (onAddPlan) {
                          onAddPlan(planObj);
                          showToast(`Plan "${planObj.name}" added to catalog!`, 'success');
                          logAuditAction('PLAN_CREATED', 'plan', `Created new catalog plan "${planObj.name}".`, planObj.id);
                        }
                        setIsEditingPlan(false);
                      }}
                      className="p-5 rounded-2xl border border-[#C47748]/30 bg-[#171715] space-y-4"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-[rgba(244,240,232,0.1)]">
                        <h3 className="font-serif font-bold text-base text-[#F4F0E8]">
                          {editingPlanId ? 'Edit Catalog Plan' : 'Add New Studio Package'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setIsEditingPlan(false)}
                          className="text-xs text-[#AAA69F] hover:text-[#F4F0E8] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Plan Name</label>
                          <input
                            type="text"
                            value={formPlanName}
                            onChange={(e) => setFormPlanName(e.target.value)}
                            required
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Promotional Badge</label>
                          <input
                            type="text"
                            value={formBadge}
                            onChange={(e) => setFormBadge(e.target.value)}
                            placeholder="e.g. 30% OFF Limited Offer"
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Sale Price (PKR)</label>
                          <input
                            type="text"
                            value={formPricePKR}
                            onChange={(e) => setFormPricePKR(e.target.value)}
                            required
                            placeholder="₨24,500"
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Original Price (PKR)</label>
                          <input
                            type="text"
                            value={formOriginalPKR}
                            onChange={(e) => setFormOriginalPKR(e.target.value)}
                            placeholder="₨35,000"
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Sale Price (USD)</label>
                          <input
                            type="text"
                            value={formPriceUSD}
                            onChange={(e) => setFormPriceUSD(e.target.value)}
                            placeholder="$87"
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[11px] font-mono text-[#AAA69F]">Turnaround Time</label>
                          <input
                            type="text"
                            value={formTurnaround}
                            onChange={(e) => setFormTurnaround(e.target.value)}
                            placeholder="3–5 Days"
                            className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#AAA69F]">Deliverable Features (One per line)</label>
                        <textarea
                          value={formFeaturesText}
                          onChange={(e) => setFormFeaturesText(e.target.value)}
                          rows={3}
                          className="w-full p-2.5 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                        />
                      </div>

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setIsEditingPlan(false)}
                          className="px-3 py-1.5 rounded-xl text-xs text-[#AAA69F] hover:text-[#F4F0E8]"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white cursor-pointer"
                        >
                          Save Plan
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Plans Catalog Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredPlans.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-serif font-bold text-base text-[#F4F0E8]">
                              {p.name}
                            </span>
                            {p.badge && (
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#C47748]/15 text-[#C47748] border border-[#C47748]/30">
                                {p.badge}
                              </span>
                            )}
                          </div>

                          <div className="flex items-baseline gap-2">
                            <span className="font-serif text-lg font-bold text-[#F4F0E8]">
                              {p.pricePKR}
                            </span>
                            {p.originalPricePKR && (
                              <span className="text-xs text-[#827C74] line-through">
                                {p.originalPricePKR}
                              </span>
                            )}
                            <span className="text-xs text-[#AAA69F]">
                              ({p.priceUSD})
                            </span>
                          </div>

                          <p className="text-xs text-[#AAA69F]">
                            {p.description}
                          </p>

                          <div className="text-[11px] text-[#C47748] font-mono">
                            Turnaround: {p.turnaround}
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-2 border-t border-[rgba(244,240,232,0.06)]">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPlanId(p.id);
                              setFormPlanName(p.name);
                              setFormCategory(p.category);
                              setFormTagline(p.tagline);
                              setFormBadge(p.badge || '');
                              setFormPricePKR(p.pricePKR);
                              setFormPriceUSD(p.priceUSD || '');
                              setFormOriginalPKR(p.originalPricePKR || '');
                              setFormOriginalUSD(p.originalPriceUSD || '');
                              setFormDiscountPercent(p.discountPercent || 30);
                              setFormTurnaround(p.turnaround);
                              setFormDescription(p.description);
                              setFormFeaturesText(p.features.join('\n'));
                              setIsEditingPlan(true);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#20201D] text-[#F4F0E8] border border-[rgba(244,240,232,0.1)] hover:bg-[#252421] cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 6: FOUNDERS PHOTOS & PRIVACY */}
            {activeTab === 'photos' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                      Founder Profiles &amp; Avatar Controls
                    </h2>
                    <p className="text-xs text-[#AAA69F]">
                      Manage real photos for Huzaif and Muhammad or utilize verified copper monograms.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Huzaif Card */}
                    <div className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#20201D] border border-[#C47748]/30 flex items-center justify-center font-serif text-xl font-bold text-[#C47748]">
                          {huzaifPhoto ? (
                            <img src={huzaifPhoto} alt="Huzaif" className="w-full h-full object-cover rounded-xl" />
                          ) : (
                            'H'
                          )}
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-sm text-[#F4F0E8]">Huzaif</h4>
                          <p className="text-xs text-[#AAA69F]">Developer &amp; Co-Founder</p>
                          <span className="text-[10px] text-emerald-400 font-mono">Backend, Databases &amp; Automation</span>
                        </div>
                      </div>

                      <div className="text-xs text-[#AAA69F] leading-relaxed">
                        Manages server storage, PostgreSQL/Firestore pipelines, custom admin panels, and WhatsApp bots.
                      </div>
                    </div>

                    {/* Muhammad Card */}
                    <div className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-[#20201D] border border-[#C47748]/30 flex items-center justify-center font-serif text-xl font-bold text-[#C47748]">
                          {muhammadPhoto ? (
                            <img src={muhammadPhoto} alt="Muhammad" className="w-full h-full object-cover rounded-xl" />
                          ) : (
                            'M'
                          )}
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-sm text-[#F4F0E8]">Muhammad</h4>
                          <p className="text-xs text-[#AAA69F]">Developer &amp; Co-Founder</p>
                          <span className="text-[10px] text-[#C47748] font-mono">Client Relations, UI/UX &amp; Deployments</span>
                        </div>
                      </div>

                      <div className="text-xs text-[#AAA69F] leading-relaxed">
                        Designs responsive mobile layouts, 3D interactive canvases, client onboarding, and cloud edge hosting.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 7: SECURITY & MASTER KEY (A5 & A4) */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-6">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                      Security Controls &amp; Master Access Key (A5)
                    </h2>
                    <p className="text-xs text-[#AAA69F]">
                      Manage master password, inspect terminal rate-limiting status, and review security logs.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Password Change Form */}
                    <form
                      onSubmit={handleChangePassword}
                      className="p-5 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] space-y-4"
                    >
                      <div className="flex items-center gap-2">
                        <Key className="w-4 h-4 text-[#C47748]" />
                        <h3 className="font-serif font-bold text-sm text-[#F4F0E8]">
                          Update Master Access Password
                        </h3>
                      </div>

                      {passwordChangeError && (
                        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                          {passwordChangeError}
                        </div>
                      )}

                      {passwordChangeSuccess && (
                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
                          {passwordChangeSuccess}
                        </div>
                      )}

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#AAA69F]">Current Master Password</label>
                        <input
                          type="password"
                          value={currentPasswordInput}
                          onChange={(e) => setCurrentPasswordInput(e.target.value)}
                          placeholder="Enter current password..."
                          required
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#AAA69F]">New Master Password (min 8 chars)</label>
                        <input
                          type="password"
                          value={newPasswordInput}
                          onChange={(e) => setNewPasswordInput(e.target.value)}
                          placeholder="Enter new strong password..."
                          required
                          minLength={8}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[11px] font-mono text-[#AAA69F]">Confirm New Password</label>
                        <input
                          type="password"
                          value={confirmPasswordInput}
                          onChange={(e) => setConfirmPasswordInput(e.target.value)}
                          placeholder="Re-enter new password..."
                          required
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isChangingPassword}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white transition-colors cursor-pointer shadow-md disabled:opacity-50"
                      >
                        {isChangingPassword ? 'Saving to Database...' : 'Save New Master Password'}
                      </button>
                    </form>

                    {/* Rate Limiting & Firewall Status */}
                    <div className="p-5 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          <h3 className="font-serif font-bold text-sm text-[#F4F0E8]">
                            Active Security Guardrails
                          </h3>
                        </div>

                        <div className="space-y-2 text-xs text-[#AAA69F]">
                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#20201D]">
                            <span>Rate Limiting Rule (A4):</span>
                            <span className="font-mono text-emerald-400 font-bold">5 attempts / 15 mins</span>
                          </div>

                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#20201D]">
                            <span>Session Storage (A3):</span>
                            <span className="font-mono text-emerald-400 font-bold">Bearer Token Encrypted</span>
                          </div>

                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#20201D]">
                            <span>Security Headers:</span>
                            <span className="font-mono text-emerald-400 font-bold">X-Frame DENY, nosniff</span>
                          </div>

                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#20201D]">
                            <span>Studio Dispatch Phone:</span>
                            <span className="font-mono text-[#C47748] font-bold">0327 8280873</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[11px] text-[#827C74] italic">
                        Tip: In case of lockout, the terminal automatically unlocks 15 minutes after the 5th attempt.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 8: SEO & CRAWLERS */}
            {activeTab === 'seo' && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-[rgba(244,240,232,0.12)] bg-[#20201D] p-4 sm:p-6 space-y-4">
                  <div>
                    <h2 className="font-serif text-xl font-bold text-[#F4F0E8]">
                      Google SERP, Crawlers &amp; Machine Discovery
                    </h2>
                    <p className="text-xs text-[#AAA69F]">
                      Inspect search engine sitemaps, robots.txt rules, and AI search indexing standards.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] flex flex-col justify-between gap-3">
                      <div>
                        <div className="font-mono text-xs font-bold text-cyan-400">/robots.txt</div>
                        <p className="text-xs text-[#AAA69F] mt-1">Allows Googlebot and AI while protecting /staff private vault.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayrox.netlify.app/robots.txt', 'robots.txt')}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#20201D] text-[#F4F0E8] border border-[rgba(244,240,232,0.1)] hover:bg-[#252421] cursor-pointer"
                      >
                        {copiedFile === 'robots.txt' ? 'Copied URL!' : 'Copy robots.txt'}
                      </button>
                    </div>

                    <div className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] flex flex-col justify-between gap-3">
                      <div>
                        <div className="font-mono text-xs font-bold text-blue-400">/sitemap.xml</div>
                        <p className="text-xs text-[#AAA69F] mt-1">Includes 8 canonical studio routes indexed for Google &amp; Bing.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayrox.netlify.app/sitemap.xml', 'sitemap.xml')}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#20201D] text-[#F4F0E8] border border-[rgba(244,240,232,0.1)] hover:bg-[#252421] cursor-pointer"
                      >
                        {copiedFile === 'sitemap.xml' ? 'Copied URL!' : 'Copy sitemap.xml'}
                      </button>
                    </div>

                    <div className="p-4 rounded-xl border border-[rgba(244,240,232,0.1)] bg-[#171715] flex flex-col justify-between gap-3">
                      <div>
                        <div className="font-mono text-xs font-bold text-purple-400">/llms.txt</div>
                        <p className="text-xs text-[#AAA69F] mt-1">AI standard context for Perplexity, ChatGPT, and Claude crawlers.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText('https://vayrox.netlify.app/llms.txt', 'llms.txt')}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#20201D] text-[#F4F0E8] border border-[rgba(244,240,232,0.1)] hover:bg-[#252421] cursor-pointer"
                      >
                        {copiedFile === 'llms.txt' ? 'Copied URL!' : 'Copy llms.txt'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* A1: Reusable Deletion Confirmation Modal */}
      <AdminConfirmationModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmLabel={confirmModal.confirmLabel}
        onConfirm={confirmModal.onConfirm}
        onClose={() => setConfirmModal((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* F1: Add Verified Review Modal */}
      {isAddReviewModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#20201D] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[rgba(244,240,232,0.1)]">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                <h3 className="font-serif font-bold text-lg text-[#F4F0E8]">
                  Add Client Review (Honest Verification)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddReviewModalOpen(false)}
                className="p-1 rounded-lg text-[#AAA69F] hover:text-[#F4F0E8]"
              >
                &times;
              </button>
            </div>

            <p className="text-xs text-[#AAA69F]">
              Per Rule F1, only add reviews from clients who gave explicit permission. Verified reviews with 'Approved' status appear on the public site.
            </p>

            <form onSubmit={handleCreateReviewSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[#AAA69F]">Client Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Asad Malik"
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[#AAA69F]">Company / Business</label>
                  <input
                    type="text"
                    placeholder="e.g. 360 Shoes Lahore"
                    value={newReviewCompany}
                    onChange={(e) => setNewReviewCompany(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[#AAA69F]">Role</label>
                  <input
                    type="text"
                    placeholder="e.g. Store Owner"
                    value={newReviewRole}
                    onChange={(e) => setNewReviewRole(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-[#AAA69F]">Project Type</label>
                  <input
                    type="text"
                    placeholder="e.g. E-Commerce Website"
                    value={newReviewProjectType}
                    onChange={(e) => setNewReviewProjectType(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#AAA69F]">Rating (1–5 Stars)</label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReviewRating(star)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= newReviewRating ? 'text-amber-400 fill-amber-400' : 'text-[#827C74]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs text-[#AAA69F] ml-2">{newReviewRating} / 5 Stars</span>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-mono text-[#AAA69F]">Client Testimonial Quote *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Enter the client's direct review or feedback..."
                  value={newReviewContent}
                  onChange={(e) => setNewReviewContent(e.target.value)}
                  className="w-full p-2.5 rounded-xl text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8] focus:outline-none focus:border-[#C47748]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <label className="flex items-center gap-2 text-xs text-[#F4F0E8] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newReviewVerified}
                    onChange={(e) => setNewReviewVerified(e.target.checked)}
                    className="rounded text-[#C47748]"
                  />
                  <span>Mark as Verified Client Review</span>
                </label>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-[#AAA69F]">Status:</span>
                  <select
                    value={newReviewStatus}
                    onChange={(e) => setNewReviewStatus(e.target.value as any)}
                    className="px-2 py-1 rounded-lg text-xs bg-[#171715] border border-[rgba(244,240,232,0.14)] text-[#F4F0E8]"
                  >
                    <option value="approved">Approved (Public)</option>
                    <option value="pending">Pending</option>
                    <option value="hidden">Hidden</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[rgba(244,240,232,0.08)]">
                <button
                  type="button"
                  onClick={() => setIsAddReviewModalOpen(false)}
                  className="px-3.5 py-2 rounded-xl text-xs text-[#AAA69F] hover:text-[#F4F0E8]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#C47748] hover:bg-[#B0653B] text-white cursor-pointer shadow-md"
                >
                  Save &amp; Publish Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* A6: Toast Notification Queue */}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
