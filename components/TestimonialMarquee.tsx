
import React from 'react';
import { TESTIMONIALS } from '../constants';

const TestimonialMarquee: React.FC = () => {
  const list = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="bg-white/[0.02] py-8 border-y border-white/5 overflow-hidden mb-16">
      <div className="animate-marquee whitespace-nowrap flex gap-6">
        {list.map((t, index) => (
          <div 
            key={`${t.id}-${index}`} 
            className="inline-flex flex-col bg-[#111] border border-white/5 p-5 rounded-2xl min-w-[300px] shadow-xl"
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-red-500 font-bold text-sm font-heading">{t.name}</span>
              <div className="flex gap-0.5 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-300 font-medium leading-relaxed italic mb-2">"{t.message}"</p>
            <span className="text-[10px] text-neutral-600 font-bold uppercase tracking-widest">{t.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialMarquee;
