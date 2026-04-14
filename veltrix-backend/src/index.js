import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import videoRoutes from './routes/video.js';
import authRoutes from './routes/auth.js';
import tokenRoutes from './routes/token.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/video', videoRoutes);
app.use('/api/v1/tokens', tokenRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Veltrix API is running' });
});

app.listen(PORT, () => {
  console.log(`Veltrix Backend running on http://localhost:${PORT}`);
});
