import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Calendar } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import './ContactCTA.css';

const ContactCTA = () => {
  const { openBooking } = useClinic();

  return (
    <section className="contact-cta">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cta-card glass"
        >
          <div className="cta-content">
            <h2>Ready to Start Your <span>Recovery?</span></h2>
            <p>Speak with our specialists today and take the first step towards a pain-free life.</p>
            <div className="cta-actions">
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => openBooking()}
              >
                <Calendar size={20} /> Book Now
              </button>
              <div className="cta-info">
                <div className="info-item">
                  <Phone size={18} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="info-item">
                  <Mail size={18} />
                  <span>support@rugaan.in</span>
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
