// therapistController.js - Supabase REST Implementation

const getSupabaseHeaders = () => ({
  'apikey': process.env.SUPABASE_KEY,
  'Authorization': `Bearer ${process.env.SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
});

export const registerTherapist = async (req, res) => {
  try {
    const { name, age, gender, therapyType, experienceYears, clinicLocation, medicalRegistrationNumber, certifications } = req.body;

    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/therapists`, {
      method: 'POST',
      headers: getSupabaseHeaders(),
      body: JSON.stringify({
        name,
        age,
        gender,
        therapy_type: therapyType,
        experience_years: experienceYears,
        clinic_location: clinicLocation,
        medical_registration_number: medicalRegistrationNumber,
        certifications
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');
    
    // Return _id mapped to id for frontend compatibility
    res.status(201).json({
      _id: data[0].id,
      name: data[0].name
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getTherapistProfile = async (req, res) => {
  try {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/therapists?id=eq.${req.params.id}`, {
      method: 'GET',
      headers: getSupabaseHeaders()
    });

    const data = await response.json();
    if (!response.ok || data.length === 0) {
      return res.status(404).json({ message: 'Therapist not found' });
    }
    
    const therapist = data[0];
    res.json({
      _id: therapist.id,
      name: therapist.name,
      age: therapist.age,
      gender: therapist.gender,
      therapyType: therapist.therapy_type,
      experienceYears: therapist.experience_years,
      clinicLocation: therapist.clinic_location,
      medicalRegistrationNumber: therapist.medical_registration_number,
      certifications: therapist.certifications,
      workingDays: therapist.working_days,
      workingHours: therapist.working_hours,
      sessionPrice: therapist.session_price
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllTherapists = async (req, res) => {
  try {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/therapists`, {
      method: 'GET',
      headers: getSupabaseHeaders()
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Database error');
    }
    
    // Map to expected format
    const therapists = data.map(t => ({
      _id: t.id,
      name: t.name,
      therapyType: t.therapy_type,
      experienceYears: t.experience_years,
      clinicLocation: t.clinic_location,
      sessionPrice: t.session_price
    }));
    
    res.json(therapists);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateTherapistProfile = async (req, res) => {
  try {
    const { workingDays, workingHours, sessionPrice, clinicLocation } = req.body;
    
    const updateData = {};
    if (workingDays) updateData.working_days = workingDays;
    if (workingHours) updateData.working_hours = workingHours;
    if (sessionPrice) updateData.session_price = sessionPrice;
    if (clinicLocation) updateData.clinic_location = clinicLocation;

    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/therapists?id=eq.${req.params.id}`, {
      method: 'PATCH',
      headers: getSupabaseHeaders(),
      body: JSON.stringify(updateData)
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Database error');

    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
