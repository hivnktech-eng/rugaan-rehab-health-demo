import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import physioImg from '../../assets/physiotherapy.png';
import wellnessImg from '../../assets/wellness.png';
import './Services.css';

const servicesDetail = [
  {
    title: "Physiotherapy & Pain Management",
    image: physioImg,
    description: "Our core expertise lies in treating chronic pain and physical disabilities through scientifically proven methods.",
    features: ["Ultrasound Therapy", "TENS & IFT", "Manual Therapy", "Kinesiology Taping"],
    price: "₹800 - ₹1,500 per session"
  },
  {
    title: "Neurological Rehabilitation",
    image: null, // Placeholder or use another generated if available
    description: "Intensive rehabilitation programs for recovery from neurological incidents.",
    features: ["Stroke Recovery", "Spinal Cord Injury", "Parkinson's Care", "Balance Training"],
    price: "₹1,200 - ₹2,500 per session"
  },
  {
    title: "Wellness & Holistic Health",
    image: wellnessImg,
    description: "Integrating traditional yoga and modern research for mental and physical well-being.",
    features: ["Yoga Therapy", "Meditation Sessions", "Nutritional Counseling", "Stress Management"],
    price: "₹500 - ₹1,000 per session"
  }
];

const Services = () => {
  return (
    <div className="services-page">
      <section className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Our Specialist <span>Services</span>
          </motion.h1>
          <p>We provide a wide range of rehabilitation and wellness services tailored to your specific needs.</p>
        </div>
      </section>

      <section className="services-list section-padding">
        <div className="container">
          {servicesDetail.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`service-detail-card ${index % 2 !== 0 ? 'reverse' : ''}`}
            >
              {service.image && (
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                </div>
              )}
              <div className="service-info">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul className="feature-list">
                  {service.features.map((f, i) => (
                    <li key={i}><CheckCircle2 size={18} color="#73937E" /> {f}</li>
                  ))}
                </ul>
                <div className="service-meta">
                  <span className="price-tag">{service.price}</span>
                  <button className="btn btn-primary">Book Consultation <ChevronRight size={18} /></button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
