import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import TherapistRegistration from './pages/TherapistRegistration';
import TherapistDashboard from './pages/TherapistDashboard';
import TherapistProfile from './pages/TherapistProfile';
import UserRegistration from './pages/UserRegistration';
import UserDashboard from './pages/UserDashboard';
import TherapistDetail from './pages/TherapistDetail';
import UserProfile from './pages/UserProfile';
import './light-theme.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/therapist/register" element={<TherapistRegistration />} />
          <Route path="/therapist/dashboard" element={<TherapistDashboard />} />
          <Route path="/therapist/profile" element={<TherapistProfile />} />
          <Route path="/therapist/:id" element={<TherapistDetail />} />
          <Route path="/user" element={<Navigate to="/user/register" replace />} />
          <Route path="/user/register" element={<UserRegistration />} />
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user-details" element={<UserProfile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
