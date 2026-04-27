import React from 'react';
import { motion } from 'framer-motion';
import { galleryItems } from '../../data/siteData';
import heroImg from '../../assets/hero-bg.png';
import physioImg from '../../assets/physiotherapy.png';
import wellnessImg from '../../assets/wellness.png';
import docImg from '../../assets/consultation.png';
import './Gallery.css';

// Cycle through available images
const imagePool = [heroImg, physioImg, wellnessImg, docImg, wellnessImg];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
};

const Gallery = () => {
  return (
    <div className="gallery-page section-padding">
      <div className="container">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <div className="gallery-header">
            <span className="text-accent">Visual Tour</span>
            <h1>Our <span className="italic-text">Space</span></h1>
            <p>A glimpse into our warm, supportive therapy environments designed to inspire growth and comfort.</p>
          </div>

          <div className="gallery-bentogrid">
            {galleryItems.map((item, i) => (
              <motion.div 
                key={i}
                variants={itemVariants}
                className={`gallery-item ${item.size}`}
              >
                <div className="item-wrapper">
                  <img src={imagePool[i % imagePool.length]} alt={item.title} />
                  <div className="item-info glass">
                    <span>{item.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Gallery;
