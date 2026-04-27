import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trash2, Clock, MapPin, User, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useClinic } from '../../context/ClinicContext';
import { siteInfo } from '../../data/siteData';
import './Dashboard.css';

const Dashboard = () => {
  const { bookings, cancelBooking } = useClinic();

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${m} ${ampm}`;
  };

  const isUpcoming = (dateStr) => {
    if (!dateStr) return false;
    const appointmentDate = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return appointmentDate >= today;
  };

  const upcomingBookings = bookings.filter(b => isUpcoming(b.date));
  const pastBookings = bookings.filter(b => !isUpcoming(b.date));

  return (
    <div className="dashboard-page section-padding">
      <div className="container">
        <div className="dashboard-header">
          <span className="text-accent">Patient Portal</span>
          <div className="dashboard-intro">
            <div>
              <h1>My <span className="italic-text">Dashboard</span></h1>
              <p>View and manage therapy appointments for your family.</p>
            </div>
            <div className="user-profile-summary glass">
              <div className="user-avatar">
                <User size={24} />
              </div>
              <div className="user-info">
                <h3>Parent / Guardian</h3>
                <p>Nurturing milestones together</p>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="bookings-column">
            {/* Upcoming Section */}
            <div className="bookings-section">
              <h3 className="section-label">
                <Calendar size={18} /> Upcoming Appointments ({upcomingBookings.length})
              </h3>

              {upcomingBookings.length === 0 ? (
                <div className="empty-state glass">
                  <Calendar size={48} />
                  <h3>No Upcoming Appointments</h3>
                  <p>You don't have any scheduled sessions. Book one to get started!</p>
                  <Link to="/services" className="btn btn-primary">Browse Services</Link>
                </div>
              ) : (
                <div className="booking-list">
                  {upcomingBookings.map((booking) => (
                    <motion.div 
                      key={booking.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="booking-card"
                    >
                      <div className="card-status-bar confirmed"></div>
                      <div className="booking-card-body">
                        <div className="booking-card-header">
                          <div>
                            <h3 className="booking-service">{booking.service}</h3>
                            <span className={`status-pill ${booking.status}`}>{booking.status}</span>
                          </div>
                          <button 
                            className="cancel-btn" 
                            onClick={() => cancelBooking(booking.id)}
                            title="Cancel Appointment"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <div className="booking-meta">
                          <div className="meta-item">
                            <Calendar size={14} />
                            <span>{formatDate(booking.date)}</span>
                          </div>
                          <div className="meta-item">
                            <Clock size={14} />
                            <span>{formatTime(booking.time)}</span>
                          </div>
                          <div className="meta-item">
                            <MapPin size={14} />
                            <span>Rugaan Healthcare</span>
                          </div>
                        </div>

                        {(booking.childName || booking.name) && (
                          <div className="booking-patient">
                            <User size={14} />
                            <span>
                              {booking.childName ? `${booking.childName}${booking.childAge ? `, ${booking.childAge}` : ''}` : booking.name}
                            </span>
                          </div>
                        )}

                        {booking.notes && (
                          <div className="booking-notes">
                            <FileText size={14} />
                            <span>{booking.notes}</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Past Appointments */}
            {pastBookings.length > 0 && (
              <div className="bookings-section past-section">
                <h3 className="section-label past-label">
                  <Clock size={18} /> Past Appointments ({pastBookings.length})
                </h3>
                <div className="booking-list">
                  {pastBookings.map((booking) => (
                    <div key={booking.id} className="booking-card past-card">
                      <div className="card-status-bar past"></div>
                      <div className="booking-card-body">
                        <div className="booking-card-header">
                          <div>
                            <h3 className="booking-service">{booking.service}</h3>
                            <span className="status-pill completed">completed</span>
                          </div>
                        </div>
                        <div className="booking-meta">
                          <div className="meta-item">
                            <Calendar size={14} />
                            <span>{formatDate(booking.date)}</span>
                          </div>
                          <div className="meta-item">
                            <Clock size={14} />
                            <span>{formatTime(booking.time)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="sidebar-column">
            <div className="sidebar-card glass">
              <h4>Quick Actions</h4>
              <Link to="/services" className="sidebar-action">
                <span>Book New Appointment</span>
                <ChevronRight size={16} />
              </Link>
              <a href={`https://wa.me/${siteInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" className="sidebar-action whatsapp">
                <span>Chat on WhatsApp</span>
                <ChevronRight size={16} />
              </a>
              <Link to="/contact" className="sidebar-action">
                <span>Contact Us</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="sidebar-card glass">
              <span className="text-accent">Therapy Tip</span>
              <p className="tip-text">Consistency is key — regular therapy sessions combined with home practice lead to the best outcomes. Ask your therapist for a home activity plan!</p>
            </div>

            <div className="sidebar-card glass contact-card">
              <h4>Need Help?</h4>
              <p>Call us at <strong>{siteInfo.phone}</strong></p>
              <p className="hours-detail">{siteInfo.hours}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
