import React from 'react';
import { motion } from 'framer-motion';
import { processSteps } from '../../data/siteData';
import './Process.css';

const Process = () => {
  return (
    <section className="process section-padding" id="process">
      <div className="container">
        <div className="section-header text-center">
          <span className="text-accent">How It Works</span>
          <h2>Your Journey With <span className="italic-text">Us</span></h2>
        </div>

        <div className="process-grid">
          {processSteps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="process-step"
            >
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
