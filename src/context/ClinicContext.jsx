import React, { createContext, useContext, useState, useEffect } from 'react';
import { dummyAppointments } from '../data/siteData';

const ClinicContext = createContext();

export const ClinicProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('rugaan_bookings');
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.length > 0 ? parsed : dummyAppointments;
    }
    return dummyAppointments;
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('rugaan_inquiries');
    return saved ? JSON.parse(saved) : [];
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeService, setActiveService] = useState("");

  const openBooking = (service = "") => {
    setActiveService(service);
    setIsModalOpen(true);
  };

  const closeBooking = () => setIsModalOpen(false);

  useEffect(() => {
    localStorage.setItem('rugaan_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('rugaan_inquiries', JSON.stringify(inquiries));
  }, [inquiries]);

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now(),
      status: 'confirmed',
      dateAdded: new Date().toISOString()
    };
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
  };

  const cancelBooking = (id) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const rescheduleBooking = (id, newDate, newTime) => {
    setBookings(prev =>
      prev.map(b =>
        b.id === id ? { ...b, date: newDate, time: newTime, status: 'confirmed' } : b
      )
    );
  };

  const addInquiry = (inquiry) => {
    const newInquiry = {
      ...inquiry,
      id: Date.now(),
      dateAdded: new Date().toISOString()
    };
    setInquiries(prev => [newInquiry, ...prev]);
  };

  return (
    <ClinicContext.Provider value={{ 
      bookings, addBooking, cancelBooking, rescheduleBooking,
      inquiries, addInquiry,
      isModalOpen, openBooking, closeBooking, activeService 
    }}>
      {children}
    </ClinicContext.Provider>
  );
};

export const useClinic = () => {
  const context = useContext(ClinicContext);
  if (!context) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return context;
};
