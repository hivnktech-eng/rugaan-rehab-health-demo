import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { siteInfo, serviceNames } from '../../data/siteData';
import './Contact.css';

const Contact = () => {
  const { addInquiry } = useClinic();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: serviceNames[0],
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
      title: "Call Us",
      detail: siteInfo.phone,
      sub: siteInfo.hours
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      detail: siteInfo.email,
      sub: "We respond within 24 hours"
    },
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      detail: siteInfo.address,
      sub: "Walk-ins welcome"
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
            Get In Touch
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="center"
          >
            Let's <span className="italic-text">Connect</span>
          </motion.h1>
          <p className="center-desc">Have questions or ready to book? Reach out through any channel — we're here to help.</p>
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

            <a 
              href={`https://wa.me/${siteInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp-btn"
            >
              <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16.004 2.667A13.26 13.26 0 0 0 2.72 15.947a13.18 13.18 0 0 0 1.792 6.627L2.667 29.333l6.96-1.824A13.27 13.27 0 0 0 16.004 29.333c7.36 0 13.329-5.973 13.329-13.333S23.364 2.667 16.004 2.667Z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>

          <div className="contact-form-container glass">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="success-state"
              >
                <div className="pulse-circle"><Send size={40} /></div>
                <h2>Message Sent!</h2>
                <p>Thank you for reaching out. Our team will review your message and get back to you shortly.</p>
                <button className="btn btn-outline" onClick={() => setSubmitted(false)}>Send Another</button>
              </motion.div>
            ) : (
              <form className="modern-form" onSubmit={handleSubmit}>
                <div className="form-head">
                  <h3>Send a Message</h3>
                  <div className="head-line"></div>
                </div>
                
                <div className="form-group">
                  <label>Your Name</label>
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
                      placeholder="email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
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
                  <label>Service of Interest</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    {serviceNames.map(name => (
                      <option key={name} value={name}>{name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Your Message</label>
                  <textarea 
                    rows="4" 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">
                  Send Message <Send size={16} />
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
