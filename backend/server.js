import './config/loadEnv.js';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import historyRoutes from './routes/historyRoutes.js';
import quizRoutes from './routes/quizRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import monumentRoutes from './routes/monumentRoutes.js';
import explorationRoutes from './routes/explorationRoutes.js';
import questRoutes from './routes/questRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import culturecraftRoutes from './routes/culturecraftRoutes.js';
import gameRoutes from './routes/gameRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import achievementRoutes from './routes/achievementRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import { seedMasterData } from './utils/seedData.js';
import { seedHistoryMasterData } from './utils/seedHistoryData.js';
import { seedMonumentsMasterData } from './utils/seedMonumentsData.js';
import { seedQuestMasterData } from './utils/seedQuestData.js';
import { seedCultureCraftMasterData } from './utils/seedCultureCraftData.js';
import { seedGamesMasterData } from './utils/seedGamesData.js';
import { seedAchievementDefinitions } from './utils/seedAchievementDefinitions.js';
import { verifyTransporter } from './config/mailer.js';
import { reportCloudinaryStatus } from './config/cloudinary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB & seed initial master catalog safely without blocking server startup
connectDB()
  .then(async (conn) => {
    if (conn) {
      try {
        await seedMasterData();
        await seedHistoryMasterData();
        await seedMonumentsMasterData();
        await seedQuestMasterData();
        await seedCultureCraftMasterData();
        await seedGamesMasterData();
        await seedAchievementDefinitions();
      } catch (seedErr) {
        console.warn('[Seed Warning]:', seedErr.message);
      }
    }
    await verifyTransporter().catch(() => {});
    reportCloudinaryStatus();
  })
  .catch((err) => {
    console.warn('[DB Init Notice]:', err.message);
  });

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'http://localhost:5000',
  'http://127.0.0.1:5000',
  process.env.CLIENT_URL,
].filter(Boolean);

// Dynamic CORS configuration allowing all local development ports with credentials
app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        origin.startsWith('http://localhost:') ||
        origin.startsWith('http://127.0.0.1:')
      ) {
        return callback(null, true);
      }
      return callback(null, origin);
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
    credentials: true,
  })
);
app.options('*', cors());

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static profile uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check endpoint: GET /api/health, GET /health, and GET /
app.get(['/', '/api/health', '/health'], (req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  const hasGemini = Boolean(apiKey && apiKey.length > 15 && !apiKey.includes('your_'));

  res.status(200).json({
    success: true,
    status: 'healthy',
    message: 'BharatVerse Backend API is active and operational',
    database: isConnected ? 'connected' : 'disconnected',
    geminiAi: {
      configured: hasGemini,
      model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    },
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

// Authentication routes
app.use('/api/auth', authRoutes);

// Student Dashboard routes (Authenticated)
app.use('/api/dashboard', dashboardRoutes);

// Page 04 - Learn History routes
app.use('/api/history', historyRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/progress', progressRoutes);

// Page 05 - Explore Bharat routes
app.use('/api/monuments', monumentRoutes);
app.use('/api/exploration', explorationRoutes);

// Page 06 - BharatQuest routes
app.use('/api/quests', questRoutes);

// Page 07 - CultureCraft routes
app.use('/api/culturecraft', culturecraftRoutes);

// Page 08 - Bharat Games routes
app.use('/api/games', gameRoutes);

// Page 09 - Profile & Account routes
app.use('/api/profile', profileRoutes);

// Page 10 - Achievements routes
app.use('/api/achievements', achievementRoutes);

// Page 11 - Settings routes
app.use('/api/settings', settingsRoutes);

// AI Assistant routes
app.use('/api/ai', aiRoutes);

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint ${req.originalUrl} not found on BharatVerse API`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Global Error]:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`[BharatVerse Backend] Running on http://localhost:${PORT}`);
});

export default app;
