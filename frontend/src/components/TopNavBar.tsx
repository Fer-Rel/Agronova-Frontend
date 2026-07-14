import { useState } from 'react';

interface TopNavBarProps {
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onNavigate: (view: 'feed' | 'public_profile' | 'private_profile' | 'admin' | 'login') => void;
  currentView: string;
  userRole: 'guest' | 'producer' | 'admin';
  likedCount: number;
}

export default function TopNavBar({
  cartCount,
  searchQuery,
  setSearchQuery,
  onNavigate,
  currentView,
  userRole,
  likedCount,
}: TopNavBarProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full h-[72px] z-50 flex items-center justify-between px-4 md:px-8 bg-surface-container-lowest border-b border-surface-container-highest shadow-sm">
      {/* Logo de la marca */}
      <div 
        className="flex items-center gap-2 cursor-pointer select-none"
        onClick={() => onNavigate('feed')}
      >
        <span className="material-symbols-outlined text-[32px] text-primary fill">eco</span>
        <span className="font-sans text-xl md:text-2xl font-extrabold tracking-tight text-primary">
          AgroNova
        </span>
      </div>

      {/* Barra de búsqueda */}
      <div className="flex-1 mx-4 max-w-md">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border border-outline-variant rounded-full py-2 pl-10 pr-4 font-sans text-sm text-on-surface placeholder-on-surface-variant/75 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-150"
            placeholder="Buscar productos orgánicos..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            type="text"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary p-0.5 rounded-full"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Iconos de acción */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Notificaciones */}
        <button className="p-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-full transition-colors active:scale-95 duration-200 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
        </button>

        {/* Favoritos */}
        <button 
          onClick={() => onNavigate('feed')}
          className="p-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-full transition-colors active:scale-95 duration-200 relative"
          title="Ver favoritos"
        >
          <span className="material-symbols-outlined">favorite</span>
          {likedCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-error text-white font-sans font-bold text-[10px] w-4 h-4 flex items-center justify-center rounded-full animate-pulse">
              {likedCount}
            </span>
          )}
        </button>

        {/* Carrito de compras */}
        <button className="p-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-full transition-colors active:scale-95 duration-200 relative">
          <span className="material-symbols-outlined">shopping_basket</span>
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-primary text-on-primary font-sans font-bold text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          )}
        </button>

        {/* Divisor */}
        <div className="h-6 w-px bg-surface-container-highest mx-1 hidden sm:block" />

        {/* Menú desplegable de perfil */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant hover:border-primary active:scale-95 transition-all focus:outline-none"
            aria-label="Menú de usuario"
          >
            <img
              alt="Foto de perfil del usuario"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbXBfJFYilPqES-H0HTR7FuiOOqK_C0hsPZqdM1CjWJ1c5-gmoletUWZ0anPyOONgIUEyuKKMClbkzFuCujKtVZmpTqhPE7PZEw_CY5QUWNYsF1TGVz0MzW69WeeqaEqRROpqF2Stz-ncJ3yfTAqEQOaP_F8uelwUYzUvx5-qG6syp-hfWIF8G0HUpia3hwWmdQqMMmz6WStwe419gBG4fZKOO7YgKDNuOI8ByMkY8LNFKeLFEy_PCj1lW9Fw23k7p66BRn4J93-I"
            />
          </button>

          {showProfileMenu && (
            <>
              {/* Fondo (overlay) para cerrar el menú */}
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowProfileMenu(false)}
              />
              <div className="absolute right-0 mt-2 w-64 bg-surface-container-lowest rounded-xl shadow-xl border border-surface-container-highest py-2 z-50 font-sans">
                <div className="px-4 py-3 border-b border-surface-container-highest">
                  <p className="text-sm font-bold text-on-surface">Carlos Mendoza</p>
                  <p className="text-xs text-on-surface-variant truncate">productor@agronova.com</p>
                  <span className="mt-1.5 inline-block text-[10px] bg-primary-fixed text-on-primary-fixed font-bold px-2 py-0.5 rounded-full capitalize">
                    Rol: {userRole === 'admin' ? 'Administrador' : userRole === 'producer' ? 'Productor' : 'Comprador (Demo)'}
                  </span>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => {
                      onNavigate('feed');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-primary flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">store</span>
                    Feed de Anuncios
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('public_profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-primary flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">account_box</span>
                    Perfil Público (Demo)
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('private_profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-primary flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">settings_accessibility</span>
                    Mi Perfil (Privado)
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('admin');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-on-surface-variant hover:bg-surface-container-low hover:text-primary flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">dashboard</span>
                    Panel de Administración
                  </button>
                </div>
                <div className="border-t border-surface-container-highest pt-1 mt-1">
                  <button
                    onClick={() => {
                      onNavigate('login');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error-container/20 flex items-center gap-2 font-semibold"
                  >
                    <span className="material-symbols-outlined text-[18px] text-error">logout</span>
                    Cerrar Sesión / Log out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}