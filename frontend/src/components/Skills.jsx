import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const skillsData = [
  { category: 'Languages', items: ['C++', 'JavaScript', 'C', 'PHP'] },
  { category: 'Frameworks', items: ['React.js', 'Node.js', 'Express.js', 'HTML5', 'CSS3', 'Tailwind', 'Bootstrap'] },
  { category: 'Database & Tools', items: ['MongoDB', 'MySQL', 'Git & GitHub'] },
];

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="relative w-full py-24 min-h-screen flex items-center justify-center">
      <div className="max-w-[1200px] w-full px-4">
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient">
            Skill Nexus
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-magenta)] to-[var(--color-neon-amber)] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillsData.map((data, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === index ? 'bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-magenta)] text-white shadow-[0_0_20px_rgba(255,0,255,0.5)] scale-105' : 'glass text-gray-400 hover:text-white'}`}
            >
              {data.category}
            </button>
          ))}
        </div>

        {/* Skill Cards Display */}
        <div className="min-h-[300px] relative">
          <AnimatePresence mode='wait'>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {skillsData[activeTab].items.map((skill, idx) => (
                <motion.div 
                  key={skill}
                  drag
                  dragConstraints={{ left: -20, right: 20, top: -20, bottom: 20 }}
                  whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.3 }}
                  className="w-32 h-32 md:w-40 md:h-40 glass cursor-pointer flex flex-col items-center justify-center rounded-2xl group border border-white/10 hover:border-[var(--color-neon-purple)] hover:shadow-[0_0_25px_rgba(176,38,255,0.4)]"
                >
                    <div className="text-xl md:text-2xl font-bold text-center text-gray-300 group-hover:text-white group-hover:text-gradient transition-all">
                        {skill}
                    </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
