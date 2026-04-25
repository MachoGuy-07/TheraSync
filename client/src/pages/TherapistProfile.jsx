import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';

const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const TherapistProfile = () => {
  const navigate = useNavigate();
  const therapistId = localStorage.getItem('therapistId');

  const [formData, setFormData] = useState({
    workingDays: [],
    workingHours: {
      start: '',
      end: ''
    },
    sessionPrice: '',
    clinicLocation: ''
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (!therapistId) {
      setError('No therapist profile found. Please register first.');
      setIsLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/therapists/${therapistId}/profile`);
        if (!response.ok) throw new Error('Failed to fetch profile');
        
        const data = await response.json();
        setFormData({
          workingDays: data.workingDays || [],
          workingHours: data.workingHours || { start: '', end: '' },
          sessionPrice: data.sessionPrice || '',
          clinicLocation: data.clinicLocation || ''
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [therapistId]);

  const handleDayChange = (day) => {
    setFormData(prev => {
      const isSelected = prev.workingDays.includes(day);
      if (isSelected) {
        return { ...prev, workingDays: prev.workingDays.filter(d => d !== day) };
      } else {
        return { ...prev, workingDays: [...prev.workingDays, day] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setError('');
    setSuccessMsg('');

    try {
      const response = await fetch(`http://localhost:5000/api/therapists/${therapistId}/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('Failed to update profile');
      
      setSuccessMsg('Profile updated successfully!');
      
      // Optionally navigate back after a delay
      setTimeout(() => navigate('/therapist/dashboard'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="page-container">Loading profile...</div>;

  return (
    <div className="page-container">
      <Link to="/therapist/dashboard" className="back-link">
        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
        Back to Dashboard
      </Link>
      
      <div className="page-header">
        <h1 className="page-title">Profile Settings</h1>
        <p className="page-subtitle">Manage your practice details and availability</p>
      </div>

      <div className="form-card">
        {error && <div className="error-banner">{error}</div>}
        {successMsg && <div className="success-banner" style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontWeight: '500' }}>{successMsg}</div>}
        
        {!therapistId ? (
          <div style={{ textAlign: 'center' }}>
            <p>You must register as a therapist before accessing settings.</p>
            <Link to="/therapist/register" className="btn btn-primary" style={{ marginTop: '1rem' }}>Go to Registration</Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="registration-form">
            
            <div className="form-group">
              <label>Working Days</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '0.5rem' }}>
                {DAYS_OF_WEEK.map(day => (
                  <label key={day} style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '20px', fontWeight: 'normal', border: formData.workingDays.includes(day) ? '2px solid var(--primary)' : '2px solid transparent' }}>
                    <input 
                      type="checkbox" 
                      checked={formData.workingDays.includes(day)}
                      onChange={() => handleDayChange(day)}
                      style={{ display: 'none' }}
                    />
                    {day}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label htmlFor="startTime">Working Hours (Start)</label>
                <input
                  type="time"
                  id="startTime"
                  value={formData.workingHours.start}
                  onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, start: e.target.value } }))}
                />
              </div>

              <div className="form-group half-width">
                <label htmlFor="endTime">Working Hours (End)</label>
                <input
                  type="time"
                  id="endTime"
                  value={formData.workingHours.end}
                  onChange={(e) => setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, end: e.target.value } }))}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group half-width">
                <label htmlFor="sessionPrice">Session Price ($)</label>
                <input
                  type="number"
                  id="sessionPrice"
                  value={formData.sessionPrice}
                  onChange={(e) => setFormData(prev => ({ ...prev, sessionPrice: e.target.value }))}
                  placeholder="e.g., 150"
                  min="0"
                />
              </div>

              <div className="form-group half-width">
                <label htmlFor="clinicLocation">Clinic Location</label>
                <input
                  type="text"
                  id="clinicLocation"
                  value={formData.clinicLocation}
                  onChange={(e) => setFormData(prev => ({ ...prev, clinicLocation: e.target.value }))}
                  placeholder="e.g., 123 Main St"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary submit-btn" disabled={isSaving}>
              <Save size={18} style={{ marginRight: '8px' }} />
              {isSaving ? 'Saving...' : 'Save Profile Settings'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TherapistProfile;
