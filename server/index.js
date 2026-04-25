import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import therapistRoutes from './routes/therapistRoutes.js';
import userRoutes from './routes/userRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'TheraSync API is running' });
});

// Force nodemon to restart and pick up Supabase variables
app.use('/api/therapists', therapistRoutes);
app.use('/api/users', userRoutes);
app.use('/api/appointments', appointmentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
