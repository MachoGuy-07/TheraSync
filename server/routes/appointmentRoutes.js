import express from 'express';
import { createAppointment, getTherapistAppointments, updateAppointmentStatus, getUserAppointments, getAllAppointments } from '../controllers/appointmentController.js';

const router = express.Router();

router.post('/', createAppointment);
router.get('/all', getAllAppointments);
router.get('/therapist/:therapistId', getTherapistAppointments);
router.get('/user/:userId', getUserAppointments);
router.patch('/:id/status', updateAppointmentStatus);

export default router;
