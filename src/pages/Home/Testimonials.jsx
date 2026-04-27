import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/siteData';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials section-padding" id="testimonials">
      <div className="container">
        <div className="section-header text-center">
          <span className="text-accent">Real Stories</span>
          <h2>What <span className="italic-text">Families</span> Say</h2>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="testimonial-card"
            >
              <div className="quote-icon"><Quote size={32} /></div>
              <div className="stars">
                {[...Array(review.stars)].map((_, i) => <Star key={i} size={16} fill="#D4AF37" color="#D4AF37" />)}
              </div>
              <p className="testimonial-text">"{review.text}"</p>
              <div className="testimonial-footer">
                <div className="user-info">
                  <h4>{review.name}</h4>
                  <span>{review.relation}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
