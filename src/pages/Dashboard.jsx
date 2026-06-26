import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function Dashboard() {
  const shouldReduceMotion = useReducedMotion();

  const metrics = [
    { label: 'Hours Contributed', value: '24 hrs', icon: '⏱️', desc: '+4 hours this week' },
    { label: 'Causes Supported', value: '3 causes', icon: '❤️', desc: 'Environment, Education, Health' },
    { label: 'Impact Badges', value: '4 Badges', icon: '🏅', desc: 'Top Educator, Green Warrior...' },
    { label: 'Applied Openings', value: '2 Active', icon: '📂', desc: '1 pending verification' }
  ];

  const recentApplications = [
    { title: 'Tree Plantation Drive', org: 'Green Earth NGO', date: 'June 20, 2026', status: 'Approved', statusColor: 'bg-green-100 text-green-800' },
    { title: 'English Mentor Program', org: 'Education for All', date: 'June 18, 2026', status: 'Pending', statusColor: 'bg-yellow-100 text-yellow-800' },
    { title: 'Health Camp Assistant', org: 'Heal Foundation', date: 'May 12, 2026', status: 'Completed', statusColor: 'bg-gray-100 text-gray-800' }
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

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' }
    }
  };

  return (
    <div className="bg-brand-light min-h-screen py-[60px] select-none">
      <div className="w-[90%] max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-brand-dark">Volunteer Dashboard</h1>
            <p className="text-gray-600 mt-1">Track your hours, applications, and community impact.</p>
          </div>
          <button
            type="button"
            className="px-5 py-2.5 rounded-[10px] bg-brand-dark text-white font-semibold shadow-md hover:bg-brand-brown transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown focus-visible:ring-offset-2 cursor-pointer text-sm"
          >
            Find New Opportunities
          </button>
        </div>

        {/* Metrics Row */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 mb-8"
        >
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              variants={itemVariants}
              className="bg-white p-6 rounded-brand shadow-brand flex items-start gap-4"
            >
              <div className="text-3xl bg-brand-light p-3 rounded-xl flex items-center justify-center">
                {m.icon}
              </div>
              <div>
                <h3 className="text-gray-500 text-sm font-medium">{m.label}</h3>
                <p className="text-2xl font-bold text-brand-dark mt-1">{m.value}</p>
                <p className="text-xs text-gray-400 mt-1">{m.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic Activity Feed & Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Applications list */}
          <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-brand shadow-brand">
            <h2 className="text-xl font-bold text-brand-dark mb-6">Recent Applications</h2>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-4"
            >
              {recentApplications.map((app) => (
                <motion.div 
                  key={app.title} 
                  variants={itemVariants}
                  className="flex justify-between items-center p-4 rounded-xl border border-gray-100 hover:shadow-sm transition-shadow"
                >
                  <div>
                    <h3 className="font-semibold text-brand-dark text-base">{app.title}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{app.org} • {app.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-[50px] text-xs font-semibold ${app.statusColor}`}>
                    {app.status}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Quick Actions & Achievements */}
          <div className="flex flex-col gap-6">
            <div className="bg-white p-6 rounded-brand shadow-brand">
              <h2 className="text-xl font-bold text-brand-dark mb-4">Quick Tasks</h2>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  className="w-full text-left p-3.5 rounded-xl bg-brand-light text-brand-brown font-semibold hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown text-sm"
                >
                  📝 Complete Skill Assessment
                </button>
                <button
                  type="button"
                  className="w-full text-left p-3.5 rounded-xl bg-brand-light text-brand-brown font-semibold hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown text-sm"
                >
                  ⏰ Log Unrecorded Volunteering Hours
                </button>
                <button
                  type="button"
                  className="w-full text-left p-3.5 rounded-xl bg-brand-light text-brand-brown font-semibold hover:bg-brand-accent hover:text-brand-dark transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-brown text-sm"
                >
                  ⚙️ Update Profile Availability
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
