import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-castaway-dark pt-24 pb-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex items-start justify-between border-t border-white/5 pt-20">
        
        {/* Левая часть */}
        <div className="space-y-6">
          <span className="text-white text-3xl font-bold tracking-tight">Castaway</span>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">📷</a>
            <a href="#" className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">🐦</a>
            <a href="#" className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">🔗</a>
          </div>
        </div>

        {/* Навигация */}
        <div className="flex gap-20">
          <ul className="text-white text-lg space-y-3">
            <li><a href="#" className="text-castaway-teal">Home</a></li>
            <li><a href="#" className="hover:text-castaway-teal">About</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Episodes</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Contact</a></li>
          </ul>
          <ul className="text-white text-lg space-y-3">
            <li><a href="#" className="hover:text-castaway-teal">Style Guide</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Instructions</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Changelog</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Credit</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Powered by Webflow</a></li>
            <li><a href="#" className="hover:text-castaway-teal">Licenses</a></li>
          </ul>
        </div>
        
        {/* Иконки */}
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">🎧</div>
          <div className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">🎙️</div>
          <div className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">☁️</div>
          <div className="w-10 h-10 bg-castaway-teal rounded-full flex items-center justify-center text-white">📡</div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;