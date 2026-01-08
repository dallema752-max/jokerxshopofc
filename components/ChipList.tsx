
import React from 'react';
import { CHIP_PACKAGES, WHATSAPP_NUMBER, SHOP_NAME } from '../constants';
import { UserFormData } from '../types';

interface ChipListProps {
  formData: UserFormData;
}

const ChipList: React.FC<ChipListProps> = ({ formData }) => {
  const handlePurchase = (packageName: string) => {
    if (!formData.userId) {
      alert("Silakan masukkan User ID Royal Dream terlebih dahulu!");
      const el = document.getElementById('userId');
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el?.focus();
      return;
    }
    
    const message = `Halo Admin ${SHOP_NAME}, saya ingin membeli Chip Royal Dream dengan jumlah: ${packageName}`;
    const fullMessage = `${message}\n\nUser ID: ${formData.userId}\nWhatsApp: ${formData.whatsapp || '-'}`;

    const encodedMessage = encodeURIComponent(fullMessage);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="container mx-auto px-4 pb-24">
      <div className="flex items-center gap-4 mb-10 max-w-6xl mx-auto">
        <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center font-bold font-heading text-lg shadow-lg shadow-red-900/20">2</div>
        <h3 className="text-xl font-bold font-heading text-white uppercase tracking-tight">Pilih Nominal Chip</h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6 max-w-6xl mx-auto">
        {CHIP_PACKAGES.map((pkg) => (
          <div 
            key={pkg.id} 
            className="group bg-[#0d0d0d] border border-white/5 rounded-[2rem] p-5 transition-all duration-500 hover:border-red-600/30 hover:-translate-y-2 flex flex-col items-center text-center relative overflow-hidden red-glow"
          >
            {/* Promo Tag */}
            <div className="absolute top-0 right-0 bg-yellow-500 text-black text-[10px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-tighter shadow-md z-20">
              {pkg.discount ? `${pkg.discount} OFF` : 'PROMO'}
            </div>

            {/* Tumpukan Koin Emas Kecil */}
            <div className="w-24 h-20 relative mb-5 group-hover:scale-110 transition-transform duration-500 drop-shadow-[0_8px_15px_rgba(251,191,36,0.3)]">
              <svg viewBox="0 0 100 80" className="w-full h-full">
                <defs>
                  <linearGradient id={`goldGrad-${pkg.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#fbbf24', stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: '#f59e0b', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#b45309', stopOpacity: 1 }} />
                  </linearGradient>
                  <radialGradient id={`shine-${pkg.id}`} cx="30%" cy="30%" r="50%">
                    <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0.8 }} />
                    <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0 }} />
                  </radialGradient>
                </defs>

                {/* Stacks behind */}
                {/* Stack Left-Back */}
                <g transform="translate(20, 45)">
                   <ellipse cx="0" cy="5" rx="14" ry="6" fill="#78350f" />
                   <ellipse cx="0" cy="2" rx="14" ry="6" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="-1" rx="14" ry="6" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                </g>
                
                {/* Stack Right-Back */}
                <g transform="translate(80, 40)">
                   <ellipse cx="0" cy="5" rx="14" ry="6" fill="#78350f" />
                   <ellipse cx="0" cy="2" rx="14" ry="6" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="-1" rx="14" ry="6" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                </g>

                {/* Main Piles */}
                {/* Pile Left */}
                <g transform="translate(35, 55)">
                   <ellipse cx="0" cy="8" rx="18" ry="8" fill="#78350f" />
                   <ellipse cx="0" cy="5" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="2" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="-1" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="1" />
                   <path d="M-5 -4 L0 -1 L5 -4 L0 -7 Z" fill="#78350f" opacity="0.4" />
                </g>

                {/* Pile Right - Taller */}
                <g transform="translate(65, 50)">
                   <ellipse cx="0" cy="11" rx="18" ry="8" fill="#78350f" />
                   <ellipse cx="0" cy="8" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="5" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="2" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                   <ellipse cx="0" cy="-1" rx="18" ry="8" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="1" />
                   <path d="M-5 -4 L0 -1 L5 -4 L0 -7 Z" fill="#78350f" opacity="0.4" />
                </g>

                {/* Scattered Coins in front */}
                <g transform="translate(50, 68) rotate(10)">
                   <ellipse cx="0" cy="0" rx="12" ry="5" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                </g>
                <g transform="translate(30, 65) rotate(-15)">
                   <ellipse cx="0" cy="0" rx="12" ry="5" fill={`url(#goldGrad-${pkg.id})`} stroke="#78350f" strokeWidth="0.5" />
                </g>

                {/* Overlying Shine */}
                <ellipse cx="50" cy="40" rx="40" ry="25" fill={`url(#shine-${pkg.id})`} opacity="0.2" pointerEvents="none" />
              </svg>
            </div>

            <h4 className="text-lg md:text-xl font-black text-white mb-2 font-heading tracking-tight leading-tight uppercase group-hover:text-red-500 transition-colors">
              {pkg.amount}
            </h4>
            
            <div className="flex flex-col mb-6 gap-0.5">
              <span className="text-neutral-600 line-through text-[10px] font-bold">IDR {pkg.priceNormal}</span>
              <span className="text-yellow-500 font-black text-lg md:text-xl font-heading">IDR {pkg.pricePromo}</span>
            </div>

            <button
              onClick={() => handlePurchase(pkg.amount)}
              className="mt-auto w-full bg-red-600 hover:bg-red-700 active:scale-95 text-white font-black py-3.5 rounded-xl transition-all font-heading text-[10px] tracking-widest uppercase shadow-lg shadow-red-600/10"
            >
              BELI SEKARANG
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ChipList;
