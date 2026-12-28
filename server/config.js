require('dotenv').config();
const crypto = require('crypto');

const ephemeralSecret = crypto.randomBytes(32).toString('hex');

function parseDatabaseUrl(urlStr) {
  if (!urlStr) return null;
  try {
    const parsed = new URL(urlStr);
    return {
      host: parsed.hostname || 'localhost',
      port: Number(parsed.port || 3306),
      user: decodeURIComponent(parsed.username || 'root'),
      password: decodeURIComponent(parsed.password || ''),
      database: (parsed.pathname || '/star_director').replace(/^\//, '') || 'star_director'
    };
  } catch {
    return null;
  }
}

const urlDb = parseDatabaseUrl(process.env.MYSQL_URL || process.env.DATABASE_URL);
const useSsl = String(process.env.DB_SSL || '').toLowerCase() === 'true'
  || String(process.env.MYSQL_SSL || '').toLowerCase() === 'true';

module.exports = {
  port: Number(process.env.PORT || 3000),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || '',
  jwtSecret: process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 16
    ? process.env.JWT_SECRET
    : ephemeralSecret,
  usingEphemeralSecret: !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16,
  db: {
    host: urlDb?.host || process.env.DB_HOST || 'localhost',
    port: urlDb?.port || Number(process.env.DB_PORT || 3306),
    user: urlDb?.user || process.env.DB_USER || 'root',
    password: urlDb?.password !== undefined ? urlDb.password : (process.env.DB_PASSWORD || ''),
    database: urlDb?.database || process.env.DB_NAME || 'star_director',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4',
    ...(useSsl ? { ssl: { rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false' } } : {})
  },
  ai: {
    provider: (process.env.AI_PROVIDER || 'builtin').toLowerCase(),
    apiKey: process.env.AI_API_KEY || '',
    model: process.env.AI_MODEL || 'gemini-2.0-flash',
    openaiBaseUrl: (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')
  }
};
