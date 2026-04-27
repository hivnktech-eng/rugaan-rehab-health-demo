import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Hand, MessageCircle, BookOpen, Brain, Heart, Activity, Zap, Shield } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { services } from '../../data/siteData';
import './ServicesPreview.css';

const iconMap = {
  Hand, MessageCircle, BookOpen, Brain, Heart, Activity, Zap, Shield
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const ServicesPreview = () => {
  const { openBooking } = useClinic();

  // Show main + first 3 other services on home
  const previewServices = [
    { ...services.main, featured: true },
    ...services.other.slice(0, 3)
  ];

  return (
    <section className="services-preview section-padding" id="services-preview">
      <div className="container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="services-header">
            <span className="text-accent">Our Services</span>
            <h2>Comprehensive Care for <span className="italic-text">Every Need</span></h2>
            <p className="services-intro">From occupational therapy to specialized rehabilitation — personalized, parent-friendly, and growth-focused.</p>
          </div>

          <div className="services-masonry">
            {previewServices.map((service) => {
              const IconComp = iconMap[service.icon] || Hand;
              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`service-masonry-card ${service.featured ? 'featured' : ''}`}
                >
                  <div className="card-top">
                    <div className="service-icon-box"><IconComp size={24} /></div>
                    {service.featured && <span className="service-tag">Core Specialty</span>}
                  </div>
                  <div className="card-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <div className="card-footer">
                    <button 
                      className="learn-more"
                      onClick={() => openBooking(service.title)}
                    >
                      Book Session
                    </button>
                    <div className="footer-line"></div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="services-cta-row">
            <Link to="/services" className="btn btn-outline">View All Services</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
