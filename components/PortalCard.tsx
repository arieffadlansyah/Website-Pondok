
import React from 'react';
import type { PortalCardData } from '../types';

interface PortalCardProps {
  item: PortalCardData;
}

const PortalCard: React.FC<PortalCardProps> = ({ item }) => {
  return (
    <a 
      href="#" 
      className="group flex flex-col items-center justify-start text-center p-3 sm:p-4 bg-gray-100/80 rounded-xl shadow-lg hover:shadow-2xl hover:bg-white/95 transform hover:-translate-y-1.5 transition-all duration-300 ease-in-out cursor-pointer"
    >
      <div className="w-12 h-12 sm:w-16 sm:h-16 mb-2 sm:mb-3 flex items-center justify-center">
        <img src={item.iconUrl} alt={item.title} className="max-w-full max-h-full object-contain rounded-md" />
      </div>
      <div className="flex-grow flex flex-col justify-center">
        <h3 className="text-sm sm:text-base font-bold text-gray-800 leading-tight">{item.title}</h3>
        <p className="text-xs sm:text-sm text-gray-600 leading-tight">{item.subtitle1}</p>
        {item.subtitle2 && <p className="text-xs sm:text-sm text-gray-600 leading-tight">{item.subtitle2}</p>}
      </div>
    </a>
  );
};

export default PortalCard;
