import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Calendar } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { siteInfo } from '../../data/siteData';
import './ContactCTA.css';

const ContactCTA = () => {
  const { openBooking } = useClinic();

  return (
    <section className="contact-cta" id="contact-cta">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cta-card glass"
        >
          <div className="cta-content">
            <h2>Ready to Support Your <br className="hide-mobile" /><span>Child's Growth?</span></h2>
            <p>Speak with our team today. Whether you have questions or want to schedule a visit — we're here for you.</p>
            <div className="cta-actions">
              <div className="cta-buttons">
                <button 
                  className="btn btn-primary btn-lg"
                  onClick={() => openBooking()}
                >
                  <Calendar size={20} /> Book Appointment
                </button>
                <a 
                  href={`https://wa.me/${siteInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg whatsapp-cta"
                >
                  <svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor">
                    <path d="M16.004 2.667A13.26 13.26 0 0 0 2.72 15.947a13.18 13.18 0 0 0 1.792 6.627L2.667 29.333l6.96-1.824A13.27 13.27 0 0 0 16.004 29.333c7.36 0 13.329-5.973 13.329-13.333S23.364 2.667 16.004 2.667Z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
              <div className="cta-info">
                <div className="info-item">
                  <Phone size={18} />
                  <span>{siteInfo.phone}</span>
                </div>
                <div className="info-item">
                  <span className="hours-text">{siteInfo.hours}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
