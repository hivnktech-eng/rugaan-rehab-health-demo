import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'physiotherapy',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Get In <span>Touch</span>
          </motion.h1>
          <p>Have questions? Our team is here to help you start your journey to better health.</p>
        </div>
      </section>

      <section className="contact-main section-padding">
        <div className="container contact-grid">
          <div className="contact-info-cards">
            <div className="contact-card">
              <Phone className="icon" size={24} />
              <div>
                <h3>Call Us</h3>
                <p>+91 98765 43210</p>
                <p>+91 80 1234 5678</p>
              </div>
            </div>
            <div className="contact-card">
              <Mail className="icon" size={24} />
              <div>
                <h3>Email Us</h3>
                <p>hello@rugaanrehab.in</p>
                <p>support@rugaan.in</p>
              </div>
            </div>
            <div className="contact-card">
              <MapPin className="icon" size={24} />
              <div>
                <h3>Visit Us</h3>
                <p>12, Residency Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560025</p>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper glass">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="success-message"
              >
                <div className="success-icon"><Send size={48} /></div>
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. A specialist will call you back within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => setSubmitted(false)}>Send Another Message</button>
              </motion.div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Send a <span>Message</span></h2>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Rahul Sharma" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address</label>
                    <input 
                      type="email" 
                      placeholder="rahul@example.com" 
                      required 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 00000 00000" 
                      required 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Desired Service</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option value="physiotherapy">Physiotherapy</option>
                    <option value="neuro-rehab">Neuro Rehab</option>
                    <option value="sports-injury">Sports Injury</option>
                    <option value="geriatric">Geriatric Care</option>
                    <option value="wellness">Wellness & Yoga</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Your Message</label>
                  <textarea 
                    rows="5" 
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg">
                  Send Message <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="location-map">
        {/* Placeholder for Map - using a styled div to simulate a premium map look */}
        <div className="map-placeholder">
          <div className="map-info glass">
            <h3>Our Bengaluru HQ</h3>
            <p>12, Residency Road, Ashok Nagar</p>
            <button className="btn btn-outline btn-sm">Get Directions</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
