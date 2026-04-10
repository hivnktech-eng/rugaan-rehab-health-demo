import React from 'react';
import { motion } from 'framer-motion';
import './Process.css';

const steps = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'Initial assessment by our senior doctors to understand your history and goals.'
  },
  {
    num: '02',
    title: 'Custom Plan',
    desc: 'Development of a personalized rehabilitation program tailored to your needs.'
  },
  {
    num: '03',
    title: 'Therapy Sessions',
    desc: 'Engaging in advanced physical and neurological therapies under supervision.'
  },
  {
    num: '04',
    title: 'Recovery & Growth',
    desc: 'Continuous monitoring and adjustment of plans to ensure optimal results.'
  }
];

const Process = () => {
  return (
    <section className="process section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">How It Works</span>
          <h2>Your Path to <span>Full Recovery</span></h2>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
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
