import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { readStore, writeStore, StoredFounder, StoredFAQ, StoredInquiry, StoredOrder, StoredReview } from './server-storage';

const STAFF_MASTER_PASSWORD = 'tohimtohimtohim';
const activeTokens = new Set<string>();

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

  app.post('/api/auth/login', (req, res) => {
    const { password } = req.body;
    if (password === STAFF_MASTER_PASSWORD) {
      const token = `vayrox_token_${Date.now()}_${Math.random().toString(36).substring(2)}`;
      activeTokens.add(token);
      return res.json({ success: true, token });
    }
    return res.status(401).json({ success: false, error: 'Invalid master key' });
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

    writeStore(store);
    res.status(201).json({ success: true, inquiry: newInquiry, order: newOrder });
  });

  app.patch('/api/inquiries/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const store = readStore();
    const idx = store.inquiries.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Inquiry not found' });
    if (status) store.inquiries[idx].status = status;
    writeStore(store);
    res.json({ success: true, inquiry: store.inquiries[idx] });
  });

  app.delete('/api/inquiries/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const store = readStore();
    store.inquiries = store.inquiries.filter(i => i.id !== id);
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
    const { status } = req.body;
    const store = readStore();
    const idx = store.orders.findIndex(o => o.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Order not found' });
    if (status) store.orders[idx].status = status;
    writeStore(store);
    res.json({ success: true, order: store.orders[idx] });
  });

  app.delete('/api/admin/orders/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const store = readStore();
    store.orders = store.orders.filter(o => o.id !== id);
    writeStore(store);
    res.json({ success: true });
  });

  // --- REVIEWS API ---
  app.get('/api/reviews', (req, res) => {
    const store = readStore();
    res.json(store.reviews.filter(r => r.status !== 'hidden'));
  });

  app.get('/api/admin/reviews', requireStaffAuth, (req, res) => {
    const store = readStore();
    res.json(store.reviews);
  });

  app.post('/api/reviews', (req, res) => {
    const { author, company, role, content, rating, projectType } = req.body;
    if (!author || !content) {
      return res.status(400).json({ error: 'Author and content are required' });
    }
    const store = readStore();
    const newReview: StoredReview = {
      id: `rev-${Date.now()}`,
      author,
      company: company || 'Client',
      role: role || 'Verified Client',
      content,
      rating: rating ? Number(rating) : 5,
      projectType: projectType || 'Web Platform',
      timeAgo: 'Just now',
      verified: true,
      status: 'approved',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    store.reviews.unshift(newReview);
    writeStore(store);
    res.status(201).json({ success: true, review: newReview });
  });

  app.patch('/api/admin/reviews/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const store = readStore();
    const idx = store.reviews.findIndex(r => r.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Review not found' });
    if (status) store.reviews[idx].status = status;
    writeStore(store);
    res.json({ success: true, review: store.reviews[idx] });
  });

  app.delete('/api/admin/reviews/:id', requireStaffAuth, (req, res) => {
    const { id } = req.params;
    const store = readStore();
    store.reviews = store.reviews.filter(r => r.id !== id);
    writeStore(store);
    res.json({ success: true });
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
