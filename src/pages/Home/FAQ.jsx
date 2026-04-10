import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import './FAQ.css';

const faqs = [
  {
    question: "What types of rehabilitation do you specialize in?",
    answer: "We specialize in Neurological Rehabilitation (Stroke, SCI, Parkinson's), Orthopedic Rehab (Post-surgery, Fractures), Sports Injury Management, and Geriatric Care."
  },
  {
    question: "Do I need a doctor's referral to visit Rugaan?",
    answer: "While a referral is helpful, it is not mandatory. You can book an initial consultation directly with our senior specialists."
  },
  {
    question: "How long does a typical session last?",
    answer: "Most sessions last between 45 to 90 minutes, depending on the complexity of the treatment and the patient's endurance."
  },
  {
    question: "Do you offer home-based rehabilitation services?",
    answer: "Yes, we offer specialized home-care services in Bengaluru for patients who have mobility challenges. Contact us for availability."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="faq section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-subtitle">Common Queries</span>
          <h2>Frequently Asked <span>Questions</span></h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <div className="faq-question">
                <h3>{faq.question}</h3>
                {activeIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="faq-answer"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
