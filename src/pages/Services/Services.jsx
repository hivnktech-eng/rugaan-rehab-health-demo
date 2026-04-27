import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Hand, MessageCircle, BookOpen, Brain, Heart, Activity, Zap, Shield } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { services, allServicesList } from '../../data/siteData';
import physioImg from '../../assets/physiotherapy.png';
import wellnessImg from '../../assets/wellness.png';
import docImg from '../../assets/consultation.png';
import heroImg from '../../assets/hero-bg.png';
import './Services.css';

const iconMap = { Hand, MessageCircle, BookOpen, Brain, Heart, Activity, Zap, Shield };

// Cycle through available images for services
const imagePool = [docImg, physioImg, wellnessImg, heroImg];

const Services = () => {
  const { openBooking } = useClinic();

  return (
    <div className="services-page">
      <section className="page-header section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent center"
          >
            What We Offer
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="center"
          >
            Our <span className="italic-text">Services</span>
          </motion.h1>
          <p className="center-desc">Simple, personalized therapies designed to support growth and independence — for children and adults alike.</p>
        </div>
      </section>

      {/* Featured: Occupational Therapy */}
      <section className="featured-service section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="featured-service-card"
          >
            <div className="featured-content">
              <span className="service-badge">{services.main.tagline}</span>
              <h2>{services.main.title}</h2>
              <p className="service-desc">{services.main.description}</p>
              <div className="features-grid">
                {services.main.features.map(f => (
                  <div key={f} className="feature-item">
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>{f}</span>
                  </div>
                ))}
              </div>
              <button 
                className="btn btn-primary" 
                onClick={() => openBooking(services.main.title)}
              >
                Book Session
              </button>
            </div>
            <div className="featured-image">
              <img src={docImg} alt={services.main.title} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Services */}
      <section className="services-list-modern section-padding">
        <div className="container">
          <div className="other-services-header">
            <span className="text-accent">More Services</span>
            <h2>Specialized <span className="italic-text">Care</span></h2>
          </div>

          <div className="services-all-grid">
            {services.other.map((service, index) => {
              const IconComp = iconMap[service.icon] || Hand;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="service-grid-card"
                >
                  <div className="grid-card-icon">
                    <IconComp size={24} />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="grid-card-features">
                    {service.features.slice(0, 3).map(f => (
                      <span key={f} className="mini-feature">
                        <CheckCircle2 size={12} /> {f}
                      </span>
                    ))}
                  </div>
                  <button 
                    className="service-book-link"
                    onClick={() => openBooking(service.title)}
                  >
                    Book Session →
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
