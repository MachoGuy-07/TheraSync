import express from 'express';
import { registerTherapist } from '../controllers/therapistController.js';

const router = express.Router();

router.post('/register', registerTherapist);

export default router;
