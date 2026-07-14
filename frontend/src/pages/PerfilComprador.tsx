import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Heart, Users, MapPin, Check, Mail, Phone } from 'lucide-react';
import { Product, Producer } from '../types';
import { AnuncioCard } from '../components/feed/AnuncioCard';

interface PerfilCompradorProps {
  buyerUser: {
    name: string;
    avatarUrl: string;
    location: string;
    email?: string;
  };
  products: Product[];
  producers: Producer[];
  likedProducts: string[];
  followedProducers: string[];
  onLike: (id: string) => void;
  onMeInteresa: (product: Product) => void;
  onSelectProducer: (id: string) => void;
}

export const PerfilComprador: React.FC<PerfilCompradorProps> = ({
  buyerUser,
  products,
  producers,
  likedProducts,
  followedProducers,
  onLike,
  onMeInteresa,
  onSelectProducer
}) => {
  const [activeTab, setActiveTab] = useState<'favoritos' | 'seguidos'>('favoritos');
  const [isEditing, setIsEditing] = useState(false);
  
  // Campos del comprador editables
  const [editData, setEditData] = useState({
    name: buyerUser.name,
    location: buyerUser.location,
    email: buyerUser.email || 'carlos@agronova.pe',
    phone: '+51 987 654 321',
  });

  const favProducts = products.filter(p => likedProducts.includes(p.id));
  const followedList = producers.filter(p => followedProducers.includes(p.id));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Tarjeta Perfil Centrada (Estilo Instagram/TikTok) */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden relative">
        {/* Banner decorativo */}
        <div className="h-32 bg-gradient-to-r from-emerald-500 to-teal-600"></div>
        
        <div className="px-6 pb-6 relative text-center">
          {/* Avatar en el centro con engranaje al lado */}
          <div className="flex justify-center items-end -mt-18 mb-4 relative max-w-[200px] mx-auto">
            <div className="w-36 h-36 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
              <img src={buyerUser.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <button 
              onClick={() => setIsEditing(!isEditing)}
              className="absolute bottom-1 right-2 bg-white p-2.5 rounded-full shadow-lg text-slate-700 hover:text-emerald-600 border border-slate-100 hover:scale-110 active:scale-95 transition-all"
              title={isEditing ? 'Guardar Cambios' : 'Editar Perfil'}
            >
              {isEditing ? <Check size={18} /> : <Settings size={18} />}
            </button>
          </div>

          {/* Formulario / Visualización de Datos */}
          {isEditing ? (
            <div className="max-w-md mx-auto grid grid-cols-1 gap-4 mt-6 text-left">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nombre Completo</label>
                <input 
                  type="text" 
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ubicación / Ciudad</label>
                <input 
                  type="text" 
                  value={editData.location}
                  onChange={(e) => setEditData({...editData, location: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Correo Electrónico</label>
                <input 
                  type="email" 
                  value={editData.email}
                  onChange={(e) => setEditData({...editData, email: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Teléfono de Contacto</label>
                <input 
                  type="text" 
                  value={editData.phone}
                  onChange={(e) => setEditData({...editData, phone: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs outline-none transition-all"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">{editData.name}</h1>
                <p className="text-slate-500 flex items-center justify-center gap-1 text-sm font-semibold mt-1">
                  <MapPin size={14} className="text-emerald-500" />
                  {editData.location}
                </p>
              </div>

              {/* Datos de contacto centrados */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Mail size={14} className="text-emerald-500" />
                  {editData.email}
                </span>
                <span className="hidden sm:inline text-slate-350">•</span>
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-emerald-500" />
                  {editData.phone}
                </span>
              </div>
            </div>
          )}

          {/* Estadísticas Rápidas Centradas */}
          <div className="flex items-center justify-center gap-8 mt-6 pt-6 border-t border-slate-100">
            <div className="text-center cursor-pointer hover:scale-105 transition-transform" onClick={() => setActiveTab('favoritos')}>
              <p className="text-2xl font-black text-slate-800">{likedProducts.length}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Favoritos</p>
            </div>
            <div className="text-center cursor-pointer hover:scale-105 transition-transform" onClick={() => setActiveTab('seguidos')}>
              <p className="text-2xl font-black text-slate-800">{followedProducers.length}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Productores Seguidos</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pestañas de Navegación del Perfil en el centro */}
      <div className="flex items-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 max-w-md mx-auto">
        <button
          onClick={() => setActiveTab('favoritos')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors ${
            activeTab === 'favoritos' ? 'bg-rose-50 text-rose-600 font-extrabold' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Heart size={18} className={activeTab === 'favoritos' ? 'fill-current' : ''} />
          Mis Favoritos
        </button>
        <button
          onClick={() => setActiveTab('seguidos')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-xs sm:text-sm transition-colors ${
            activeTab === 'seguidos' ? 'bg-emerald-50 text-emerald-600 font-extrabold' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          <Users size={18} />
          Seguidos
        </button>
      </div>

      {/* Contenido Dinámico */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="pt-2"
      >
        {activeTab === 'favoritos' && (
          favProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favProducts.map(product => (
                <AnuncioCard
                  key={product.id}
                  product={product}
                  onLike={() => onLike(product.id)}
                  isLiked={true}
                  onMeInteresa={() => onMeInteresa(product)}
                  onSelectProducer={() => onSelectProducer(product.producerId)}
                  userRole="buyer"
                  onClickCard={() => {}}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Heart size={48} className="mx-auto text-slate-200 mb-4" />
              <h3 className="text-lg font-bold text-slate-800">No tienes favoritos aún</h3>
              <p className="text-slate-500 text-sm mt-1">Explora los lotes y dale like a los que te interesen.</p>
            </div>
          )
        )}

        {activeTab === 'seguidos' && (
          followedList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {followedList.map(producer => (
                <div key={producer.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-slate-200">
                    <img src={producer.avatarUrl} alt={producer.producerName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-slate-800 line-clamp-1">{producer.farmName}</h4>
                    <p className="text-xs text-slate-500">{producer.producerName}</p>
                    <p className="text-xs font-medium text-emerald-600 mt-1 flex items-center gap-1">
                      <MapPin size={10} /> {producer.location}
                    </p>
                  </div>
                  <button 
                    onClick={() => onSelectProducer(producer.id)}
                    className="shrink-0 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                  >
                    Ver Finca
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Users size={48} className="mx-auto text-slate-200 mb-4" />
              <h3 className="text-lg font-bold text-slate-800">No sigues a nadie</h3>
              <p className="text-slate-500 text-sm mt-1">Sigue a tus productores favoritos para recibir alertas directas.</p>
            </div>
          )
        )}
      </motion.div>
    </div>
  );
};

export default PerfilComprador;
