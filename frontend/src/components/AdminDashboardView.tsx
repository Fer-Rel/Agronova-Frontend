import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VerificationRequest, Product, Producer } from '../types';
import { Shield, Users, Sprout, CheckCircle2, XCircle, Trash2, Award, Edit2, Check, Settings, Eye, Mail, User, ShieldCheck, Phone, MapPin, EyeOff, Search } from 'lucide-react';

interface AdminDashboardViewProps {
  requests: VerificationRequest[];
  onApproveRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  products: Product[];
  producers: Producer[];
  onDeleteProduct: (id: string) => void;
  onNavigate: (view: 'feed' | 'public_profile' | 'private_profile' | 'admin' | 'login') => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  requests,
  onApproveRequest,
  onRejectRequest,
  products,
  producers,
  onDeleteProduct,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'publicaciones' | 'usuarios' | 'ajustes'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Toast de notificación
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Ajustes de Perfil del Admin
  const [adminProfile, setAdminProfile] = useState({
    name: 'Admin Principal',
    email: 'admin@agronova.com',
    phone: '+51 987 654 321',
    location: 'Sede Central AgroNova, Lima',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
  });
  const [isEditingAdmin, setIsEditingAdmin] = useState(false);
  const [editAdminName, setEditAdminName] = useState(adminProfile.name);
  const [editAdminEmail, setEditAdminEmail] = useState(adminProfile.email);
  const [editAdminPhone, setEditAdminPhone] = useState(adminProfile.phone);
  const [editAdminLocation, setEditAdminLocation] = useState(adminProfile.location);

