
import React from 'react';
import { PORTAL_ITEMS } from '../constants';
import PortalCard from './PortalCard';

const Portal: React.FC = () => {
  return (
    <main className="w-full max-w-7xl mx-auto bg-gray-200/20 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-4 sm:p-6 md:p-8">
      <h2 
        className="text-center text-xl sm:text-2xl font-bold text-white mb-6"
        style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
      >
        Portal Resmi SMP Muhammadiyah Al Mujahidin
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
        {PORTAL_ITEMS.map((item, index) => (
          <PortalCard key={index} item={item} />
        ))}
      </div>
    </main>
  );
};

export default Portal;
