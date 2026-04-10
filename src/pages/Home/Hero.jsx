import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import heroImg from '../../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  const { openBooking } = useClinic();
  return (
    <section className="hero-classic">
      <div className="container hero-split-grid">
        <div className="hero-main-text">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-accent"
          >
            Clinical Excellence Since 1999
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Restoring Movement, <br />
            <span className="italic-text">Renewing Hope</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hero-subtitle"
          >
            India's premier destination for neuro-rehabilitation and holistic recovery. We combine world-class expertise with compassionate care to help you reclaim your independence.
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
            <div className="heritage-stat">
              <div className="stat-number">150k+</div>
              <div className="stat-label">Patients Recovered</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hero-featured-visual"
        >
          <div className="image-frame-luxury">
            <img src={heroImg} alt="Rugaan Recovery Center" className="hero-primary-img" />
            <div className="frame-border-accent"></div>
            <div className="legacy-badge glass">
              <strong>Quality Care</strong>
              <span>ISO 9001 Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
