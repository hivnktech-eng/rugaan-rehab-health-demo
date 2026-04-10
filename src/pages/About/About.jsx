import React from 'react';
import { motion } from 'framer-motion';
import consultImg from '../../assets/consultation.png';
import heroImg from '../../assets/hero-bg.png';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero section-padding">
        <div className="container asymmetric-grid">
          <div className="about-hero-text">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-accent"
            >
              The Rugaan Legacy
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Engineering <br />
              <span className="italic-text">Human Hope</span>
            </motion.h1>
            <p className="hero-subtext">Founded in 1999, Rugaan has evolved from a local clinic into India's premier destination for advanced therapeutic rehabilitation and holistic chronic care.</p>
          </div>
          <div className="about-hero-visual">
            <div className="visual-circle"></div>
            <img src={heroImg} alt="Rugaan Facility" className="about-hero-img" />
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          <div className="stats-grid glass">
            <div className="stat-item">
              <h2>25+</h2>
              <p>Years of Healing</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h2>150k+</h2>
              <p>Recovered Patients</p>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <h2>42+</h2>
              <p>Specialists</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-narrative section-padding">
        <div className="container story-grid-modern">
          <div className="story-media">
            <img src={consultImg} alt="Specialists at work" className="story-img" />
            <div className="story-overlay-text">Est. 1999</div>
          </div>
          <div className="story-details">
            <span className="text-accent">Our Philosophy</span>
            <h2>Two Decades of <span>Clinical Excellence</span></h2>
            <p>
              Rugaan Rehab-Health started with a singular conviction: that the human body's capacity for recovery is boundless when paired with the right science. 
            </p>
            <p>
              We treat the body as a complex, intelligent system. Our protocols integrate clinically proven expertise with manual osteopathy and psychological support, ensuring that recovery isn't just a clinical outcome, but a life-changing transformation.
            </p>
            <div className="principles">
              <div className="principle-box">
                <h4>Transparency</h4>
                <p>No hidden costs, just honest recovery paths.</p>
              </div>
              <div className="principle-box">
                <h4>Innovation</h4>
                <p>We adopt FDA-approved tech years before it goes mainstream.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
