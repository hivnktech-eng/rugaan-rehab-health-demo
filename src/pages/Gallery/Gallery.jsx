import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../../assets/hero-bg.png';
import physioImg from '../../assets/physiotherapy.png';
import wellnessImg from '../../assets/wellness.png';
import docImg from '../../assets/consultation.png';
import './Gallery.css';

const galleryItems = [
  { img: heroImg, title: "Flagship Center", size: "wide" },
  { img: physioImg, title: "Neuro-Robotics Lab", size: "tall" },
  { img: wellnessImg, title: "Yoga & Zen Zone", size: "small" },
  { img: docImg, title: "Diagnostic Suite", size: "small" },
  { img: wellnessImg, title: "Recovery Lounge", size: "wide" }
];

const Gallery = () => {
  return (
    <div className="gallery-page section-padding">
      <div className="container">
        <div className="gallery-header">
          <span className="text-accent">Visual Tour</span>
          <h1>The <span className="italic-text">Sanctuary</span></h1>
          <p>A glimpse into our world-class recovery facilities and therapeutic environments.</p>
        </div>

        <div className="gallery-bentogrid">
          {galleryItems.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`gallery-item ${item.size}`}
            >
              <div className="item-wrapper">
                <img src={item.img} alt={item.title} />
                <div className="item-info">
                  <span>{item.title}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
