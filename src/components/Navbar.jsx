import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

const MotionLink = motion(Link);

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Opportunities', to: '/opportunities' },
  { label: 'Organizations', to: '/organizations' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  const linkClass = (to) =>
    `transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1.5 py-0.5 ${
      isActive(to) ? 'text-brand-accent' : 'text-white hover:text-brand-accent'
    }`;

  const mobileLinkClass = (to) =>
    `transition-colors duration-300 bg-transparent border-none cursor-pointer text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-2 py-1 ${
      isActive(to) ? 'text-brand-accent' : 'text-white hover:text-brand-accent'
    }`;

  return (
    <motion.header
      initial={{ y: shouldReduceMotion ? 0 : -75, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-[1000] bg-brand-dark shadow-brand"
    >
      <div className="w-[90%] max-w-[1200px] mx-auto flex justify-between items-center h-[75px]">
        {/* Logo */}
        <Link
          to="/"
          className="text-white text-2xl font-bold flex items-center gap-[10px] select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded p-1"
        >
          <i className="fa-solid fa-hand-holding-heart text-brand-accent" aria-hidden="true"></i>
          <span>ImpactBridge</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex list-none gap-[20px]">
          {navLinks.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className={linkClass(to)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex gap-[12px]">
          <MotionLink
            to="/login"
            whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            Login
          </MotionLink>
          <MotionLink
            to="/register"
            whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            Sign Up
          </MotionLink>
        </div>

        {/* Mobile Hamburger Icon */}
        <button
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="block md:hidden text-white text-2xl cursor-pointer bg-transparent border-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          <i className={isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true"></i>
        </button>
      </div>

      {/* Mobile Links Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute top-[75px] left-0 w-full bg-brand-dark flex flex-col items-center py-5 gap-4 text-white border-t border-gray-800 md:hidden z-50 animate-[fadeIn_0.2s_ease-out]"
        >
          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className={mobileLinkClass(to)}
            >
              {label}
            </Link>
          ))}

          <div className="flex flex-col gap-3 w-[80%] items-center mt-2 pt-4 border-t border-gray-800">
            <MotionLink
              to="/login"
              onClick={() => setIsOpen(false)}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              Login
            </MotionLink>
            <MotionLink
              to="/register"
              onClick={() => setIsOpen(false)}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full text-center px-[18px] py-[10px] rounded-[8px] text-[0.95rem] font-semibold bg-brand-accent text-brand-black hover:bg-brand-brown hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              Sign Up
            </MotionLink>
          </div>
        </div>
      )}
    </motion.header>
  );
}

export default Navbar;
