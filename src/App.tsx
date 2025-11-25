import { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Pricing from './components/Pricing';
import PaymentSection from './components/PaymentSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';
import BookingModal from './components/BookingModal';

interface ServiceData {
  id: string;
  name: string;
  price: number;
}

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedService, setSelectedService] = useState<ServiceData | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const serviceMap: Record<string, ServiceData> = {
    'quick-call': { id: 'quick-call', name: 'Quick Call', price: 300 },
    'hourly': { id: 'hourly', name: 'Hourly Consultation', price: 500 },
    'full-review': { id: 'full-review', name: 'Full Project Review', price: 1500 },
    'resume-review': { id: 'resume-review', name: 'Resume Review', price: 200 },
  };

  useEffect(() => {
    const htmlElement = document.documentElement;
    if (darkMode) {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSelectService = (serviceId: string) => {
    const service = serviceMap[serviceId];
    if (service) {
      setSelectedService(service);
      setIsBookingModalOpen(true);
    }
  };

  const handleDirectPayment = () => {
    const upiId = '7976385008@naviaxis';
    navigator.clipboard.writeText(upiId);
    alert('UPI ID copied: ' + upiId);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <Navigation  />
      <Hero />
      <About />
      <Services />
      <Pricing onSelectService={handleSelectService} />
      <PaymentSection onDirectPayment={handleDirectPayment} />
      <Projects />
      <Contact />
      <Footer />

      {selectedService && (
        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => {
            setIsBookingModalOpen(false);
            setSelectedService(null);
          }}
          serviceId={selectedService.id}
          serviceName={selectedService.name}
          price={selectedService.price}
        />
      )}
    </div>
  );
}

export default App;
