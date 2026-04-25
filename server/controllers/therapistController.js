import Therapist from '../models/Therapist.js';

export const registerTherapist = async (req, res) => {
  try {
    const { name, age, gender, therapyType, experienceYears, clinicLocation, certifications } = req.body;

    const therapist = new Therapist({
      name,
      age,
      gender,
      therapyType,
      experienceYears,
      clinicLocation,
      certifications
    });

    const createdTherapist = await therapist.save();
    res.status(201).json(createdTherapist);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
