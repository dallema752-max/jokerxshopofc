
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-10 pb-16 px-4 text-center">
      {/* Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/15 rounded-full blur-[120px]"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        {/* Main Logo Display */}
        <div className="mb-10 scale-125 md:scale-[1.8] py-8">
           <div className="logo-container text-5xl md:text-6xl select-none">
              <span className="logo-joker">JOKER</span>
              <span className="logo-x text-6xl md:text-7xl">X</span>
              <span className="logo-shop">shop</span>
           </div>
        </div>

        <h2 className="text-xl md:text-3xl font-extrabold font-heading text-yellow-500 mb-3 tracking-tight uppercase">
          TERIMA JUAL/BONGKAR CHIP ROYAL DREAM
        </h2>
        
        <div className="text-3xl md:text-5xl font-black font-heading text-red-600 mb-8 uppercase italic tracking-tighter drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]">
          BUKA 24 JAM
        </div>

        <div className="flex items-center gap-3 bg-white/5 border border-green-500/40 px-8 py-4 rounded-2xl shadow-2xl backdrop-blur-md">
          <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.5)]">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className="text-sm md:text-xl font-bold text-white tracking-wide">
            Dijamin aman dan terpercaya
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
