import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpRight, TrendingUp, Sparkles, Sprout, ShoppingBag, Landmark, MessageSquare, Check, X, ShieldAlert, BadgeInfo, Star, Award, Phone } from 'lucide-react';
import { Product } from '../types';
import { AnuncioCard } from '../components/feed/AnuncioCard';
import { INITIAL_PRODUCERS } from '../mockData';

interface HomeProps {
  products: Product[];
  onLike: (productId: string) => void;
  likedProducts: string[];
  userRole: 'guest' | 'buyer' | 'producer' | 'admin';
  onSelectProducer: (producerId: string) => void;
  onMeInteresa: (product: Product) => void;
}

export const Home: React.FC<HomeProps> = ({
  products,
  onLike,
  likedProducts,
  userRole,
  onSelectProducer,
  onMeInteresa,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Estado para el modal detallado de producto
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);

  // Estados para el buscador sticky y categorías dinámicas
  const [showCategories, setShowCategories] = useState(true);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        if (!isSearchFocused) {
          setShowCategories(false);
        }
      } else {
        setShowCategories(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSearchFocused]);

  useEffect(() => {
    if (isSearchFocused) {
      setShowCategories(true);
    } else if (window.scrollY > 50) {
      setShowCategories(false);
    }
  }, [isSearchFocused]);

  const categories = ['Todos', 'Verdura', 'Tubérculo', 'Grano', 'Fruta', 'Hierba', 'Lácteo'];

  // Memoización para filtrar productos basándose en búsqueda y categoría
  const filteredProducts = useMemo(() => {
    return products.filter((prod) => {
      const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.producerName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || prod.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="space-y-8 pb-16">
      {/* Buscador Sticky y Categorías Dinámicas */}
      <div className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-md py-4 px-6 -mx-6 border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-3">
          
          {/* Barra de búsqueda */}
          <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              id="main-search-input"
              type="text"
              placeholder="Buscar tomate, papa, hortalizas, fincas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-full pl-11 pr-4 py-3 text-xs outline-none transition-all"
            />
          </div>

          {/* Chips de Categorías con AnimatePresence de motion */}
          <AnimatePresence>
            {showCategories && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="w-full flex gap-2 overflow-x-auto pb-1 scrollbar-none justify-start md:justify-center"
              >
                {categories.map((category) => (
                  <button
                    key={category}
                    id={`cat-chip-${category}`}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${
                      selectedCategory === category
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Encabezado superior en el flujo */}
      <div>
        <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
          <Sprout className="text-emerald-600" size={20} />
          Lotes y Cosechas Activas
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">Explora las ofertas disponibles directamente desde chacra peruana</p>
      </div>

      
      {/* Grid de Productos */}
      <AnimatePresence mode="popLayout">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <AnuncioCard
                key={product.id}
                product={product}
                onLike={onLike}
                isLiked={likedProducts.includes(product.id)}
                onSelectProducer={onSelectProducer}
                userRole={userRole}
                onClickCard={(prod) => setSelectedProductDetails(prod)}
                onMeInteresa={onMeInteresa}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-slate-50 rounded-[28px] border border-dashed border-slate-200"
          >
            <ShieldAlert className="mx-auto text-slate-400 mb-3" size={36} />
            <h3 className="text-sm font-bold text-slate-800">No encontramos resultados</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Prueba buscando otra categoría o modificando los términos de búsqueda.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Detallado de Producto */}
      <AnimatePresence>
        {selectedProductDetails && (() => {
          const producer = INITIAL_PRODUCERS.find(p => p.id === selectedProductDetails.producerId) || INITIAL_PRODUCERS[0];
          
          const cleanPhoneForWhatsApp = (phoneStr: string) => {
            const digits = phoneStr.replace(/\D/g, '');
            if (digits.startsWith('51') && digits.length > 9) {
              return digits;
            }
            return `51${digits}`;
          };

          const waUrl = `https://wa.me/${cleanPhoneForWhatsApp(producer.phone)}?text=Estoy%20interesado%20en%20${encodeURIComponent(selectedProductDetails.name)}`;

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProductDetails(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-2xl bg-white rounded-[32px] overflow-hidden shadow-2xl border border-slate-100 z-10 max-h-[90vh] flex flex-col"
              >
                {/* Botón Cerrar */}
                <button
                  onClick={() => setSelectedProductDetails(null)}
                  className="absolute top-4 right-4 z-20 p-2 bg-white/80 hover:bg-white backdrop-blur-md rounded-full shadow-md text-slate-700 transition-colors"
                >
                  <X size={18} />
                </button>

                {/* Contenido con scroll */}
                <div className="overflow-y-auto flex-1 scrollbar-none">
                  {/* Carátula/Imagen */}
                  <div className="relative aspect-[16/10] w-full bg-slate-100">
                    <img
                      src={selectedProductDetails.imageUrl}
                      alt={selectedProductDetails.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-emerald-600 text-white font-bold text-xs px-3.5 py-1.5 rounded-full shadow-md">
                      {selectedProductDetails.category}
                    </div>
                    <div className={`absolute top-4 right-16 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-white shadow-md uppercase tracking-wider ${
                      selectedProductDetails.growthStage === 'Recién Sembrado'
                        ? 'bg-orange-600/95'
                        : selectedProductDetails.growthStage === 'En Crecimiento'
                        ? 'bg-yellow-500/95'
                        : selectedProductDetails.growthStage === 'Listo para Cosecha'
                        ? 'bg-emerald-600/95'
                        : 'bg-slate-500/95'
                    }`}>
                      {selectedProductDetails.growthStage}
                    </div>
                  </div>

                  {/* Cuerpo del Modal */}
                  <div className="p-6 md:p-8 space-y-6">
                    {/* Título y Precio */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-black text-slate-800 leading-tight">
                          {selectedProductDetails.name}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1">Publicado el {selectedProductDetails.date}</p>
                      </div>
                      <div className="text-left md:text-right shrink-0">
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Precio Sugerido</span>
                        <span className="text-2xl font-black text-emerald-600">
                          {selectedProductDetails.price > 0 ? `S/. ${selectedProductDetails.price.toFixed(2)}` : 'Por acordar'}
                        </span>
                        {selectedProductDetails.price > 0 && (
                          <span className="text-xs text-slate-400 ml-1">/ {selectedProductDetails.unit}</span>
                        )}
                        <span className="text-xs text-slate-500 block mt-0.5">Stock: {selectedProductDetails.stock} {selectedProductDetails.unit}s</span>
                      </div>
                    </div>

                    {/* Finca / Productor Info */}
                    <div className="flex items-center gap-3.5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                      <img
                        src={producer.avatarUrl}
                        alt={producer.producerName}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover border border-slate-200"
                      />
                      <div>
                        <h4 className="text-sm font-black text-slate-800 flex items-center gap-1">
                          {producer.producerName}
                          <span className="text-xs font-normal text-slate-500">({producer.farmName})</span>
                        </h4>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                          ))}
                          <span className="text-xs text-slate-500 font-bold ml-1">{producer.rating} ({producer.reviewsCount} reseñas)</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">{producer.location}</p>
                      </div>
                    </div>

                    {/* Comentario de Progreso del Cultivo */}
                    {selectedProductDetails.progressComment && (
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Estado actual del lote</h4>
                        <div className="bg-emerald-50/50 border border-emerald-100/60 rounded-2xl p-4">
                          <p className="text-xs text-slate-700 italic leading-relaxed">
                            "{selectedProductDetails.progressComment}"
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Descripción del Productor */}
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Acerca de la finca</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {producer.description}
                      </p>
                    </div>

                    {/* Certificaciones y Avales */}
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Garantías y Certificaciones</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <Award className="text-amber-500 shrink-0" size={16} />
                          <span className="text-xs font-bold text-slate-700">Sello de Agricultura Familiar</span>
                        </div>
                        <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                          <Award className="text-amber-500 shrink-0" size={16} />
                          <span className="text-xs font-bold text-slate-700">Garantía Orgánica AgroNova</span>
                        </div>
                        {producer.isVerified && (
                          <div className="flex items-center gap-2 p-3 bg-slate-50 border border-slate-100 rounded-xl">
                            <Check className="text-emerald-600 shrink-0" size={16} />
                            <span className="text-xs font-bold text-slate-700">Productor Verificado (DNI/Ficha RUC)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Contacto Directo */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Número de contacto</span>
                        <span className="text-base font-black text-slate-800 flex items-center gap-1.5 mt-0.5">
                          <Phone size={16} className="text-emerald-600" />
                          {producer.phone}
                        </span>
                      </div>

                      {/* Botón WhatsApp */}
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-6 py-3.5 rounded-2xl shadow-lg shadow-emerald-600/10 active:scale-95 transition-all text-center flex items-center justify-center gap-2"
                      >
                        <MessageSquare size={16} />
                        Contactar por WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
};