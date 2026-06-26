import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function Organizations() {
  const shouldReduceMotion = useReducedMotion();

  const organizations = [
    { name: 'Green Earth NGO', cause: 'Environment', location: 'Mumbai', desc: 'Focusing on urban afforestation, beach cleanups, and waste management drives.' },
    { name: 'Education for All', cause: 'Education', location: 'Delhi', desc: 'Providing educational support, books, and tuition-free training to underprivileged kids.' },
    { name: 'Heal Foundation', cause: 'Health', location: 'Bangalore', desc: 'Organizing primary healthcare camps and mental health awareness programs.' },
    { name: 'Empower Women', cause: 'Women Empowerment', location: 'Pune', desc: 'Helping women learn financial literacy, vocational crafts, and technical skills.' },
    { name: 'Care Animal Welfare', cause: 'Animal Welfare', location: 'Chennai', desc: 'Rescue, treatment, and rehabilitation of abandoned street dogs and cats.' },
    { name: 'Hands Together', cause: 'Community Service', location: 'Hyderabad', desc: 'Mobilizing community kitchens, clothing distribution, and shelter support.' }
  ];

  const stories = [
    {
      quote: '"ImpactBridge helped me find an NGO where I taught underprivileged students."',
      author: 'Priya Sharma',
      role: 'Volunteer'
    },
    {
      quote: '"We found amazing volunteers for our beach cleanup campaign within days."',
      author: 'Green Earth NGO',
      role: 'Organization'
    },
    {
      quote: '"The platform made it easy to contribute my design skills to meaningful projects."',
      author: 'Rohan Patel',
      role: 'Designer Volunteer'
    }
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

  const orgVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  const storyVariants = {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : 0.95 },
    show: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <div className="bg-brand-light min-h-screen py-[90px] select-none">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        
        {/* Intro */}
        <div className="text-center mb-[60px]">
          <span className="bg-[rgba(198,172,143,0.2)] text-brand-brown px-[15px] py-[8px] rounded-[50px] text-[0.8rem] font-semibold inline-block mb-3 tracking-wide uppercase">
            Partner Networks
          </span>
          <h1 className="text-[2.3rem] md:text-[3rem] font-bold text-brand-dark mb-4">
            Our Organizations
          </h1>
          <p className="text-[#666] max-w-[600px] mx-auto text-base">
            We partner with verified non-profits, student clubs, and charity foundations to match your skills with real causes.
          </p>
        </div>

        {/* Organizations Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-[25px] mb-[90px]"
        >
          {organizations.map((org) => (
            <motion.div
              key={org.name}
              variants={orgVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              className="bg-white p-[30px] rounded-brand shadow-brand border-t-4 border-brand-accent flex flex-col justify-between"
            >
              <div>
                <span className="inline-block bg-[rgba(198,172,143,0.15)] text-brand-brown px-[12px] py-[4px] rounded-[50px] text-[0.75rem] font-bold mb-4">
                  {org.cause}
                </span>
                <h3 className="text-xl font-bold text-brand-dark mb-2">{org.name}</h3>
                <p className="text-gray-500 text-sm mb-4">📍 {org.location}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{org.desc}</p>
              </div>
              <button
                type="button"
                className="w-full text-center py-2.5 rounded-[8px] border-2 border-brand-dark text-brand-dark font-semibold text-sm hover:bg-brand-dark hover:text-white transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 cursor-pointer"
              >
                View Profile
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Success Stories Section */}
        <div className="text-center mb-[50px]">
          <h2 className="text-[2.3rem] font-bold text-brand-dark mb-[10px]">Success Stories</h2>
          <p className="text-gray-600">Hear from our community about their journey and impact.</p>
        </div>

        {/* Testimonials Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[25px]"
        >
          {stories.map((story) => (
            <motion.div
              key={story.author}
              variants={storyVariants}
              className="bg-white p-[30px] rounded-brand shadow-brand flex flex-col justify-between"
            >
              <p className="italic mb-5 text-gray-700 leading-relaxed text-sm md:text-base">
                {story.quote}
              </p>
              <div>
                <h4 className="font-bold text-brand-dark text-base">{story.author}</h4>
                <span className="text-[#666] text-[0.9rem] font-medium">{story.role}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

export default Organizations;
