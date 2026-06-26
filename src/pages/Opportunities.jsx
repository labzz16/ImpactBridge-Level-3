import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function Opportunities() {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');

  const categories = [
    { name: 'Technology', icon: '💻' },
    { name: 'Education', icon: '📚' },
    { name: 'Creative', icon: '🎨' },
    { name: 'Marketing', icon: '📢' },
    { name: 'Events', icon: '📅' },
    { name: 'Community Service', icon: '🤝' },
    { name: 'Content Writing', icon: '✍️' },
    { name: 'Photography & Media', icon: '📷' },
    { name: 'Disaster Relief', icon: '🆘' },
    { name: 'Food Distribution', icon: '🍎' }
  ];

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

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
        <div className="text-center mb-[50px]">
          <span className="bg-[rgba(198,172,143,0.2)] text-brand-brown px-[15px] py-[8px] rounded-[50px] text-[0.8rem] font-semibold inline-block mb-3 tracking-wide uppercase">
            Make an Impact
          </span>
          <h1 className="text-[2.3rem] md:text-[3rem] font-bold text-brand-dark mb-4">
            Volunteer Opportunities
          </h1>
          <p className="text-[#666] max-w-[600px] mx-auto mb-8">
            Explore and apply for volunteering roles tailored to your unique skills and passion.
          </p>

          {/* Search bar */}
          <div className="max-w-[450px] mx-auto mb-10">
            <label htmlFor="opp-search" className="sr-only">Search volunteer categories</label>
            <input
              id="opp-search"
              type="text"
              placeholder="Search opportunities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full p-[14px] border border-gray-300 rounded-[10px] text-base focus:outline-none focus:border-brand-accent focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 transition-colors bg-white"
            />
          </div>
        </div>

        {/* Categories Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5 items-stretch"
        >
          {filteredCategories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={cardVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white rounded-brand min-h-[140px] h-[140px] flex flex-col justify-center items-center text-center p-5 font-semibold text-base text-brand-dark shadow-brand hover:bg-brand-accent cursor-pointer transition-colors duration-300"
            >
              <span className="text-2xl mb-2" role="img" aria-label={cat.name}>{cat.icon}</span>
              <span>{cat.name}</span>
            </motion.div>
          ))}
          {filteredCategories.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-10 font-medium">
              No categories found matching "{search}".
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default Opportunities;
