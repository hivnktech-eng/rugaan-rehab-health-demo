import React from 'react';
import { motion } from 'framer-motion';
import Hero from './Hero';
import AboutPreview from './AboutPreview';
import ServicesPreview from './ServicesPreview';
import AgeGroups from './AgeGroups';
import Process from './Process';
import Testimonials from './Testimonials';
import ContactCTA from './ContactCTA';
import FAQ from './FAQ';
import './Home.css';

const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="home-page"
    >
      <Hero />
      <AboutPreview />
      <ServicesPreview />
      <AgeGroups />
      <Process />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </motion.div>
  );
};

export default Home;
