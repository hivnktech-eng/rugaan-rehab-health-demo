import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, UserCheck, Heart, Sparkles, Accessibility } from 'lucide-react';
import './ServicesPreview.css';

const services = [
  {
    icon: <Activity size={32} />,
    title: 'Physiotherapy',
    desc: 'Advanced pain management and mobility restoration through manual therapy.',
    price: 'Starting ₹800/session'
  },
  {
    icon: <Brain size={32} />,
    title: 'Neuro Rehab',
    desc: 'Specialized care for stroke, spinal cord injury, and neurological disorders.',
    price: 'Starting ₹1,200/session'
  },
  {
    icon: <UserCheck size={32} />,
    title: 'Sports Injury',
    desc: 'Rapid recovery programs for athletes using biometric analysis.',
    price: 'Starting ₹1,000/session'
  },
  {
    icon: <Heart size={32} />,
    title: 'Geriatric Care',
    desc: 'Gentle rehabilitation and strength training for the elderly.',
    price: 'Starting ₹900/session'
  },
  {
    icon: <Sparkles size={32} />,
    title: 'Yoga Therapy',
    desc: 'Holistic wellness blending traditional yoga with modern rehab.',
    price: 'Starting ₹500/session'
  },
  {
    icon: <Accessibility size={32} />,
    title: 'Post-Op Care',
    desc: 'Comprehensive recovery plans after orthopedic surgeries.',
    price: 'Starting ₹950/session'
  }
];

const ServicesPreview = () => {
  return (
    <section className="services-preview section-padding bg-surface">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Our Expertise</span>
          <h2>Specialized <span>Rehab Services</span></h2>
          <p>Comprehensive solutions for every stage of your recovery journey.</p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="service-card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <div className="service-footer">
                <span className="price">{service.price}</span>
                <button className="text-btn">View Details</button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="services-cta text-center">
          <button className="btn btn-primary">Download Full Service Brochure</button>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
