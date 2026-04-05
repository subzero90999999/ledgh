import React from 'react';

const Hero = () => {
  return (
    <section className="bg-castaway-dark py-20 px-4 md:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
        
        {/* Фотография */}
        <div className="flex-1 order-2 md:order-1 relative">
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600" 
            alt="Jacob" 
            className="rounded-3xl w-full object-cover grayscale"
          />
        </div>

        {/* Текстовая часть */}
        <div className="flex-1 order-1 md:order-2">
          <div className="w-12 h-12 bg-castaway-accent/10 text-castaway-teal rounded-full flex items-center justify-center mb-6">
            <span className="text-2xl">→</span>
          </div>
          <span className="text-castaway-teal font-bold uppercase tracking-widest text-sm block mb-2">
            Meet your host
          </span>
          <h2 className="text-white text-6xl md:text-7xl font-bold mb-8 relative">
            Take your podcast to the <span className="relative inline-block">next level <span className="absolute -bottom-3 left-0 w-full h-1 bg-castaway-teal rounded-full"></span></span>
          </h2>
          <div className="flex flex-col gap-3 max-w-sm mt-12">
            <span className="text-gray-400 text-lg">Listen on</span>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-castaway-teal rounded-full flex items-center justify-center text-white text-2xl">🎧</div>
              <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl">🎙️</div>
              <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl">☁️</div>
              <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-white text-2xl">📡</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;