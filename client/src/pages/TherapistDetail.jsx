import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, GraduationCap, CheckCircle, Calendar as CalendarIcon, Clock } from 'lucide-react';

// Fallback data for mock therapist IDs (shown when DB doesn't have the record)
const MOCK_THERAPISTS = {
  'aaaaaaaa-0000-0000-0000-000000000001': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000001',
    name: 'Dr. Sarah Jenkins',
    therapyType: 'Cognitive Behavioral Therapy',
    certifications: 'PhD in Clinical Psychology, Licensed CBT Specialist',
    clinicLocation: 'Chennai, Tamil Nadu',
    experienceYears: 15,
    sessionPrice: 1500,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400'
  },
  'aaaaaaaa-0000-0000-0000-000000000002': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000002',
    name: 'Dr. Michael Rajan',
    therapyType: 'Family & Marriage Counseling',
    certifications: 'PsyD, Licensed Marriage and Family Therapist',
    clinicLocation: 'Bangalore, Karnataka',
    experienceYears: 10,
    sessionPrice: 1200,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=400'
  },
  'aaaaaaaa-0000-0000-0000-000000000003': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000003',
    name: 'Dr. Emily Carter',
    therapyType: 'Trauma & PTSD Therapy',
    certifications: 'PhD, EMDR Certified Specialist',
    clinicLocation: 'Mumbai, Maharashtra',
    experienceYears: 12,
    sessionPrice: 1800,
    image: 'https://images.unsplash.com/photo-1594824436951-7f12695c8e14?auto=format&fit=crop&q=80&w=400&h=400'
  },
  'aaaaaaaa-0000-0000-0000-000000000004': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000004',
    name: 'Dr. David Rodriguez',
    therapyType: 'Anxiety & Depression',
    certifications: 'MD in Psychiatry, Board Certified',
    clinicLocation: 'Delhi, NCR',
    experienceYears: 8,
    sessionPrice: 1000,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=400'
  },
  'aaaaaaaa-0000-0000-0000-000000000005': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000005',
    name: 'Dr. Anita Patel',
    therapyType: 'Child Psychology',
    certifications: 'PsyD, Child & Adolescent Specialist',
    clinicLocation: 'Hyderabad, Telangana',
    experienceYears: 9,
    sessionPrice: 1300,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400'
  },
  'aaaaaaaa-0000-0000-0000-000000000006': {
    _id: 'aaaaaaaa-0000-0000-0000-000000000006',
    name: 'Dr. James Wilson',
    therapyType: 'Substance Abuse Counseling',
    certifications: 'PhD, Licensed Addiction Counselor',
    clinicLocation: 'Pune, Maharashtra',
    experienceYears: 14,
    sessionPrice: 900,
    image: 'https://images.unsplash.com/photo-1537368910025-7028dd906d3e?auto=format&fit=crop&q=80&w=400&h=400'
  },
};

const TIME_SLOTS = [
  { id: 't1', label: '9:00 AM - 10:00 AM',  timeString: '09:00 AM' },
  { id: 't2', label: '11:00 AM - 12:00 PM', timeString: '11:00 AM' },
  { id: 't3', label: '1:00 PM - 2:00 PM',   timeString: '01:00 PM' },
  { id: 't4', label: '3:00 PM - 4:00 PM',   timeString: '03:00 PM' },
  { id: 't5', label: '4:00 PM - 5:00 PM',   timeString: '04:00 PM' },
];

