import React from 'react';
import { motion } from 'framer-motion';

const timelineData = [
  {
    year: '2023 - Present',
    title: 'B.Tech CSE',
    institution: 'Lovely Professional University (LPU)',
    description: 'Focusing on advanced algorithms, web development paradigms, and Artificial Intelligence.',
    color: 'var(--color-neon-purple)'
  },
  {
    year: '2021 - 2023',
    title: 'Intermediate (12th)',
    institution: 'Junior College',
    description: 'Secured 96.6% focusing on Mathematics, Physics, and Chemistry.',
    color: 'var(--color-neon-magenta)'
  },
  {
    year: '2020 - 2021',
    title: 'High School (10th)',
    institution: 'High School',
    description: 'Secured 98% with an inclination towards Computer Science basics.',
    color: 'var(--color-neon-amber)'
  }
];

const achievements = [
  "150+ LeetCode problems solved.",
  "Top 10 Finalist in National Hackathon 2024.",
  "Data Structures & Algorithms Certification.",
  "JavaScript & Modern Web Bootcamp Graduate.",
  "Generative AI Certification."
];

const Education = () => {
  return (
    <section id="education" className="relative w-full py-24 min-h-screen">
      <div className="max-w-[1200px] w-full px-4 mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Education Timeline */}
        <div>
            <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mb-12"
            >
            <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient inline-block">
                Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-amber)] mt-4 rounded-full"></div>
            </motion.div>

            <div className="relative border-l-2 border-white/20 pl-8 space-y-12 ml-4">
                {timelineData.map((item, index) => (
                    <motion.div 
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className="relative group block"
                    >
                        {/* Timeline dot */}
                        <div 
                            className="absolute -left-[41px] top-1.5 w-5 h-5 rounded-full border-4 border-[var(--color-bg-dark)] shadow-[0_0_15px_rgba(255,255,255,0.8)] transition-all duration-300 group-hover:scale-125"
                            style={{ backgroundColor: item.color }}
                        ></div>
                        
                        <div className="glass-card p-6 rounded-2xl hover:border-white/20 transition-all shadow-lg transform group-hover:-translate-y-1">
                            <span className="text-sm font-bold tracking-wider uppercase mb-2 block" style={{ color: item.color }}>
                                {item.year}
                            </span>
                            <h3 className="text-2xl font-bold text-white mb-1 font-[Outfit]">
                                {item.title}
                            </h3>
                            <h4 className="text-lg text-gray-400 mb-4">
                                {item.institution}
                            </h4>
                            <p className="text-gray-300 leading-relaxed text-sm">
                                {item.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Achievements Section */}
        <div>
             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mb-12 lg:text-right flex flex-col items-start lg:items-end"
            >
                <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient">
                    Achievements
                </h2>
                <div className="w-48 h-1 bg-gradient-to-l from-[var(--color-neon-magenta)] to-[var(--color-neon-amber)] mt-4 rounded-full"></div>
            </motion.div>

            <div className="space-y-6">
                {achievements.map((acc, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                        className="glass p-6 rounded-xl flex items-center space-x-4 border border-white/5 hover:border-[var(--color-neon-magenta)] hover:shadow-[0_0_20px_rgba(255,0,255,0.3)] transition-all duration-300 group"
                    >
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/5 group-hover:bg-gradient-to-tr from-[var(--color-neon-purple)] to-[var(--color-neon-amber)] transition-colors">
                           <span className="text-xl">🏆</span>
                        </div>
                        <p className="text-gray-300 font-medium md:text-lg group-hover:text-white transition-colors">
                            {acc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>

      </div>
    </section>
  );
};

export default Education;
