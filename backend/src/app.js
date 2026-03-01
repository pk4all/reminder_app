import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import sequelize from './config/database.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';
import './models/index.js';
import authRoutes from './routes/authRoutes.js';
import reminderRoutes from './routes/reminderRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/reminders', reminderRoutes);

app.use(notFound);
app.use(errorHandler);

export const initializeDatabase = async () => {
  await sequelize.authenticate();
  await sequelize.sync();
};

export default app;
