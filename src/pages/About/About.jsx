import React from 'react';
import { motion } from 'framer-motion';
import consultImg from '../../assets/consultation.png';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Story & <span>Mission</span>
          </motion.h1>
          <p>Founded in 1999, Rugaan has been at the forefront of neurological and physical rehabilitation in India for over two decades.</p>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="container story-grid">
          <div className="story-image">
            <img src={consultImg} alt="Our Founders" />
          </div>
          <div className="story-content">
            <h2>Two Decades of <span>Healing Hearts</span></h2>
            <p>
              Rugaan Rehab-Health started as a small clinic in Bengaluru with a single goal: to provide world-class rehabilitation services that were previously unavailable in the region. 
            </p>
            <p>
              Today, we have grown into a multi-specialty center, equipped with the latest robotic rehabilitation tools and a team of specialists from across the globe. Our approach combines rigorous clinical science with the warmth of Indian hospitality.
            </p>
            <div className="mission-values">
              <div className="value-item">
                <h3>Our Mission</h3>
                <p>To restore independence and improve quality of life for every patient through innovative clinical practice.</p>
              </div>
              <div className="value-item">
                <h3>Our Vision</h3>
                <p>To be the global benchmark for holistic rehabilitation and chronic care management.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-preview section-padding bg-surface">
        <div className="container">
          <div className="section-header text-center">
            <h2>Meet Our <span>Leaders</span></h2>
            <p>Our team consists of highly qualified doctors, therapists, and wellness experts.</p>
          </div>
          {/* Team cards would go here - keeping it minimal for demo */}
          <div className="minimal-team-text text-center">
            <p>Led by <strong>Dr. Arun Varma</strong> (MD, Neuro-Rehab) and <strong>Ms. Priya Iyer</strong> (Lead Physiotherapist).</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
