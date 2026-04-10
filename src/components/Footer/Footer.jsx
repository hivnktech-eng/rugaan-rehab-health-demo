import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Camera, MessageCircle, Send, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-padding">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <div className="logo-orb"><HeartPulse size={20} /></div>
              <div className="logo-text">
                <span className="brand-name">Rugaan</span>
              </div>
            </Link>
            <p className="footer-tagline">
              Re-engineering the future of rehabilitation through neuro-science and robotic precision.
            </p>
            <div className="social-links-modern">
              <a href="#"><Camera size={18} /></a>
              <a href="#"><MessageCircle size={18} /></a>
              <a href="#"><Send size={18} /></a>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Specialties</h4>
              <ul>
                <li><Link to="/services">Neuro Rehab</Link></li>
                <li><Link to="/services">Sports Science</Link></li>
                <li><Link to="/services">Pain Management</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Center</h4>
              <ul>
                <li><Link to="/about">Our Story</Link></li>
                <li><Link to="/gallery">The Sanctuary</Link></li>
                <li><Link to="/dashboard">Member Portal</Link></li>
              </ul>
            </div>
            <div className="footer-col contact-col">
              <h4>Bengaluru HQ</h4>
              <ul>
                <li><MapPin size={14} /> 12 Residency Rd, Ashok Nagar</li>
                <li><Phone size={14} /> +91 98765 43210</li>
                <li><Mail size={14} /> care@rugaan.in</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rugaan Rehab-Health. Excellence in Recovery.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Patient Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
