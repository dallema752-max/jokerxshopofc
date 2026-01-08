
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import UserForm from './components/UserForm';
import ChipList from './components/ChipList';
import TestimonialMarquee from './components/TestimonialMarquee';
import Footer from './components/Footer';
import { UserFormData } from './types';

const App: React.FC = () => {
  const [formData, setFormData] = useState<UserFormData>({
    userId: '',
    whatsapp: '',
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0a]">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        {/* Animated Testimonials Section */}
        <TestimonialMarquee />
        
        <UserForm 
          formData={formData} 
          onChange={handleFormChange} 
        />
        
        <ChipList 
          formData={formData} 
        />

        {/* Floating WhatsApp Button for support */}
        <a 
          href={`https://wa.me/6285823821034`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-2xl transition-transform hover:scale-110 active:scale-95 group"
        >
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48 2.242 2.242 3.48 5.227 3.48 8.403 0 6.557-5.332 11.889-11.888 11.889-2.003 0-3.963-.505-5.704-1.467l-6.379 1.692zm5.74-4.232c1.558.924 3.407 1.412 5.292 1.412 5.626 0 10.201-4.575 10.201-10.201s-4.575-10.201-10.201-10.201-10.201 4.575-10.201 10.201c0 2.016.574 3.98 1.659 5.647l-.999 3.647 3.75-.994zm11.234-7.55c-.247-.123-1.462-.722-1.689-.804-.227-.083-.392-.123-.557.124-.165.247-.64.804-.784.969-.144.165-.289.185-.536.062-.247-.124-1.045-.386-1.99-1.229-.735-.656-1.231-1.465-1.375-1.712-.144-.247-.015-.38.109-.503.111-.11.247-.289.371-.433.124-.144.165-.247.247-.412.082-.165.041-.309-.021-.433-.062-.124-.557-1.341-.763-1.835-.201-.484-.403-.418-.557-.425-.144-.006-.309-.007-.474-.007s-.433.062-.66.309c-.227.247-.866.846-.866 2.063 0 1.217.887 2.393.99 2.536.124.165 1.743 2.662 4.223 3.732.59.255 1.05.406 1.41.52.593.189 1.134.162 1.56.098.475-.072 1.462-.598 1.669-1.176.206-.578.206-1.073.144-1.176-.062-.103-.227-.165-.474-.289z"/>
          </svg>
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">Chat Admin</span>
        </a>
      </main>

      <Footer />
    </div>
  );
};

export default App;
