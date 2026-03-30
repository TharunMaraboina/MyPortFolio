import React, { useState } from 'react';
import { HiX } from 'react-icons/hi';

const certificates = [
  {
    title: "JavaScript Bootcamp",
    image: "/livecource certificate.jpg"
  },
  {
    title: "Generative AI Certificate",
    image: "/Generative AI.png"
  },
  {
    title: "Packet Switching Networks",
    image: "/Paket Switiching Networks .png"
  },
  {
    title: "DSA Certification",
    image: "/dsa.png"
  }
];

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="relative w-full py-24">
      <div className="max-w-[1200px] w-full px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold font-[Outfit] text-gradient inline-block">
            Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--color-neon-purple)] to-[var(--color-neon-amber)] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* CSS Grid Layout for Certificates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div 
              key={index} 
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group hover:scale-[1.02] transition-transform duration-300"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="h-48 md:h-56 bg-white/5 border-b border-white/10 flex items-center justify-center p-4">
                 {/* Provide fallback alt text if images aren't found locally yet */}
                 <img 
                   src={cert.image} 
                   alt={cert.title} 
                   className="max-h-full max-w-full object-contain drop-shadow-lg"
                   onError={(e) => {
                       // Temporary UI fallback for missing images in local public dir
                       e.target.style.display = 'none';
                       e.target.parentNode.innerHTML += `<span class="text-gray-500 font-medium">Image Placeholder</span>`;
                   }}
                 />
              </div>
              <div className="p-4 text-center">
                <h3 className="text-white font-medium text-lg font-[Outfit] group-hover:text-[var(--color-neon-amber)] transition-colors">
                  {cert.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Overlay Modal */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          {/* Modal Content container */}
          <div 
            className="relative max-w-4xl w-full flex justify-center"
            onClick={(e) => e.stopPropagation()} // Prevent clicking the image from closing
          >
            <button 
              className="absolute -top-12 right-0 text-gray-400 hover:text-white transition-colors p-2"
              onClick={() => setSelectedCert(null)}
            >
              <HiX size={32} />
            </button>
            <img 
              src={selectedCert.image} 
              alt={selectedCert.title} 
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)]" 
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
