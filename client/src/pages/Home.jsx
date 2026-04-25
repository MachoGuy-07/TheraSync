import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Stethoscope, ArrowRight } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  // If already logged in, redirect straight to the right dashboard
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    const therapistId = localStorage.getItem('therapistId');
    // Only redirect if they actually registered (not the auto-seeded mock IDs)
    const isMockUser = userId === 'bbbbbbbb-0000-0000-0000-000000000001';
    const isMockTherapist = therapistId === 'aaaaaaaa-0000-0000-0000-000000000001';
    
    if (therapistId && !isMockTherapist) {
      navigate('/therapist/dashboard');
    } else if (userId && !isMockUser) {
      navigate('/user/dashboard');
    }
  }, [navigate]);

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="brand-title">TheraSync</h1>
        <p className="brand-subtitle">
          Connect with the right therapist or manage your practice with ease.
          Your mental health journey starts here.
        </p>
        
        <div className="action-buttons">
          <Link to="/user/register" className="btn btn-primary">
            <User size={20} />
            I am a User
          </Link>
          <Link to="/therapist/register" className="btn btn-secondary">
            <Stethoscope size={20} />
            I am a Therapist
          </Link>
        </div>

        {/* Quick access if already logged in with a mock session */}
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/user/dashboard')}
            style={{ background: 'none', border: '1px solid #cbd5e1', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            Continue as User <ArrowRight size={14} />
          </button>
          <button
            onClick={() => navigate('/therapist/dashboard')}
            style={{ background: 'none', border: '1px solid #cbd5e1', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', color: '#64748b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            Continue as Therapist <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
