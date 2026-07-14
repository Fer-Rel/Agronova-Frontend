import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Producer } from '../types';

interface PublicProfileViewProps {
  producer: Producer;
  products: Product[];
  onAddToCart: () => void;
  onBack: () => void;
}

export default function PublicProfileView({
  producer,
  products,
  onAddToCart,
  onBack,
}: PublicProfileViewProps) {
  const [profileCategory, setProfileCategory] = useState<'Todos' | 'Tubérculos' | 'Hortalizas'>('Todos');
  const [activeModal, setActiveModal] = useState<'whatsapp' | 'call' | null>(null);

  // Filtrar productos para Finca El Manantial
  const manantialProducts = products.filter((p) => {
    const isManantial = p.producerId === 'finca_el_manantial';
    if (!isManantial) return false;

    if (profileCategory === 'Todos') return true;
    if (profileCategory === 'Tubérculos') return p.category === 'Tubérculo';
    if (profileCategory === 'Hortalizas') return p.category === 'Verdura' || p.category === 'Hierba';
    return true;
  });

  const handleContactAction = (type: 'whatsapp' | 'call') => {
    setActiveModal(type);
  };

  return (
    <div className="pt-[72px] flex flex-col min-h-screen bg-background text-on-background font-sans">
      
      {/* Botón de volver y miga de pan */}
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 pt-4">
        <button 
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-secondary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Volver al Feed de Productos
        </button>
      </div>

      {/* Lienzo de contenido principal */}
      <main className="flex-grow flex flex-col md:flex-row max-w-[1440px] mx-auto w-full px-4 md:px-8 gap-6 py-6">
        
        {/* Columna izquierda: Cabecera de identidad y catálogo */}
        <div className="w-full md:w-8/12 lg:w-9/12 flex flex-col gap-8">
          
          {/* Tarjeta de cabecera de identidad */}
          <section className="bg-surface-container-lowest rounded-2xl border border-surface-container-highest overflow-hidden flex flex-col shadow-sm">
            {/* Imagen de banner */}
            <div className="w-full h-48 md:h-64 relative bg-surface-container-low">
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: `url('${producer.bannerUrl}')` }}
              />
              {/* Avatar de perfil superpuesto */}
              <div className="absolute -bottom-10 left-4 md:left-8 w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-surface-container-lowest overflow-hidden bg-surface-container-low shadow-sm">
                <img 
                  alt="Logo del Productor" 
                  className="w-full h-full object-cover" 
                  src={producer.avatarUrl}
                />
              </div>
            </div>

            {/* Sección de información */}
            <div className="pt-12 md:pt-16 pb-6 px-4 md:px-8 flex flex-col gap-2">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-on-surface">
                    {producer.farmName}
                  </h1>
                  <div className="flex items-center text-on-surface-variant mt-1.5 gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[18px]">location_on</span>
                    <span className="text-sm font-semibold">{producer.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className="bg-surface-container-high px-2.5 py-1 rounded-lg text-primary font-bold text-xs flex items-center gap-1 shadow-sm">
                    <span className="material-symbols-outlined fill text-[14px] text-amber-500">star</span>
                    {producer.rating} ({producer.reviewsCount} res.)
                  </span>
                  {producer.isVerified && (
                    <span className="bg-tertiary-fixed px-3 py-1 rounded-lg text-primary font-bold text-xs border border-primary-fixed/20 shadow-sm">
                      Productor Verificado
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm md:text-base leading-relaxed text-on-surface-variant mt-4 max-w-3xl font-medium">
                {producer.description}
              </p>
            </div>
          </section>

          {/* Catálogo de anuncios */}
          <section className="flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-xl md:text-2xl font-extrabold text-on-surface">
                Catálogo de Productos
              </h2>
              {/* Chips de filtro */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {(['Todos', 'Tubérculos', 'Hortalizas'] as const).map((cat) => {
                  const isActive = profileCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setProfileCategory(cat)}
                      className={`px-4 py-2 rounded-full whitespace-nowrap font-sans font-bold text-xs transition-colors cursor-pointer border ${
                        isActive
                          ? 'bg-primary border-primary text-on-primary shadow-sm'
                          : 'bg-tertiary-fixed border-transparent text-primary hover:bg-tertiary-fixed-dim'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cuadrícula de catálogo */}
            {manantialProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {manantialProducts.map((p) => (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className={`bg-surface-container-lowest rounded-xl border border-surface-container-highest overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group cursor-pointer relative ${
                      !p.available ? 'opacity-70 grayscale-[0.1]' : ''
                    }`}
                  >
                    {/* Contenedor de imagen */}
                    <div className="w-full h-48 relative overflow-hidden bg-surface-container-low">
                      <img 
                        alt={p.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        src={p.imageUrl}
                      />
                      
                      {p.available ? (
                        <div className="absolute top-3 left-3 bg-tertiary-fixed border border-primary-fixed/20 text-primary font-sans font-bold text-xs px-2.5 py-1 rounded shadow-sm">
                          Disponible
                        </div>
                      ) : (
                        <div className="absolute top-3 left-3 bg-surface-variant text-on-surface-variant font-sans font-bold text-xs px-2.5 py-1 rounded shadow-sm">
                          Agotado
                        </div>
                      )}
                    </div>

                    {/* Descripción y precio */}
                    <div className="p-4 flex flex-col gap-2 flex-grow">
                      <h3 className="font-sans font-bold text-sm text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>

                      <div className="mt-auto">
                        <div className={`text-xl font-extrabold ${p.available ? 'text-primary' : 'text-on-surface-variant line-through opacity-60'}`}>
                          S/ {p.price.toFixed(2)}
                        </div>
                        
                        {p.statusText && (
                          <div className="flex items-center text-on-surface-variant gap-1 opacity-80 mt-1.5">
                            <span className="material-symbols-outlined text-[16px]">
                              {p.available ? 'local_shipping' : 'inventory_2'}
                            </span>
                            <span className="font-sans text-[11px] font-semibold">{p.statusText}</span>
                          </div>
                        )}
                      </div>

                      {p.available && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart();
                          }}
                          className="mt-3 w-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-sans font-bold text-xs py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                          Añadir a la Canasta
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-surface-container-low rounded-xl border border-surface-container-highest">
                <p className="font-sans text-sm font-semibold text-on-surface-variant">No hay productos en esta categoría.</p>
              </div>
            )}
          </section>
        </div>

        {/* Columna derecha: Tarjeta de contacto */}
        <div className="w-full md:w-4/12 lg:w-3/12 relative">
          <div className="sticky top-[96px] bg-surface-container-lowest rounded-2xl border border-surface-container-highest p-4 md:p-6 flex flex-col gap-6 shadow-sm">
            
            {/* Bloque de título */}
            <div className="hidden md:flex flex-col gap-1 border-b border-surface-container-highest pb-4">
              <h3 className="font-sans text-xs font-bold text-on-surface uppercase tracking-wider">
                Contacto Directo
              </h3>
              <p className="font-sans text-xs text-on-surface-variant font-medium">
                Responde usualmente en 1 hora.
              </p>
            </div>

            {/* Indicador de disponibilidad */}
            <div className="flex items-center gap-2 bg-primary-container/10 px-3 py-2 rounded-xl border border-primary-container/20 w-fit">
              <div className="w-3 h-3 rounded-full bg-primary-container relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75"></div>
              </div>
              <span className="font-sans text-xs font-bold text-primary">
                Disponible ahora
              </span>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col gap-3 w-full">
              {/* WhatsApp */}
              <button 
                onClick={() => handleContactAction('whatsapp')}
                className="w-full bg-primary text-on-primary font-sans font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-tertiary-container hover:shadow-md transition-all active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                Contactar por WhatsApp
              </button>

              {/* Llamada directa */}
              <button 
                onClick={() => handleContactAction('call')}
                className="w-full border border-secondary text-secondary font-sans font-bold text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-surface-container-low transition-colors active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                Llamar al Productor
              </button>
            </div>

            {/* Insignias de confianza */}
            <div className="flex flex-col gap-3 pt-4 border-t border-surface-container-highest">
              <div className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-[20px] text-primary">verified_user</span>
                <span className="font-sans text-xs font-semibold">Compra protegida por AgroNova</span>
              </div>
              <div className="flex items-center gap-3 text-on-surface-variant">
                <span className="material-symbols-outlined text-[20px] text-primary">history</span>
                <span className="font-sans text-xs font-semibold">Miembro desde {producer.memberSince}</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Pie de página */}
      <footer className="bg-surface-container-low border-t border-surface-container-highest w-full py-10 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 mt-auto">
        <div className="flex flex-col items-center md:items-start">
          <span className="font-sans text-xl font-extrabold text-secondary">AgroNova</span>
          <span className="font-sans text-xs text-on-surface-variant text-center md:text-left mt-1">
            © 2026 AgroNova Marketplace. Conectando crecimiento con estabilidad.
          </span>
        </div>
        <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80" href="#">Sobre Nosotros</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80" href="#">Términos del Productor</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80" href="#">Protección al Comprador</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80" href="#">Soporte</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline transition-all opacity-80" href="#">Política de Privacidad</a>
        </nav>
      </footer>

      {/* Modales de acción de contacto (UI de feedback) */}
      <AnimatePresence>
        {activeModal && (
          <>
            {/* Fondo (backdrop) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
              onClick={() => setActiveModal(null)}
            />
            {/* Tarjeta del modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-x-4 bottom-4 md:bottom-auto md:top-1/3 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[450px] bg-surface-container-lowest border border-surface-container-highest p-6 rounded-2xl shadow-2xl z-50 font-sans"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <span className={`material-symbols-outlined text-[28px] ${activeModal === 'whatsapp' ? 'text-emerald-600' : 'text-primary'}`}>
                    {activeModal === 'whatsapp' ? 'chat' : 'phone_forwarded'}
                  </span>
                  <h3 className="text-lg font-bold text-on-surface">
                    {activeModal === 'whatsapp' ? 'Abriendo canal de WhatsApp' : 'Iniciando llamada directa'}
                  </h3>
                </div>
                <button 
                  onClick={() => setActiveModal(null)}
                  className="p-1 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <p className="text-sm text-on-surface-variant leading-relaxed font-medium mb-5">
                {activeModal === 'whatsapp' 
                  ? `Se enviará un mensaje directo a ${producer.producerName} (${producer.farmName}) en el número ${producer.phone} para consultar acerca de sus productos disponibles.`
                  : `Estás a punto de comunicarte por teléfono con ${producer.producerName}. El número del fundo es: ${producer.phone}.`}
              </p>

              <div className="flex gap-3 justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-4 py-2 text-sm font-semibold text-outline hover:text-on-surface transition-colors rounded-lg cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => {
                    alert(activeModal === 'whatsapp' 
                      ? `Redirigiendo a WhatsApp Web con el mensaje pre-cargado para: ${producer.phone}`
                      : `Iniciando llamada telefónica hacia: ${producer.phone}`);
                    setActiveModal(null);
                  }}
                  className={`px-5 py-2 text-sm font-bold text-white rounded-lg transition-colors cursor-pointer ${
                    activeModal === 'whatsapp' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-primary hover:bg-primary-container'
                  }`}
                >
                  {activeModal === 'whatsapp' ? 'Confirmar y Abrir' : 'Llamar Ahora'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}