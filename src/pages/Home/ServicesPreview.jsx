import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Beaker, Heart, Brain, Wind, Clipboard } from 'lucide-react';
import './ServicesPreview.css';

const services = [
  {
    icon: <Activity />,
    title: "Neuro Rehab",
    desc: "Advanced neural pathway regeneration for stroke and spinal injuries.",
    tag: "Priority care",
    size: "large"
  },
  {
    icon: <Brain />,
    title: "Pain Management",
    desc: "Chronic pain solution through bio-mechanical alignment.",
    tag: "Innovation",
    size: "small"
  },
  {
    icon: <Beaker />,
    title: "Sport Science",
    desc: "Elite performance recovery for athletes.",
    tag: "Performance",
    size: "small"
  },
  {
    icon: <Wind />,
    title: "Respiratory Care",
    desc: "Post-op and pulmonary rehabilitation.",
    tag: "Essential",
    size: "large"
  }
];

const ServicesPreview = () => {
  return (
    <section className="services-preview section-padding">
      <div className="container">
        <div className="services-header">
          <span className="text-accent">Our Specialties</span>
          <h2>Where Science Meets <span className="italic-text">Serenity</span></h2>
        </div>

        <div className="services-masonry">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`service-masonry-card ${service.size}`}
            >
              <div className="card-top">
                <div className="service-icon-box">{service.icon}</div>
                <span className="service-tag">{service.tag}</span>
              </div>
              <div className="card-content">
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <div className="card-footer">
                <span className="learn-more">Learn more</span>
                <div className="footer-line"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
