import React from 'react';
import { motion } from 'framer-motion';
import { Baby, Smile, Star, Sparkles, User, HeartHandshake } from 'lucide-react';
import { ageGroups } from '../../data/siteData';
import './AgeGroups.css';

const iconMap = { Baby, Smile, Star, Sparkles, User, HeartHandshake };

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const AgeGroups = () => {
  return (
    <section className="age-groups section-padding" id="age-groups">
      <div className="container">
        <div className="section-header text-center">
          <span className="text-accent">Who We Help</span>
          <h2>Care for <span className="italic-text">Every Age</span></h2>
          <p className="age-intro">From newborns to elderly — our multidisciplinary team supports individuals at every stage of life.</p>
        </div>

        <motion.div
          className="age-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {ageGroups.map((group, i) => {
            const IconComp = iconMap[group.icon] || User;
            return (
              <motion.div key={i} className="age-card" variants={itemVariants}>
                <div className="age-icon-circle">
                  <IconComp size={24} />
                </div>
                <h3>{group.label}</h3>
                <span className="age-range">{group.range}</span>
                <p>{group.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default AgeGroups;
