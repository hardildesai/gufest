import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import Lenis from 'lenis';

// 1. Import Helmet for Metadata management
import { Helmet, HelmetProvider } from 'react-helmet-async';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import WhatsOn from './pages/WhatsOn';
import Newsroom from './pages/Newsroom';
import Chronicles from './pages/Chronicles';
import Archives from './pages/Archives';
import Governance from './pages/Governance';
import Impulso2026 from './pages/impulso-2026'; 

import ScrollToTop from './components/ScrollToTop';
import { ScrollProgress } from './utils/animations';

import { AuthProvider } from './context/AuthContext';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

function AnimatedRoutes() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/whats-on" element={<WhatsOn />} />
          <Route path="/newsroom" element={<Newsroom />} />
          <Route path="/chronicles" element={<Chronicles />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/governance" element={<Governance />} />
          <Route path="/impulso-2026" element={<Impulso2026 />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/admin" element={<AdminLogin />} />
        </Routes>
      </AnimatePresence>
      {!isAdminRoute && <Footer />}
    </>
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
    // 2. Wrap everything in HelmetProvider
    <HelmetProvider>
      <AuthProvider>
        <Router>
          {/* 3. Add Global Metadata here */}
          <Helmet>
            <title>GU FEST - Gandhinagar University</title>
            <meta name="description" content="Official Fest website of Gandhinagar University" />
            <link rel="canonical" href="https://gu-tech.org" />
          </Helmet>

          <ScrollToTop />
          <ScrollProgress />
          
          {/* Note: Google Fonts are loaded in index.html, so we can just use the classes if Tailwind is configured, 
              or the global font-family here */}
          <div className="bg-black min-h-screen font-['League_Spartan'] text-white overflow-x-hidden">
            <AnimatedRoutes />
          </div>
        </Router>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;