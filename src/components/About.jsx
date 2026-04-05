import React from 'react';

const About = () => {
  return (
    <section className="bg-dark py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        
        {/* Текстовая часть */}
        <div className="flex-1 order-2 md:order-1">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-6">
            <span className="text-white text-2xl">→</span>
          </div>
          <span className="text-accent font-bold uppercase tracking-widest text-sm block mb-2">
            Meet your host
          </span>
          <h2 className="text-white text-6xl md:text-7xl font-bold mb-8">
            Jacob Paulaner
          </h2>
          <div className="text-gray-400 text-xl space-y-6 max-w-md">
            <p>Jacob has a background in audio engineering, and has been podcasting since the early days.</p>
            <p>He’s here to help you level up your game by sharing everything he’s learned along the way.</p>
          </div>
        </div>

        {/* Фотография */}
        <div className="flex-1 order-1 md:order-2 relative">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600" 
            alt="Jacob" 
            className="rounded-3xl w-full object-cover grayscale"
          />
        </div>
      </div>
    </section>
  );
};

export default About;