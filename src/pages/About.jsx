import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function About() {
  const shouldReduceMotion = useReducedMotion();

  const cards = [
    { title: 'Discover Opportunities', desc: 'Explore volunteering opportunities tailored to your interests.', icon: 'fa-magnifying-glass' },
    { title: 'Create Impact', desc: 'Support causes that improve communities and lives.', icon: 'fa-seedling' },
    { title: 'Build Experience', desc: 'Gain valuable real-world experience while helping others.', icon: 'fa-briefcase' },
    { title: 'Grow Network', desc: 'Connect with organizations, mentors, and volunteers.', icon: 'fa-users' }
  ];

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
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <div className="bg-brand-light min-h-screen py-[90px] select-none">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        
        {/* Why ImpactBridge Header */}
        <div className="text-center mb-[50px]">
          <span className="bg-[rgba(198,172,143,0.2)] text-brand-brown px-[15px] py-[8px] rounded-[50px] text-[0.8rem] font-semibold inline-block mb-3 tracking-wide uppercase">
            Our Mission
          </span>
          <h1 className="text-[2.3rem] md:text-[3rem] font-bold text-brand-dark mb-4">
            Why ImpactBridge?
          </h1>
          <p className="text-[#666] max-w-[650px] mx-auto text-base">
            Connecting skills, time, and passion with verified non-profits and causes that matter in real-time.
          </p>
        </div>

        {/* Value Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-[25px] mb-[90px]"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand border-t-4 border-brand-accent shadow-brand"
            >
              <i className={`fa-solid ${card.icon} text-[2rem] text-brand-brown mb-[15px]`} aria-hidden="true"></i>
              <h3 className="text-lg font-bold text-brand-dark mb-[10px]">{card.title}</h3>
              <p className="text-[#555] text-[0.95rem] leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Detailed Story Section */}
        <motion.div 
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="bg-white rounded-brand shadow-brand p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">Our Vision</h2>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
              We envision a world where community involvement is seamless, accessible, and integrated into daily life. By bridging the gap between talent and non-profit organizations, we accelerate positive social change.
            </p>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed">
              Whether you are a developer looking to build websites for charities, a teacher wishing to mentor kids, or an organization coordinator trying to recruit helpers, ImpactBridge makes the match easy.
            </p>
          </div>
          <div className="relative h-[250px] md:h-[350px]">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
              alt="Team discussing volunteering projects"
              loading="lazy"
              decoding="async"
              width="600"
              height="400"
              className="rounded-[20px] shadow-sm w-full h-full object-cover"
            />
          </div>
        </motion.div>

      </div>
    </div>
  );
}

export default About;