const TherapistDetail = () => {
  const { id } = useParams();
  const [therapist, setTherapist] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTherapist = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/therapists/${id}/profile`);
        if (res.ok) {
          const data = await res.json();
          setTherapist(data);
        } else {
          // API returned 404 or error — use local mock data
          setTherapist(MOCK_THERAPISTS[id] || null);
        }
      } catch (e) {
        // Network error — use local mock data
        setTherapist(MOCK_THERAPISTS[id] || null);
      } finally {
        setLoading(false);
      }
    };
    fetchTherapist();
  }, [id]);

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [lockedSlots, setLockedSlots] = useState({
    // Pre-lock a random slot to demonstrate the disabled state
    '2024-12-05-t2': true 
  }); 
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Generate next 7 days using LOCAL date (not UTC) to avoid IST timezone off-by-one
  const next7Days = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    const year  = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day   = String(d.getDate()).padStart(2, '0');
    return {
      full: `${year}-${month}-${day}`,
      display: d.toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })
    };
  });

  const handleDateSelect = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedSlot(''); // reset time slot when date changes
    setBookingSuccess(false);
  };

  const handleBookNow = async () => {
    if (!selectedDate || !selectedSlot) return;
    
    // Check if we have a registered user in local storage
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName') || 'Patient';
    const userAge = localStorage.getItem('userAge') || 25;

    if (!userId) {
      alert("Please register or log in as a user first!");
      return;
    }

    const slotData = TIME_SLOTS.find(s => s.id === selectedSlot);

    try {
      const response = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          therapist_id: therapist._id,
          user_id: userId,
          patient_name: userName,
          patient_age: Number(userAge),
          therapy_type: therapist.therapyType,
          appointment_date: selectedDate,
          appointment_time: slotData.timeString
        })
      });

      if (response.ok) {
        const slotKey = `${selectedDate}-${selectedSlot}`;
        setLockedSlots(prev => ({ ...prev, [slotKey]: true }));
        setBookingSuccess(true);
        
        setTimeout(() => {
          setBookingSuccess(false);
          setSelectedSlot('');
        }, 5000);
      } else {
        alert("Failed to book session");
      }
    } catch (e) {
      console.error(e);
      alert("Error booking session");
    }
  };

  if (loading) return <div style={{padding: '5rem', textAlign: 'center'}}>Loading profile...</div>;
  if (!therapist) return <div style={{padding: '5rem', textAlign: 'center'}}>Therapist not found.</div>;

  return (
    <div className="user-dashboard-wrapper light-glass-theme" style={{ overflowY: 'auto' }}>
      <div className="detail-container">
        
        {/* Back Button */}
        <Link to="/user/dashboard" className="glass-back-btn">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </Link>

        {/* Top Section: Profile Info */}
        <section className="profile-top-section glass-panel">
          <img src={therapist.image || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400&h=400'} alt={therapist.name} className="detail-profile-img" />
          <div className="detail-profile-info">
            <h1 className="detail-name">{therapist.name}</h1>
            <p className="detail-spec">{therapist.therapyType || 'General Therapy'}</p>
            
            <div className="detail-meta">
              <div className="meta-item">
                <GraduationCap size={18} />
                <span>{therapist.certifications || 'Certified Professional'}</span>
              </div>
              <div className="meta-item">
                <Phone size={18} />
                <span>Contact via TheraSync</span>
              </div>
              {therapist.clinicLocation && (
                <div className="meta-item">
                  <span style={{ fontSize: '1.1rem' }}>📍</span>
                  <span>{therapist.clinicLocation}</span>
                </div>
              )}
              {therapist.experienceYears && (
                <div className="meta-item">
                  <span style={{ fontSize: '1.1rem' }}>🏅</span>
                  <span>{therapist.experienceYears} years of experience</span>
                </div>
              )}
              {therapist.sessionPrice && (
                <div className="meta-item">
                  <span style={{ fontSize: '1.1rem' }}>💰</span>
                  <span style={{ fontWeight: 'bold', color: '#10b981' }}>₹{therapist.sessionPrice} / session</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Middle Section: Calendar */}
        <section className="calendar-section glass-panel">
          <h2 className="section-title"><CalendarIcon size={22} /> Select a Date</h2>
          <div className="date-picker-scroll">
            {next7Days.map(date => (
              <button 
                key={date.full}
                className={`date-chip ${selectedDate === date.full ? 'selected' : ''}`}
                onClick={() => handleDateSelect(date.full)}
              >
                {date.display}
              </button>
            ))}
          </div>
        </section>

        {/* Bottom Section: Time Slots & Booking */}
        {selectedDate && (
          <section className="slots-section glass-panel fade-in">
            <h2 className="section-title"><Clock size={22} /> Select a Time</h2>
            <div className="time-slots-grid">
              {TIME_SLOTS.map(slot => {
                const slotKey = `${selectedDate}-${slot.id}`;
                const isTaken = lockedSlots[slotKey];
                
                return (
                  <button
                    key={slot.id}
                    disabled={isTaken}
                    className={`time-slot-btn ${selectedSlot === slot.id ? 'selected' : ''} ${isTaken ? 'taken' : ''}`}
                    onClick={() => setSelectedSlot(slot.id)}
                  >
                    {slot.label}
                    {isTaken && <span className="taken-label">Booked</span>}
                  </button>
                );
              })}
            </div>

            <div className="booking-action-area">
              {bookingSuccess ? (
                <div className="success-message glass-panel-success">
                  <CheckCircle size={24} color="#10b981" />
                  <span>Session Booked Successfully! The slot is now locked.</span>
                </div>
              ) : (
                <button 
                  className="btn-glass-primary book-btn"
                  disabled={!selectedSlot}
                  onClick={handleBookNow}
                >
                  Book Session Now
                </button>
              )}
            </div>
          </section>
        )}
        
      </div>
    </div>
  );
};

export default TherapistDetail;
