import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-brand-black text-white text-center py-[60px]" id="contact">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-bold mb-[10px]">ImpactBridge</h2>
        <p className="text-base opacity-80 max-w-[500px] mx-auto mb-6">
          Connecting Skills, Time & Passion with Causes That Matter.
        </p>
        
        {/* Footer Navigation Links */}
        <div className="my-[25px] flex justify-center gap-[24px] flex-wrap">
          <Link to="/about" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1">About</Link>
          <Link to="/contact" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1">Contact</Link>
          <Link to="/opportunities" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1">Opportunities</Link>
          <Link to="/organizations" className="text-white hover:text-brand-accent transition-colors duration-300 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded px-1">Organizations</Link>
        </div>

        {/* Social Icons */}
        <div className="mb-[20px] flex justify-center gap-[20px]">
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded p-0.5">
            <i className="fab fa-linkedin" aria-hidden="true"></i>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram Profile" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded p-0.5">
            <i className="fab fa-instagram" aria-hidden="true"></i>
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository" className="text-brand-accent text-[1.4rem] hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded p-0.5">
            <i className="fab fa-github" aria-hidden="true"></i>
          </a>
        </div>

        <p className="text-[0.9rem] opacity-70">
          © 2026 ImpactBridge. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
