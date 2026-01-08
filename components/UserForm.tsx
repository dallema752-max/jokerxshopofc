
import React from 'react';
import { UserFormData } from '../types';
import { SHOP_NAME } from '../constants';

interface UserFormProps {
  formData: UserFormData;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const UserForm: React.FC<UserFormProps> = ({ formData, onChange }) => {
  return (
    <section className="container mx-auto px-4 mb-12">
      <div className="bg-[#111] border border-white/5 p-8 rounded-[2rem] max-w-3xl mx-auto shadow-2xl relative overflow-hidden group">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center font-bold font-heading text-lg shadow-lg shadow-red-900/20">1</div>
          <h3 className="text-xl font-bold font-heading text-white">Informasi Akun</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <label htmlFor="userId" className="text-sm font-bold text-gray-400 flex items-center gap-2">
              User ID Royal Dream
              <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="userId"
              name="userId"
              value={formData.userId}
              onChange={onChange}
              placeholder="Contoh: 12345678"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-neutral-700 focus:outline-none focus:border-red-600/50 focus:ring-4 focus:ring-red-600/5 transition-all font-medium"
            />
          </div>
          <div className="space-y-3">
            <label htmlFor="whatsapp" className="text-sm font-bold text-gray-400 flex items-center gap-2">
              Nomor WhatsApp
            </label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={onChange}
              placeholder="Contoh: 0812xxxx"
              className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-neutral-700 focus:outline-none focus:border-red-600/50 focus:ring-4 focus:ring-red-600/5 transition-all font-medium"
            />
          </div>
        </div>
        
        <div className="mt-6 flex items-start gap-3 bg-red-600/5 p-4 rounded-xl border border-red-600/10">
          <svg className="w-5 h-5 text-red-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
            Mohon pastikan User ID sudah sesuai dengan ID di dalam game. Kesalahan pengisian bukan tanggung jawab <span className="text-red-500 font-bold">{SHOP_NAME}</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default UserForm;
