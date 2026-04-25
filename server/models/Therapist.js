import mongoose from 'mongoose';

const therapistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  therapyType: { type: String, required: true },
  experienceYears: { type: Number, required: true },
  clinicLocation: { type: String, required: true },
  medicalRegistrationNumber: { type: String, required: true },
  certifications: { type: String, required: true },
  workingDays: [{ type: String }],
  workingHours: {
    start: { type: String },
    end: { type: String }
  },
  sessionPrice: { type: Number }
}, {
  timestamps: true
});

const Therapist = mongoose.model('Therapist', therapistSchema);

export default Therapist;
