import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'TechZone API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error', ...(process.env.NODE_ENV === 'development' && { detail: err.message }) });
});

const PORT = process.env.PORT || 5001;
connectDB().then(() => app.listen(PORT, () => console.log(`TechZone API running on http://localhost:${PORT}`)))
  .catch(error => { console.error('Database connection failed:', error.message); process.exit(1); });
