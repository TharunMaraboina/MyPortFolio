import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full py-8 glass mt-12 border-t border-white/10">
            <div className="max-w-[1440px] mx-auto px-6 text-center text-gray-400 font-medium">
                <p>&copy; {new Date().getFullYear()} Maraboina Tharun. Crafted with <span className="text-[var(--color-neon-magenta)] pulse">♥</span> using React and Next-Gen Graphics.</p>
            </div>
        </footer>
    );
};

export default Footer;
