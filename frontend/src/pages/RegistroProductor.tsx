import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Sprout, ArrowLeft, Check, Sparkles, ShieldCheck } from 'lucide-react';

interface RegistroProductorProps {
  onBack: () => void;
  onSuccess: (email: string) => void;
}

export const RegistroProductor: React.FC<RegistroProductorProps> = ({ onBack, onSuccess }) => {
  const [farmName, setFarmName] = useState('');
  const [producerName, setProducerName] = useState('');
  const [location, setLocation] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [hectares, setHectares] = useState('');
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegistered(true);
    setTimeout(() => {
      onSuccess(email);
    }, 1200);
  };

  return (
    <div className="max-w-xl mx-auto py-10">
      {/* Botón de retroceso */}
      <button
        id="reg-prod-back"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors mb-6"
      >
        <ArrowLeft size={16} />
        Volver a Inicio de Sesión
      </button>

      <div className="bg-white border border-slate-100 rounded-[32px] p-6 md:p-8 shadow-xl">
        {!registered ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100/50 flex items-center justify-center text-emerald-700">
                <Sprout size={20} />
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-800 tracking-tight">Registro de Agricultor / Productor</h1>
                <p className="text-[11px] text-slate-400">Publica tus lotes de cosecha, fija precios de mercado justo y evita intermediarios.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Nombre del Fundo o Finca *
                  </label>
                  <input
                    id="prod-reg-farm"
                    type="text"
                    placeholder="Ej: Finca Los Naranjos"
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Productor Responsable *
                  </label>
                  <input
                    id="prod-reg-name"
                    type="text"
                    placeholder="Ej: Pedro Quispe"
                    value={producerName}
                    onChange={(e) => setProducerName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Ubicación / Distrito / Región *
                  </label>
                  <input
                    id="prod-reg-loc"
                    type="text"
                    placeholder="Ej: Chanchamayo, Junín"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Hectáreas Cultivadas *
                  </label>
                  <input
                    id="prod-reg-hectares"
                    type="number"
                    placeholder="Ej: 5"
                    value={hectares}
                    onChange={(e) => setHectares(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Celular de Contacto *
                  </label>
                  <input
                    id="prod-reg-phone"
                    type="tel"
                    placeholder="+51 987..."
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Correo de Agricultor *
                  </label>
                  <input
                    id="prod-reg-email"
                    type="email"
                    placeholder="contacto@mi-fundo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Establecer Contraseña *
                </label>
                <input
                  id="prod-reg-pass"
                  type="password"
                  placeholder="Mínimo 8 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-4 py-2.5 text-xs outline-none"
                  required
                />
              </div>

              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4 flex gap-3 text-xs text-emerald-800">
                <ShieldCheck size={18} className="shrink-0 text-emerald-600" />
                <p>Nuestra plataforma auditará y otorgará el sello <strong>Productor Verificado</strong> para dar máxima confianza a tus ofertas.</p>
              </div>
            </div>

            <button
              id="prod-reg-submit"
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/10 active:scale-[0.99] mt-6 flex items-center justify-center gap-1.5"
            >
              <span>Completar Registro de Agricultor</span>
              <Sparkles size={14} />
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-4"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto">
              <Check size={28} className="stroke-[3]" />
            </div>
            <h2 className="text-lg font-black text-slate-800">¡Registro Exitoso!</h2>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Tu cuenta de Productor ha sido creada con éxito. Iniciando sesión de forma automática en tu Fundo de AgroNova...
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};