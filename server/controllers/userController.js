// userController.js - Supabase REST Implementation

const getSupabaseHeaders = () => ({
  'apikey': process.env.SUPABASE_KEY,
  'Authorization': `Bearer ${process.env.SUPABASE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
});

export const registerUser = async (req, res) => {
  try {
    const { name, age, gender, location, phoneNumber } = req.body;

    const response = await fetch(`${process.env.SUPABASE_URL}/rest/v1/users`, {
      method: 'POST',
      headers: getSupabaseHeaders(),
      body: JSON.stringify({
        name,
        age,
        gender,
        location,
        phone_number: phoneNumber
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
