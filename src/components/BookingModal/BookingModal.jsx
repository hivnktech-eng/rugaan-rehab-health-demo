import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import './BookingModal.css';

const BookingModal = ({ isOpen, onClose, initialService = "" }) => {
  const { addBooking } = useClinic();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: initialService,
    date: '',
    time: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addBooking(formData);
    setStep(3);
  };

  const services = ["Neuro Rehab", "Pain Management", "Sport Science", "Respiratory Care"];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="booking-modal glass"
          >
            <button className="modal-close" onClick={onClose}><X size={24} /></button>

            {step === 1 && (
              <div className="modal-content">
                <span className="text-accent">Step 1 of 2</span>
                <h2>New <span className="italic-text">Appointment</span></h2>
                <div className="service-selection">
                  {services.map(s => (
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
                  className="btn btn-primary" 
                  disabled={!formData.service}
                  onClick={() => setStep(2)}
                >
                  Continue <ChevronRight size={18} />
                </button>
              </div>
            )}

            {step === 2 && (
              <form className="modal-content" onSubmit={handleSubmit}>
                <span className="text-accent">Step 2 of 2</span>
                <h2>Patient <span className="italic-text">Details</span></h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label><Calendar size={14} /> Date</label>
                    <input 
                      type="date" 
                      required 
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label><Clock size={14} /> Time</label>
                    <input 
                      type="time" 
                      required 
                      value={formData.time}
                      onChange={(e) => setFormData({...formData, time: e.target.value})}
                    />
                  </div>
                </div>
                <div className="modal-actions">
                  <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                  <button type="submit" className="btn btn-primary">Confirm Booking</button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="modal-content success-step">
                <CheckCircle2 size={64} className="success-icon" />
                <h2>Seat <span className="italic-text">Reserved</span></h2>
                <p>your booking for {formData.service} on {formData.date} has been confirmed. We've saved it to your local dashboard.</p>
                <button className="btn btn-primary" onClick={onClose}>Finish</button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
