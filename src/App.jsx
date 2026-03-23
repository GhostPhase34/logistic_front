import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import ServicesPage from './pages/ServicesPage';
import ServiceDetail from './pages/ServiceDetail';
import TrackingPage from './pages/TrackingPage';
import IndustriesPage from './pages/IndustriesPage';
import HowItWorksPage from './pages/HowItWorksPage';
import QuotePage from './pages/QuotePage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import LegalPage from './pages/LegalPage';
import AuthPage from './pages/AuthPage';

gsap.registerPlugin(ScrollTrigger);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    // Refresh ScrollTrigger to ensure correct placement on route change
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
  }, [pathname]);
  
  return null;
}

const AppContent = () => {
  const appRef = useRef(null);
  const location = useLocation();
  const isAuthPage = location.pathname === '/login';

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div ref={appRef} className="bg-[#0B0E14] text-[#F4F6F9] font-body selection:bg-[#FF5A00] selection:text-white min-h-screen flex flex-col">
      {!isAuthPage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceId" element={<ServiceDetail />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/legal" element={<LegalPage />} />
          <Route path="/login" element={<AuthPage />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}

export default App;
