import React from 'react';
import { motion } from 'framer-motion';
import consultImg from '../../assets/consultation.png';
import './AboutPreview.css';

const AboutPreview = () => {
  return (
    <section className="about-preview section-padding">
      <div className="container about-grid">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="about-image"
        >
          <img src={consultImg} alt="Doctor Consultation" className="main-img" />
          <div className="experience-badge glass">
            <span className="years">25+</span>
            <span className="text">Years of Excellence</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="about-content"
        >
          <span className="section-subtitle">Since 1999</span>
          <h2>Redefining Holistic <br /><span>Recovery in India</span></h2>
          <p>
            Rugaan Rehab-Health is more than just a clinic; it's a sanctuary for healing. Founded on the principle that every patient deserves a personalized path to recovery, we use data-driven therapies and traditional wisdom.
          </p>
          <div className="features-list">
            <div className="feature">
              <div className="feature-dot"></div>
              <div>
                <h4>Personalized Care</h4>
                <p>Tailored recovery plans for your unique needs.</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-dot"></div>
              <div>
                <h4>Modern Equipment</h4>
                <p>Advanced FDA-approved rehabilitation technology.</p>
              </div>
            </div>
          </div>
          <button className="btn btn-outline">Learn More About Us</button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
