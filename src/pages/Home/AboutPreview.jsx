import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { founder } from '../../data/siteData';
import consultImg from '../../assets/consultation.png';
import './AboutPreview.css';

const AboutPreview = () => {
  return (
    <section className="about-preview section-padding" id="about-preview">
      <div className="container about-grid">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="about-image"
        >
          <img src={consultImg} alt="Dr. Rupali Gulati - Therapy Session" className="main-img" />
          <div className="experience-badge glass">
            <span className="years">OT</span>
            <span className="text">Specialist Led</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="about-content"
        >
          <span className="section-subtitle">About Rugaan Healthcare</span>
          <h2>Growth-Oriented <br /><span>Holistic Care</span></h2>
          <p>
            {founder.shortBio}
          </p>
          <div className="features-list">
            <div className="feature">
              <div className="feature-dot"></div>
              <div>
                <h4>Growth-Oriented Approach</h4>
                <p>We focus on enhancing abilities, not just treating deficits — building confidence and independence.</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-dot"></div>
              <div>
                <h4>Evidence-Based Methods</h4>
                <p>Doctor-led, research-backed therapy protocols tailored to each individual's unique journey.</p>
              </div>
            </div>
          </div>
          <Link to="/about" className="btn btn-outline">Learn More About Us</Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
