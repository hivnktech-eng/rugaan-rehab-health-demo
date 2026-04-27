import React from 'react';
import { Link } from 'react-router-dom';
import { HeartPulse, Camera, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { siteInfo, serviceNames, navLinks } from '../../data/siteData';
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
              {siteInfo.description}
            </p>
            <div className="social-links-modern">
              <a href={siteInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <Camera size={18} />
              </a>
              <a href={siteInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <MessageCircle size={18} />
              </a>
              <a href={`https://wa.me/${siteInfo.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <Phone size={18} />
              </a>
            </div>
          </div>

          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {navLinks.map(link => (
                  <li key={link.name}><Link to={link.path}>{link.name}</Link></li>
                ))}
              </ul>
            </div>
            <div className="footer-col">
              <h4>Our Services</h4>
              <ul>
                {serviceNames.slice(0, 5).map(name => (
                  <li key={name}><Link to="/services">{name}</Link></li>
                ))}
              </ul>
            </div>
            <div className="footer-col contact-col">
              <h4>Get In Touch</h4>
              <ul>
                <li><MapPin size={14} /> {siteInfo.address}</li>
                <li><Phone size={14} /> {siteInfo.phone}</li>
                <li><Mail size={14} /> {siteInfo.email}</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {siteInfo.name}. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
