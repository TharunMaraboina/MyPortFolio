import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'Travel-Mate',
    description: 'A full-stack travel planner offering itinerary management, live chat functionality, tasks tracking, and expense breakdown.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Textbook Assessment',
    description: 'An interactive resource rating platform allowing users to find, rate, and review educational materials seamlessly.',
    tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Movies Bot',
    description: 'A high-performance modern movie application with REST API integration designed for seamless search and discovery.',
    tech: ['React', 'REST API', 'Tailwind'],
    github: '#',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const Projects = () => {
  return (
    <section id="projects" className="relative w-full py-24 min-h-screen">
      <div className="max-w-[1200px] w-full px-4 mx-auto">
        
        <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-magenta)] mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col group border-2 border-transparent hover:border-white/10"
            >
              {/* Image Container with Title Overlay */}
              <div className="relative h-56 overflow-hidden">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-dark)] to-transparent opacity-90"></div>
                <h3 className="absolute bottom-4 left-6 text-2xl font-bold text-white z-10 font-[Outfit]">
                    {project.title}
                </h3>
              </div>

              {/* Content Box */}
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-semibold px-3 py-1 glass rounded-full text-[var(--color-neon-amber)]">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer Links */}
                <div className="flex justify-between items-center pt-4 border-t border-white/10">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-[var(--color-neon-purple)] transition-colors">
                    <FiGithub size={20} /> <span className="text-sm font-medium">Code</span>
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-[var(--color-neon-magenta)] transition-colors">
                    <FiExternalLink size={20} /> <span className="text-sm font-medium">Live Demo</span>
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
