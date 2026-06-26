import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const continueBtnRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate successful login trigger
    setShowModal(true);
  };

  const handleModalClose = useCallback(() => {
    setShowModal(false);
    navigate('/');
  }, [navigate]);

  // Modal keydown listener and focus management
  useEffect(() => {
    if (showModal) {
      setTimeout(() => {
        if (continueBtnRef.current) {
          continueBtnRef.current.focus();
        }
      }, 50);

      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          handleModalClose();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [showModal, handleModalClose]);

  return (
    <div className="bg-brand-light min-h-screen flex justify-center items-center px-5 py-5 select-none">
      <div className="w-full max-w-[450px]">
        <div className="bg-white p-10 rounded-[20px] shadow-brand">
          {/* Logo */}
          <Link to="/" className="flex justify-center items-center gap-[10px] text-[1.8rem] font-bold text-brand-dark mb-[25px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2">
            <i className="fa-solid fa-hand-holding-heart text-brand-accent" aria-hidden="true"></i>
            <span>ImpactBridge</span>
          </Link>

          <h1 className="text-center text-brand-dark text-3xl font-bold mb-[10px]">Welcome Back</h1>
          <p className="text-center text-brand-dark opacity-80 mb-[25px] text-[1rem]">
            Login to continue making an impact.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col">
            <div className="mb-[15px]">
              <label htmlFor="login-email" className="sr-only">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors"
              />
            </div>

            <div className="mb-[15px]">
              <label htmlFor="login-password" className="sr-only">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors"
              />
            </div>

            <div className="flex justify-between items-center text-sm text-brand-dark mb-[20px]">
              <label className="flex items-center gap-[8px] cursor-pointer select-none font-medium">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-brand-dark focus:ring-brand-accent cursor-pointer focus-visible:ring-2 focus-visible:ring-brand-brown"
                />
                Remember Me
              </label>
              <a href="#" className="text-brand-brown hover:underline font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown">
                Forgot Password?
              </a>
            </div>

            <motion.button
              type="submit"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-brand-dark text-white p-[14px] rounded-[10px] font-semibold cursor-pointer hover:bg-brand-brown focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors duration-300 text-base"
            >
              Login
            </motion.button>
          </form>

          <p className="mt-[25px] text-center text-brand-dark text-base">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-brown font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown">
              Register
            </Link>
          </p>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[2000] px-5" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="bg-white p-8 md:p-10 rounded-[20px] text-center w-full max-w-[400px] shadow-2xl animate-[fadeIn_0.3s_ease-out]">
            <i className="fa-solid fa-circle-check text-[5rem] text-green-600 mb-5" aria-hidden="true"></i>
            <h2 id="modal-title" className="text-2xl font-bold text-brand-dark mb-5">Login Successful!</h2>
            <motion.button
              ref={continueBtnRef}
              onClick={handleModalClose}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-brand-dark text-white px-8 py-3 rounded-[10px] font-semibold transition-colors duration-300 hover:bg-brand-brown cursor-pointer text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2"
            >
              Continue
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
