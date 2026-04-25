import express from 'express';
import { registerTherapist, getTherapistProfile, updateTherapistProfile, getAllTherapists } from '../controllers/therapistController.js';

const router = express.Router();

router.post('/register', registerTherapist);
router.get('/', getAllTherapists);
router.get('/:id/profile', getTherapistProfile);
router.put('/:id/profile', updateTherapistProfile);

export default router;
