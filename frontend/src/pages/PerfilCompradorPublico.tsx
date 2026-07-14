import React from 'react';
import { ArrowLeft, MapPin, Mail, Phone } from 'lucide-react';

interface PerfilCompradorPublicoProps {
  buyer: {
    name: string;
    avatarUrl: string;
    location: string;
    email: string;
    phone: string;
    buyerType: string;
    preferences: string[];
  };
  onBack: () => void;
}

export const PerfilCompradorPublico: React.FC<PerfilCompradorPublicoProps> = ({ buyer, onBack }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-950 transition-colors py-2"
      >
        <ArrowLeft size={16} />
        Volver
      </button>
      
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden text-center p-6 relative">
        <div className="flex justify-center mb-4">
          <div className="w-28 h-28 rounded-full border-4 border-slate-100 shadow-md overflow-hidden">
            <img src={buyer.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
          </div>
        </div>
        
        <h1 className="text-2xl font-black text-slate-800">{buyer.name}</h1>
        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-full px-3 py-1 mt-1 text-[10px] font-bold uppercase tracking-wider">
          {buyer.buyerType}
        </span>
        
        <p className="text-slate-500 flex items-center justify-center gap-1 text-sm font-semibold mt-2">
          <MapPin size={14} className="text-emerald-500" />
          {buyer.location}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500 mt-4">
          <span className="flex items-center gap-1.5">
            <Mail size={14} className="text-emerald-500" /> 
            {buyer.email}
          </span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="flex items-center gap-1.5">
            <Phone size={14} className="text-emerald-500" /> 
            {buyer.phone}
          </span>
        </div>
        
        <div className="pt-6 border-t border-slate-100 mt-6 text-left">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Preferencias de Interés</h3>
          <div className="flex flex-wrap gap-1.5">
            {buyer.preferences.map(pref => (
              <span key={pref} className="bg-slate-50 text-slate-700 border border-slate-200 rounded-xl px-2.5 py-1 text-xs font-semibold">
                {pref}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerfilCompradorPublico;
