import React from 'react';
import { motion } from 'framer-motion';
import { founder, siteInfo, stats } from '../../data/siteData';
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
              About Rugaan Healthcare
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              Empowering Lives <br />
              <span className="italic-text">Through Therapy</span>
            </motion.h1>
            <p className="hero-subtext">
              {siteInfo.description}
            </p>
          </div>
          <div className="about-hero-visual">
            <div className="visual-circle"></div>
            <img src={heroImg} alt="Rugaan Healthcare Therapy Center" className="about-hero-img" />
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          <div className="stats-grid glass">
            {stats.map((stat, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="stat-divider"></div>}
                <div className="stat-item">
                  <h2>{stat.value}</h2>
                  <p>{stat.label}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <section className="founder-section section-padding">
        <div className="container founder-grid">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="founder-image"
          >
            <img src={consultImg} alt={founder.name} className="founder-img" />
            <div className="founder-name-badge glass">
              <strong>{founder.name}</strong>
              <span>{founder.credentials}</span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="founder-details"
          >
            <span className="text-accent">Our Founder</span>
            <h2>{founder.name}</h2>
            <p className="founder-title">{founder.title}</p>
            <p className="founder-bio">{founder.shortBio}</p>
            <blockquote className="founder-quote">
              "{founder.philosophy}"
            </blockquote>
          </motion.div>
        </div>
      </section>

      <section className="about-narrative section-padding">
        <div className="container story-grid-modern">
          <div className="story-details">
            <span className="text-accent">Our Philosophy</span>
            <h2>Growth-Oriented, <span>Not Deficit-Based</span></h2>
            <p>
              At Rugaan, we believe every individual has inherent potential. Our approach is centered on
              nurturing strengths, building abilities, and supporting families — because rehabilitation
              should be about growth, not just treatment.
            </p>
            <p>
              We combine evidence-based therapy methods with a warm, supportive environment where
              children and adults feel safe, motivated, and empowered to reach their fullest potential.
            </p>
            <div className="principles">
              <div className="principle-box">
                <h4>Growth-Oriented</h4>
                <p>We focus on enhancing abilities and building confidence, not labeling limitations.</p>
              </div>
              <div className="principle-box">
                <h4>Evidence-Based</h4>
                <p>All our therapy protocols are research-backed and led by qualified professionals.</p>
              </div>
              <div className="principle-box">
                <h4>Family-Centered</h4>
                <p>We involve families as active partners in every step of the therapeutic journey.</p>
              </div>
              <div className="principle-box">
                <h4>Holistic Care</h4>
                <p>Addressing physical, emotional, cognitive, and social needs for complete well-being.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
