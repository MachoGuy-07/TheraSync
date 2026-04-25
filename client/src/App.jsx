import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TherapistRegistration from './pages/TherapistRegistration';
import TherapistDashboard from './pages/TherapistDashboard';
import UserFlow from './pages/UserFlow';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/therapist/register" element={<TherapistRegistration />} />
          <Route path="/therapist/dashboard" element={<TherapistDashboard />} />
          <Route path="/user" element={<UserFlow />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
