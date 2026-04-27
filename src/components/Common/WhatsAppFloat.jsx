import React from 'react';
import { siteInfo } from '../../data/siteData';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => {
  const whatsappUrl = `https://wa.me/${siteInfo.whatsapp}?text=Hi%20Rugaan%20Healthcare%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
      id="whatsapp-float-btn"
    >
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="wa-icon">
        <path d="M16.004 2.667A13.26 13.26 0 0 0 2.72 15.947a13.18 13.18 0 0 0 1.792 6.627L2.667 29.333l6.96-1.824A13.27 13.27 0 0 0 16.004 29.333c7.36 0 13.329-5.973 13.329-13.333S23.364 2.667 16.004 2.667Zm0 24.4a11.01 11.01 0 0 1-5.6-1.528l-.4-.24-4.148 1.088 1.108-4.052-.264-.42a10.95 10.95 0 0 1-1.7-5.92c0-6.08 4.952-11.028 11.04-11.028 6.08 0 11.028 4.948 11.028 11.028-.004 6.088-4.984 11.072-11.064 11.072Zm6.06-8.276c-.332-.168-1.968-.972-2.272-1.08-.304-.112-.524-.168-.748.168-.22.332-.86 1.08-1.056 1.304-.192.22-.388.248-.72.084-.332-.168-1.404-.52-2.672-1.652-.988-.88-1.656-1.968-1.848-2.3-.196-.332-.02-.512.148-.676.148-.148.332-.388.5-.58.168-.196.22-.332.332-.556.112-.22.056-.416-.028-.58-.084-.168-.748-1.804-1.024-2.468-.272-.652-.548-.564-.748-.576l-.64-.008a1.22 1.22 0 0 0-.888.416c-.304.332-1.164 1.136-1.164 2.772s1.192 3.216 1.356 3.44c.168.22 2.348 3.58 5.688 5.02.796.344 1.416.548 1.9.7.8.256 1.524.22 2.1.132.64-.096 1.968-.804 2.244-1.58.28-.78.28-1.444.196-1.584-.084-.14-.304-.22-.636-.388Z" fill="currentColor"/>
      </svg>
      <span className="wa-tooltip">Chat with us</span>
    </a>
  );
};

export default WhatsAppFloat;
