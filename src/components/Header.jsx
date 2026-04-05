import React from 'react';

const Header = () => {
  return (
    <header className="bg-castaway-dark py-6 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <span className="text-white text-3xl font-bold tracking-tight">Castaway</span>
      </div>
      <nav>
        <ul className="flex items-center gap-6 text-white text-lg">
          <li><a href="#" className="text-castaway-teal font-medium">Home</a></li>
          <li><a href="#" className="hover:text-castaway-teal transition">Episodes</a></li>
          <li><a href="#" className="hover:text-castaway-teal transition">About</a></li>
          <li><a href="#" className="hover:text-castaway-teal transition">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;