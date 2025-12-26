// src/components/Certifications.jsx
import React from 'react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.link || '#'}
              target={cert.link ? '_blank' : undefined}
              rel={cert.link ? 'noopener noreferrer' : undefined}
              className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02] block"
              onClick={(e) => {
                if (!cert.link) e.preventDefault();
              }}
            >
              <div className="relative h-80 bg-slate-900/50 overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}${cert.image}`}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-400 mb-3 group-hover:text-blue-300 transition-colors">
                  {cert.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed">
                  {cert.description}
                </p>
                <p className="text-sm text-gray-500">
                  {cert.issuer} • {cert.date}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
