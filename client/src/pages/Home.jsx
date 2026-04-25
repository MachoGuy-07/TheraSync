import { Link } from 'react-router-dom';
import { User, Stethoscope } from 'lucide-react';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="brand-title">TheraSync</h1>
        <p className="brand-subtitle">
          Connect with the right therapist or manage your practice with ease. 
          Your mental health journey starts here.
        </p>
        
        <div className="action-buttons">
          <Link to="/user" className="btn btn-primary">
            <User size={20} />
            I am a User
          </Link>
          <Link to="/therapist/register" className="btn btn-secondary">
            <Stethoscope size={20} />
            I am a Therapist
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
