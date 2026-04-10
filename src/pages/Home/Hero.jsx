import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import heroImg from '../../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container container">
        <div className="hero-content">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="hero-badge"
          >
            India's Premier Rehab Center
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Empowering Your Journey to <span className="highlight">Better Health</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            At Rugaan, we blend advanced technology with compassionate care to help you reclaim your mobility and strength. Your recovery is our commitment.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="hero-btns"
          >
            <button className="btn btn-primary btn-lg">
              Book Appointment <ArrowRight size={18} />
            </button>
            <button className="btn btn-video">
              <span className="play-icon"><Play size={20} fill="currentColor" /></span>
              See How We Work
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="hero-image-wrapper"
        >
          <img src={heroImg} alt="Rugaan Rehab Clinic" className="hero-img" />
          <div className="hero-stats glass">
            <div className="stat-item">
              <span className="stat-num">15k+</span>
              <span className="stat-label">Patients Healed</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">50+</span>
              <span className="stat-label">Expert Doctors</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
