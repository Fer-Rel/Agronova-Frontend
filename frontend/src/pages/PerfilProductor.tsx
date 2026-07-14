import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Trash2, Sparkles, EyeOff, Award, Search, X, Edit2, Star, MapPin, Mail, Phone, Heart, Users, Settings, Check, ChevronDown, ChevronUp, Folder, Plus, Clock, Pencil, CheckCircle2, AlertCircle } from 'lucide-react';
import { Product, Producer, CropCollection } from '../types';
import { AnuncioCard } from '../components/feed/AnuncioCard';

const STAGE_ORDER: Record<string, number> = {
  'Recién Sembrado': 0,
  'En Crecimiento': 1,
  'Listo para Cosecha': 2,
};

const STAGE_COLORS: Record<string, string> = {
  'Recién Sembrado': 'bg-orange-55 text-orange-700 border-orange-200 bg-orange-50',
  'En Crecimiento': 'bg-yellow-55 text-yellow-700 border-yellow-200 bg-yellow-50',
  'Listo para Cosecha': 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

interface PerfilProductorProps {
  producer: Producer;
  products: Product[];
  collections: CropCollection[];
  onAddCollection: (col: CropCollection) => void;
  likedProducts: string[];
  followedProducers: string[];
  onLike: (id: string) => void;
  onSelectProducer: (id: string) => void;
  producers: Producer[];
  onAddProduct: (newProduct: Product) => void;
  onToggleAvailability: (productId: string) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateProduct?: (updatedProduct: Product) => void;
}

export const PerfilProductor: React.FC<PerfilProductorProps> = ({
  producer,
  products,
  collections,
  onAddCollection,
  likedProducts,
  followedProducers,
  onLike,
  onSelectProducer,
  producers,
  onAddProduct,
  onToggleAvailability,
  onDeleteProduct,
  onUpdateProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'publicaciones' | 'favoritos' | 'siguiendo' | 'seguidores'>('publicaciones');
  const [showCertificates, setShowCertificates] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Datos personales del productor editables localmente
  const [editProfileData, setEditProfileData] = useState({
    producerName: producer.producerName,
    farmName: producer.farmName,
    location: producer.location,
    email: 'productor@agronova.com',
    phone: producer.phone || '+51 912 345 678',
  });

  // Estado para la edición completa del producto
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState<'Fruta' | 'Verdura' | 'Tubérculo' | 'Grano' | 'Hierba' | 'Lácteo' | 'Otros'>('Verdura');
  const [editUnit, setEditUnit] = useState('kg');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editComment, setEditComment] = useState('');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editGrowthStage, setEditGrowthStage] = useState<'Recién Sembrado' | 'En Crecimiento' | 'Listo para Cosecha'>('Recién Sembrado');
  const [editCollectionId, setEditCollectionId] = useState('');

  // Filtros internos de publicaciones
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // Modal Nueva Colección
  const [showNewCollection, setShowNewCollection] = useState(false);
  const [newColName, setNewColName] = useState('');
  const [newColCategory, setNewColCategory] = useState<'Fruta' | 'Verdura' | 'Tubérculo' | 'Grano' | 'Hierba' | 'Lácteo' | 'Otros'>('Verdura');
  const [newColStartDate, setNewColStartDate] = useState(new Date().toISOString().split('T')[0]);

  // Modal Nueva Publicación dentro de colección
  const [showAddProductFor, setShowAddProductFor] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [unit, setUnit] = useState('kg');
  const [category, setCategory] = useState<'Fruta' | 'Verdura' | 'Tubérculo' | 'Grano' | 'Hierba' | 'Lácteo' | 'Otros'>('Verdura');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState('');
  const [progressComment, setProgressComment] = useState('');
  const [growthStage, setGrowthStage] = useState<'Recién Sembrado' | 'En Crecimiento' | 'Listo para Cosecha'>('Recién Sembrado');

  // Certificados (Lista estática con estados de verificación)
  const [certificados, setCertificados] = useState([
    { id: 'cert_1', title: 'Sello de Agricultura Familiar', desc: 'Otorgado por el Ministerio de Desarrollo Agrario y Riego (MIDAGRI).', verified: true },
    { id: 'cert_2', title: 'Garantía Orgánica AgroNova', desc: 'Cultivos libres de pesticidas químicos nocivos verificados en campo.', verified: true },
    { id: 'cert_3', title: 'Certificación de Comercio Justo (Fairtrade)', desc: 'Garantiza relaciones comerciales equitativas y sostenibles.', verified: false },
    { id: 'cert_4', title: 'Buenas Prácticas Agrícolas (GlobalGAP)', desc: 'Estándar mundial para asegurar la inocuidad alimentaria y sostenibilidad.', verified: false },
  ]);

  // Seguidores (Compradores hardcodeados estéticos)
  const seguidoresList = useMemo(() => [
    { id: 'seg_1', name: 'Roberto Gómez', type: 'Restaurante / Negocio Gastronómico', location: 'Miraflores, Lima', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' },
    { id: 'seg_2', name: 'María del Carmen', type: 'EcoTienda Orgánica', location: 'Surco, Lima', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
    { id: 'seg_3', name: 'Carlos Torres', type: 'Mercado de Productores Sur', location: 'Villa María, Lima', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80' },
  ], []);

  // Colecciones del productor actual (filtradas de las props)
  const producerCollections = useMemo(() => {
    return collections.filter(c => c.producerId === producer.id);
  }, [collections, producer.id]);

  const ownProducts = products.filter((p) => p.producerId === producer.id);
  const favProducts = products.filter((p) => likedProducts.includes(p.id));
  const followedList = producers.filter((p) => followedProducers.includes(p.id));

  // Categorías dinámicas basadas en los productos del productor
  const ownCategories = useMemo(() => {
    const list = new Set(ownProducts.map((p) => p.category));
    return ['Todas', ...Array.from(list)];
  }, [ownProducts]);

  // Filtrado de publicaciones propias
  const filteredProducts = useMemo(() => {
    return ownProducts.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [ownProducts, searchQuery, selectedCategory]);

  // Agrupamiento de productos por colección, ordenados por etapa
  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    const ungrouped: Product[] = [];

    producerCollections.forEach(c => { groups[c.id] = []; });

    filteredProducts.forEach(p => {
      if (p.collectionId && groups[p.collectionId] !== undefined) {
        groups[p.collectionId].push(p);
      } else {
        ungrouped.push(p);
      }
    });

    // Ordenar dentro de cada colección por etapa
    Object.keys(groups).forEach(key => {
      groups[key].sort((a, b) => (STAGE_ORDER[a.growthStage] ?? 99) - (STAGE_ORDER[b.growthStage] ?? 99));
    });

    return { groups, ungrouped };
  }, [filteredProducts, producerCollections]);

  // Estado expandido/colapsado por colección
  const [expandedCollections, setExpandedCollections] = useState<Record<string, boolean>>({});
  const isExpanded = (id: string) => expandedCollections[id] !== false; // default: abierto

  const toggleCollectionExpand = (id: string) => {
    setExpandedCollections(prev => ({ ...prev, [id]: !(prev[id] !== false) }));
  };

  // Crear nueva colección
  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    const finalAvatar = defaultImages[newColCategory] || defaultImages['Verdura'];
    const newCol: CropCollection = {
      id: `col_${Date.now()}`,
      producerId: producer.id,
      name: newColName.trim(),
      startDate: newColStartDate,
      status: 'Recién Sembrado',
      category: newColCategory,
      avatarImage: finalAvatar,
    };
    onAddCollection(newCol);
    setNewColName('');
    setNewColCategory('Verdura');
    setNewColStartDate(new Date().toISOString().split('T')[0]);
    setShowNewCollection(false);
  };

  const defaultImages: Record<string, string> = {
    Verdura: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDRx2Acc8rW6kUiNMGJwqm3Lt5KdCkiX_aaEFIPiDGL3-Q_7tbO5iP0QrHqwQJNp5kPXHb5hNTeZ9sfucs9rANiXJRTQ2MeLSXDi58mRM_a-FtYUp53WrjIOb2oL2iFc-Sb0QOu-yG-7kAW46baJmeDnwsLKhhWPAZjgLxPYaWefqPRGODx1GDyz_LG8LtrL52GpKBLjTXZwMsDH6bUZaRAPRwwGRcQnFUhV2zNOxHw-mLMPFc_scusr-NLxhPQiBeZccDlyrX0x9E',
    Tubérculo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-MUR1nCuL8MXgp9NoBLqhJz1P11QBJey-4g0nh_I8XI7eV81UPaypXKIRGCuRaPz68-xy2Zj_YMwnC6lnwq3mWKYK0x2_ngeQe9XSwmXZvTp5wfMEuBxFzndO-PVFckasJD1gc65rGzxwOJtmkkpkVjPBUNYvrpTue7wPVsgbMqO7K7Rt7oOHDYc_ccZlShXKVzcpAcAkGELdZbZaV9CKaEI4l06jy8oRCYPWYv0TBETaVyCNwakOi-K9E9C1ddp_JAPoxzAAeNU',
    Fruta: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLgw1onNw77noHmtrTWxu6AyvtY9RwvGZgp3Nq5JnfwOUzrEFOMK1UN5EGs0X7D6IlB7kBYgEPKqYJK1hDcpapT4y3tCRUuIM7bJKiIajDg6uRzzpJrR5vf1vumnaBrB1sPdvykDilek6olM1VQQUizaqq6aHelilynnAfayvD_jzAyROu7CfDy-qfUv-BvB6y-Jria9csDsEjIPheWmuovjUNqA8yECLMWM3Vk2yK02Yu4ehHGIZ5K8CKkALFl7On5y8mYRMp5B0',
    Grano: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCeA4pTTRBYKKEmqlCwzmMDxb5DYZj5lmK5cL1tBpaL6fwZJ3riWzj2itBpPucKdwSYJb1H1t7fTjPc_N-teSWfT2j6kK2x5iH5MBInRAGANuKFHgkq_mHjBWNgN-KvG_oudOP3qnr-Uwv8viBHqTxGeNW0__8PyKR2XEX_W7Fp4-7GeMq0ExOnrf2TQ_6_hZH663Ux5ajwiH2Bwhyb8nLjSLy9twiNuIgJ9n_qgMROPY2_eLf_stu7IYszdWlLuRiH4l06BtBUzoo',
  };

  // Agregar publicación a una colección específica
  const handleAddProductToCollection = (e: React.FormEvent, colId: string) => {
    e.preventDefault();
    if (!name || !price || !stock) return;

    const col = producerCollections.find(c => c.id === colId);
    const finalImg = imageUrl || defaultImages[category] || defaultImages['Verdura'];

    const newProd: Product = {
      id: `prod_${Date.now()}`,
      name,
      price: parseFloat(price),
      unit,
      imageUrl: finalImg,
      category: col ? col.category as any : category,
      producerId: producer.id,
      producerName: editProfileData.farmName,
      producerLocation: editProfileData.location,
      likes: 0,
      available: true,
      stock: parseInt(stock) || 0,
      tags: [],
      growthStage,
      progressComment: progressComment || 'Nueva publicación de lote.',
      date: new Date().toISOString().split('T')[0],
      collectionId: colId,
    };

    onAddProduct(newProd);
    setName(''); setPrice(''); setStock(''); setUnit('kg');
    setProgressComment(''); setGrowthStage('Recién Sembrado'); setImageUrl('');
    setShowAddProductFor(null);
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setEditName(product.name);
    setEditCategory(product.category);
    setEditUnit(product.unit);
    setEditPrice(product.price.toString());
    setEditStock(product.stock.toString());
    setEditComment(product.progressComment || '');
    setEditImageUrl(product.imageUrl);
    setEditGrowthStage(
      (product.growthStage === 'Agotado' ? 'Recién Sembrado' : product.growthStage) as 'Recién Sembrado' | 'En Crecimiento' | 'Listo para Cosecha'
    );
    setEditCollectionId(product.collectionId || '');
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const updatedProd: Product = {
      ...editingProduct,
      name: editName,
      category: editCategory,
      unit: editUnit,
      price: parseFloat(editPrice) || 0,
      stock: parseInt(editStock) || 0,
      progressComment: editComment,
      imageUrl: editImageUrl,
      growthStage: editGrowthStage,
      collectionId: editCollectionId || undefined,
    };
    if (onUpdateProduct) onUpdateProduct(updatedProd);
    setEditingProduct(null);
  };

  // Acción de simulación para solicitar certificado
  const handleSolicitarCertificado = (id: string) => {
    setCertificados(prev => prev.map(c => c.id === id ? { ...c, desc: `${c.desc} (Solicitud enviada a revisión)` } : c));
    alert('Tu solicitud de certificación ha sido enviada con éxito. Un inspector de AgroNova revisará tus cultivos.');
  };

  const inputCls = "w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 outline-none transition-all";
  const labelCls = "block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5";

  return (
    <div className="max-w-4xl mx-auto space-y-6">

      {/* ── Tarjeta de Perfil ── */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden">
        <div className="h-40 md:h-52 relative bg-slate-100">
          <img src={producer.bannerUrl} alt={editProfileData.farmName} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        <div className="relative px-6 pb-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between -mt-16 mb-4 relative max-w-xs sm:max-w-none mx-auto sm:mx-0">
            <div className="relative">
              <div className="w-28 h-28 rounded-[24px] bg-white p-1.5 shadow-xl border border-slate-100 overflow-hidden">
                <img src={producer.avatarUrl} alt={editProfileData.producerName} className="w-full h-full object-cover rounded-[18px]" />
              </div>
              <button
                onClick={() => setIsEditingProfile(!isEditingProfile)}
                className="absolute bottom-1 right-1 bg-white p-2.5 rounded-full shadow-lg text-slate-700 hover:text-emerald-600 border border-slate-100 hover:scale-110 active:scale-95 transition-all"
              >
                {isEditingProfile ? <Check size={16} /> : <Settings size={16} />}
              </button>
            </div>
            <div className="flex gap-2.5 mt-4 sm:mt-0">
              <button onClick={() => setShowCertificates(true)} className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all border border-emerald-200 flex items-center gap-1.5 shadow-sm">
                <Award size={14} /> Certificados
              </button>
            </div>
          </div>

          {isEditingProfile ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-left">
              {[
                { label: 'Nombre del Fundo / Finca', key: 'farmName', type: 'text' },
                { label: 'Productor Responsable', key: 'producerName', type: 'text' },
                { label: 'Ubicación', key: 'location', type: 'text' },
                { label: 'Correo Electrónico', key: 'email', type: 'email' },
              ].map(({ label, key, type }) => (
                <div key={key} className="space-y-1">
                  <label className={labelCls}>{label}</label>
                  <input type={type} value={(editProfileData as any)[key]} onChange={(e) => setEditProfileData({ ...editProfileData, [key]: e.target.value })} className={inputCls} />
                </div>
              ))}
              <div className="space-y-1 md:col-span-2">
                <label className={labelCls}>Teléfono de Contacto</label>
                <input type="text" value={editProfileData.phone} onChange={(e) => setEditProfileData({ ...editProfileData, phone: e.target.value })} className={inputCls} />
              </div>
            </div>
          ) : (
            <div className="space-y-3 mt-4">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 justify-center sm:justify-start">
                  <h1 className="text-2xl font-black text-slate-800 tracking-tight">{editProfileData.farmName}</h1>
                  {producer.isVerified && <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 rounded-full px-2 py-0.5 w-fit mx-auto sm:mx-0 uppercase tracking-wide">Verificado</span>}
                </div>
                <p className="text-xs font-semibold text-slate-500 mt-0.5">Por: {editProfileData.producerName}</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-4 pt-4 border-t border-slate-100 text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-emerald-500" />{editProfileData.location}</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1.5"><Mail size={14} className="text-emerald-500" />{editProfileData.email}</span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1.5"><Phone size={14} className="text-emerald-500" />{editProfileData.phone}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Estadísticas ── */}
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Tus Lotes</span>
          <span className="text-xl font-black text-slate-800 block mt-1">{ownProducts.length} Activos</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Reputación</span>
          <span className="text-xl font-black text-slate-800 flex items-center justify-center gap-1 mt-1">
            <Star size={18} className="fill-amber-400 text-amber-400" /> {producer.rating}
          </span>
        </div>
      </div>

      {/* ── Pestañas (Igual de ancho que el Perfil, max-w-4xl) ── */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 max-w-4xl mx-auto">
        {[
          { id: 'publicaciones', label: 'Mis publicaciones', color: 'emerald' },
          { id: 'favoritos', label: 'Favoritos', color: 'rose', icon: <Heart size={13} className={activeTab === 'favoritos' ? 'fill-current' : ''} /> },
          { id: 'siguiendo', label: 'Siguiendo', color: 'emerald', icon: <Users size={13} /> },
          { id: 'seguidores', label: 'Seguidores', color: 'emerald', icon: <Users size={13} /> },
        ].map(({ id, label, color, icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`flex-1 min-w-[110px] flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs transition-colors ${
              activeTab === id
                ? color === 'rose' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-700'
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* ── Contenido Pestañas ── */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>

        {/* PUBLICACIONES */}
        {activeTab === 'publicaciones' && (
          <div className="space-y-5">

            {/* Barra de búsqueda + filtros + botón Nueva Colección */}
            <div className="bg-white border border-slate-100 shadow-sm rounded-3xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Colecciones de cultivo</h3>
                  <p className="text-[11px] text-slate-400">Cada colección representa un producto con sus fases de crecimiento</p>
                </div>
                <button
                  onClick={() => setShowNewCollection(true)}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-1.5 self-start sm:self-auto"
                >
                  <Folder size={14} /> Nueva Colección
                </button>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-slate-50">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input type="text" placeholder="Buscar lote..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs outline-none" />
                </div>
                <div className="flex gap-1.5 overflow-x-auto w-full pb-1">
                  {ownCategories.map(cat => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition-all ${selectedCategory === cat ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-100 hover:bg-slate-50'}`}>{cat}</button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Nueva Colección */}
            <AnimatePresence>
              {showNewCollection && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowNewCollection(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10">
                    <form onSubmit={handleCreateCollection} className="space-y-4">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                        <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="text-emerald-600" size={16} /> Nueva Colección de Cultivo
                        </h3>
                        <button type="button" onClick={() => setShowNewCollection(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                      </div>
                      <div>
                        <label className={labelCls}>Nombre del Producto / Colección *</label>
                        <input type="text" placeholder="Ej: Papa Amarilla Huamantanga" value={newColName} onChange={e => setNewColName(e.target.value)} className={inputCls} required />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelCls}>Categoría *</label>
                          <select value={newColCategory} onChange={e => setNewColCategory(e.target.value as any)} className={inputCls}>
                            <option value="Verdura">Verdura</option>
                            <option value="Tubérculo">Tubérculo</option>
                            <option value="Grano">Grano</option>
                            <option value="Fruta">Fruta</option>
                            <option value="Hierba">Hierba</option>
                            <option value="Lácteo">Lácteo</option>
                            <option value="Otros">Otros</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelCls}>Fecha de Inicio *</label>
                          <input type="date" value={newColStartDate} onChange={e => setNewColStartDate(e.target.value)} className={inputCls} required />
                        </div>
                      </div>
                      <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
                        <button type="button" onClick={() => setShowNewCollection(false)} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-600">Cancelar</button>
                        <button type="submit" className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md">Crear Colección</button>
                      </div>
                    </form>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* Colecciones del Productor */}
            {producerCollections.length === 0 && (
              <div className="text-center py-12 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                <Folder size={36} className="mx-auto text-slate-300 mb-3" />
                <p className="text-sm font-bold text-slate-500">No tienes colecciones aún</p>
                <p className="text-xs text-slate-400 mt-1">Crea una colección para empezar a publicar lotes de cultivo.</p>
              </div>
            )}

            {producerCollections.map(col => {
              const groupProducts = groupedProducts.groups[col.id] || [];
              if (groupProducts.length === 0 && searchQuery && selectedCategory !== 'Todas') return null;
              const expanded = isExpanded(col.id);

              return (
                <div key={col.id} className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
                  {/* Header colección */}
                  <div className="p-4 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex items-center justify-between">
                    <button onClick={() => toggleCollectionExpand(col.id)} className="flex items-center gap-3 flex-1 text-left">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-700">
                        <Folder size={18} />
                      </div>
                      <div>
                        <h4 className="font-extrabold text-sm text-slate-800">{col.name}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                          <Clock size={9} /> Desde {col.startDate} &bull; {col.category} &bull; {groupProducts.length} lote(s)
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setShowAddProductFor(col.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-all"
                      >
                        <Plus size={12} /> Nueva publicación
                      </button>
                      <button onClick={() => toggleCollectionExpand(col.id)} className="text-slate-400 hover:text-slate-600 p-1">
                        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Formulario nueva publicación dentro de colección */}
                  <AnimatePresence>
                    {showAddProductFor === col.id && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-b border-slate-100">
                        <form onSubmit={(e) => handleAddProductToCollection(e, col.id)} className="p-5 bg-emerald-50/30 space-y-4">
                          <p className="text-xs font-black text-emerald-800 uppercase tracking-wider">Agregar publicación a «{col.name}»</p>
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className={labelCls}>Nombre / Fase *</label>
                              <input type="text" placeholder="Ej: Papa Amarilla - Recién Sembrado" value={name} onChange={e => setName(e.target.value)} className={inputCls} required />
                            </div>
                            <div>
                              <label className={labelCls}>Estado del Cultivo *</label>
                              <select value={growthStage} onChange={e => setGrowthStage(e.target.value as any)} className={inputCls}>
                                <option value="Recién Sembrado">Recién Sembrado</option>
                                <option value="En Crecimiento">En Crecimiento</option>
                                <option value="Listo para Cosecha">Listo para Cosecha</option>
                              </select>
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-3">
                            <div>
                              <label className={labelCls}>Precio S/. *</label>
                              <input type="number" step="0.01" value={price} onChange={e => setPrice(e.target.value)} className={inputCls} required />
                            </div>
                            <div>
                              <label className={labelCls}>Stock *</label>
                              <input type="number" value={stock} onChange={e => setStock(e.target.value)} className={inputCls} required />
                            </div>
                            <div>
                              <label className={labelCls}>Unidad *</label>
                              <select value={unit} onChange={e => setUnit(e.target.value)} className={inputCls}>
                                <option value="kg">kg</option>
                                <option value="saco">Saco</option>
                                <option value="malla">Malla</option>
                                <option value="docena">Docena</option>
                                <option value="caja">Caja</option>
                              </select>
                            </div>
                          </div>
                          <div>
                            <label className={labelCls}>Comentario de progreso</label>
                            <input type="text" placeholder="Ej: Brotes emergiendo con vigor..." value={progressComment} onChange={e => setProgressComment(e.target.value)} className={inputCls} />
                          </div>
                          <div className="flex justify-end gap-2">
                            <button type="button" onClick={() => setShowAddProductFor(null)} className="px-4 py-2 bg-white text-slate-600 font-bold text-xs rounded-xl border border-slate-200 hover:bg-slate-50">Cancelar</button>
                            <button type="submit" className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-emerald-700">Publicar</button>
                          </div>
                        </form>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Lista de lotes */}
                  <AnimatePresence>
                    {expanded && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="divide-y divide-slate-100 overflow-hidden">
                        {groupProducts.length > 0 ? groupProducts.map((prod) => (
                          <div key={prod.id} className="p-4 pl-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex gap-3 items-center">
                              <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                                <img src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${STAGE_COLORS[prod.growthStage] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                                    {prod.growthStage}
                                  </span>
                                  {prod.isEdited && (
                                    <span className="text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                      <Pencil size={8} /> Editado
                                    </span>
                                  )}
                                </div>
                                <h5 className="text-xs font-extrabold text-slate-800 leading-tight mt-0.5">{prod.name}</h5>
                                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[11px] text-slate-500">
                                  <span className="font-bold text-slate-700">S/. {prod.price.toFixed(2)} / {prod.unit}</span>
                                  <span className="text-slate-300">•</span>
                                  <span className="font-bold text-blue-600">Stock: {prod.stock}</span>
                                  <span className="text-slate-300">•</span>
                                  <span className="flex items-center gap-0.5 text-slate-400"><Clock size={9} />{prod.date}</span>
                                </div>
                                {prod.progressComment && <p className="text-[11px] text-slate-400 italic mt-0.5">"{prod.progressComment}"</p>}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                              <button onClick={() => onToggleAvailability(prod.id)} className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 border transition-all ${prod.available ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                                {prod.available ? <Eye size={12} /> : <EyeOff size={12} />}
                                {prod.available ? 'Visible' : 'Pausado'}
                              </button>
                              <button onClick={() => handleEditClick(prod)} className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold rounded-xl border border-slate-200 flex items-center gap-1">
                                <Edit2 size={12} /> Editar
                              </button>
                              <button onClick={() => onDeleteProduct(prod.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        )) : (
                          <div className="p-4 text-center text-xs text-slate-400 italic">
                            Sin publicaciones en esta colección aún. Usa «Nueva publicación» para agregar fases.
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Lotes individuales (sin colección) */}
            {groupedProducts.ungrouped.length > 0 && (
              <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-100 flex items-center gap-2.5 bg-slate-50/50">
                  <Folder size={18} className="text-slate-400" />
                  <h4 className="font-extrabold text-sm text-slate-700">Publicaciones Individuales</h4>
                </div>
                <div className="divide-y divide-slate-100">
                  {groupedProducts.ungrouped.map(prod => (
                    <div key={prod.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex gap-3 items-center">
                        <div className="w-14 h-14 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                          <img src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">{prod.category}</span>
                            <span className={`text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border ${STAGE_COLORS[prod.growthStage] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>{prod.growthStage}</span>
                            {prod.isEdited && <span className="text-[9px] font-bold bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded-full flex items-center gap-0.5"><Pencil size={8} /> Editado</span>}
                          </div>
                          <h5 className="text-xs font-extrabold text-slate-800 mt-0.5">{prod.name}</h5>
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 text-[11px] text-slate-500">
                            <span className="font-bold text-slate-700">S/. {prod.price.toFixed(2)} / {prod.unit}</span>
                            <span className="text-slate-300">•</span>
                            <span className="font-bold text-blue-600">Stock: {prod.stock}</span>
                            <span className="text-slate-300">•</span>
                            <span className="flex items-center gap-0.5 text-slate-400"><Clock size={9} />{prod.date}</span>
                          </div>
                          {prod.progressComment && <p className="text-[11px] text-slate-400 italic mt-0.5">"{prod.progressComment}"</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                        <button onClick={() => onToggleAvailability(prod.id)} className={`px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1 border transition-all ${prod.available ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                          {prod.available ? <Eye size={12} /> : <EyeOff size={12} />}
                          {prod.available ? 'Visible' : 'Pausado'}
                        </button>
                        <button onClick={() => handleEditClick(prod)} className="px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold rounded-xl border border-slate-200 flex items-center gap-1">
                          <Edit2 size={12} /> Editar
                        </button>
                        <button onClick={() => onDeleteProduct(prod.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* FAVORITOS */}
        {activeTab === 'favoritos' && (
          favProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favProducts.map(product => (
                <AnuncioCard key={product.id} product={product} onLike={() => onLike(product.id)} isLiked={true} onMeInteresa={() => {}} onSelectProducer={onSelectProducer} userRole="buyer" onClickCard={() => {}} />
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

        {/* SIGUIENDO */}
        {activeTab === 'siguiendo' && (
          followedList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {followedList.map(p => (
                <div key={p.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-slate-200">
                    <img src={p.avatarUrl} alt={p.producerName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-bold text-slate-800 line-clamp-1">{p.farmName}</h4>
                    <p className="text-xs text-slate-500">{p.producerName}</p>
                    <p className="text-xs font-medium text-emerald-600 mt-1 flex items-center gap-1"><MapPin size={10} /> {p.location}</p>
                  </div>
                  <button onClick={() => onSelectProducer(p.id)} className="shrink-0 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl transition-colors">Ver Finca</button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm">
              <Users size={48} className="mx-auto text-slate-200 mb-4" />
              <h3 className="text-lg font-bold text-slate-800">No sigues a nadie</h3>
              <p className="text-slate-500 text-sm mt-1">Sigue productores para recibir alertas directas.</p>
            </div>
          )
        )}

        {/* SEGUIDORES (Compradores reales y activos) */}
        {activeTab === 'seguidores' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {seguidoresList.map(s => (
              <div key={s.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                <div className="w-14 h-14 rounded-full overflow-hidden shrink-0 border border-slate-200 bg-slate-50">
                  <img src={s.avatar} alt={s.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h4 className="font-bold text-slate-800">{s.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide leading-none mb-1.5">{s.type}</p>
                  <p className="text-xs font-medium text-emerald-600 flex items-center gap-1"><MapPin size={10} /> {s.location}</p>
                </div>
                <span className="shrink-0 text-[10px] bg-slate-100 text-slate-600 font-bold px-3 py-1.5 rounded-xl border border-slate-200/50">
                  Comprador Activo
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* ── Modal Certificados ── */}
      <AnimatePresence>
        {showCertificates && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowCertificates(false)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
                <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider flex items-center gap-1.5"><Award className="text-emerald-600" /> Certificados de la Finca</h3>
                <button onClick={() => setShowCertificates(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
              </div>
              <div className="space-y-3">
                {certificados.map(c => (
                  <div key={c.id} className={`flex items-center justify-between p-3.5 border rounded-2xl transition-all ${c.verified ? 'bg-emerald-50/40 border-emerald-150' : 'bg-slate-50/50 border-slate-200'}`}>
                    <div className="flex items-center gap-3">
                      <Award className={`shrink-0 ${c.verified ? 'text-emerald-600 animate-pulse' : 'text-slate-400'}`} size={24} />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800">{c.title}</h4>
                        <p className="text-[9px] text-slate-500 pr-2">{c.desc}</p>
                      </div>
                    </div>
                    {c.verified ? (
                      <div className="bg-emerald-500 text-white p-1 rounded-full shadow-sm shrink-0" title="Verificado">
                        <Check size={12} strokeWidth={3} />
                      </div>
                    ) : (
                      <button 
                        onClick={() => handleSolicitarCertificado(c.id)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[10px] px-2.5 py-1.5 rounded-xl shrink-0 transition-colors"
                      >
                        Solicitar
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button onClick={() => setShowCertificates(false)} className="w-full mt-6 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 rounded-xl transition-all">Cerrar</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Modal Editar Publicación ── */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditingProduct(null)} className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 z-10 max-h-[90vh] overflow-y-auto">
              <form onSubmit={handleUpdateSubmit} className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-black text-slate-800 text-sm uppercase tracking-wider">Editar publicación</h3>
                  <button type="button" onClick={() => setEditingProduct(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
                </div>

                <div>
                  <label className={labelCls}>Nombre del Producto *</label>
                  <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className={inputCls} required />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelCls}>Precio Sugerido S/. *</label>
                    <input type="number" step="0.01" value={editPrice} onChange={e => setEditPrice(e.target.value)} className={inputCls} required />
                  </div>
                  <div>
                    <label className={labelCls}>Stock Disponible *</label>
                    <input type="number" value={editStock} onChange={e => setEditStock(e.target.value)} className={inputCls} required />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className={labelCls}>Unidad *</label>
                    <select value={editUnit} onChange={e => setEditUnit(e.target.value)} className={inputCls}>
                      <option value="kg">kg</option>
                      <option value="saco">Saco</option>
                      <option value="malla">Malla</option>
                      <option value="docena">Docena</option>
                      <option value="caja">Caja</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Categoría *</label>
                    <select value={editCategory} onChange={e => setEditCategory(e.target.value as any)} className={inputCls}>
                      <option value="Verdura">Verdura</option>
                      <option value="Tubérculo">Tubérculo</option>
                      <option value="Grano">Grano</option>
                      <option value="Fruta">Fruta</option>
                      <option value="Hierba">Hierba</option>
                      <option value="Lácteo">Lácteo</option>
                      <option value="Otros">Otros</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Estado del Cultivo *</label>
                    <select value={editGrowthStage} onChange={e => setEditGrowthStage(e.target.value as any)} className={inputCls}>
                      <option value="Recién Sembrado">Recién Sembrado</option>
                      <option value="En Crecimiento">En Crecimiento</option>
                      <option value="Listo para Cosecha">Listo para Cosecha</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Asociar a Colección</label>
                  <select value={editCollectionId} onChange={e => setEditCollectionId(e.target.value)} className={inputCls}>
                    <option value="">Sin colección</option>
                    {producerCollections.map(col => (
                      <option key={col.id} value={col.id}>{col.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelCls}>Comentario de progreso del lote</label>
                  <textarea value={editComment} onChange={e => setEditComment(e.target.value)} className={`${inputCls} h-16 resize-none`} />
                </div>

                <div>
                  <label className={labelCls}>URL de Imagen</label>
                  <input type="url" value={editImageUrl} onChange={e => setEditImageUrl(e.target.value)} className={inputCls} />
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button type="button" onClick={() => setEditingProduct(null)} className="px-5 py-2.5 bg-slate-100 rounded-xl text-xs font-bold text-slate-600">Cancelar</button>
                  <button type="submit" className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">Guardar Cambios</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default PerfilProductor;