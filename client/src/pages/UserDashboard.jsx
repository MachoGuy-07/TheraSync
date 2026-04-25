import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MoreVertical, Search, UserCircle, Filter, X, ChevronDown } from 'lucide-react';

const MOCK_THERAPISTS = [
  { _id: 'aaaaaaaa-0000-0000-0000-000000000001', name: 'Dr. Sarah Jenkins',   therapyType: 'Cognitive Behavioral Therapy', clinicLocation: 'Chennai',   sessionPrice: 1500, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200' },
  { _id: 'aaaaaaaa-0000-0000-0000-000000000002', name: 'Dr. Michael Rajan',   therapyType: 'Family & Marriage Counseling', clinicLocation: 'Bangalore', sessionPrice: 1200, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200' },
  { _id: 'aaaaaaaa-0000-0000-0000-000000000003', name: 'Dr. Emily Carter',    therapyType: 'Trauma & PTSD Therapy',        clinicLocation: 'Mumbai',    sessionPrice: 1800, image: 'https://images.unsplash.com/photo-1594824436951-7f12695c8e14?auto=format&fit=crop&q=80&w=200&h=200' },
  { _id: 'aaaaaaaa-0000-0000-0000-000000000004', name: 'Dr. David Rodriguez', therapyType: 'Anxiety & Depression',          clinicLocation: 'Delhi',     sessionPrice: 1000, image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200' },
  { _id: 'aaaaaaaa-0000-0000-0000-000000000005', name: 'Dr. Anita Patel',     therapyType: 'Child Psychology',              clinicLocation: 'Hyderabad', sessionPrice: 1300, image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200' },
  { _id: 'aaaaaaaa-0000-0000-0000-000000000006', name: 'Dr. James Wilson',    therapyType: 'Substance Abuse Counseling',    clinicLocation: 'Pune',      sessionPrice: 900,  image: 'https://images.unsplash.com/photo-1537368910025-7028dd906d3e?auto=format&fit=crop&q=80&w=200&h=200' },
];

const UserDashboard = () => {
  const navigate = useNavigate();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState(150);
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [myBookings, setMyBookings] = useState([]);
  const userId = localStorage.getItem('userId');

  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userAge');
    localStorage.removeItem('therapistId');
    navigate('/');
  };

  useEffect(() => {
    const fetchTherapists = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/therapists');
        if (response.ok) {
          const dbData = await response.json();
          // Merge: real DB entries first, then mock ones not already in DB
          const dbIds = new Set(dbData.map(t => t._id));
          const extras = MOCK_THERAPISTS.filter(t => !dbIds.has(t._id));
          setTherapists([...dbData, ...extras]);
        } else {
          setTherapists(MOCK_THERAPISTS);
        }
      } catch (error) {
        console.error('Error fetching therapists:', error);
        setTherapists(MOCK_THERAPISTS);
      } finally {
        setLoading(false);
      }
    };

    const fetchMyBookings = async () => {
      if (!userId) return;
      try {
        const response = await fetch(`http://localhost:5000/api/appointments/user/${userId}`);
        if (response.ok) {
          const data = await response.json();
          setMyBookings(data);
        }
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    fetchTherapists();
    fetchMyBookings();
  }, [userId]);

  // Notifications logic
  const acceptedBookings = myBookings.filter(b => b.status === 'accepted');
  const pendingBookings = myBookings.filter(b => b.status === 'pending');

  return (
    <div className="user-dashboard-wrapper light-glass-theme">
      {/* Header */}
      <header className="glass-header">
        <div className="header-left">
          <button className="icon-btn" onClick={() => setIsDrawerOpen(true)}>
            <MoreVertical size={24} />
          </button>
          <h2 className="brand-text">TheraSync</h2>
        </div>

        <div className="header-center">
          <div className="search-bar glass-panel">
            <Search size={20} className="search-icon" />
            <input type="text" placeholder="Search therapists, specialties..." />
          </div>
        </div>

        <div className="header-right">
          <div className="filters-container">
            <button className="filter-btn glass-panel" onClick={() => setIsFiltersOpen(!isFiltersOpen)}>
              <Filter size={18} /> Filters <ChevronDown size={16} />
            </button>
            
            {isFiltersOpen && (
              <div className="filters-dropdown glass-dropdown">
                <div className="filter-group">
                  <label>Location</label>
                  <input type="text" placeholder="Enter city or zip..." className="glass-input" />
                </div>
                <div className="filter-group">
                  <label>Type</label>
                  <select className="glass-input">
                    <option value="">All Types</option>
                    <option value="cbt">CBT</option>
                    <option value="family">Family</option>
                    <option value="trauma">Trauma</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Max Price: ${priceRange}</label>
                  <input 
                    type="range" 
                    min="50" 
                    max="300" 
                    step="10"
                    value={priceRange}
                    onChange={(e) => setPriceRange(e.target.value)}
                    className="range-slider" 
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span>$50</span>
                    <span>$300</span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link to="/user-details" className="profile-btn-glass">
              <UserCircle size={24} />
              <span>{localStorage.getItem('userName') || 'Profile'}</span>
            </Link>
            <button onClick={handleLogout} style={{ background: '#fee2e2', color: '#b91c1c', border: 'none', padding: '0.6rem 1rem', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Side Drawer */}
      <div className={`side-drawer glass-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <button className="close-drawer-btn" onClick={() => setIsDrawerOpen(false)}>
          <X size={28} />
        </button>
        <div className="drawer-content">
          <h2 className="drawer-title">Menu</h2>
          
          <div className="drawer-section">
            <button className="drawer-link-btn">
              <span>Transaction History</span>
              <span className="badge-zero">0</span>
            </button>
          </div>

          <div className="drawer-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--text-color, #1e293b)' }}>Booking History</h3>
              {acceptedBookings.length > 0 && <span style={{ background: '#10b981', color: 'white', padding: '0.1rem 0.5rem', borderRadius: '12px', fontSize: '0.8rem' }}>{acceptedBookings.length} Confirmed</span>}
            </div>

            {myBookings.length === 0 ? (
              <p style={{ color: '#64748b', fontSize: '0.9rem', textAlign: 'center', padding: '1rem' }}>No bookings yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '400px', overflowY: 'auto' }}>
                {myBookings.map(b => (
                  <div key={b.id} style={{ 
                    padding: '0.75rem', 
                    borderRadius: '8px', 
                    border: `1px solid ${b.status === 'accepted' ? '#10b981' : '#cbd5e1'}`,
                    background: b.status === 'accepted' ? 'rgba(16, 185, 129, 0.05)' : 'rgba(0, 0, 0, 0.02)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                      <span style={{ fontWeight: '600', color: '#1e293b', fontSize: '0.95rem' }}>{b.appointment_date}</span>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        padding: '0.1rem 0.4rem', 
                        borderRadius: '4px',
                        background: b.status === 'accepted' ? '#10b981' : '#f59e0b',
                        color: 'white',
                        fontWeight: 'bold'
                      }}>
                        {b.status === 'accepted' ? 'CONFIRMED' : 'PENDING'}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#475569' }}>
                      Time: {b.appointment_time} <br/>
                      Type: {b.therapy_type}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Drawer Overlay */}
      {isDrawerOpen && <div className="drawer-overlay" onClick={() => setIsDrawerOpen(false)}></div>}

      {/* Main Content (Therapist Grid) */}
      <main className="dashboard-content">

        {/* 🔔 Confirmed Session Notification Banner */}
        {acceptedBookings.length > 0 && (
          <div style={{
            margin: '0 2rem 1.5rem',
            padding: '1rem 1.5rem',
            background: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(5,150,105,0.08))',
            border: '1px solid rgba(16,185,129,0.4)',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            animation: 'fadeIn 0.4s ease'
          }}>
            <span style={{ fontSize: '1.5rem' }}>🎉</span>
            <div>
              <p style={{ margin: 0, fontWeight: '700', color: '#065f46', fontSize: '1rem' }}>
                {acceptedBookings.length} session{acceptedBookings.length > 1 ? 's' : ''} confirmed!
              </p>
              <p style={{ margin: 0, color: '#047857', fontSize: '0.85rem' }}>
                Your therapist has accepted your booking. Check your booking history in the menu.
              </p>
            </div>
          </div>
        )}

        <div className="welcome-section">
          <h1 className="hero-title">Find Your Ideal Therapist</h1>
          <p className="hero-subtitle">Browse through our network of top-rated professionals.</p>
        </div>

        <div className="therapist-grid">
          {loading ? (
            <p style={{ textAlign: 'center', width: '100%' }}>Loading therapists...</p>
          ) : therapists.map(therapist => (
            <div
              key={therapist._id}
              className="therapist-card glass-panel"
              onClick={() => navigate(`/therapist/${therapist._id}`)}
            >
              <div className="card-image-wrapper">
                <img
                  src={therapist.image || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200'}
                  alt={therapist.name}
                  className="therapist-image"
                />
              </div>
              <div className="card-body">
                <h3 className="therapist-name">{therapist.name}</h3>
                <p className="therapist-spec">{therapist.therapyType || 'General Therapy'}</p>
                {therapist.clinicLocation && (
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.82rem', color: '#64748b' }}>
                    📍 {therapist.clinicLocation}
                  </p>
                )}
                <div className="card-footer" style={{ justifyContent: 'space-between' }}>
                  <span className="view-profile-text">View Profile →</span>
                  {therapist.sessionPrice && (
                    <span style={{ fontSize: '0.85rem', fontWeight: '700', color: '#10b981' }}>
                      ₹{therapist.sessionPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
