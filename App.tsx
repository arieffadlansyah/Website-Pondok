
import React from 'react';
import Header from './components/Header';
import Portal from './components/Portal';
import SocialLinks from './components/SocialLinks';

const App: React.FC = () => {
  return (
    <div 
      className="relative min-h-screen bg-cover bg-center overflow-hidden" 
      style={{ backgroundImage: "url('https://picsum.photos/seed/school-building/1920/1080')" }}
    >
      <div className="absolute inset-0 bg-teal-900/50 backdrop-blur-sm"></div>
      
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-green-400/10 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-cyan-400/10 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen w-full p-4 sm:p-6 md:p-8 space-y-6">
        <Header />
        <Portal />
        <SocialLinks />
      </div>
    </div>
  );
};

export default App;
