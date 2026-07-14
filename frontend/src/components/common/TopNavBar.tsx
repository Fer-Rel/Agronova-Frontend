import React from 'react';
import { Sprout, Bell, Search, User, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface TopNavBarProps {
  currentView: string;
  onNavigate: (view: any) => void;
  unreadNotifications: number;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  currentView,
  onNavigate,
  unreadNotifications,
}) => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-6 py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <button
        id="nav-logo-btn"
        onClick={() => onNavigate('home')}
        className="flex items-center gap-2.5 text-left focus:outline-none hover:opacity-90 transition-opacity"
      >
        <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-lg shadow-emerald-600/10">
          <Sprout size={18} />
        </div>
        <div>
          <span className="text-sm font-black tracking-tight text-slate-800 block">AGRONOVA</span>
          <span className="text-[9px] text-slate-400 block -mt-0.5">Comercio Campo Directo</span>
        </div>
      </button>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-1">
        <button
          id="nav-link-home"
          onClick={() => onNavigate('home')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            currentView === 'home'
              ? 'bg-emerald-50 text-emerald-800'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          Lotes y Cosechas
        </button>

        {user?.role === 'admin' && (
          <button
            id="nav-link-admin"
            onClick={() => onNavigate('admin')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              currentView === 'admin'
                ? 'bg-emerald-50 text-emerald-800'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Panel Administrativo
          </button>
        )}
      </div>

      {/* Action Indicators (Bell, User profile / Login) */}
      <div className="flex items-center gap-3">
        {/* Notifications Icon with count */}
        <button
          id="nav-bell-btn"
          onClick={() => onNavigate('notificaciones')}
          className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors relative text-slate-500 hover:text-slate-800"
        >
          <Bell size={18} />
          {unreadNotifications > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center border-2 border-white animate-pulse">
              {unreadNotifications}
            </span>
          )}
        </button>

        {/* User Session Handler */}
        {user ? (
          <div className="flex items-center gap-3 border-l border-slate-100 pl-3">
            {/* Click avatar to go to private profile or public profile depending on role */}
            <button
              id="nav-avatar-btn"
              onClick={() => {
                if (user.role === 'producer') {
                  onNavigate('perfil_productor');
                } else if (user.role === 'admin') {
                  onNavigate('admin');
                } else {
                  onNavigate('perfil_comprador');
                }
              }}
              className="flex items-center gap-2 hover:opacity-95 text-left"
            >
              <div className="w-8 h-8 rounded-xl bg-slate-100 overflow-hidden border border-slate-200">
                <img src={user.avatarUrl} alt={user.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </div>
              <div className="hidden lg:block">
                <span className="text-xs font-bold text-slate-700 block">{user.name}</span>
                <span className="text-[9px] text-emerald-700 font-extrabold uppercase tracking-wider block">
                  {user.role === 'producer' ? 'Productor' : user.role === 'admin' ? 'Administrador' : 'Comprador'}
                </span>
              </div>
            </button>

            {/* Logout button */}
            <button
              id="nav-logout-btn"
              onClick={() => {
                logout();
                onNavigate('login');
              }}
              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={15} />
            </button>
          </div>
        ) : (
          <button
            id="nav-login-btn"
            onClick={() => onNavigate('login')}
            className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs px-4.5 py-2.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1.5"
          >
            <User size={13} />
            Ingresar
          </button>
        )}
      </div>
    </nav>
  );
};
export default TopNavBar;
