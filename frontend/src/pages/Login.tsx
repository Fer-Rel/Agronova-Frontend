import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';
import { ChevronRight, Sprout, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface LoginProps {
  onSuccess: () => void;
  onNavigateToRegister: (type: 'buyer' | 'producer') => void;
}

export const Login: React.FC<LoginProps> = ({ onSuccess, onNavigateToRegister }) => {
  // Obtenemos las nuevas funciones del contexto
  const { login, sendRecoveryCode, verifyCode } = useAuth() as any;
  
  const [email, setEmail] = useState('carlos@agronova.pe');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  
  // Estados de control de flujo
  const [isRecovering, setIsRecovering] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // --- IMPLEMENTACIÓN: Llamada con validación de hash ---
    const success = login(email, password);
    if (success) {
      onSuccess();
    } else {
      alert("Credenciales incorrectas");
    }
  };

  const handleSendRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    sendRecoveryCode(recoveryEmail);
    setIsVerifying(true);
  };

  const handleVerify = () => {
    if (verifyCode(verificationCode)) {
      alert("Código correcto. Ahora puedes cambiar tu contraseña.");
      setIsRecovering(false);
      setIsVerifying(false);
    } else {
      alert("Código incorrecto");
    }
  };

  return (
    <div id="login-container" className="min-h-[85vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl bg-white rounded-[32px] border border-slate-100 shadow-2xl overflow-hidden grid md:grid-cols-12 min-h-[600px]"
      >
        {/* Lado visual (se mantiene completo) */}
        <div className="md:col-span-5 bg-gradient-to-tr from-emerald-800 via-emerald-700 to-teal-800 p-8 text-white flex flex-col justify-between relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1),transparent)]" />
          <div className="relative z-10 flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center">
              <Sprout className="text-emerald-300" size={24} />
            </div>
            <span className="text-xl font-black tracking-tight text-white">AGRONOVA</span>
          </div>
          <div className="relative z-10 my-8">
            <h1 className="text-3xl font-black tracking-tight leading-tight mb-4 text-emerald-100">
              Conectando el campo con el comercio justo.
            </h1>
            <p className="text-emerald-100/80 text-sm leading-relaxed">
              La primera plataforma que une a productores agrícolas directamente con compradores mayoristas y restaurantes locales, eliminando intermediarios innecesarios.
            </p>
          </div>
          <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-emerald-200/60 font-medium">
            <span>© AgroNova 2026</span>
            <span>Comercio Inteligente</span>
          </div>
        </div>

        {/* Lado del Formulario (Contiene toda la lógica nueva) */}
        <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-slate-50/50">
          <div className="max-w-md mx-auto w-full">
            {!isRecovering ? (
              <>
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-slate-800 tracking-tight">¡Bienvenido!</h2>
                  <p className="text-sm text-slate-500 mt-1">Inicia sesión para disfrutar de AgroNova</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Correo Electrónico</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-1 focus:ring-emerald-500" required />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Contraseña</label>
                      <button type="button" onClick={() => setIsRecovering(true)} className="text-xs font-semibold text-emerald-600 hover:underline">¿Olvidaste tu contraseña?</button>
                    </div>
                    <div className="relative">
                      <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none" required />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition-colors">{showPassword? <EyeOff size={18} /> :<Eye size={18} />} </button>
                    </div>
                  </div>
                  <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl mt-6">Ingresar</button>
                </form>
              </>
            ) : (
              <div className="space-y-4">
                <button onClick={() => setIsRecovering(false)} className="flex items-center text-sm text-slate-500 hover:text-emerald-600 mb-4"><ArrowLeft size={16} className="mr-2" /> Volver</button>
                <h2 className="text-2xl font-black text-slate-800">Recuperar Acceso</h2>
                {!isVerifying ? (
                  <form onSubmit={handleSendRecovery} className="space-y-4">
                    <input type="email" placeholder="Tu correo electrónico" value={recoveryEmail} onChange={(e) => setRecoveryEmail(e.target.value)} className="w-full border p-3 rounded-xl" required />
                    <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl">Enviar código</button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <input type="text" placeholder="Ingresa el código" value={verificationCode} onChange={(e) => setVerificationCode(e.target.value)} className="w-full border p-3 rounded-xl" />
                    <button onClick={handleVerify} className="w-full bg-emerald-600 text-white font-bold py-3.5 rounded-xl">Validar código</button>
                  </div>
                )}
              </div>
            )}

            {!isRecovering && (
              <>
                <div className="relative my-8 text-center"><span className="absolute inset-x-0 top-1/2 border-t border-slate-200"></span><span className="relative z-10 bg-slate-50/50 px-3 text-xs text-slate-400 font-medium">¿Nuevo en AgroNova?</span></div>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => onNavigateToRegister('buyer')} className="py-3 px-4 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600">Registro Comprador</button>
                  <button type="button" onClick={() => onNavigateToRegister('producer')} className="py-3 px-4 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600">Registro Productor</button>
                </div>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
