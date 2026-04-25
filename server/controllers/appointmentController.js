const getSupabaseHeaders = () => ({
  'apikey': process.env.SUPABASE_KEY,
  'Authorization': `Bearer ${process.env.SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
});

export const createAppointment = async (req, res) => {
  try {
    const { therapist_id, user_id, patient_name, patient_age, therapy_type, appointment_date, appointment_time } = req.body;

    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/appointments`, {
      method: 'POST',
      headers: getSupabaseHeaders(),
      body: JSON.stringify({
        therapist_id,
        user_id,
        patient_name,
        patient_age,
        therapy_type,
        appointment_date,
        appointment_time,
        status: 'pending'
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');

    res.status(201).json(data[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getTherapistAppointments = async (req, res) => {
  try {
    const { therapistId } = req.params;
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/appointments?therapist_id=eq.${therapistId}`, {
      method: 'GET',
      headers: getSupabaseHeaders()
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getUserAppointments = async (req, res) => {
  try {
    const { userId } = req.params;
    // We assume user_id is passed properly, wait, user registration hasn't enforced user_id storage yet, but we will handle it
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/appointments?user_id=eq.${userId}`, {
      method: 'GET',
      headers: getSupabaseHeaders()
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/appointments?id=eq.${id}`, {
      method: 'PATCH',
      headers: getSupabaseHeaders(),
      body: JSON.stringify({ status })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');

    res.json(data[0]);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getAllAppointments = async (req, res) => {
  try {
    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/appointments`, {
      method: 'GET',
      headers: getSupabaseHeaders()
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || data.error?.message || 'Database error');

    res.json(data);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
