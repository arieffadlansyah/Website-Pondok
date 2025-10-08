
import React from 'react';
import { HEADER_LOGOS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="w-full max-w-7xl mx-auto text-center text-white" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.4)' }}>
      <div className="flex justify-center items-center space-x-4 md:space-x-8 mb-4">
        {HEADER_LOGOS.map((logo, index) => (
          <img 
            key={index} 
            src={logo} 
            alt={`Logo ${index + 1}`} 
            className="h-10 w-10 md:h-12 md:w-12 object-contain bg-white/20 rounded-full p-1"
          />
        ))}
      </div>
      <h2 className="text-lg sm:text-xl md:text-2xl font-semibold tracking-wider">SMP MUHAMMADIYAH | MBS</h2>
      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-red-100">
        Al Mujahidin 
        <span className="font-script text-3xl sm:text-4xl md:text-5xl text-cyan-200 italic ml-2">Gunungkidul</span>
      </h1>
      <p className="text-sm md:text-base font-medium tracking-widest mt-1">FULLDAY & BOARDING SCHOOL</p>
    </header>
  );
};

export default Header;
