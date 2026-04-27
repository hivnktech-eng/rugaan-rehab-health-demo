import React from 'react';
import { motion } from 'framer-motion';
import { Baby, GraduationCap, Users, CheckCircle2 } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { programs } from '../../data/siteData';
import './Programs.css';

const iconMap = { Baby, GraduationCap, Users };

const Programs = () => {
  const { openBooking } = useClinic();

  return (
    <div className="programs-page">
      <section className="page-header section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-accent center"
          >
            Structured Programs
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="center"
          >
            Our <span className="italic-text">Programs</span>
          </motion.h1>
          <p className="center-desc">Thoughtfully designed group and individual programs that support development, learning, and social engagement.</p>
        </div>
      </section>

      <section className="programs-list section-padding">
        <div className="container">
          {programs.map((program, index) => {
            const IconComp = iconMap[program.icon] || Baby;
            return (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`program-card ${index % 2 !== 0 ? 'alt' : ''}`}
              >
                <div className="program-icon-area">
                  <div className="program-icon-circle">
                    <IconComp size={36} />
                  </div>
                  <span className="program-number">0{index + 1}</span>
                </div>

                <div className="program-content">
                  <span className="program-subtitle">{program.subtitle}</span>
                  <h2>{program.title}</h2>
                  <p className="program-desc">{program.description}</p>
                  
                  <div className="program-highlights">
                    {program.highlights.map((h, i) => (
                      <div key={i} className="highlight-item">
                        <CheckCircle2 size={16} className="highlight-check" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <button 
                    className="btn btn-primary"
                    onClick={() => openBooking(program.title)}
                  >
                    Enquire Now
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Programs;
