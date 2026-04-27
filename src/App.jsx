import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Services from './pages/Services/Services';
import Programs from './pages/Programs/Programs';
import Contact from './pages/Contact/Contact';
import Gallery from './pages/Gallery/Gallery';
import Dashboard from './pages/Dashboard/Dashboard';
import ScrollToTop from './components/Common/ScrollToTop'
import BookingModal from './components/BookingModal/BookingModal'
import WhatsAppFloat from './components/Common/WhatsAppFloat'
import { useClinic } from './context/ClinicContext'

function App() {
  const { isModalOpen, closeBooking, activeService } = useClinic();

  return (
    <Router>
      <ScrollToTop />
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={closeBooking} 
        initialService={activeService} 
      />
      <WhatsAppFloat />
      <div className="app-container">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
