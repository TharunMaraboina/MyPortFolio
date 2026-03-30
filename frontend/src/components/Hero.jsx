import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiDownloadCloud, FiArrowRight } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const Hero = () => {
    const particlesInit = useCallback(async engine => {
        // await loadFull(engine);
    }, []);

    return (
        <section id="home" className="relative w-full min-h-screen flex items-center justify-between pt-20">
            {/* Particles Background */}
            <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
                <Particles
                    id="tsparticles"
                    init={particlesInit}
                    options={{
                        particles: {
                            number: { value: 40, density: { enable: true, value_area: 800 } },
                            color: { value: ["#b026ff", "#ff00ff", "#ff9900"] },
                            links: { enable: true, color: "#ffffff", opacity: 0.1, distance: 150 },
                            move: { enable: true, speed: 1 },
                            size: { value: 3, random: true },
                            opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } }
                        },
                        interactivity: {
                            events: { onHover: { enable: true, mode: "grab" } },
                            modes: { grab: { distance: 140, links: { opacity: 0.5 } } }
                        }
                    }}
                />
            </div>

            <div className="w-full flex flex-col lg:flex-row items-center justify-between z-10 gap-16 px-4">
                
                {/* Text Content */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 flex flex-col items-start space-y-6"
                >
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass px-4 py-2 rounded-full inline-flex items-center space-x-2"
                    >
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-sm font-medium tracking-wide">Available for new opportunities</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                        Hi, I'm <br />
                        <span className="text-gradient">Maraboina Tharun</span>
                    </h1>
                    
                    <h2 className="text-2xl md:text-3xl text-gray-300 font-[Outfit]">
                        Full Stack Developer
                    </h2>

                    <p className="text-gray-400 max-w-lg text-lg leading-relaxed">
                        Building scalable and user-focused web applications. Passionate about transforming ideas into visually stunning, high-performance digital reality.
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <a href="#projects" className="group relative px-8 py-4 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-magenta)] rounded-xl font-bold text-white overflow-hidden shadow-[0_0_20px_rgba(176,38,255,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(255,0,255,0.6)] flex items-center gap-2">
                            <span>View Projects</span>
                            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        
                        <a href="#" className="glass px-8 py-4 rounded-xl font-bold text-white transition-all hover:bg-white/10 flex items-center gap-2">
                            <span>Resume</span>
                            <FiDownloadCloud />
                        </a>
                    </div>

                    <div className="flex gap-6 pt-8">
                        <SocialIcon href="https://github.com/TharunMaraboina" Icon={FaGithub} />
                        <SocialIcon href="https://linkedin.com/in/TharunMaraboina" Icon={FaLinkedin} />
                        <SocialIcon href="mailto:tharunmaraboina1@gmail.com" Icon={FaEnvelope} />
                    </div>
                </motion.div>

                {/* Profile Image with 3D Float */}
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="flex-1 flex justify-center lg:justify-end"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96">
                        {/* Glow Behind */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-neon-purple)] to-[var(--color-neon-amber)] rounded-full blur-[80px] opacity-40 animate-pulse"></div>
                        
                        <motion.div 
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="relative w-full h-full glass-card rounded-3xl overflow-hidden border-2 border-white/10 flex items-center justify-center p-2"
                        >
                            <img 
                                src="https://ui-avatars.com/api/?name=Maraboina+Tharun&background=random&size=512&font-size=0.33" 
                                alt="Maraboina Tharun" 
                                className="w-full h-full object-cover rounded-2xl"
                            />
                        </motion.div>

                        {/* Floating elements */}
                        <motion.div animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="absolute -top-10 -right-10 glass-card p-4 rounded-2xl">
                            <span className="text-4xl">⚛️</span>
                        </motion.div>
                        <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }} className="absolute -bottom-10 -left-10 glass-card p-4 rounded-2xl">
                            <span className="text-4xl">💻</span>
                        </motion.div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

const SocialIcon = ({ href, Icon }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white hover:-translate-y-1 transition-all duration-300 hover:scale-110">
        <Icon size={28} />
    </a>
)

export default Hero;
