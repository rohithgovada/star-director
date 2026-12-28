const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const config = require('./config');
const db = require('./db');

const authRoutes = require('./routes/auth');
const catalogRoutes = require('./routes/catalog');
const aiRoutes = require('./routes/ai');
const projectRoutes = require('./routes/projects');
const portfolioRoutes = require('./routes/portfolio');
const progressRoutes = require('./routes/progress');
const assistantRoutes = require('./routes/assistant');

const app = express();

// Trust first proxy when deployed behind Render / Railway / Nginx so rate-limiting uses real client IP
app.set('trust proxy', 1);

// Security headers (allow Google Fonts & inline SVG data URIs)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      imgSrc: ["'self'", 'data:', 'https:'],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"]
    }
  }
}));

const corsOptions = config.corsOrigin
  ? { origin: config.corsOrigin.split(',').map((o) => o.trim()), credentials: true }
  : { origin: true, credentials: true };
app.use(cors(corsOptions));
app.use(express.json({ limit: '1mb' }));

// Gentle API rate limiting
const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please wait a moment and try again.' }
});
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Creative studio limit reached for this minute. Please pause briefly.' }
});

app.use('/api/', apiLimiter);
app.use('/api/ai/', aiLimiter);
app.use('/api/assistant/', aiLimiter);

// Health & runtime status (never exposes secrets)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    platform: 'STAR DIRECTOR',
    db_mode: db.getMode(),
    ai_mode: config.ai.apiKey && config.ai.provider !== 'builtin' ? config.ai.provider : 'builtin'
  });
});

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/catalog', catalogRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/portfolios', portfolioRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/assistant', assistantRoutes);

// Serve static frontend
const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

// SPA fallback
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found.' });
  }
  res.sendFile(path.join(publicDir, 'index.html'));
});

// Global error handler
app.use((err, req, res, _next) => {
  console.error('[SERVER ERROR]', err);
  res.status(500).json({ error: 'An unexpected server error occurred.' });
});

async function start() {
  await db.initDatabase();
  if (config.usingEphemeralSecret && config.nodeEnv === 'production') {
    console.warn('[SECURITY] JWT_SECRET is not set in environment; set a strong secret in .env for production.');
  }
  const server = app.listen(config.port, '0.0.0.0', () => {
    console.log(`\n★ STAR DIRECTOR server running at http://localhost:${config.port}`);
    console.log(`  Database mode: ${db.getMode()} | AI mode: ${config.ai.apiKey && config.ai.provider !== 'builtin' ? config.ai.provider : 'builtin (original cinema engine)'}\n`);
  });

  const shutdown = (signal) => {
    console.log(`\n[SERVER] Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      const pool = db.getPool();
      if (pool) await pool.end().catch(() => {});
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

start();
