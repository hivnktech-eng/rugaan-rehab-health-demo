import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Activity, Brain, Shield } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import physioImg from '../../assets/physiotherapy.png';
import wellnessImg from '../../assets/wellness.png';
import docImg from '../../assets/consultation.png';
import './Services.css';

const servicesDetail = [
  {
    title: "Neuro Rehabilitation",
    image: docImg,
    description: "Our comprehensive neuro-rehab program uses cutting-edge neuroplasticity research to restore function after stroke, SCI, or TBI.",
    features: ["Neuro-Developmental Treatment", "Gait & Balance Training", "Cognitive Restoration", "Mirror Therapy"],
    price: "₹1,200/session",
    icon: <Brain />
  },
  {
    title: "Sports Performance & Recovery",
    image: physioImg,
    description: "Specialized athlete recovery and performance optimization using professional movement analysis and rapid recovery protocols.",
    features: ["Movement Screening", "Injury Prevention", "Strength Conditioning", "Therapeutic Recovery"],
    price: "₹1,500/session",
    icon: <Activity />
  },
  {
    title: "Advanced Pain Management",
    image: wellnessImg,
    description: "Non-invasive pain solution targeting the root cause through advanced modalities and manual therapy.",
    features: ["Laser Therapy (LLLT)", "Manual Osteopathy", "Trigger Point Therapy", "Postural Alignment"],
    price: "₹900/session",
    icon: <Shield />
  }
];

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
            Specialized Care
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="center"
          >
            Medical <span className="italic-text">Expertise</span>
          </motion.h1>
          <p className="center-desc">We bridge the gap between traditional medicine and holistic recovery through science-backed protocols.</p>
        </div>
      </section>

      <section className="services-list-modern section-padding">
        <div className="container">
          {servicesDetail.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`service-modern-item ${index % 2 !== 0 ? 'alt' : ''}`}
            >
              <div className="service-content-box">
                <div className="item-icon">{service.icon}</div>
                <h2>{service.title}</h2>
                <p className="service-desc">{service.description}</p>
                <div className="features-grid">
                  {service.features.map(f => (
                    <div key={f} className="feature-item">
                      <CheckCircle2 size={16} className="check-icon" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <div className="item-footer">
                  <div className="price-box">
                    <span className="price-label">Starting from</span>
                    <span className="price-value">{service.price}</span>
                  </div>
                  <button 
                    className="btn btn-primary" 
                    onClick={() => openBooking(service.title)}
                  >
                    Reserve Session
                  </button>
                </div>
              </div>
              <div className="service-image-box">
                <div className="image-overlay"></div>
                <img src={service.image} alt={service.title} className="modern-img" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
