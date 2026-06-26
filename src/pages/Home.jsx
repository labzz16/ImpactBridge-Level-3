import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion, animate } from 'framer-motion';

const MotionLink = motion(Link);

const Counter = React.memo(function Counter({ value, duration = 1.5 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      if (ref.current) {
        ref.current.textContent = value + "+";
      }
      return;
    }

    if (isInView) {
      const controls = animate(0, value, {
        duration: duration,
        ease: 'easeOut',
        onUpdate: (latest) => {
          if (ref.current) {
            ref.current.textContent = Math.floor(latest) + '+';
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration, shouldReduceMotion]);

  return <span ref={ref}>0+</span>;
});

function Home() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div id="home" className="select-none">
      {/* Hero Section */}
      <section className="bg-white py-[90px]">
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="w-[90%] max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-[50px]"
        >
          <div className="text-center md:text-left">
            <span className="bg-[rgba(198,172,143,0.2)] text-brand-brown px-[15px] py-[8px] rounded-[50px] text-[0.8rem] font-semibold inline-block mb-5 tracking-wide">
              CONNECT SKILLS WITH IMPACT
            </span>
            <h1 className="text-[2.3rem] md:text-[3.2rem] leading-[1.2] font-bold text-brand-dark mb-5">
              Make A Difference.<br />
              Find Opportunities That Match Your Passion.
            </h1>
            <p className="mb-[30px] text-[#555] text-base leading-relaxed">
              ImpactBridge connects volunteers, NGOs, student clubs, and social
              organizations through skills, interests, availability, and shared
              purpose.
            </p>
            <div className="flex gap-[15px] flex-wrap justify-center md:justify-start">
              <MotionLink
                to="/register"
                state={{ defaultRole: 'volunteer' }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="px-6 py-3.5 rounded-[10px] font-semibold bg-brand-dark text-white inline-block shadow-md"
              >
                Become Volunteer
              </MotionLink>
              <MotionLink
                to="/register"
                state={{ defaultRole: 'organization' }}
                whileHover={shouldReduceMotion ? {} : { scale: 1.03, y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="px-6 py-3.5 rounded-[10px] font-semibold border-2 border-brand-dark text-brand-dark inline-block"
              >
                Register Organization
              </MotionLink>
            </div>
          </div>
          <div className="w-full">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=900"
              alt="Volunteers helping community"
              loading="lazy"
              decoding="async"
              width="575"
              height="383"
              className="rounded-[20px] shadow-brand w-full h-auto min-h-[250px] object-cover"
            />
          </div>
        </motion.div>
      </section>

      {/* Impact Areas Section */}
      <section className="py-[90px]" id="impact">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-[50px]">
            <h2 className="text-[2.3rem] font-bold text-brand-dark mb-[10px]">Impact Areas</h2>
            <p className="text-[#666]">Choose causes that inspire you and create meaningful change.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              🌱
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Environment</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              📚
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Education</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              ❤️
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Health</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              👩
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Women Empowerment</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              🐾
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Animal Welfare</h3>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand text-center text-[2rem] shadow-brand transition-colors duration-300"
            >
              🤝
              <h3 className="mt-[15px] text-[1rem] font-bold text-brand-dark">Community Service</h3>
            </motion.div>
          </div>
          {/* CTA to Opportunities */}
          <div className="text-center mt-[40px]">
            <MotionLink
              to="/opportunities"
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-3.5 rounded-[10px] bg-brand-dark text-white font-semibold hover:bg-brand-brown transition-colors duration-300 shadow-md"
            >
              Explore All Opportunities →
            </MotionLink>
          </div>
        </div>
      </section>

      {/* Why Section */}
      <section className="bg-white py-[90px]" id="about">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-[50px]">
            <h2 className="text-[2.3rem] font-bold text-brand-dark mb-[10px]">Why ImpactBridge?</h2>
            <p className="text-[#666]">Discover opportunities that align with your skills and make a real impact.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[25px]">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-brand-light p-[30px] rounded-brand border-t-4 border-brand-accent"
            >
              <i className="fa-solid fa-magnifying-glass text-[2rem] text-brand-brown mb-[15px]"></i>
              <h3 className="text-lg font-bold text-brand-dark mb-[10px]">Discover Opportunities</h3>
              <p className="text-[#555] text-[0.95rem] leading-relaxed">Explore volunteering opportunities tailored to your interests.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-brand-light p-[30px] rounded-brand border-t-4 border-brand-accent"
            >
              <i className="fa-solid fa-seedling text-[2rem] text-brand-brown mb-[15px]"></i>
              <h3 className="text-lg font-bold text-brand-dark mb-[10px]">Create Impact</h3>
              <p className="text-[#555] text-[0.95rem] leading-relaxed">Support causes that improve communities and lives.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-brand-light p-[30px] rounded-brand border-t-4 border-brand-accent"
            >
              <i className="fa-solid fa-briefcase text-[2rem] text-brand-brown mb-[15px]"></i>
              <h3 className="text-lg font-bold text-brand-dark mb-[10px]">Build Experience</h3>
              <p className="text-[#555] text-[0.95rem] leading-relaxed">Gain valuable real-world experience while helping others.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-brand-light p-[30px] rounded-brand border-t-4 border-brand-accent"
            >
              <i className="fa-solid fa-users text-[2rem] text-brand-brown mb-[15px]"></i>
              <h3 className="text-lg font-bold text-brand-dark mb-[10px]">Grow Network</h3>
              <p className="text-[#555] text-[0.95rem] leading-relaxed">Connect with organizations, mentors, and volunteers.</p>
            </motion.div>
          </div>
          {/* CTA to About */}
          <div className="text-center mt-[40px]">
            <MotionLink
              to="/about"
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-3.5 rounded-[10px] border-2 border-brand-dark text-brand-dark font-semibold hover:bg-brand-dark hover:text-white transition-colors duration-300"
            >
              Learn More About Us →
            </MotionLink>
          </div>
        </div>
      </section>

      {/* Volunteer Categories Section (Opportunities) */}
      <section className="bg-brand-dark py-[90px]" id="opportunities">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-[50px]">
            <h2 className="text-[2.3rem] font-bold text-white mb-[10px]">Volunteer Categories</h2>
            <p className="text-[#c6ac8f]">Opportunities for both technical and non-technical volunteers.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Technology
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Education
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Creative
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Marketing
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Events
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Community Service
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Content Writing
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Photography & Media
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Disaster Relief
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              Food Distribution
            </motion.div>
          </div>
          {/* CTA to full Opportunities page */}
          <div className="text-center mt-[50px]">
            <MotionLink
              to="/opportunities"
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-3.5 rounded-[10px] bg-brand-accent text-brand-dark font-semibold hover:bg-brand-brown hover:text-white transition-colors duration-300"
            >
              View All Categories →
            </MotionLink>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-[90px]">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-[50px]">
            <h2 className="text-[2.3rem] font-bold text-brand-dark">How It Works</h2>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5">
            <div className="text-center bg-white p-[30px] rounded-brand shadow-brand">
              <span className="w-12 h-12 bg-brand-dark text-white flex justify-center items-center mx-auto rounded-full font-bold mb-[15px] text-lg">
                1
              </span>
              <h3 className="font-bold text-brand-dark text-base">Create Account</h3>
            </div>
            <div className="text-center bg-white p-[30px] rounded-brand shadow-brand">
              <span className="w-12 h-12 bg-brand-dark text-white flex justify-center items-center mx-auto rounded-full font-bold mb-[15px] text-lg">
                2
              </span>
              <h3 className="font-bold text-brand-dark text-base">Select Interests</h3>
            </div>
            <div className="text-center bg-white p-[30px] rounded-brand shadow-brand">
              <span className="w-12 h-12 bg-brand-dark text-white flex justify-center items-center mx-auto rounded-full font-bold mb-[15px] text-lg">
                3
              </span>
              <h3 className="font-bold text-brand-dark text-base">Discover Opportunities</h3>
            </div>
            <div className="text-center bg-white p-[30px] rounded-brand shadow-brand">
              <span className="w-12 h-12 bg-brand-dark text-white flex justify-center items-center mx-auto rounded-full font-bold mb-[15px] text-lg">
                4
              </span>
              <h3 className="font-bold text-brand-dark text-base">Apply</h3>
            </div>
            <div className="text-center bg-white p-[30px] rounded-brand shadow-brand">
              <span className="w-12 h-12 bg-brand-dark text-white flex justify-center items-center mx-auto rounded-full font-bold mb-[15px] text-lg">
                5
              </span>
              <h3 className="font-bold text-brand-dark text-base">Create Impact</h3>
            </div>
          </div>
          {/* CTA to Register */}
          <div className="text-center mt-[40px]">
            <MotionLink
              to="/register"
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-3.5 rounded-[10px] bg-brand-dark text-white font-semibold hover:bg-brand-brown transition-colors duration-300 shadow-md"
            >
              Get Started Today →
            </MotionLink>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-brand-dark py-[90px]">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="w-[90%] max-w-[1200px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5"
        >
          <div className="text-center text-white">
            <h2 className="text-[3rem] font-bold text-brand-accent leading-none mb-2">
              <Counter value={500} />
            </h2>
            <p className="text-base font-medium">Volunteers</p>
          </div>
          <div className="text-center text-white">
            <h2 className="text-[3rem] font-bold text-brand-accent leading-none mb-2">
              <Counter value={120} />
            </h2>
            <p className="text-base font-medium">Organizations</p>
          </div>
          <div className="text-center text-white">
            <h2 className="text-[3rem] font-bold text-brand-accent leading-none mb-2">
              <Counter value={300} />
            </h2>
            <p className="text-base font-medium">Projects</p>
          </div>
          <div className="text-center text-white">
            <h2 className="text-[3rem] font-bold text-brand-accent leading-none mb-2">
              <Counter value={20} />
            </h2>
            <p className="text-base font-medium">Cities</p>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section (Organizations anchor target) */}
      <section className="py-[90px]" id="organizations">
        <div className="w-[90%] max-w-[1200px] mx-auto">
          <div className="text-center mb-[50px]">
            <h2 className="text-[2.3rem] font-bold text-brand-dark">Success Stories</h2>
            <p className="text-[#666] mt-2">Hear directly from our volunteers and partner organizations.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-25">
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-white p-[30px] rounded-brand shadow-brand flex flex-col justify-between"
            >
              <p className="italic mb-5 text-gray-700 leading-relaxed text-sm md:text-base">
                "ImpactBridge helped me find an NGO where I taught underprivileged
                students."
              </p>
              <div>
                <h4 className="font-bold text-brand-dark text-base">Priya Sharma</h4>
                <span className="text-[#666] text-[0.9rem] font-medium">Volunteer</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-white p-[30px] rounded-brand shadow-brand flex flex-col justify-between"
            >
              <p className="italic mb-5 text-gray-700 leading-relaxed text-sm md:text-base">
                "We found amazing volunteers for our beach cleanup campaign within
                days."
              </p>
              <div>
                <h4 className="font-bold text-brand-dark text-base">Green Earth NGO</h4>
                <span className="text-[#666] text-[0.9rem] font-medium">Organization</span>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="bg-white p-[30px] rounded-brand shadow-brand flex flex-col justify-between"
            >
              <p className="italic mb-5 text-gray-700 leading-relaxed text-sm md:text-base">
                "The platform made it easy to contribute my design skills to
                meaningful projects."
              </p>
              <div>
                <h4 className="font-bold text-brand-dark text-base">Rohan Patel</h4>
                <span className="text-[#666] text-[0.9rem] font-medium">Designer Volunteer</span>
              </div>
            </motion.div>
          </div>
          {/* CTA to Organizations page */}
          <div className="text-center mt-[50px]">
            <MotionLink
              to="/organizations"
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="inline-block px-8 py-3.5 rounded-[10px] bg-brand-dark text-white font-semibold hover:bg-brand-brown transition-colors duration-300 shadow-md"
            >
              Meet Our Organizations →
            </MotionLink>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
