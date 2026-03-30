import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiLoader, FiCheckCircle } from 'react-icons/fi';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle, loading, success, error

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.target.blur();
        e.preventDefault();
        setStatus('loading');

        try {
            // Note: Update to proper backend URL when deploying.
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const response = await fetch(`${apiUrl}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch (error) {
            console.error('Submit error', error);
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <section id="contact" className="relative w-full py-24 min-h-screen flex items-center">
            <div className="max-w-[1200px] w-full px-4 mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient">
                        Let's Connect
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-amber)] to-[var(--color-neon-purple)] mx-auto mt-4 rounded-full"></div>
                    <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
                        Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new opportunities.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                    {/* Contact Information */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-2 space-y-8 glass-card p-10 rounded-3xl"
                    >
                        <h3 className="text-2xl font-bold text-white mb-6 font-[Outfit]">Contact Info</h3>
                        
                        <div className="flex items-center space-x-6 group">
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-magenta)] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,0,255,0.2)]">
                                <FaEnvelope size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 font-medium tracking-wider uppercase mb-1">Email</p>
                                <a href="mailto:tharunmaraboina1@gmail.com" className="text-lg text-white font-medium hover:text-[var(--color-neon-magenta)] transition-colors">
                                    tharunmaraboina1@gmail.com
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6 group">
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-amber)] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(255,153,0,0.2)]">
                                <FaPhone size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 font-medium tracking-wider uppercase mb-1">Phone</p>
                                <a href="tel:+916300785108" className="text-lg text-white font-medium hover:text-[var(--color-neon-amber)] transition-colors">
                                    +91 6300785108
                                </a>
                            </div>
                        </div>

                        <div className="flex items-center space-x-6 group">
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center text-[var(--color-neon-purple)] group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(176,38,255,0.2)]">
                                <FaMapMarkerAlt size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 font-medium tracking-wider uppercase mb-1">Location</p>
                                <p className="text-lg text-white font-medium">
                                    LPU, Punjab, India
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-3"
                    >
                        <form onSubmit={handleSubmit} className="glass-card p-10 rounded-3xl space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium tracking-wide text-gray-300">Your Name</label>
                                    <input 
                                        type="text" 
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[var(--color-neon-purple)] text-white placeholder-gray-500 transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium tracking-wide text-gray-300">Your Email</label>
                                    <input 
                                        type="email" 
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[var(--color-neon-magenta)] text-white placeholder-gray-500 transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-sm font-medium tracking-wide text-gray-300">Message</label>
                                <textarea 
                                    name="message"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[var(--color-neon-amber)] text-white placeholder-gray-500 transition-colors resize-none"
                                    placeholder="Write your message here..."
                                ></textarea>
                            </div>

                            <button 
                                type="submit" 
                                disabled={status === 'loading' || status === 'success'}
                                className={`w-full py-4 rounded-xl font-bold tracking-wider uppercase flex justify-center items-center space-x-3 transition-all duration-300 ${
                                    status === 'success' 
                                        ? 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.5)]' 
                                        : 'bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-magenta)] hover:shadow-[0_0_30px_rgba(255,0,255,0.4)] text-white'
                                }`}
                            >
                                {status === 'idle' && <><FiSend size={20} /><span>Send Message</span></>}
                                {status === 'loading' && <><FiLoader size={20} className="animate-spin" /><span>Sending...</span></>}
                                {status === 'success' && <><FiCheckCircle size={20} /><span>Sent Successfully!</span></>}
                                {status === 'error' && <span>Failed to send. Try again.</span>}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
