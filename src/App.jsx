import React, { useEffect, Suspense, lazy } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loading from './components/Loading';

// Lazy load route pages
const Home = lazy(() => import('./pages/Home'));
const Login = lazy(() => import('./pages/Login'));
const Register = lazy(() => import('./pages/Register'));
const Opportunities = lazy(() => import('./pages/Opportunities'));
const Organizations = lazy(() => import('./pages/Organizations'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));

// Scroll to top on page navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Page Wrapper for smooth route transitions that respects accessibility preferences
function PageWrapper({ children }) {
  const shouldReduceMotion = useReducedMotion();
  const pageVariants = {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: { duration: shouldReduceMotion ? 0.05 : 0.25, ease: 'easeOut' }
    },
    exit: {
      opacity: 0,
      transition: { duration: shouldReduceMotion ? 0.05 : 0.2, ease: 'easeIn' }
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  );
}

// Layout wrapper that conditionally renders Navbar and Footer
function MainLayout() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="flex flex-col min-h-screen bg-brand-light text-brand-black">
      {!isAuthPage && <Navbar />}
      <div className="flex-grow overflow-hidden">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Suspense fallback={<Loading />}><PageWrapper><Home /></PageWrapper></Suspense>} />
            <Route path="/opportunities" element={<Suspense fallback={<Loading />}><PageWrapper><Opportunities /></PageWrapper></Suspense>} />
            <Route path="/organizations" element={<Suspense fallback={<Loading />}><PageWrapper><Organizations /></PageWrapper></Suspense>} />
            <Route path="/dashboard" element={<Suspense fallback={<Loading />}><PageWrapper><Dashboard /></PageWrapper></Suspense>} />
            <Route path="/about" element={<Suspense fallback={<Loading />}><PageWrapper><About /></PageWrapper></Suspense>} />
            <Route path="/contact" element={<Suspense fallback={<Loading />}><PageWrapper><Contact /></PageWrapper></Suspense>} />
            <Route path="/login" element={<Suspense fallback={<Loading />}><PageWrapper><Login /></PageWrapper></Suspense>} />
            <Route path="/register" element={<Suspense fallback={<Loading />}><PageWrapper><Register /></PageWrapper></Suspense>} />
          </Routes>
        </AnimatePresence>
      </div>
      {!isAuthPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <MainLayout />
    </Router>
  );
}

export default App;
