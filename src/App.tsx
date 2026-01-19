
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import WhatsOn from './pages/WhatsOn';
import Newsroom from './pages/Newsroom';
import Chronicles from './pages/Chronicles';
import Archives from './pages/Archives';
import Governance from './pages/Governance';
import ScrollToTop from './components/ScrollToTop';
import { ScrollProgress } from './utils/animations';

import { useEffect } from 'react';
import Lenis from 'lenis';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/whats-on" element={<WhatsOn />} />
        <Route path="/newsroom" element={<Newsroom />} />
        <Route path="/chronicles" element={<Chronicles />} />
        <Route path="/archives" element={<Archives />} />
        <Route path="/governance" element={<Governance />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <ScrollProgress />
      <div className="bg-black min-h-screen font-['League_Spartan'] text-white overflow-x-hidden">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
