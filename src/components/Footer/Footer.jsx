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
              <HeartPulse className="logo-icon" size={32} />
              <div className="logo-text">
                <span className="brand-name">Rugaan</span>
                <span className="brand-sub">Rehab-Health</span>
              </div>
            </Link>
            <p className="footer-desc">
              Pioneering advanced rehabilitation and holistic health services in India. 
              Restoring movement, enhancing life.
            </p>
            <div className="social-links">
              <a href="#"><Camera size={20} /></a>
              <a href="#"><MessageCircle size={20} /></a>
              <a href="#"><Send size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#">Physiotherapy</a></li>
              <li><a href="#">Neuro Rehabilitation</a></li>
              <li><a href="#">Sports Injury Clinic</a></li>
              <li><a href="#">Geriatric Care</a></li>
              <li><a href="#">Yoga & Wellness</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Get In Touch</h4>
            <div className="contact-item">
              <MapPin size={20} className="contact-icon" />
              <span>12, Residency Road, Shanthala Nagar, Ashok Nagar, Bengaluru, Karnataka 560025</span>
            </div>
            <div className="contact-item">
              <Phone size={20} className="contact-icon" />
              <span>+91 98765 43210</span>
            </div>
            <div className="contact-item">
              <Mail size={20} className="contact-icon" />
              <span>hello@rugaanrehab.in</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Rugaan Rehab-Health. All Rights Reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
