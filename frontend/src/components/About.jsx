import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="relative w-full py-24 min-h-screen flex items-center justify-center">
      <div className="max-w-[1200px] w-full px-4">
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-amber)] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-12 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          <div className="space-y-6 text-lg text-gray-300">
            <p>
              Hello! I'm <span className="font-bold text-white">Maraboina Tharun</span>, a passionate Full Stack MERN Developer with a problem-solving mindset and a flair for designing highly engaging, dynamic web applications.
            </p>
            <p>
              I thrive in bridging the gap between back-end data architecture and stunning front-end user interfaces. I love discovering new technologies and exploring innovative ways to bring ideas to life.
            </p>
            
            <ul className="space-y-4 pt-4">
              <li className="flex items-center space-x-3">
                <span className="text-[var(--color-neon-purple)]">⚡</span>
                <span className="font-medium text-white">Problem-Solving Mindset</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[var(--color-neon-amber)]">🤝</span>
                <span className="font-medium text-white">Collaborative Team Player</span>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-[var(--color-neon-magenta)]">🌱</span>
                <span className="font-medium text-white">High Adaptability & Quick Learner</span>
              </li>
            </ul>
          </div>

          <div className="relative h-64 md:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg border border-white/10 group">
             {/* Using API generated dev abstract img */}
             <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Code setup" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
             <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c29]/90 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
