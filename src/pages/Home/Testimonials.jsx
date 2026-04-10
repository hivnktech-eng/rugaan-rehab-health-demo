import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const reviews = [
  {
    name: 'Rajesh Kumar',
    location: 'Bengaluru',
    text: "The physiotherapy team at Rugaan is world-class. I recovered from my ACL surgery much faster than expected. Highly recommended!",
    stars: 5
  },
  {
    name: 'Anjali Sharma',
    location: 'Mumbai',
    text: "My father's post-stroke recovery journey was made possible by the compassionate care and advanced neuro-rehab techniques at Rugaan.",
    stars: 5
  },
  {
    name: 'Vikram Singh',
    location: 'Delhi',
    text: "Minimalist atmosphere and highly professional staff. The sports injury clinic helped me get back to the field within 3 months.",
    stars: 5
  }
];

const Testimonials = () => {
  return (
    <section className="testimonials section-padding bg-surface">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Real Stories</span>
          <h2>Patient <span>Testimonials</span></h2>
        </div>

        <div className="testimonials-grid">
          {reviews.map((review, index) => (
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
                  <span>{review.location}</span>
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
