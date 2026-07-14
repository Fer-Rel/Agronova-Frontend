import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Check, Trash2, AlertCircle, Sprout } from 'lucide-react';
import { Notification } from '../hooks/useNotificaciones';

interface NotificacionesProps {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
  onNavigateHome: () => void;
  onSelectBuyer?: (name: string) => void;
  onSelectProducer?: (id: string) => void;
  userRole?: string;
}

export const Notificaciones: React.FC<NotificacionesProps> = ({
  notifications,
  onMarkAsRead,
  onClearAll,
  onNavigateHome,
  onSelectBuyer,
  onSelectProducer,
  userRole,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter((not) => {
    if (filterType === 'unread') return !not.isRead;
    return true;
  });

  return (
    <div className="space-y-8 pb-16 max-w-3xl mx-auto">
      {/* Encabezado */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-2">
            <Bell size={24} className="text-emerald-600" />
            Notificaciones y Alertas
          </h1>
          <p className="text-xs text-slate-500 mt-1">Sigue el estado de tus ofertas, negociaciones abiertas y variaciones de precio en tiempo real.</p>
        </div>

        {notifications.length > 0 && (
          <button
            id="clear-all-notif"
            onClick={onClearAll}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1"
          >
            <Trash2 size={14} />
            Limpiar Todo
          </button>
        )}
      </div>

      {/* Fila de filtros y estadísticas */}
      <div className="flex items-center justify-between bg-slate-50 border border-slate-100 p-4 rounded-2xl">
        <div className="flex gap-2">
          <button
            id="notif-filter-all"
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterType === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            Todas ({notifications.length})
          </button>
          <button
            id="notif-filter-unread"
            onClick={() => setFilterType('unread')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              filterType === 'unread'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            No leídas ({notifications.filter(n => !n.isRead).length})
          </button>
        </div>

        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
          <Sprout size={12} className="text-emerald-500" />
          Sincronizado vía AgroNova Link
        </span>
      </div>

      {/* Lista de Notificaciones */}
      <AnimatePresence mode="popLayout">
        {filteredNotifications.length > 0 ? (
          <div className="space-y-4">
            {filteredNotifications.map((not) => (
              <motion.div
                key={not.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className={`p-5 rounded-3xl border transition-all flex items-start gap-4 ${
                  not.isRead
                    ? 'bg-white border-slate-100 opacity-75'
                    : 'bg-emerald-50/40 border-emerald-100 shadow-sm'
                }`}
              >
                {/* Icono visual según tipo */}
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                  not.type === 'success'
                    ? 'bg-emerald-100 text-emerald-700'
                    : not.type === 'alert'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  <Bell size={18} />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      {not.title}
                      {!not.isRead && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      )}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-semibold">{not.time}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-normal flex flex-wrap items-center gap-1.5">
                    {not.message}
                    {not.message.includes('comprador') && onSelectBuyer && (
                      <button 
                        onClick={() => onSelectBuyer('Juan Pérez')}
                        className="text-xs font-bold text-emerald-650 hover:text-emerald-700 hover:underline text-emerald-600"
                      >
                        • Ver perfil comprador
                      </button>
                    )}
                    {(not.message.includes('publicar') || not.message.includes('productor')) && onSelectProducer && (
                      <button 
                        onClick={() => onSelectProducer('finca_el_manantial')}
                        className="text-xs font-bold text-emerald-650 hover:text-emerald-700 hover:underline text-emerald-600"
                      >
                        • Ver perfil productor
                      </button>
                    )}
                  </p>
                </div>

                {/* Acción para marcar como leído */}
                {!not.isRead && (
                  <button
                    id={`mark-read-btn-${not.id}`}
                    onClick={() => onMarkAsRead(not.id)}
                    className="p-1.5 bg-white hover:bg-slate-100 border border-slate-200 rounded-full text-slate-500 hover:text-slate-800 transition-colors shrink-0"
                    title="Marcar como leído"
                  >
                    <Check size={14} />
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 bg-slate-50 rounded-[28px] border border-dashed border-slate-200"
          >
            <AlertCircle className="mx-auto text-slate-400 mb-3" size={32} />
            <h3 className="text-sm font-bold text-slate-800">No hay notificaciones</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Te avisaremos tan pronto como recibas ofertas o actualizaciones del mercado agrícola.</p>
            <button
              id="notif-back-feed"
              onClick={onNavigateHome}
              className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all"
            >
              Volver al Feed de Productos
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};