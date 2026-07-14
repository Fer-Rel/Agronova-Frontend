import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Producer } from '../types';

interface PrivateProfileViewProps {
  producer: Producer;
  onUpdateProducer: (updated: Partial<Producer>) => void;
  onNavigate: (view: 'feed' | 'public_profile' | 'private_profile' | 'admin' | 'login') => void;
}

export default function PrivateProfileView({
  producer,
  onUpdateProducer,
  onNavigate,
}: PrivateProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  
  // Estado temporal para el formulario
  const [farmName, setFarmName] = useState(producer.farmName);
  const [producerName, setProducerName] = useState(producer.producerName);
  const [phone, setPhone] = useState(producer.phone);
  const [location, setLocation] = useState(producer.location);
  const [description, setDescription] = useState(producer.description);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateProducer({
      farmName,
      producerName,
      phone,
      location,
      description,
    });
    setIsEditing(false);
  };

  const togglePhoneVisibility = () => {
    onUpdateProducer({ showPhone: !producer.showPhone });
  };

  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col font-sans">
      
      {/* Barra de navegación superior */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-8 h-[72px] bg-surface-container-lowest border-b border-surface-container-highest shadow-sm">
        <div 
          className="flex items-center gap-2 cursor-pointer select-none"
          onClick={() => onNavigate('feed')}
        >
          <span className="font-sans text-xl md:text-2xl font-bold text-primary">AgroNova</span>
        </div>
        
        <div className="flex items-center gap-6">
          {/* Sub navegación */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <button 
              onClick={() => onNavigate('feed')}
              className="text-on-surface-variant font-medium hover:bg-surface-container-low transition-colors px-3 py-1.5 rounded cursor-pointer"
            >
              Inicio
            </button>
            <button 
              onClick={() => onNavigate('private_profile')}
              className="text-primary font-bold border-b-2 border-primary pb-1 px-3 py-1 cursor-pointer"
            >
              Perfil
            </button>
            <button 
              onClick={() => onNavigate('admin')}
              className="text-on-surface-variant font-medium hover:bg-surface-container-low transition-colors px-3 py-1.5 rounded cursor-pointer"
            >
              Ventas
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-primary cursor-pointer relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full" />
            </button>
            <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-primary cursor-pointer">
              <span className="material-symbols-outlined">favorite</span>
            </button>
            <button className="p-2 hover:bg-surface-container-low rounded-full transition-colors text-primary cursor-pointer">
              <span className="material-symbols-outlined">shopping_basket</span>
            </button>
            <img 
              alt="Foto de perfil del productor" 
              className="w-10 h-10 rounded-full object-cover ml-2 border border-outline-variant cursor-pointer" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ4IkNGChFmhgVv2lBg4fOb1otJzKiLpzFqeaKKCi9bsU2EcPAmKhCGorhU6zHFzUVJ6m7gcNhE3Kkqt8auH2C0GFIQMOdU4sZjgkSS0Wz_2QTLkTfxM1-Ng2JA11IakScTYJbOgdyHoAOlOtLoxvJo9fyIkLQkbpLsNAyoEpqrRRNvVMzsiO42RbCLUeMUrK4hxTRmcn3lTc6RQYQ-Q-xygpcbNMRR-sgq-PVL4Zuo98mK5h04cGRxantYybUwu4w-LmfI_gdLYk"
              onClick={() => onNavigate('login')}
              title="Ir a Acceso / Login"
            />
          </div>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="flex-grow w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6 mt-20 pb-16">
        
        {/* Sección Hero */}
        <section className="mb-10 relative rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm border border-outline-variant">
          <div 
            className="bg-cover bg-center w-full h-48 md:h-64 relative" 
            style={{ backgroundImage: `url('${producer.bannerUrl}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-highest/80 to-transparent"></div>
          </div>
          
          <div className="relative px-6 pb-6 flex flex-col md:flex-row items-end gap-6 -mt-16 z-10">
            <img 
              className="w-32 h-32 rounded-2xl object-cover border-4 border-surface shadow-sm bg-surface-container-lowest" 
              src={producer.avatarUrl}
              alt="Logo de la finca"
            />
            <div className="flex-grow pb-2">
              <h1 className="text-xl md:text-2xl font-extrabold text-on-surface">
                {producer.farmName}
              </h1>
              <h3 className="text-base text-on-surface-variant font-medium mt-1">
                {producer.producerName}
              </h3>
            </div>
            <div className="pb-2">
              <button 
                onClick={() => setIsEditing(true)}
                className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors font-sans font-bold text-xs px-4 py-2.5 rounded-lg flex items-center gap-2 cursor-pointer shadow-sm active:scale-95 duration-150"
              >
                <span className="material-symbols-outlined text-[18px]">edit</span>
                Editar Perfil
              </button>
            </div>
          </div>
        </section>

        {/* Configuración de visibilidad de contacto */}
        <section className="mb-10">
          <h2 className="text-lg md:text-xl font-bold text-on-surface mb-4">
            Configuración de Contacto
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant flex items-center justify-between hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-surface-container-low rounded-full text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div>
                  <p className="font-sans font-bold text-sm text-on-surface">
                    Mostrar Teléfono
                  </p>
                  <p className="font-sans text-xs text-on-surface-variant mt-1">
                    Visible para compradores verificados
                  </p>
                </div>
              </div>
              
              {/* Toggle estilo iOS */}
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={producer.showPhone}
                  onChange={togglePhoneVisibility}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-outline-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </label>
            </div>
          </div>
        </section>

        {/* Estadísticas informativas del productor */}
        <section className="mb-10">
          <h2 className="text-lg md:text-xl font-bold text-on-surface mb-4">
            Resumen de tu Finca
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-highest shadow-sm">
              <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Productos Activos</p>
              <p className="text-2xl font-extrabold text-primary mt-1">4</p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-highest shadow-sm">
              <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Reputación</p>
              <p className="text-2xl font-extrabold text-primary mt-1 flex items-center gap-1">
                4.8 <span className="material-symbols-outlined text-[18px] text-amber-500 fill">star</span>
              </p>
            </div>
            <div className="bg-surface-container-lowest p-5 rounded-xl border border-surface-container-highest shadow-sm">
              <p className="text-xs text-on-surface-variant font-bold uppercase tracking-wider">Ubicación Registrada</p>
              <p className="text-sm font-bold text-on-surface mt-2 truncate">{producer.location}</p>
            </div>
          </div>
        </section>
      </main>

      {/* Modal de edición de perfil */}
      <AnimatePresence>
        {isEditing && (
          <>
            {/* Fondo oscuro (backdrop) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
              onClick={() => setIsEditing(false)}
            />
            {/* Modal del formulario */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 bottom-4 md:bottom-auto md:top-20 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[500px] max-h-[85vh] overflow-y-auto bg-surface-container-lowest border border-surface-container-highest p-6 rounded-2xl shadow-2xl z-50 font-sans"
            >
              <div className="flex justify-between items-center mb-4 border-b border-surface-container-highest pb-3">
                <h3 className="text-lg font-extrabold text-primary">Editar Perfil del Productor</h3>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="p-1 text-on-surface-variant hover:text-primary rounded-full hover:bg-surface-container-low"
                >
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">Nombre de la Finca / Marca</label>
                  <input 
                    type="text" 
                    value={farmName}
                    onChange={(e) => setFarmName(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">Productor Responsable</label>
                  <input 
                    type="text" 
                    value={producerName}
                    onChange={(e) => setProducerName(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">Teléfono de Contacto</label>
                  <input 
                    type="text" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">Ubicación (Fundo / Región)</label>
                  <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-on-surface">Descripción / Historia de la Finca</label>
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="w-full rounded border border-outline-variant bg-surface px-3 py-2 text-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-none"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-surface-container-highest mt-6">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-sm font-semibold text-outline hover:text-on-surface transition-colors cursor-pointer"
                  >
                    Descartar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-sm font-bold text-white bg-primary hover:bg-primary-container rounded-lg transition-colors cursor-pointer shadow-sm active:scale-95"
                  >
                    Guardar Cambios
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}