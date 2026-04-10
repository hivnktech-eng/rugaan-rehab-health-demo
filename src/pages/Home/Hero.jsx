import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import heroImg from '../../assets/hero-bg.png';
import './Hero.css';

const Hero = () => {
  const { openBooking } = useClinic();
  return (
    <section className="hero">
      <div className="hero-grid container">
        <div className="hero-text">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-accent"
          >
            Pioneering Human Recovery
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Movement is <br />
            <span className="italic-text">Independence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="hero-desc"
          >
            Rugaan Rehab-Health combines robotic precision with biological wisdom. We don't just treat symptoms; we rebuild freedom through science and soul.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="hero-cta-group"
          >
            <button className="btn btn-primary" onClick={() => openBooking()}>
              Start Journey <ArrowUpRight size={18} />
            </button>
            <div className="client-proof">
              <div className="client-avatars">
                <div className="avatar">A</div>
                <div className="avatar">R</div>
                <div className="avatar">V</div>
                <div className="avatar-plus">+</div>
              </div>
              <span>15k+ Recovered</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="hero-visual"
        >
          <div className="visual-container">
            <img src={heroImg} alt="Rugaan Clinic" className="hero-main-img" />
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="floating-card glass"
            >
              <div className="card-dot"></div>
              <div>
                <h4>AI Diagnostics</h4>
                <p>99.2% Precision</p>
              </div>
            </motion.div>
          </div>
          <div className="hero-bg-text">RUGAAN</div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
