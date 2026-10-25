import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { 
  readStore, 
  writeStore, 
  StoredFounder, 
  StoredFAQ, 
  StoredInquiry, 
  StoredOrder, 
  StoredReview, 
  StoredAuditLog 
} from './server-storage';

const DEFAULT_MASTER_PASSWORD = 'tohimtohimtohim';
const activeTokens = new Set<string>();

interface FailedLoginTracker {
  attempts: number;
  lockedUntil?: number;
}
const failedLogins = new Map<string, FailedLoginTracker>();

function recordAudit(
  store: ReturnType<typeof readStore>,
  action: string,
  targetType: StoredAuditLog['targetType'],
  targetId: string | undefined,
  adminName: string,
  details: string
): StoredAuditLog {
  const log: StoredAuditLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
    action,
    targetType,
    targetId,
    adminName: adminName || 'Huzaif & Muhammad',
    details
  };
  if (!store.auditLogs) store.auditLogs = [];
  store.auditLogs.unshift(log);
  if (store.auditLogs.length > 500) {
    store.auditLogs = store.auditLogs.slice(0, 500);
  }
  return log;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  // Request logger & security headers
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    next();
  });

  // --- AUTH MIDDLEWARE & ENDPOINTS ---
  const requireStaffAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid authorization token' });
    }
    const token = authHeader.split(' ')[1];
    if (!activeTokens.has(token)) {
      return res.status(401).json({ error: 'Unauthorized: Session expired or invalid token' });
    }
    next();
  };

  // A4: Rate-limited login with lockout after 5 failed attempts within 15 minutes
  app.post('/api/auth/login', (req, res) => {
    const { password, adminName } = req.body;
    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || 'unknown';
    const tracker = failedLogins.get(clientIp);
    const now = Date.now();

    // Check if account / IP is currently locked
    if (tracker && tracker.lockedUntil && tracker.lockedUntil > now) {
      const retryAfterSeconds = Math.ceil((tracker.lockedUntil - now) / 1000);
      return res.status(429).json({
        success: false,
        error: `Terminal temporarily locked due to consecutive failed attempts. Please retry in ${retryAfterSeconds}s.`,
        retryAfterSeconds,
        locked: true
      });
    }

    const store = readStore();
    const currentMasterPassword = store.settings?.masterPassword || DEFAULT_MASTER_PASSWORD;

    if (password && password.trim() === currentMasterPassword.trim()) {
      // Clear failure record on success
      failedLogins.delete(clientIp);
      const token = `vayrox_token_${Date.now()}_${Math.random().toString(36).substring(2)}`;
      activeTokens.add(token);

      recordAudit(
        store,
        'LOGIN_SUCCESS',
        'auth',
        undefined,
        adminName || 'Admin',
        `Staff terminal authenticated successfully from IP ${clientIp}.`
      );
      writeStore(store);

      return res.json({ success: true, token });
    }

    // Handle failed attempt
    const attempts = (tracker?.attempts || 0) + 1;
    let lockedUntil: number | undefined = undefined;
    if (attempts >= 5) {
      lockedUntil = now + 15 * 60 * 1000; // 15 minutes lockout
    }
    failedLogins.set(clientIp, { attempts, lockedUntil });

    recordAudit(
      store,
      'LOGIN_FAILED',
      'auth',
      undefined,
      'Unauthorized',
      `Failed login attempt #${attempts} from IP ${clientIp}.${attempts >= 5 ? ' Lockout triggered for 15 mins.' : ''}`
    );
    writeStore(store);

    const remainingAttempts = Math.max(0, 5 - attempts);
    if (remainingAttempts === 0) {
      return res.status(429).json({
        success: false,
        error: 'Too many incorrect attempts. Terminal locked for 15 minutes for studio security.',
        locked: true,
        remainingAttempts: 0,
        retryAfterSeconds: 15 * 60
      });
    }

    return res.status(401).json({
      success: false,
      error: `Invalid master key. ${remainingAttempts} attempt(s) remaining before 15-minute lockout.`,
      remainingAttempts,
      locked: false
    });
  });

  // A5: Password Change Endpoint
  app.post('/api/admin/change-password', requireStaffAuth, (req, res) => {
    const { currentPassword, newPassword, adminName } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Current password and new password are required' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ error: 'New password must be at least 8 characters long' });
    }

    const store = readStore();
    const currentMaster = store.settings?.masterPassword || DEFAULT_MASTER_PASSWORD;

    if (currentPassword !== currentMaster) {
      return res.status(401).json({ error: 'Current password does not match' });
    }

    store.settings.masterPassword = newPassword;
    recordAudit(
      store,
      'PASSWORD_CHANGED',
      'auth',
      undefined,
      adminName || 'Admin',
      'Studio master access password was updated successfully.'
    );
    writeStore(store);

    res.json({ success: true, message: 'Master key updated successfully.' });
  });

  app.post('/api/auth/logout', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      activeTokens.delete(token);
    }
    res.json({ success: true });
  });

  app.get('/api/auth/check', (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      if (activeTokens.has(token)) {
        return res.json({ authenticated: true });
      }
    }
    res.json({ authenticated: false });
  });

  // --- FOUNDERS API ---
  app.get('/api/founders', (req, res) => {
    const store = readStore();
    res.json(store.founders);
  });

  app.put('/api/admin/founders/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { name, role, bio, avatarUrl, focusAreas } = req.body;
    const store = readStore();
    const idx = store.founders.findIndex(f => f.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'Founder not found' });
    }
    store.founders[idx] = {
      ...store.founders[idx],
      name: name !== undefined ? name : store.founders[idx].name,
      role: role !== undefined ? role : store.founders[idx].role,
      bio: bio !== undefined ? bio : store.founders[idx].bio,
      avatarUrl: avatarUrl !== undefined ? avatarUrl : store.founders[idx].avatarUrl,
      focusAreas: focusAreas !== undefined ? focusAreas : store.founders[idx].focusAreas
    };
    writeStore(store);
    res.json({ success: true, founder: store.founders[idx] });
  });

  app.post('/api/admin/upload-founder-photo', requireStaffAuth, (req, res) => {
    try {
      const { founderId, imageBase64, fileName } = req.body;
      if (!imageBase64) {
        return res.status(400).json({ error: 'No image data provided' });
      }
      const matches = imageBase64.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
      let ext = 'jpg';
      let base64Data = imageBase64;
      if (matches && matches.length === 3) {
        ext = matches[1].includes('png') ? 'png' : 'jpg';
        base64Data = matches[2];
      }
      const filename = `${founderId}_${Date.now()}.${ext}`;
      const uploadDir = path.resolve(__dirname, 'public', 'assets', 'founders');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));

      const publicUrl = `/assets/founders/${filename}`;
      const store = readStore();
      const idx = store.founders.findIndex(f => f.id === founderId);
      if (idx !== -1) {
        store.founders[idx].avatarUrl = publicUrl;
        writeStore(store);
      }
      res.json({ success: true, avatarUrl: publicUrl });
    } catch (err: any) {
      console.error('Error uploading founder photo:', err);
      res.status(500).json({ error: err.message || 'Upload failed' });
    }
  });

  // --- FAQS API ---
  app.get('/api/faqs', (req, res) => {
    const store = readStore();
    const publishedFaqs = store.faqs.filter(f => f.published).sort((a, b) => a.order - b.order);
    res.json(publishedFaqs);
  });

  app.get('/api/admin/faqs', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json(store.faqs.sort((a, b) => a.order - b.order));
  });

  app.post('/api/admin/faqs', requireStaffAuth, (req, res) => {
    const { question, answer, category, order, published } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }
    const store = readStore();
    const newFaq: StoredFAQ = {
      id: `faq-${Date.now()}`,
      question,
      answer,
      category: category || 'General',
      order: order !== undefined ? Number(order) : store.faqs.length + 1,
      published: published !== undefined ? Boolean(published) : true,
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    store.faqs.push(newFaq);
    writeStore(store);
    res.status(201).json({ success: true, faq: newFaq });
  });

  app.put('/api/admin/faqs/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { question, answer, category, order, published } = req.body;
    const store = readStore();
    const idx = store.faqs.findIndex(f => f.id === id);
    if (idx === -1) {
      return res.status(404).json({ error: 'FAQ not found' });
    }
    store.faqs[idx] = {
      ...store.faqs[idx],
      question: question !== undefined ? question : store.faqs[idx].question,
      answer: answer !== undefined ? answer : store.faqs[idx].answer,
      category: category !== undefined ? category : store.faqs[idx].category,
      order: order !== undefined ? Number(order) : store.faqs[idx].order,
      published: published !== undefined ? Boolean(published) : store.faqs[idx].published,
      updatedAt: new Date().toISOString().slice(0, 10)
    };
    writeStore(store);
    res.json({ success: true, faq: store.faqs[idx] });
  });

  app.delete('/api/admin/faqs/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const store = readStore();
    store.faqs = store.faqs.filter(f => f.id !== id);
    writeStore(store);
    res.json({ success: true });
  });

  // --- INQUIRIES API ---
  app.get('/api/inquiries', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json(store.inquiries);
  });

  app.post('/api/inquiries', (req, res) => {
    const { name, email, phone, selectedPlan, selectedAddons, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    const store = readStore();
    const newInquiry: StoredInquiry = {
      id: `inq-${Date.now().toString().slice(-4)}`,
      name,
      email,
      phone,
      selectedPlan: selectedPlan || 'Standard',
      selectedAddons: selectedAddons || [],
      message,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'new'
    };
    store.inquiries.unshift(newInquiry);

    // Also auto-generate an order ticket
    let usd = 180;
    let pkr = '₨50,000';
    const planLower = (selectedPlan || '').toLowerCase();
    if (planLower.includes('starter')) { usd = 72; pkr = '₨20,000'; }
    else if (planLower.includes('standard') || planLower.includes('3d')) { usd = 125; pkr = '₨35,000'; }
    else if (planLower.includes('plus') || planLower.includes('suite')) { usd = 180; pkr = '₨50,000'; }
    else if (planLower.includes('pro') || planLower.includes('custom')) { usd = 300; pkr = '₨85,000'; }

    const orderTicketId = `VYX-ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: StoredOrder = {
      id: orderTicketId,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      plan: selectedPlan || 'Standard',
      addons: selectedAddons || [],
      status: 'quote_generated',
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 10),
      priceUSD: `$${usd}`,
      pricePKR: pkr,
      scopeDetails: message,
      freeHostingIncluded: true,
      domainIncluded: false
    };
    store.orders.unshift(newOrder);

    recordAudit(
      store,
      'INQUIRY_RECEIVED',
      'inquiry',
      newInquiry.id,
      'System Influx',
      `New project lead received from ${name} (${email}) for plan "${selectedPlan || 'Standard'}". Auto-generated quote ${orderTicketId}.`
    );

    writeStore(store);
    res.status(201).json({ success: true, inquiry: newInquiry, order: newOrder });
  });

  app.patch('/api/inquiries/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { status, notes, adminName } = req.body;
    const store = readStore();
    const idx = store.inquiries.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Inquiry not found' });
    
    if (status !== undefined) store.inquiries[idx].status = status;
    if (notes !== undefined) store.inquiries[idx].notes = notes;

    recordAudit(
      store,
      'INQUIRY_UPDATED',
      'inquiry',
      id,
      adminName || 'Huzaif & Muhammad',
      `Updated inquiry #${id}: status="${status || store.inquiries[idx].status}"${notes !== undefined ? ', notes saved' : ''}`
    );

    writeStore(store);
    res.json({ success: true, inquiry: store.inquiries[idx] });
  });

  app.delete('/api/inquiries/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { adminName } = req.body || {};
    const store = readStore();
    const target = store.inquiries.find(i => i.id === id);
    store.inquiries = store.inquiries.filter(i => i.id !== id);

    recordAudit(
      store,
      'INQUIRY_DELETED',
      'inquiry',
      id,
      adminName || 'Huzaif & Muhammad',
      `Deleted inquiry #${id} (Lead: ${target?.name || 'Unknown'}).`
    );

    writeStore(store);
    res.json({ success: true });
  });

  // --- ORDERS API ---
  app.get('/api/orders', (req, res) => {
    const store = readStore();
    res.json(store.orders);
  });

  app.patch('/api/admin/orders/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { status, adminName } = req.body;
    const store = readStore();
    const idx = store.orders.findIndex(o => o.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Order not found' });
    if (status) store.orders[idx].status = status;

    recordAudit(
      store,
      'ORDER_UPDATED',
      'order',
      id,
      adminName || 'Huzaif & Muhammad',
      `Order #${id} status changed to ${status}.`
    );

    writeStore(store);
    res.json({ success: true, order: store.orders[idx] });
  });

  app.delete('/api/admin/orders/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { adminName } = req.body || {};
    const store = readStore();
    store.orders = store.orders.filter(o => o.id !== id);

    recordAudit(
      store,
      'ORDER_DELETED',
      'order',
      id,
      adminName || 'Huzaif & Muhammad',
      `Order #${id} deleted from ledger.`
    );

    writeStore(store);
    res.json({ success: true });
  });

  // --- REVIEWS API (F1: ONLY approved & verified reviews are public) ---
  app.get('/api/reviews', (req, res) => {
    const store = readStore();
    // Rule F1: Hide reviews from public unless verified === true AND status === 'approved'
    const publicReviews = store.reviews.filter(r => r.status === 'approved' && r.verified === true);
    res.json(publicReviews);
  });

  app.get('/api/admin/reviews', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json(store.reviews);
  });

  app.post('/api/admin/reviews', requireStaffAuth, (req, res) => {
    const { author, company, role, content, rating, projectType, verified, status, adminName } = req.body;
    if (!author || !content) {
      return res.status(400).json({ error: 'Author and content are required' });
    }
    const store = readStore();
    const newReview: StoredReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      company: (company || 'Client').trim(),
      role: (role || 'Client').trim(),
      content: content.trim(),
      rating: rating ? Math.min(5, Math.max(1, Number(rating))) : 5,
      projectType: projectType || 'Web Platform',
      timeAgo: 'Just now',
      verified: Boolean(verified),
      status: status || 'pending',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    store.reviews.unshift(newReview);

    recordAudit(
      store,
      'REVIEW_CREATED',
      'review',
      newReview.id,
      adminName || 'Huzaif & Muhammad',
      `Created review #${newReview.id} by "${newReview.author}" (Verified: ${newReview.verified}, Status: ${newReview.status}).`
    );

    writeStore(store);
    res.status(201).json({ success: true, review: newReview });
  });

  app.patch('/api/admin/reviews/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { status, verified, content, author, company, role, rating, notes, adminName } = req.body;
    const store = readStore();
    const idx = store.reviews.findIndex(r => r.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Review not found' });
    
    if (status !== undefined) store.reviews[idx].status = status;
    if (verified !== undefined) store.reviews[idx].verified = Boolean(verified);
    if (content !== undefined) store.reviews[idx].content = content;
    if (author !== undefined) store.reviews[idx].author = author;
    if (company !== undefined) store.reviews[idx].company = company;
    if (role !== undefined) store.reviews[idx].role = role;
    if (rating !== undefined) store.reviews[idx].rating = Number(rating);
    if (notes !== undefined) store.reviews[idx].notes = notes;

    recordAudit(
      store,
      'REVIEW_UPDATED',
      'review',
      id,
      adminName || 'Huzaif & Muhammad',
      `Updated review #${id}: verified=${store.reviews[idx].verified}, status=${store.reviews[idx].status}.`
    );

    writeStore(store);
    res.json({ success: true, review: store.reviews[idx] });
  });

  app.delete('/api/admin/reviews/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { adminName } = req.body || {};
    const store = readStore();
    const target = store.reviews.find(r => r.id === id);
    store.reviews = store.reviews.filter(r => r.id !== id);

    recordAudit(
      store,
      'REVIEW_DELETED',
      'review',
      id,
      adminName || 'Huzaif & Muhammad',
      `Deleted review #${id} (Author: ${target?.author || 'Unknown'}).`
    );

    writeStore(store);
    res.json({ success: true });
  });

  // --- AUDIT LOGS API ---
  app.get('/api/admin/audit-logs', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json(store.auditLogs || []);
  });

  app.post('/api/admin/audit-logs', requireStaffAuth, (req, res) => {
    const { action, targetType, targetId, adminName, details } = req.body;
    if (!action || !details) {
      return res.status(400).json({ error: 'Action and details are required' });
    }
    const store = readStore();
    const log = recordAudit(store, action, targetType || 'system', targetId, adminName, details);
    writeStore(store);
    res.status(201).json({ success: true, log });
  });

  // --- STUDIO SETTINGS API ---
  app.get('/api/admin/settings', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json({
      whatsappNumber: store.settings?.whatsappNumber || '0327 8280873',
      notificationEmail: store.settings?.notificationEmail || 'vayroxdevelopment@gmail.com'
    });
  });

  app.patch('/api/admin/settings', requireStaffAuth, (req, res) => {
    const { whatsappNumber, notificationEmail, adminName } = req.body;
    const store = readStore();
    if (!store.settings) {
      store.settings = {
        masterPassword: DEFAULT_MASTER_PASSWORD,
        whatsappNumber: '0327 8280873',
        notificationEmail: 'vayroxdevelopment@gmail.com'
      };
    }
    if (whatsappNumber !== undefined) store.settings.whatsappNumber = whatsappNumber;
    if (notificationEmail !== undefined) store.settings.notificationEmail = notificationEmail;

    recordAudit(
      store,
      'SETTINGS_UPDATED',
      'settings',
      undefined,
      adminName || 'Huzaif & Muhammad',
      'Studio contact and alert dispatch settings updated.'
    );

    writeStore(store);
    res.json({ success: true, settings: store.settings });
  });

  // --- METRICS API ---
  app.get('/api/admin/metrics', requireStaffAuth, (req, res) => {
    const store = readStore();
    const now = Date.now();
    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;

    const inquiriesThisWeek = store.inquiries.filter(i => {
      const ts = new Date(i.createdAt).getTime();
      return !isNaN(ts) && ts >= sevenDaysAgo;
    }).length;

    const newLeads = store.inquiries.filter(i => i.status === 'new').length;
    const contactedLeads = store.inquiries.filter(i => i.status === 'contacted' || i.status === 'scoped').length;
    const conversionRate = store.inquiries.length > 0
      ? Math.round((contactedLeads / store.inquiries.length) * 100)
      : 0;

    // Top requested plan
    const planCounts: Record<string, number> = {};
    store.inquiries.forEach(i => {
      const p = i.selectedPlan || 'Standard';
      planCounts[p] = (planCounts[p] || 0) + 1;
    });
    let topPlan = 'Standard Web';
    let maxCount = 0;
    Object.entries(planCounts).forEach(([p, count]) => {
      if (count > maxCount) {
        maxCount = count;
        topPlan = p;
      }
    });

    const pendingReviews = store.reviews.filter(r => r.status === 'pending').length;
    const verifiedReviews = store.reviews.filter(r => r.verified === true && r.status === 'approved').length;

    res.json({
      totalInquiries: store.inquiries.length,
      inquiriesThisWeek,
      newLeads,
      contactedLeads,
      conversionRate,
      topPlan,
      totalOrders: store.orders.length,
      pendingReviews,
      verifiedReviews
    });
  });

  // --- VITE SETUP ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(process.cwd(), 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(process.cwd(), 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Vayrox Studio server running on port ${PORT}`);
  });
}

startServer();
