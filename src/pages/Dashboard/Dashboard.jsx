import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trash2, ShieldCheck, MapPin, Clock } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import './Dashboard.css';

const Dashboard = () => {
  const { bookings, cancelBooking } = useClinic();

  return (
    <div className="dashboard-page section-padding">
      <div className="container">
        <div className="dashboard-header">
          <span className="text-accent">Member Portal</span>
          <h1>My <span className="italic-text">Reservations</span></h1>
          <p>Manage your upcoming recovery sessions and history.</p>
        </div>

        <div className="dashboard-grid">
          <div className="bookings-column">
            {bookings.length === 0 ? (
              <div className="empty-state glass">
                <Calendar size={48} />
                <h3>No Active Bookings</h3>
                <p>You haven't scheduled any sessions yet. Visit our services to begin your recovery.</p>
              </div>
            ) : (
              <div className="booking-list">
                {bookings.map((booking) => (
                  <motion.div 
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="booking-card glass"
                  >
                    <div className="card-badge">Upcoming</div>
                    <div className="booking-info">
                      <h3>{booking.service}</h3>
                      <div className="info-meta">
                        <span><Calendar size={14} /> {booking.date}</span>
                        <span><Clock size={14} /> {booking.time}</span>
                        <span><MapPin size={14} /> Bengaluru Center</span>
                      </div>
                    </div>
                    <button 
                      className="cancel-btn" 
                      onClick={() => cancelBooking(booking.id)}
                      title="Cancel Appointment"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          <div className="metrics-column">
            <div className="status-card glass">
              <ShieldCheck size={32} className="status-icon" />
              <div>
                <h4>Verified Patient</h4>
                <p>Status: Active Account</p>
              </div>
            </div>
            <div className="health-tip glass">
              <span className="text-accent">Recovery Tip</span>
              <p>Consistency is the key to neural regeneration. Try to maintain your scheduled sessions for optimal results.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
