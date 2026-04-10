import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, HeartPulse, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useClinic } from '../../context/ClinicContext';
import './Navbar.css';

const Navbar = () => {
  const { openBooking } = useClinic();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { name: 'Recovery', path: '/' },
    { name: 'Specialties', path: '/services' },
    { name: 'Our Story', path: '/about' },
    { name: 'The Center', path: '/gallery' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="logo">
          <div className="logo-orb">
            <HeartPulse size={20} />
          </div>
          <div className="logo-text">
            <span className="brand-name">Rugaan</span>
            <span className="brand-sub">Rehab · Health</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-main">
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  to={link.path} 
                  className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                >
                  {link.name}
                  <div className="link-dot"></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-actions">
          <button onClick={() => openBooking()} className="btn btn-primary nav-cta hide-mobile">
            Book Specialist
          </button>
          <Link to="/dashboard" className="dashboard-link">
            <User size={22} />
          </Link>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="mobile-overlay"
          >
            <div className="mobile-content">
              <ul className="mobile-nav-links">
                {navLinks.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link to={link.path} className="mobile-nav-link">
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Link to="/contact" className="mobile-nav-link cta">
                    Book Now
                  </Link>
                </motion.li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
