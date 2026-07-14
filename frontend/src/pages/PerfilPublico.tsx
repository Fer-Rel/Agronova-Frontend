import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Star, ShieldCheck, Mail, Calendar, ArrowLeft, Heart, Sprout, Tag, X, Award, Check, MessageSquare, Send, Folder, ChevronDown, ChevronUp, Clock, Pencil } from 'lucide-react';
import { Producer, Product, CropCollection } from '../types';
import { useUserPreferences } from '../contexts/UserPreferencesContexts'; // Hook de favoritos
import { AnuncioCard } from '../components/feed/AnuncioCard';

const STAGE_ORDER: Record<string, number> = {
  'Recién Sembrado': 0,
  'En Crecimiento': 1,
  'Listo para Cosecha': 2,
};

interface PerfilPublicoProps {
  producer: Producer;
  products: Product[];
  collections: CropCollection[];
  onBack: () => void;
  onLike: (productId: string) => void;
  likedProducts: string[];
  userRole: 'guest' | 'buyer' | 'producer' | 'admin';
  onMeInteresa: (product: Product) => void;
}

export const PerfilPublico: React.FC<PerfilPublicoProps> = ({
  producer,
  products,
  collections,
  onBack,
  onLike,
  likedProducts,
  userRole,
  onMeInteresa,
}) => {
  const [activeCategory, setActiveCategory] = useState('Todos');
  const { favorites, toggleFavorite } = useUserPreferences(); // Estado de favoritos
  const isFav = favorites.includes(producer.id);

  // Estado para el modal detallado de producto
  const [selectedProductDetails, setSelectedProductDetails] = useState<Product | null>(null);
  
  // Estado para certificados
  const [showCertificates, setShowCertificates] = useState(false);

  // Estado para comentarios
  const [comentarios, setComentarios] = useState([
    { id: 'c1', author: 'Roberto Gómez', rating: 5, date: 'Hace 3 días', content: 'Excelente calidad de las papas nativas. Muy amable y puntual en el recojo.' },
    { id: 'c2', author: 'María del Carmen', rating: 4, date: 'Hace 1 semana', content: 'Los tomates Heirloom son deliciosos y muy frescos. Totalmente recomendado.' }
  ]);
  const [newCommentText, setNewCommentText] = useState('');
  const [newCommentRating, setNewCommentRating] = useState(5);

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      id: `c_${Date.now()}`,
      author: 'Tú (Comprador)',
      rating: newCommentRating,
      date: 'Justo ahora',
      content: newCommentText.trim()
    };

    setComentarios([newComment, ...comentarios]);
    setNewCommentText('');
    setNewCommentRating(5);
  };

  // Filtrar productos por este productor
  const producerProducts = useMemo(() => {
    return products.filter((prod) => prod.producerId === producer.id);
  }, [products, producer.id]);

  const categories = useMemo(() => {
    const list = new Set(producerProducts.map((p) => p.category));
    return ['Todos', ...Array.from(list)];
  }, [producerProducts]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Todos') return producerProducts;
    return producerProducts.filter((p) => p.category === activeCategory);
  }, [producerProducts, activeCategory]);

  // Colecciones del productor
  const producerCollections = useMemo(() => {
    return collections.filter(c => c.producerId === producer.id);
  }, [collections, producer.id]);

  // Agrupamiento por colección, ordenados internamente
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    const ungrouped: Product[] = [];

    producerCollections.forEach(c => {
      groups[c.id] = [];
    });

    filteredProducts.forEach(p => {
      if (p.collectionId && groups[p.collectionId] !== undefined) {
        groups[p.collectionId].push(p);
      } else {
        ungrouped.push(p);
      }
    });

    // Ordenar cada grupo por ciclo de vida
    Object.keys(groups).forEach(key => {
      groups[key].sort((a, b) => (STAGE_ORDER[a.growthStage] ?? 99) - (STAGE_ORDER[b.growthStage] ?? 99));
    });

    return { groups, ungrouped };
  }, [filteredProducts, producerCollections]);

  // Expandido/colapsado por colección
  const [expandedCollections, setExpandedCollections] = useState<Record<string, boolean>>({});
  const isExpanded = (id: string) => expandedCollections[id] !== false; // default: expandido

  const toggleCollectionExpand = (id: string) => {
    setExpandedCollections(prev => ({
      ...prev,
      [id]: !(prev[id] !== false)
    }));
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Botón de retroceso */}
      <button
        id="public-profile-back"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-950 transition-colors py-2"
      >
        <ArrowLeft size={16} />
        Volver al Directorio de Lotes
      </button>

      {/* Tarjeta de encabezado principal */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden">
        {/* Banner */}
        <div className="h-48 md:h-64 relative bg-slate-100">
          <img
            src={producer.bannerUrl}
            alt={producer.farmName}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Área de información */}
        <div className="relative px-6 pb-8 md:px-10">
          {/* Avatar flotante */}
          <div className="absolute -top-16 left-6 md:left-10">
            <div className="relative">
              <div className="w-28 h-28 rounded-[24px] bg-white p-1.5 shadow-xl border border-slate-100">
                <img
                  src={producer.avatarUrl}
                  alt={producer.producerName}
                  className="w-full h-full object-cover rounded-[18px]"
                />
              </div>
              {producer.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1.5 rounded-full shadow-lg border-2 border-white">
                  <ShieldCheck size={16} />
                </div>
              )}
            </div>
          </div>

          {/* Título y detalles estadísticos */}
          <div className="pt-16 md:pt-6 md:pl-36 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl font-black text-slate-800 tracking-tight">{producer.farmName}</h1>
                
                {/* Botón de Favorito Finca */}
                <button 
                  onClick={() => toggleFavorite(producer.id)}
                  className={`p-2 rounded-xl transition-all border ${isFav ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100'}`}
                >
                  <Heart size={20} fill={isFav ? "currentColor" : "none"} />
                </button>

                {producer.isVerified && (
                  <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-full flex items-center gap-1 border border-emerald-100 uppercase tracking-wide">
                    Productor Verificado
                  </span>
                )}
              </div>
              <p className="text-sm font-semibold text-slate-500 mt-1">Por: {producer.producerName}</p>

              {/* Insignias/Etiquetas */}
              <div className="flex flex-wrap items-center gap-3 mt-4 text-xs">
                <span className="text-slate-500 flex items-center gap-1">
                  <MapPin size={14} className="text-slate-400" />
                  {producer.location}
                </span>
                <span className="text-slate-200">•</span>
                <span className="text-slate-500 flex items-center gap-1">
                  <Calendar size={14} className="text-slate-400" />
                  En AgroNova desde {producer.memberSince}
                </span>
                <span className="text-slate-200">•</span>
                <div className="flex items-center gap-1 font-bold text-amber-500">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {producer.rating} <span className="text-slate-400 font-medium">({producer.reviewsCount} opiniones)</span>
                </div>
              </div>
            </div>

            {/* Acción rápida de contacto */}
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button 
                onClick={() => setShowCertificates(true)}
                className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all border border-emerald-150 flex items-center gap-1.5"
              >
                <Award size={14} />
                Ver Certificados
              </button>
              
              <a
                href={`tel:${producer.phone}`}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all shadow-md shadow-emerald-600/10 flex items-center gap-1.5"
              >
                <Phone size={14} />
                Llamar Directo
              </a>
            </div>
          </div>

          {/* Biografía y descripción */}
          <div className="mt-8 pt-8 border-t border-slate-100 grid md:grid-cols-12 gap-8">
            <div className="md:col-span-8 space-y-4">
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">Acerca de nuestra finca</h2>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {producer.description}
              </p>
            </div>
            
            {/* Destacados de confianza */}
            <div className="md:col-span-4 bg-slate-50 border border-slate-100 p-5 rounded-2xl space-y-3.5">
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Estándares AgroNova</h3>
              <ul className="space-y-2.5 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                  <span>Agua limpia certificada</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                  <span>Sin pesticidas de etiqueta roja</span>
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                  <span>Trato directo sin intermediación</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Catálogo por Colecciones */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <Sprout className="text-emerald-600" size={20} />
              Catálogo de la Finca
            </h2>
            <p className="text-xs text-slate-500">Explora las fases de cultivo de este productor directo del campo</p>
          </div>

          {/* Categorías filtro */}
          {categories.length > 2 && (
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    activeCategory === cat
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Agrupamiento de Colecciones y Visualización */}
        <div className="space-y-6">
          {producerCollections.map(col => {
            const colProducts = groupedProducts.groups[col.id] || [];
            if (colProducts.length === 0) return null;
            const expanded = isExpanded(col.id);

            return (
              <div key={col.id} className="bg-white border border-slate-100 rounded-[24px] shadow-sm overflow-hidden">
                {/* Header Colección */}
                <div 
                  onClick={() => toggleCollectionExpand(col.id)}
                  className="p-4 bg-slate-50/50 hover:bg-slate-50 cursor-pointer flex items-center justify-between border-b border-slate-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-800">
                      <Folder size={18} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm text-slate-800">{col.name}</h4>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2">
                        <span>Fases: {colProducts.length}</span>
                        <span>•</span>
                        <span>Categoría: {col.category}</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full">
                      Colección
                    </span>
                    {expanded ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
                  </div>
                </div>

                {/* Grid de productos bajo Colección */}
                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="p-6 overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {colProducts.map(product => (
                          <AnuncioCard
                            key={product.id}
                            product={product}
                            onLike={onLike}
                            isLiked={likedProducts.includes(product.id)}
                            onSelectProducer={() => {}}
                            userRole={userRole}
                            onClickCard={(prod) => setSelectedProductDetails(prod)}
                            onMeInteresa={onMeInteresa}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Lotes individuales (sin colección) */}
          {groupedProducts.ungrouped.length > 0 && (
            <div className="bg-white border border-slate-100 rounded-[24px] shadow-sm overflow-hidden">
              <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex items-center gap-2.5">
                <Folder size={18} className="text-slate-400" />
                <h4 className="font-extrabold text-sm text-slate-700">Lotes Individuales</h4>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {groupedProducts.ungrouped.map(product => (
                    <AnuncioCard
                      key={product.id}
                      product={product}
                      onLike={onLike}
                      isLiked={likedProducts.includes(product.id)}
                      onSelectProducer={() => {}}
                      userRole={userRole}
                      onClickCard={(prod) => setSelectedProductDetails(prod)}
                      onMeInteresa={onMeInteresa}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
              <p className="text-xs text-slate-500">No hay lotes disponibles en esta finca actualmente.</p>
            </div>
          )}
        </div>
      </div>

      {/* Sección de Comentarios/Opiniones de la Finca */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 shadow-sm space-y-6">
        <div>
          <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
            <MessageSquare size={20} className="text-emerald-600" />
            Opiniones de Compradores
          </h2>
          <p className="text-xs text-slate-500">Comentarios reales de otros agricultores y compradores sobre esta finca</p>
        </div>

        {/* Caja para escribir nuevo comentario */}
        {userRole === 'buyer' && (
          <form onSubmit={handleAddCommentSubmit} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Tu calificación:</span>
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewCommentRating(star)}
                    className="focus:outline-none"
                  >
                    <Star
                      size={18}
                      className={star <= newCommentRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <textarea
                placeholder="Escribe tu opinión sobre el productor, la calidad del lote o la comunicación..."
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="w-full bg-white border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-3.5 text-xs outline-none h-20 resize-none"
                required
              />
              <button
                type="submit"
                className="absolute right-3.5 bottom-3.5 bg-emerald-600 hover:bg-emerald-700 text-white p-2 rounded-xl transition-all active:scale-95 shadow-md"
              >
                <Send size={14} />
              </button>
            </div>
          </form>
        )}

        {/* Lista de comentarios */}
        <div className="space-y-4 pt-2">
          {comentarios.map((c) => (
            <div key={c.id} className="border-b border-slate-50 pb-4 last:border-b-0 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-slate-800 text-sm">{c.author}</span>
                <span className="text-[10px] text-slate-400">{c.date}</span>
              </div>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < c.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}
                  />
                ))}
              </div>
              <p className="text-xs text-slate-650 leading-relaxed font-normal">"{c.content}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal de Certificados */}
      <AnimatePresence>
        {showCertificates && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCertificates(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="text-emerald-600" />
                  Certificados Activos
                </h3>
                <button onClick={() => setShowCertificates(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                  <Award className="text-emerald-600 shrink-0" size={24} />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Sello de Agricultura Familiar</h4>
                    <p className="text-[10px] text-slate-500">Otorgado por el Ministerio de Desarrollo Agrario y Riego (MIDAGRI).</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                  <Award className="text-emerald-600 shrink-0" size={24} />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Garantía Orgánica AgroNova</h4>
                    <p className="text-[10px] text-slate-500">Cultivos libres de pesticidas químicos nocivos verificados en campo.</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setShowCertificates(false)}
                className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition-all"
              >
                Cerrar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Modal detallado de Producto */}
      <AnimatePresence>
        {selectedProductDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProductDetails(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">
                  Detalle de Lote
                </h3>
                <button onClick={() => setSelectedProductDetails(null)} className="text-slate-400 hover:text-slate-600">
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="aspect-video rounded-2xl overflow-hidden border border-slate-100">
                  <img
                    src={selectedProductDetails.imageUrl}
                    alt={selectedProductDetails.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full">
                      {selectedProductDetails.category}
                    </span>
                    <span className="text-[10px] font-bold text-blue-800 bg-blue-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {selectedProductDetails.growthStage}
                    </span>
                    {selectedProductDetails.isEdited && (
                      <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-full flex items-center gap-0.5">
                        <Pencil size={10} /> Editado
                      </span>
                    )}
                  </div>
                  <h4 className="text-lg font-black text-slate-800 mt-2">{selectedProductDetails.name}</h4>
                  <p className="text-xs text-slate-450 mt-1 flex items-center gap-0.5"><Clock size={12} /> Publicado el {selectedProductDetails.date}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Precio sugerido</span>
                    <span className="text-base font-black text-slate-800 mt-1 block">
                      {selectedProductDetails.price > 0 ? `S/. ${selectedProductDetails.price.toFixed(2)}` : 'Por acordar'}
                    </span>
                    <span className="text-[11px] text-slate-500 block">por {selectedProductDetails.unit}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Stock actual</span>
                    <span className="text-base font-black text-blue-600 mt-1 block">
                      {selectedProductDetails.stock} {selectedProductDetails.unit}s
                    </span>
                    <span className="text-[11px] text-slate-500 block">disponibles</span>
                  </div>
                </div>

                {selectedProductDetails.progressComment && (
                  <div className="space-y-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Comentario de progreso</span>
                    <p className="text-xs text-slate-600 bg-slate-50 border border-slate-100 p-3 rounded-xl italic">
                      "{selectedProductDetails.progressComment}"
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProductDetails(null)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
                >
                  Cerrar
                </button>
                {userRole === 'buyer' && (
                  <button
                    type="button"
                    onClick={() => {
                      onMeInteresa(selectedProductDetails);
                      setSelectedProductDetails(null);
                    }}
                    className="flex-grow-[2] py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-md"
                  >
                    Me interesa
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default PerfilPublico;