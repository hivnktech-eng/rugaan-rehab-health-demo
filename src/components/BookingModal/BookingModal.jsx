import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, ChevronRight, ChevronLeft, CheckCircle2, User, Phone } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { serviceNames, getAvailableDates, getAvailableSlots } from '../../data/siteData';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, initialService = "" }) => {
  const { addBooking } = useClinic();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    childName: '',
    childAge: '',
    phone: '',
    email: '',
    service: initialService,
    date: '',
    time: '',
    notes: ''
  });

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setFormData(prev => ({
        ...prev,
        name: '',
        childName: '',
        childAge: '',
        phone: '',
        email: '',
        service: initialService || '',
        date: '',
        time: '',
        notes: ''
      }));
    }
  }, [isOpen, initialService]);

  const availableDates = useMemo(() => getAvailableDates(), []);
  const slotsForDate = useMemo(
    () => (formData.date ? getAvailableSlots(formData.date) : []),
    [formData.date]
  );

  const groupedSlots = useMemo(() => {
    const groups = { Morning: [], Afternoon: [], Evening: [] };
    slotsForDate.forEach(slot => {
      if (groups[slot.period]) groups[slot.period].push(slot);
    });
    return groups;
  }, [slotsForDate]);

  const formatDate = (dateStr) => {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  const formatTime = (timeStr) => {
    const [h, m] = timeStr.split(':');
    const hour = parseInt(h);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    return `${displayHour}:${m} ${ampm}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addBooking(formData);
    setStep(4);
  };

  const canProceedStep1 = formData.service;
  const canProceedStep2 = formData.date && formData.time;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="booking-modal"
            onClick={e => e.stopPropagation()}
          >
            <button className="modal-close" onClick={onClose} aria-label="Close"><X size={24} /></button>

            {/* Progress bar */}
            <div className="booking-progress">
              {[1, 2, 3].map(s => (
                <div key={s} className={`progress-step ${step >= s ? 'active' : ''} ${step > s ? 'done' : ''}`}>
                  <div className="progress-dot">{step > s ? '✓' : s}</div>
                  <span>{s === 1 ? 'Service' : s === 2 ? 'Schedule' : 'Details'}</span>
                </div>
              ))}
              <div className="progress-line">
                <div className="progress-fill" style={{ width: `${((step - 1) / 2) * 100}%` }} />
              </div>
            </div>

            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="modal-content">
                <div className="step-header">
                  <span className="text-accent">Step 1 of 3</span>
                  <h2>Choose a <span className="italic-text">Service</span></h2>
                  <p className="step-desc">Select the therapy or service you'd like to book.</p>
                </div>
                <div className="service-selection">
                  {serviceNames.map(s => (
                    <button 
                      key={s}
                      className={`service-btn ${formData.service === s ? 'active' : ''}`}
                      onClick={() => setFormData({...formData, service: s})}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <button 
                  className="btn btn-primary modal-next-btn" 
                  disabled={!canProceedStep1}
                  onClick={() => setStep(2)}
                >
                  Choose Schedule <ChevronRight size={18} />
                </button>
              </div>
            )}

            {/* Step 2: Date & Time Selection */}
            {step === 2 && (
              <div className="modal-content">
                <div className="step-header">
                  <span className="text-accent">Step 2 of 3</span>
                  <h2>Pick a <span className="italic-text">Slot</span></h2>
                  <p className="step-desc">Select a date and available time that works for you.</p>
                </div>

                <div className="date-picker-section">
                  <label className="picker-label"><Calendar size={14} /> Select Date</label>
                  <div className="date-scroll">
                    {availableDates.slice(0, 10).map(date => (
                      <button
                        key={date}
                        className={`date-chip ${formData.date === date ? 'active' : ''}`}
                        onClick={() => setFormData({...formData, date, time: ''})}
                      >
                        <span className="date-day">{new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short' })}</span>
                        <span className="date-num">{new Date(date + 'T00:00:00').getDate()}</span>
                        <span className="date-month">{new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { month: 'short' })}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {formData.date && (
                  <div className="time-picker-section">
                    <label className="picker-label"><Clock size={14} /> Available Slots — {formatDate(formData.date)}</label>
                    {Object.entries(groupedSlots).map(([period, slots]) => (
                      slots.length > 0 && (
                        <div key={period} className="time-group">
                          <span className="time-period">{period}</span>
                          <div className="time-chips">
                            {slots.map(slot => (
                              <button
                                key={slot.id}
                                className={`time-chip ${formData.time === slot.time ? 'active' : ''}`}
                                onClick={() => setFormData({...formData, time: slot.time})}
                              >
                                {formatTime(slot.time)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )
                    ))}
                    {slotsForDate.length === 0 && (
                      <p className="no-slots">No available slots on this date. Please try another date.</p>
                    )}
                  </div>
                )}

                <div className="modal-actions">
                  <button className="btn btn-outline" onClick={() => setStep(1)}>
                    <ChevronLeft size={18} /> Back
                  </button>
                  <button 
                    className="btn btn-primary" 
                    disabled={!canProceedStep2}
                    onClick={() => setStep(3)}
                  >
                    Continue <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Patient Details */}
            {step === 3 && (
              <form className="modal-content" onSubmit={handleSubmit}>
                <div className="step-header">
                  <span className="text-accent">Step 3 of 3</span>
                  <h2>Your <span className="italic-text">Details</span></h2>
                  <p className="step-desc">Tell us a bit about yourself so we can prepare for your visit.</p>
                </div>

                <div className="booking-summary-bar">
                  <span>{formData.service}</span>
                  <span>{formatDate(formData.date)}</span>
                  <span>{formatTime(formData.time)}</span>
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label><User size={14} /> Your Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Parent / Guardian name"
                    />
                  </div>
                  <div className="form-group">
                    <label><Phone size={14} /> Phone</label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91"
                    />
                  </div>
                  <div className="form-group">
                    <label>Child's Name (if applicable)</label>
                    <input 
                      type="text" 
                      value={formData.childName}
                      onChange={(e) => setFormData({...formData, childName: e.target.value})}
                      placeholder="Child's name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Child's Age</label>
                    <input 
                      type="text" 
                      value={formData.childAge}
                      onChange={(e) => setFormData({...formData, childAge: e.target.value})}
                      placeholder="e.g. 3 years"
                    />
                  </div>
                </div>
                <div className="form-group full-width">
                  <label>Additional Notes (optional)</label>
                  <textarea
                    rows="3"
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    placeholder="Any concerns or information you'd like to share..."
                  />
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                    <ChevronLeft size={18} /> Back
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Confirm Appointment <CheckCircle2 size={18} />
                  </button>
                </div>
              </form>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <div className="modal-content success-step">
                <div className="success-circle">
                  <CheckCircle2 size={56} />
                </div>
                <h2>Appointment <span className="italic-text">Confirmed!</span></h2>
                <div className="success-details">
                  <div className="detail-row">
                    <span className="detail-label">Service</span>
                    <span className="detail-value">{formData.service}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{formatDate(formData.date)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Time</span>
                    <span className="detail-value">{formatTime(formData.time)}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Patient</span>
                    <span className="detail-value">{formData.childName || formData.name}</span>
                  </div>
                </div>
                <p className="success-note">Your appointment has been saved. You can view and manage it from the Dashboard.</p>
                <button className="btn btn-primary" onClick={onClose}>Done</button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
