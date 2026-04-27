import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { siteInfo, founder, stats } from '../../data/siteData';
import heroImg from '../../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  const { openBooking } = useClinic();
  return (
    <section className="hero-classic" id="hero">
      <div className="container hero-split-grid">
        <div className="hero-main-text">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-accent"
          >
            Multidisciplinary Rehabilitation Center
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Nurturing Growth, <br />
            <span className="italic-text">Empowering Potential</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hero-subtitle"
          >
            {siteInfo.description} Led by <strong>{founder.name}</strong>, {founder.title}.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="hero-btn-group"
          >
            <button className="btn btn-primary" onClick={() => openBooking()}>
              Book Consultation <ArrowUpRight size={18} />
            </button>
            <a 
              href={`https://wa.me/${siteInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              WhatsApp Us
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="hero-stats-row"
          >
            {stats.map((stat, i) => (
              <div key={i} className="hero-stat-item">
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hero-featured-visual"
        >
          <div className="image-frame-luxury">
            <img src={heroImg} alt="Rugaan Healthcare — Therapy Center" className="hero-primary-img" />
            <div className="frame-border-accent"></div>
            <div className="legacy-badge glass">
              <strong>Doctor-Led Care</strong>
              <span>Evidence-Based Approach</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