  const handleSaveAdminProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setAdminProfile({
      ...adminProfile,
      name: editAdminName,
      email: editAdminEmail,
      phone: editAdminPhone,
      location: editAdminLocation
    });
    setIsEditingAdmin(false);
    showToast('Perfil de Administrador actualizado correctamente.');
  };

  // Lista de usuarios registrados de la plataforma (estéticos + dinámicos de producers)
  const listUsuarios = useMemo(() => {
    const list = [
      { name: adminProfile.name, email: adminProfile.email, role: 'Admin', avatar: adminProfile.avatar },
      { name: 'Roberto Gómez', email: 'roberto.gomez@gmail.com', role: 'Comprador', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' },
      { name: 'María del Carmen', email: 'maria.carmen@ecotienda.pe', role: 'Comprador', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
      { name: 'Carlos Torres', email: 'carlos.torres@gmail.com', role: 'Comprador', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80' },
    ];
    // Agregar productores activos
    producers.forEach(p => {
      list.push({
        name: p.producerName,
        email: `${p.producerName.toLowerCase().replace(/\s+/g, '')}@finca.com`,
        role: 'Productor',
        avatar: p.avatarUrl
      });
    });
    return list;
  }, [producers, adminProfile]);

  // Moderar y borrar producto
  const handleModeracionBorrar = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de que deseas eliminar/moderar la publicación "${name}"?`)) {
      onDeleteProduct(id);
      showToast(`Publicación "${name}" eliminada por moderación.`);
    }
  };

  // Solicitudes aprobadas/rechazadas
  const handleApprove = (id: string, farm: string) => {
    onApproveRequest(id);
    showToast(`Solicitud de verificado para "${farm}" aprobada con éxito.`);
  };

  const handleReject = (id: string, farm: string) => {
    onRejectRequest(id);
    showToast(`Solicitud para "${farm}" rechazada.`);
  };

  // Filtrado de productos/usuarios por búsqueda
  const filteredProducts = useMemo(() => {
    return products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.producerName.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [products, searchQuery]);

  const filteredUsuarios = useMemo(() => {
    return listUsuarios.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()) || u.role.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [listUsuarios, searchQuery]);

  const inputCls = "w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 outline-none transition-all";
  const labelCls = "block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* ── Encabezado Admin ── */}
      <div className="bg-white rounded-[32px] border border-slate-100 shadow-xl overflow-hidden">
        <div className="h-36 md:h-44 relative bg-gradient-to-r from-emerald-800 to-slate-900 flex items-center justify-between px-8 text-white">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-[20px] bg-white p-1 shadow-lg border border-slate-100 overflow-hidden shrink-0">
              <img src={adminProfile.avatar} alt="Admin" className="w-full h-full object-cover rounded-[15px]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-black tracking-tight">{adminProfile.name}</h1>
                <span className="text-[10px] font-extrabold text-emerald-850 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Admin Principal
                </span>
              </div>
              <p className="text-xs text-slate-300 font-semibold">{adminProfile.email}</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('feed')} 
            className="bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-xs px-4 py-2.5 rounded-xl transition-all shadow-sm flex items-center gap-1.5 animate-none"
          >
            Volver a Tienda
          </button>
        </div>
      </div>

      {/* ── Estadísticas Simplificadas ── */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center animate-none">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Publicaciones Activas</span>
          <span className="text-xl font-black text-slate-800 block mt-1">{products.length} Lotes</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Total Usuarios</span>
          <span className="text-xl font-black text-slate-800 block mt-1">{listUsuarios.length} Registrados</span>
        </div>
        <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm text-center">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Pendientes Verificación</span>
          <span className="text-xl font-black text-amber-600 block mt-1">{requests.length} Solicitudes</span>
        </div>
      </div>

      {/* ── Barra de Pestañas (Igual de ancho, max-w-4xl) ── */}
      <div className="flex items-center justify-center gap-2 bg-white p-2 rounded-2xl shadow-sm border border-slate-100 max-w-4xl mx-auto">
        {[
          { id: 'dashboard', label: 'Dashboard & Verificaciones', icon: <Shield size={13} /> },
          { id: 'publicaciones', label: 'Moderación de Lotes', icon: <Sprout size={13} /> },
          { id: 'usuarios', label: 'Usuarios registrados', icon: <Users size={13} /> },
          { id: 'ajustes', label: 'Ajustes de Perfil', icon: <Settings size={13} /> },
        ].map(({ id, label, icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as any)}
            className={`flex-1 py-2.5 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 ${
              activeTab === id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* ── Contenido de Pestañas ── */}
      <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        
        {/* DASHBOARD & VERIFICACIONES */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">Solicitudes de Verificación Pendientes</h3>
              <p className="text-xs text-slate-400 mb-6">Revisa la documentación y aprueba o rechaza a los agricultores postulantes.</p>

              {requests.length === 0 ? (
                <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl animate-none">
                  <CheckCircle2 size={36} className="mx-auto text-emerald-500 mb-3" />
                  <p className="text-sm font-bold text-slate-700">¡Todo al día!</p>
                  <p className="text-xs text-slate-400 mt-1">No hay solicitudes de verificación pendientes por moderar.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {requests.map(req => (
                    <div key={req.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                          <img src={req.avatarUrl} alt={req.farmName} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-800">{req.farmName}</h4>
                          <p className="text-[11px] text-slate-500 font-semibold">{req.producerName} &bull; {req.location}</p>
                          <span className="text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-100 rounded-full px-2 py-0.5 mt-1 inline-block uppercase">
                            {req.documentationStatus}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button 
                          onClick={() => handleReject(req.id, req.farmName)}
                          className="bg-slate-50 hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 hover:border-rose-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <XCircle size={14} /> Rechazar
                        </button>
                        <button 
                          onClick={() => handleApprove(req.id, req.farmName)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 animate-none"
                        >
                          <CheckCircle2 size={14} /> Aprobar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODERACIÓN DE PUBLICACIONES */}
        {activeTab === 'publicaciones' && (
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4 animate-none">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-50">
              <div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Moderación de Lotes Activos</h3>
                <p className="text-xs text-slate-400">Elimina de la plataforma cualquier lote que no cumpla las normas.</p>
              </div>
              <div className="relative w-full sm:max-w-xs animate-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Buscar lote o productor..." 
                  value={searchQuery} 
                  onChange={e => setSearchQuery(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs outline-none" 
                />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl animate-none">
                <p className="text-xs text-slate-500">No se encontraron lotes que coincidan con la búsqueda.</p>
              </div>
            ) : (
              <div className="overflow-x-auto animate-none">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                      <th className="p-3">Lote</th>
                      <th className="p-3">Productor</th>
                      <th className="p-3">Precio / Unidad</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredProducts.map(prod => (
                      <tr key={prod.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-3 flex items-center gap-2">
                          <div className="w-9 h-9 rounded-lg bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                            <img src={prod.imageUrl} alt={prod.name} className="w-full h-full object-cover" />
                          </div>
                          <div>
                            <span className="font-extrabold text-slate-800 block line-clamp-1">{prod.name}</span>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{prod.category}</span>
                          </div>
                        </td>
                        <td className="p-3 font-semibold">{prod.producerName}</td>
                        <td className="p-3 font-bold text-slate-800">S/. {prod.price.toFixed(2)} / {prod.unit}</td>
                        <td className="p-3 font-semibold text-blue-600">{prod.stock} {prod.unit}s</td>
                        <td className="p-3 text-right">
                          <button 
                            onClick={() => handleModeracionBorrar(prod.id, prod.name)}
                            className="p-1.5 hover:bg-rose-50 text-rose-500 rounded-lg border border-transparent hover:border-rose-100 transition-all cursor-pointer"
                            title="Eliminar Publicación"
                          >
                            <Trash2 size={15} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* LISTA DE USUARIOS */}
        {activeTab === 'usuarios' && (
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-50">
              <div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Usuarios Registrados</h3>
                <p className="text-xs text-slate-400">Listado total de cuentas registradas en la base de datos de AgroNova.</p>
              </div>
              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  type="text" 
                  placeholder="Buscar usuario o rol..." 
                  value={searchQuery} 
                  onChange={e => setSearchQuery(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 rounded-xl pl-9 pr-3 py-2 text-xs outline-none" 
                />
              </div>
            </div>

            {filteredUsuarios.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-xs text-slate-500">No se encontraron usuarios que coincidan con la búsqueda.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100">
                      <th className="p-3">Avatar</th>
                      <th className="p-3">Nombre</th>
                      <th className="p-3">Correo electrónico</th>
                      <th className="p-3 text-right">Rol</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {filteredUsuarios.map((user, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-3">
                          <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-150 shrink-0 border border-slate-200">
                            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-3 font-extrabold text-slate-800">{user.name}</td>
                        <td className="p-3 font-semibold text-slate-500">{user.email}</td>
                        <td className="p-3 text-right">
                          <span className={`inline-block font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            user.role === 'Admin' 
                              ? 'bg-rose-50 text-rose-700 border-rose-200' 
                              : user.role === 'Productor'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* AJUSTES DE PERFIL DE ADMIN */}
        {activeTab === 'ajustes' && (
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-2">Ajustes del Perfil de Administrador</h3>
            <p className="text-xs text-slate-400 mb-6">Actualiza tu nombre, correo, datos de contacto o ubicación de la sede central.</p>

            {isEditingAdmin ? (
              <form onSubmit={handleSaveAdminProfile} className="space-y-4 max-w-xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Nombre Completo *</label>
                    <input 
                      type="text" 
                      value={editAdminName} 
                      onChange={e => setEditAdminName(e.target.value)} 
                      className={inputCls} 
                      required 
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Correo electrónico *</label>
                    <input 
                      type="email" 
                      value={editAdminEmail} 
                      onChange={e => setEditAdminEmail(e.target.value)} 
                      className={inputCls} 
                      required 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>Teléfono *</label>
                    <input 
                      type="text" 
                      value={editAdminPhone} 
                      onChange={e => setEditAdminPhone(e.target.value)} 
                      className={inputCls} 
                      required 
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Sede / Ubicación *</label>
                    <input 
                      type="text" 
                      value={editAdminLocation} 
                      onChange={e => setEditAdminLocation(e.target.value)} 
                      className={inputCls} 
                      required 
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                  <button 
                    type="button" 
                    onClick={() => setIsEditingAdmin(false)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold text-slate-650"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit" 
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1.5"
                  >
                    <Check size={14} strokeWidth={3} /> Guardar
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6 max-w-xl">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white p-1 border border-slate-100">
                    <img src={adminProfile.avatar} alt="Admin Avatar" className="w-full h-full object-cover rounded-xl" />
                  </div>
                  <div className="space-y-1.5 text-center sm:text-left flex-grow">
                    <h4 className="font-extrabold text-sm text-slate-800">{adminProfile.name}</h4>
                    <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1"><Mail size={12} className="text-slate-400" /> {adminProfile.email}</p>
                    <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1"><Phone size={12} className="text-slate-400" /> {adminProfile.phone}</p>
                    <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1"><MapPin size={12} className="text-slate-400" /> {adminProfile.location}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setEditAdminName(adminProfile.name);
                      setEditAdminEmail(adminProfile.email);
                      setEditAdminPhone(adminProfile.phone);
                      setEditAdminLocation(adminProfile.location);
                      setIsEditingAdmin(true);
                    }}
                    className="bg-white hover:bg-slate-50 text-slate-700 font-extrabold text-xs px-3.5 py-2 rounded-xl border border-slate-200 flex items-center gap-1"
                  >
                    <Edit2 size={12} /> Editar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

      </motion.div>

      {/* ── Toast de Notificaciones ── */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-slate-900 border border-slate-800 text-white font-sans text-xs font-bold py-3 px-5 rounded-xl shadow-2xl z-50 flex items-center gap-2"
          >
            <ShieldCheck size={16} className="text-emerald-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default AdminDashboardView;