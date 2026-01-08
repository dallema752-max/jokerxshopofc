
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-black/95 backdrop-blur-xl border-b border-yellow-600/10 py-3">
      <div className="container mx-auto px-4 flex justify-center items-center">
        <div className="logo-container text-3xl md:text-4xl">
          <span className="logo-joker">JOKER</span>
          <span className="logo-x text-4xl md:text-5xl">X</span>
          <span className="logo-shop">shop</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
