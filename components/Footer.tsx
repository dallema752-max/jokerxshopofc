
import React from 'react';
import { SHOP_NAME } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-16 border-t border-yellow-600/10 relative overflow-hidden">
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="flex justify-center items-center text-3xl mb-6">
          <div className="logo-container">
            <span className="logo-joker">JOKER</span>
            <span className="logo-x text-4xl">X</span>
            <span className="logo-shop">shop</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-8 font-medium leading-relaxed">
          Platform top-up chip tercepat, termurah, dan terpercaya di Indonesia. 
          Layanan 24 jam nonstop untuk para pemenang.
        </p>
        <div className="flex justify-center flex-wrap gap-6 md:gap-10 mb-10 text-[10px] font-bold uppercase tracking-widest">
          <a href="#" className="text-neutral-500 hover:text-red-500 transition-colors">TOS</a>
          <a href="#" className="text-neutral-500 hover:text-red-500 transition-colors">Privacy Policy</a>
          <a href="#" className="text-neutral-500 hover:text-red-500 transition-colors">Contact Admin</a>
        </div>
        <div className="pt-8 border-t border-white/5">
          <p className="text-neutral-700 text-[10px] font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} {SHOP_NAME.toUpperCase()}. KING OF ROYAL DREAM.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
