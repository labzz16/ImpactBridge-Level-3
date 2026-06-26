import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setName('');
    setEmail('');
    setMessage('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <div className="bg-brand-light min-h-screen py-[90px] select-none">
      <div className="w-[90%] max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[50px] items-start">
        
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col"
        >
          <span className="bg-[rgba(198,172,143,0.2)] text-brand-brown px-[15px] py-[8px] rounded-[50px] text-[0.8rem] font-semibold inline-block mb-3 tracking-wide uppercase self-start">
            Get in touch
          </span>
          <h1 className="text-[2.3rem] md:text-[3rem] font-bold text-brand-dark mb-4">
            Contact Us
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed text-sm md:text-base">
            Have questions about volunteering or registering your organization? We'd love to hear from you. Drop us a message and our team will get back to you within 24 hours.
          </p>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            <motion.div variants={cardVariants} className="flex items-center gap-4 bg-white p-5 rounded-brand shadow-brand">
              <span className="text-2xl bg-brand-light p-3 rounded-xl">📧</span>
              <div>
                <h3 className="font-semibold text-brand-dark">Email Support</h3>
                <p className="text-sm text-gray-500">support@impactbridge.org</p>
              </div>
            </motion.div>
            <motion.div variants={cardVariants} className="flex items-center gap-4 bg-white p-5 rounded-brand shadow-brand">
              <span className="text-2xl bg-brand-light p-3 rounded-xl">📍</span>
              <div>
                <h3 className="font-semibold text-brand-dark">Our Headquarters</h3>
                <p className="text-sm text-gray-500">123 Impact Way, Sector 5, Bangalore, India</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white p-8 md:p-10 rounded-[20px] shadow-brand w-full"
        >
          <h2 className="text-2xl font-bold text-brand-dark mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="contact-name" className="sr-only">Full name</label>
              <input
                id="contact-name"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">Email address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors"
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">Message</label>
              <textarea
                id="contact-message"
                placeholder="Your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="4"
                className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors resize-none h-[120px]"
              ></textarea>
            </div>

            <motion.button
              type="submit"
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-brand-dark text-white p-[14px] rounded-[10px] font-semibold text-base cursor-pointer hover:bg-brand-brown transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 text-center"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>

      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[2000] px-5">
          <div className="bg-white p-8 md:p-10 rounded-[20px] text-center w-full max-w-[400px] shadow-2xl animate-[fadeIn_0.3s_ease-out]" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <i className="fa-solid fa-circle-check text-[5rem] text-green-600 mb-5" aria-hidden="true"></i>
            <h2 id="modal-title" className="text-2xl font-bold text-brand-dark mb-4">Message Sent!</h2>
            <p className="text-gray-600 mb-6 text-sm">
              Thank you for reaching out. We will get back to you shortly.
            </p>
            <motion.button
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

export default Contact;
