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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const ServicesPreview = () => {
  return (
    <section className="services-preview section-padding">
      <div className="container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="services-header">
            <span className="text-accent">Our Specialties</span>
            <h2>Where Clinical Expertise Meets <span className="italic-text">Serenity</span></h2>
          </div>

          <div className="services-masonry">
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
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
                  <span className="learn-more">Book Consultation</span>
                  <div className="footer-line"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
