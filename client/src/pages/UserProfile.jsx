import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, User, Phone, MapPin, Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const UserProfile = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId   = localStorage.getItem('userId');
  const userName = localStorage.getItem('userName') || 'User';
  const userAge  = localStorage.getItem('userAge')  || '—';

  // Map mock therapist IDs to names for display
  const THERAPIST_NAMES = {
    'aaaaaaaa-0000-0000-0000-000000000001': 'Dr. Sarah Jenkins',
    'aaaaaaaa-0000-0000-0000-000000000002': 'Dr. Michael Rajan',
    'aaaaaaaa-0000-0000-0000-000000000003': 'Dr. Emily Carter',
    'aaaaaaaa-0000-0000-0000-000000000004': 'Dr. David Rodriguez',
    'aaaaaaaa-0000-0000-0000-000000000005': 'Dr. Anita Patel',
    'aaaaaaaa-0000-0000-0000-000000000006': 'Dr. James Wilson',
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/appointments/user/${userId}`);
        if (res.ok) {
          const data = await res.json();
          setBookings(data);
        }
      } catch (e) {
        console.error('Error fetching bookings:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [userId]);

  const confirmed = bookings.filter(b => b.status === 'accepted');
  const pending   = bookings.filter(b => b.status === 'pending');

  return (
    <div className="user-dashboard-wrapper light-glass-theme" style={{ minHeight: '100vh' }}>

      {/* Header */}
      <header className="glass-header">
        <div className="header-left">
          <Link to="/user/dashboard" className="glass-back-btn" style={{ textDecoration: 'none' }}>
            <ArrowLeft size={18} />
            <span>Dashboard</span>
          </Link>
        </div>
        <div className="header-center">
          <h2 className="brand-text">My Profile</h2>
        </div>
        <div className="header-right" />
      </header>

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>

        {/* Profile Card */}
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <div style={{
            width: '90px', height: '90px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0
          }}>
            <User size={44} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.6rem', color: '#1e293b' }}>{userName}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', color: '#475569', fontSize: '0.95rem', marginTop: '0.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={16} /> Age: {userAge}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '0.5rem 1rem', color: '#065f46', fontSize: '0.9rem', fontWeight: '600' }}>
              {confirmed.length} Confirmed Session{confirmed.length !== 1 ? 's' : ''}
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { label: 'Total Booked', value: bookings.length, color: '#3b82f6', bg: '#eff6ff' },
            { label: 'Confirmed',    value: confirmed.length, color: '#10b981', bg: '#f0fdf4' },
            { label: 'Pending',      value: pending.length,   color: '#f59e0b', bg: '#fffbeb' },
          ].map(stat => (
            <div key={stat.label} className="glass-panel" style={{ padding: '1.25rem', textAlign: 'center', background: stat.bg, border: `1px solid ${stat.color}33` }}>
              <div style={{ fontSize: '2rem', fontWeight: '800', color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Booked Sessions */}
        <div className="glass-panel" style={{ padding: '2rem' }}>
          <h3 style={{ margin: '0 0 1.5rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Calendar size={20} /> My Booked Sessions
          </h3>

          {loading ? (
            <p style={{ textAlign: 'center', color: '#64748b', padding: '2rem 0' }}>Loading your sessions...</p>
          ) : bookings.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: '#94a3b8' }}>
              <Calendar size={48} style={{ marginBottom: '1rem', opacity: 0.4 }} />
              <p style={{ margin: 0, fontSize: '1rem' }}>No sessions booked yet.</p>
              <Link to="/user/dashboard" style={{ display: 'inline-block', marginTop: '1rem', color: '#3b82f6', textDecoration: 'none', fontWeight: '600' }}>
                Find a Therapist →
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {bookings.map(b => {
                const isConfirmed = b.status === 'accepted';
                const therapistName = THERAPIST_NAMES[b.therapist_id] || 'Your Therapist';
                return (
                  <div key={b.id} style={{
                    padding: '1.25rem',
                    borderRadius: '12px',
                    border: `1px solid ${isConfirmed ? '#10b981' : '#f59e0b'}`,
                    background: isConfirmed ? 'rgba(16,185,129,0.05)' : 'rgba(245,158,11,0.05)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        {isConfirmed
                          ? <CheckCircle size={18} color="#10b981" />
                          : <AlertCircle size={18} color="#f59e0b" />
                        }
                        <span style={{ fontWeight: '700', fontSize: '1rem', color: '#1e293b' }}>{therapistName}</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.88rem', color: '#475569' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Calendar size={14} /> {b.appointment_date}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Clock size={14} /> {b.appointment_time}
                        </span>
                        <span>🧠 {b.therapy_type}</span>
                      </div>
                    </div>

                    <span style={{
                      padding: '0.35rem 1rem',
                      borderRadius: '20px',
                      fontWeight: '700',
                      fontSize: '0.8rem',
                      background: isConfirmed ? '#10b981' : '#f59e0b',
                      color: 'white',
                      letterSpacing: '0.05em',
                      flexShrink: 0
                    }}>
                      {isConfirmed ? '✓ CONFIRMED' : '⏳ PENDING'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </main>
    </div>
  );
};

export default UserProfile;
