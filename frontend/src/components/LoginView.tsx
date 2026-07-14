import { useState, FormEvent } from 'react';

interface LoginViewProps {
  onLoginSuccess: (role: 'guest' | 'producer' | 'admin') => void;
}

export default function LoginView({ onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Determinar rol basado en el correo (para lógica de demostración)
    if (email.toLowerCase().includes('admin')) {
      onLoginSuccess('admin');
    } else if (email.toLowerCase().includes('buyer') || email.toLowerCase().includes('comprador')) {
      onLoginSuccess('guest');
    } else {
      onLoginSuccess('producer');
    }
  };

  // Acciones rápidas para facilitar el inicio de sesión en pruebas
  const handleQuickLogin = (role: 'guest' | 'producer' | 'admin') => {
    onLoginSuccess(role);
  };

  return (
    <div className="bg-background text-on-background font-sans text-sm antialiased h-screen w-full flex items-center justify-center relative overflow-hidden">
      
      {/* Imagen de fondo con desenfoque */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCzvKhJyG8e95k7-gLhrGoDUTGIkRNuveyroSapqyBE-86CEmwRkbf8T-QtH2fU6fnSONERxb9LboI_jxYHUHWyzuFiebbfrhCaIlkCVAmrXO4LnKDQotPpmvxaIPPCnJaigfF1Ly-U4opLaFWGCI7bU9RIW15y1z4ZwA3q6v4Nq6YM3oS4TA_hLvV04YvGpsCbhsepest8RWA55lTz1QR7iyyp8Jtw0FEBRpDYePbwZ6D2FQZjpHBIvAe5YvmPcvoJ_h-kiJ1VSNs')" 
        }}
      />
      {/* Capa de superposición ambiental */}
      <div className="absolute inset-0 z-0 bg-surface/40 backdrop-blur-sm" />

      {/* Contenedor principal */}
      <main className="relative z-10 w-full max-w-[440px] px-4 md:px-0">
        <div className="bg-surface-container-lowest rounded-2xl shadow-xl border border-surface-container-highest p-6 md:p-8 flex flex-col items-center">
          
          {/* Logotipo */}
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-[32px] text-primary fill">eco</span>
            <h1 className="font-sans text-xl md:text-2xl font-extrabold tracking-tight text-primary">
              AgroNova
            </h1>
          </div>

          <div className="w-full">
            <h2 className="font-sans text-xl md:text-2xl font-bold text-on-surface mb-1.5 text-center">
              Bienvenido de nuevo
            </h2>
            <p className="font-sans text-xs text-on-surface-variant text-center mb-6 font-medium">
              Accede a tu cuenta para continuar.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Campo de Correo */}
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-bold text-xs text-on-surface" htmlFor="email">
                  Correo Electrónico
                </label>
                <input
                  className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                  id="email"
                  placeholder="ejemplo@correo.com"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Campo de Contraseña */}
              <div className="flex flex-col gap-1.5">
                <label className="font-sans font-bold text-xs text-on-surface" htmlFor="password">
                  Contraseña
                </label>
                <div className="relative">
                  <input
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 pr-10 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    id="password"
                    placeholder="••••••••"
                    required
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors p-1"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Opciones extras */}
              <div className="flex items-center justify-between py-1">
                <label className="flex items-center gap-1.5 cursor-pointer select-none group">
                  <input
                    className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface transition-colors cursor-pointer"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span className="font-sans text-xs text-on-surface-variant font-semibold group-hover:text-on-surface transition-colors">
                    Recordarme
                  </span>
                </label>
                <a className="font-sans text-xs font-bold text-primary hover:underline transition-all" href="#">
                  ¿Olvidaste tu contraseña?
                </a>
              </div>

              {/* Botón de Enviar */}
              <button
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-sans font-bold text-sm rounded-xl py-3 px-4 flex items-center justify-center gap-1 shadow-sm hover:shadow-md transition-all active:scale-[0.98] mt-2 cursor-pointer"
                type="submit"
              >
                Iniciar Sesión
              </button>
            </form>

            {/* Divisor */}
            <div className="flex items-center gap-3 my-5">
              <div className="h-px bg-outline-variant flex-1" />
              <span className="font-sans font-bold text-[10px] text-on-surface-variant uppercase tracking-wider">o</span>
              <div className="h-px bg-outline-variant flex-1" />
            </div>

            {/* Botón de Login Social */}
            <button
              onClick={() => handleQuickLogin('producer')}
              className="w-full bg-surface-container-low hover:bg-surface-container border border-outline-variant text-on-surface font-sans font-bold text-sm rounded-xl py-2.5 px-4 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
              type="button"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continuar con Google
            </button>

            {/* Panel de acceso rápido para pruebas */}
            <div className="mt-6 p-4 rounded-xl bg-surface-container-low border border-surface-container-highest text-center">
              <p className="font-sans font-bold text-[11px] text-on-surface-variant uppercase tracking-wider mb-2">Acceso Rápido (Demo)</p>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => handleQuickLogin('guest')} 
                  className="bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary-container px-2 py-1 rounded text-[10px] font-sans font-bold border border-outline-variant shadow-sm transition-colors text-on-surface cursor-pointer"
                >
                  🌾 Comprador
                </button>
                <button 
                  onClick={() => handleQuickLogin('producer')} 
                  className="bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary-container px-2 py-1 rounded text-[10px] font-sans font-bold border border-outline-variant shadow-sm transition-colors text-on-surface cursor-pointer"
                >
                  👩‍🌾 Productor
                </button>
                <button 
                  onClick={() => handleQuickLogin('admin')} 
                  className="bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary-container px-2 py-1 rounded text-[10px] font-sans font-bold border border-outline-variant shadow-sm transition-colors text-on-surface cursor-pointer"
                >
                  🛡️ Admin
                </button>
              </div>
            </div>

            {/* Enlace de Registro */}
            <p className="font-sans text-xs text-center text-on-surface-variant mt-6 font-semibold">
              ¿No tienes una cuenta?{' '}
              <a className="font-sans font-bold text-primary hover:underline transition-all" href="#">
                Regístrate
              </a>
            </p>
          </div>
        </div>

        {/* Pie de página minimalista */}
        <div className="mt-4 text-center">
          <p className="font-sans text-[11px] font-medium text-on-surface-variant/80">
            © 2026 AgroNova. <a className="hover:text-on-surface font-bold transition-colors" href="#">Privacidad</a> · <a className="hover:text-on-surface font-bold transition-colors" href="#">Términos</a>
          </p>
        </div>
      </main>
    </div>
  );
}