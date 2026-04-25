import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import therapistRoutes from './routes/therapistRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Basic route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'TheraSync API is running' });
});

app.use('/api/therapists', therapistRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
