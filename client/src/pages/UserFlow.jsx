import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const UserFlow = () => {
  return (
    <div className="page-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} style={{ marginRight: '8px' }} />
        Back to Home
      </Link>
      
      <div className="page-header">
        <h1 className="page-title">Find a Therapist</h1>
        <p className="page-subtitle">Start your journey to better mental health</p>
      </div>

      <div className="placeholder-card">
        <h3>User Dashboard Placeholder</h3>
        <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
          This section is currently under development. Here users will be able to search for therapists, book appointments, and manage their sessions.
        </p>
      </div>
    </div>
  );
};

export default UserFlow;
