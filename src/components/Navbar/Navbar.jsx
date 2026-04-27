import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartPulse, Calendar, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useClinic } from '../../context/ClinicContext';
import { navLinks } from '../../data/siteData';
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
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${isOpen ? 'nav-open' : ''}`}>
      <div className="navbar-container">
        <Link to="/" className="logo">
          <div className="logo-orb">
            <HeartPulse size={20} />
          </div>
          <div className="brand-name">Rugaan</div>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-main">
          {navLinks.map((link) => (
            <Link 
              key={link.name}
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <Link to="/dashboard" className="nav-profile-link" title="My Appointments">
            <User size={20} />
          </Link>
          <button 
            className="nav-book-btn" 
            onClick={() => openBooking()}
            id="nav-book-now"
          >
            <Calendar size={16} />
            <span>Book Now</span>
          </button>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-overlay"
            onClick={() => setIsOpen(false)}
          >
            <div className="mobile-content" onClick={(e) => e.stopPropagation()}>
              <ul className="mobile-nav-links">
                {navLinks.map((link, i) => (
                  <motion.li 
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Link 
                      to={link.path} 
                      className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Link 
                to="/dashboard" 
                className="mobile-dashboard-link"
                onClick={() => setIsOpen(false)}
              >
                <User size={20} /> My Appointments
              </Link>
              <button 
                className="mobile-book-btn btn btn-primary"
                onClick={() => { setIsOpen(false); openBooking(); }}
              >
                <Calendar size={18} /> Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
