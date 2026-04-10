import React from 'react';
import { motion } from 'framer-motion';
import heroImg from '../../assets/hero-bg.png';
import physioImg from '../../assets/physiotherapy.png';
import consultImg from '../../assets/consultation.png';
import wellnessImg from '../../assets/wellness.png';
import './Gallery.css';

const galleryImages = [
  { src: heroImg, title: "Modern Facility", category: "Facility" },
  { src: physioImg, title: "Physiotherapy Session", category: "Treatment" },
  { src: consultImg, title: "Specialist Consultation", category: "Advisory" },
  { src: wellnessImg, title: "Holistic Yoga Room", category: "Wellness" },
  // Can add more placeholders or reuse for a 2x2 or 3x2 grid
  { src: heroImg, title: "Main Lobby", category: "Facility" },
  { src: physioImg, title: "Advanced Equipment", category: "Treatment" }
];

const Gallery = () => {
  return (
    <div className="gallery-page">
      <section className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Photo <span>Gallery</span>
          </motion.h1>
          <p>A glimpse into our facility, equipment, and the healing environment we offer.</p>
        </div>
      </section>

      <section className="gallery-grid-section section-padding">
        <div className="container">
          <div className="gallery-grid">
            {galleryImages.map((img, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="gallery-item"
              >
                <div className="img-container">
                  <img src={img.src} alt={img.title} />
                  <div className="img-overlay">
                    <span className="category">{img.category}</span>
                    <h3>{img.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
