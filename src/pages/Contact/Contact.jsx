import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import './Contact.css';

const Contact = () => {
  const { addInquiry } = useClinic();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Neuro Rehab',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    addInquiry(formData);
    setSubmitted(true);
  };

  const contactOptions = [
    {
      icon: <Phone size={24} />,
      title: "Tele-Consultation",
      detail: "+91 98765 43210",
      sub: "Mon-Sat, 9AM-8PM"
    },
    {
      icon: <Mail size={24} />,
      title: "Electronic Mail",
      detail: "care@rugaan.in",
      sub: "24/7 Response"
    },
    {
      icon: <MapPin size={24} />,
      title: "Center of Excellence",
      detail: "12 Residency Rd, Bengaluru",
      sub: "Flagship Facility"
    }
  ];

  return (
    <div className="contact-page">
      <section className="page-header section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent center"
          >
            Connect With Us
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="center"
          >
            Start Your <span className="italic-text">Journey</span>
          </motion.h1>
          <p className="center-desc">Our specialists are ready to discuss your recovery blueprint. Reach out through any channel below.</p>
        </div>
      </section>

      <section className="contact-main section-padding">
        <div className="container contact-grid">
          <div className="contact-details">
            {contactOptions.map((opt, i) => (
              <motion.div 
                key={opt.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="contact-info-block"
              >
                <div className="info-icon">{opt.icon}</div>
                <div className="info-text">
                  <h3>{opt.title}</h3>
                  <p className="detail-val">{opt.detail}</p>
                  <p className="sub-val">{opt.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="contact-form-container glass">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="success-state"
              >
                <div className="pulse-circle"><Send size={40} /></div>
                <h2>Inquiry Received</h2>
                <p>We've logged your request. A rehabilitation specialist will review your details and contact you shortly.</p>
                <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Send Again</button>
              </motion.div>
            ) : (
              <form className="modern-form" onSubmit={handleSubmit}>
                <div className="form-head">
                  <h3>Send a Message</h3>
                  <div className="head-line"></div>
                </div>
                
                <div className="form-group">
                  <label>Patient Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Full name"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="email@domain.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Contact Number</label>
                    <input 
                      type="tel" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+91"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Area of Interest</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option>Neuro Rehab</option>
                    <option>Sports Science</option>
                    <option>Pain Management</option>
                    <option>Geriatric Care</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Additional Notes</label>
                  <textarea 
                    rows="4" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Briefly describe the condition..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  Transmit Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
