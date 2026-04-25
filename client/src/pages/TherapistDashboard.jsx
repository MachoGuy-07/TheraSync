import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const TherapistDashboard = () => {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
        Back to Home
      </Link>
      
      <div className="page-header">
        <h1 className="page-title">Therapist Dashboard</h1>
        <p className="page-subtitle">Welcome to your workspace</p>
      </div>

      <div className="placeholder-card">
        <h3>Dashboard Features Placeholder</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
          This page is currently under construction. Here you will be able to manage appointments, view patient records, and update your profile.
        </p>
      </div>
    </div>
  );
};

export default TherapistDashboard;
