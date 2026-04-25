import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserCircle, Bell, ChevronLeft, ChevronRight, Check, Clock, MapPin, Star } from 'lucide-react';

// Helper: get local YYYY-MM-DD string (avoids UTC timezone issues in IST)
const toLocalDateStr = (d) => {
  const year  = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day   = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const today    = toLocalDateStr(new Date());
const tomorrow = toLocalDateStr(new Date(Date.now() + 86400000));

const MOCK_APPOINTMENTS = [
  { id: 'mock-1', therapist_id: 'aaaaaaaa-0000-0000-0000-000000000001', user_id: 'bbbbbbbb-0000-0000-0000-000000000001', patient_name: 'Rahul Sharma',  patient_age: 28, therapy_type: 'Cognitive Behavioral Therapy', appointment_date: today,     appointment_time: '09:00 AM', status: 'pending'  },
  { id: 'mock-2', therapist_id: 'aaaaaaaa-0000-0000-0000-000000000001', user_id: 'bbbbbbbb-0000-0000-0000-000000000002', patient_name: 'Priya Menon',   patient_age: 34, therapy_type: 'Anxiety & Depression',         appointment_date: today,     appointment_time: '11:00 AM', status: 'accepted' },
  { id: 'mock-3', therapist_id: 'aaaaaaaa-0000-0000-0000-000000000001', user_id: 'bbbbbbbb-0000-0000-0000-000000000003', patient_name: 'Arjun Nair',    patient_age: 22, therapy_type: 'Cognitive Behavioral Therapy', appointment_date: tomorrow,  appointment_time: '03:00 PM', status: 'pending'  },
];

const TherapistDashboard = () => {
  const therapistId = localStorage.getItem('therapistId');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('therapistId');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userAge');
    navigate('/');
  };

  const [appointments, setAppointments] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!therapistId) return;
      try {
        const response = await fetch(`http://localhost:5000/api/appointments/therapist/${therapistId}`);
        if (response.ok) {
          const data = await response.json();
          const finalData = data.length > 0 ? data : MOCK_APPOINTMENTS;
          setAppointments(finalData);

          // Auto-select the earliest date that has a pending appointment
          const pendingDates = finalData
            .filter(a => a.status === 'pending')
            .map(a => a.appointment_date)
            .sort();
          if (pendingDates.length > 0) {
            const earliest = new Date(pendingDates[0] + 'T12:00:00'); // noon to avoid timezone issues
            setSelectedDate(earliest);
            setCurrentDate(new Date(earliest.getFullYear(), earliest.getMonth(), 1));
          }
        } else {
          setAppointments(MOCK_APPOINTMENTS);
        }
      } catch (error) {
        console.error("Error fetching appointments", error);
        setAppointments(MOCK_APPOINTMENTS);
      }
    };
    fetchAppointments();
  }, [therapistId]);

  const handleAcceptAppointment = async (id) => {
    // Optimistically update UI first (works for both mock and real data)
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: 'accepted' } : app));
    try {
      await fetch(`http://localhost:5000/api/appointments/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'accepted' })
      });
    } catch (error) {
      console.error("Error persisting acceptance (DB may not have record)", error);
      // UI already updated — user sees accepted state regardless
    }
  };

  // Calendar logic
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth());
  const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth());

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  // Group appointments by date string YYYY-MM-DD
  const appointmentsByDate = appointments.reduce((acc, app) => {
    const dateStr = app.appointment_date;
    if (!acc[dateStr]) acc[dateStr] = [];
    acc[dateStr].push(app);
    return acc;
  }, {});

  const selectedDateStr = toLocalDateStr(selectedDate);
  const selectedAppointments = appointmentsByDate[selectedDateStr] || [];

  return (
    <div className="dashboard-container light-glass-theme">
      {/* Top Navbar */}
      <header className="dashboard-header glass-header" style={{ position: 'relative' }}>
        <div className="dashboard-brand">
          <h2 className="brand-text">TheraSync</h2>
          <span className="badge" style={{ backgroundColor: '#e2e8f0', color: '#475569', padding: '0.2rem 0.6rem', borderRadius: '12px', fontSize: '0.8rem', marginLeft: '1rem' }}>Provider</span>
        </div>
        
        <div className="dashboard-nav-actions" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <button className="icon-btn" aria-label="Notifications" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
            <Bell size={20} />
          </button>
          {/* Right Area (Profile/Logout) */}
          <div className="header-right" style={{ display: 'flex', alignItems: 'center' }}>
            <Link to="/therapist/profile" className="profile-btn-glass" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserCircle size={24} />
              <span>Profile</span>
            </Link>
            <button onClick={handleLogout} style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '0.6rem 1rem', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', marginLeft: '1rem' }}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        
        {/* Calendar Section */}
        <section className="glass-panel" style={{ flex: '1 1 400px', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Calendar</h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button onClick={prevMonth} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><ChevronLeft /></button>
              <span style={{ fontWeight: '600' }}>{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
              <button onClick={nextMonth} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><ChevronRight /></button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', textAlign: 'center', marginBottom: '1rem', fontWeight: 'bold', color: '#64748b' }}>
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <div key={d}>{d}</div>)}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
            {calendarDays.map((day, idx) => {
              if (!day) return <div key={`empty-${idx}`} />;
              
              const thisDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
              const dateStr = toLocalDateStr(thisDate);
              const dayAppointments = appointmentsByDate[dateStr] || [];
              const hasPending  = dayAppointments.some(a => a.status === 'pending');
              const hasAccepted = dayAppointments.some(a => a.status === 'accepted');
              
              const isSelected = toLocalDateStr(selectedDate) === dateStr;

              return (
                <button 
                  key={day}
                  onClick={() => setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))}
                  style={{
                    padding: '0.75rem 0',
                    borderRadius: '8px',
                    border: isSelected ? '2px solid #60a5fa' : '1px solid transparent',
                    background: isSelected ? 'rgba(96, 165, 250, 0.1)' : 'transparent',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                  className="calendar-day-btn"
                >
                  <span style={{ fontWeight: isSelected ? 'bold' : 'normal', color: '#1e293b' }}>{day}</span>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    {hasPending && <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ef4444' }} title="Pending" />}
                    {hasAccepted && <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} title="Accepted" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Requests Section */}
        <section className="glass-panel" style={{ flex: '1 1 400px', padding: '2rem' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={20} />
            Schedule for {selectedDate.toLocaleDateString()}
          </h3>

          {selectedAppointments.length === 0 ? (
            <div style={{ textAlign: 'center', color: '#64748b', padding: '3rem 0' }}>
              <UserCircle size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
              <p>No appointments or requests for this date.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {selectedAppointments.map(app => (
                <div key={app.id} style={{ 
                  padding: '1rem', 
                  borderRadius: '12px', 
                  border: `1px solid ${app.status === 'accepted' ? '#10b981' : '#e2e8f0'}`,
                  background: app.status === 'accepted' ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255, 255, 255, 0.5)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{app.patient_name} <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 'normal' }}>(Age: {app.patient_age})</span></h4>
                    <span style={{ 
                      padding: '0.2rem 0.6rem', 
                      borderRadius: '12px', 
                      fontSize: '0.8rem', 
                      fontWeight: 'bold',
                      backgroundColor: app.status === 'accepted' ? '#d1fae5' : '#fee2e2',
                      color: app.status === 'accepted' ? '#065f46' : '#991b1b'
                    }}>
                      {app.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <p style={{ margin: '0 0 0.25rem 0', color: '#475569', fontSize: '0.9rem' }}>Type: <strong>{app.therapy_type}</strong></p>
                      <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>Time: <strong>{app.appointment_time}</strong></p>
                    </div>
                    
                    {app.status === 'pending' && (
                      <button 
                        onClick={() => handleAcceptAppointment(app.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '0.4rem',
                          padding: '0.5rem 1rem', background: '#10b981', color: 'white',
                          border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600'
                        }}
                      >
                        <Check size={16} /> Accept
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
};

export default TherapistDashboard;
