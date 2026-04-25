import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const TherapistRegistration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    therapyType: '',
    experienceYears: '',
    clinicLocation: '',
    medicalRegistrationNumber: '',
    certifications: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.age || isNaN(formData.age) || formData.age < 18) newErrors.age = 'Please enter a valid age (18+)';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.therapyType.trim()) newErrors.therapyType = 'Type of therapy is required';
    if (!formData.experienceYears || isNaN(formData.experienceYears) || formData.experienceYears < 0) newErrors.experienceYears = 'Valid years of experience is required';
    if (!formData.clinicLocation.trim()) newErrors.clinicLocation = 'Clinic location is required';
    if (!formData.medicalRegistrationNumber.trim()) newErrors.medicalRegistrationNumber = 'Medical registration number is required';
    if (!formData.certifications.trim()) newErrors.certifications = 'Certifications are required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    if (!validate()) return;
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/therapists/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
          experienceYears: Number(formData.experienceYears)
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      // Store the therapist ID so we can retrieve and update their profile later
      localStorage.setItem('therapistId', data._id);

      navigate('/therapist/dashboard');
    } catch (error) {
      setApiError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
        Back to Home
      </Link>
      
      <div className="page-header">
        <h1 className="page-title">Therapist Registration</h1>
        <p className="page-subtitle">Join our network of professional therapists</p>
      </div>

      <div className="form-card">
        {apiError && <div className="error-banner">{apiError}</div>}
        
        <form onSubmit={handleSubmit} className="registration-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? 'error-input' : ''}
              placeholder="e.g., Dr. Jane Doe"
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group half-width">
              <label htmlFor="age">Age</label>
              <input
                type="number"
                id="age"
                name="age"
                value={formData.age}
                onChange={handleChange}
                className={errors.age ? 'error-input' : ''}
                placeholder="e.g., 35"
              />
              {errors.age && <span className="error-text">{errors.age}</span>}
            </div>

            <div className="form-group half-width">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={errors.gender ? 'error-input' : ''}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Non-binary">Non-binary</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {errors.gender && <span className="error-text">{errors.gender}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group half-width">
              <label htmlFor="therapyType">Type of Therapy Provided</label>
              <input
                type="text"
                id="therapyType"
                name="therapyType"
                value={formData.therapyType}
                onChange={handleChange}
                className={errors.therapyType ? 'error-input' : ''}
                placeholder="e.g., CBT, Psychoanalysis"
              />
              {errors.therapyType && <span className="error-text">{errors.therapyType}</span>}
            </div>

            <div className="form-group half-width">
              <label htmlFor="experienceYears">Years of Experience</label>
              <input
                type="number"
                id="experienceYears"
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleChange}
                className={errors.experienceYears ? 'error-input' : ''}
                placeholder="e.g., 10"
              />
              {errors.experienceYears && <span className="error-text">{errors.experienceYears}</span>}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="clinicLocation">Clinic Location</label>
            <input
              type="text"
              id="clinicLocation"
              name="clinicLocation"
              value={formData.clinicLocation}
              onChange={handleChange}
              className={errors.clinicLocation ? 'error-input' : ''}
              placeholder="e.g., 123 Main St, New York, NY"
            />
            {errors.clinicLocation && <span className="error-text">{errors.clinicLocation}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="medicalRegistrationNumber">National/Regional Medical Registration Number</label>
            <input
              type="text"
              id="medicalRegistrationNumber"
              name="medicalRegistrationNumber"
              value={formData.medicalRegistrationNumber}
              onChange={handleChange}
              className={errors.medicalRegistrationNumber ? 'error-input' : ''}
              placeholder="e.g., REG-987654321"
            />
            {errors.medicalRegistrationNumber && <span className="error-text">{errors.medicalRegistrationNumber}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="certifications">Certifications (comma separated)</label>
            <textarea
              id="certifications"
              name="certifications"
              value={formData.certifications}
              onChange={handleChange}
              className={errors.certifications ? 'error-input' : ''}
              placeholder="e.g., Licensed Clinical Social Worker (LCSW), PhD in Psychology"
              rows="3"
            ></textarea>
            {errors.certifications && <span className="error-text">{errors.certifications}</span>}
          </div>


          <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Registering...' : 'Complete Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TherapistRegistration;
