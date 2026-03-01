import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import reminderRoutes from './routes/reminderRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

export const app = express();

app.use(
  cors({
    origin: env.corsOrigin
  })
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ success: true, message: 'API healthy' });
});

app.use('/api/auth', authRoutes);
app.use('/api/reminders', reminderRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
