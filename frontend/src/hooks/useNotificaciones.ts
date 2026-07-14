import { useState, useCallback } from 'react';

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'alert';
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'not_1',
    title: 'Nueva oferta recibida',
    message: 'El comprador Juan Pérez ha realizado una oferta por tu lote de Papas Nativas.',
    time: 'Hace 5 minutos',
    isRead: false,
    type: 'success',
  },
  {
    id: 'not_2',
    title: 'Perfil Verificado',
    message: '¡Felicidades! La documentación de tu finca ha sido aprobada por el administrador.',
    time: 'Hace 2 horas',
    isRead: false,
    type: 'success',
  },
  {
    id: 'not_3',
    title: 'Precio de Mercado',
    message: 'Alerta: El precio promedio del Limón Sutil ha aumentado un 15% esta semana.',
    time: 'Hace 1 día',
    isRead: true,
    type: 'info',
  }
];

export function useNotificaciones() {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);

  const addNotification = useCallback((title: string, message: string, type: 'info' | 'success' | 'alert' = 'info') => {
    const newNotification: Notification = {
      id: `not_${Date.now()}`,
      title,
      message,
      time: 'Justo ahora',
      isRead: false,
      type,
    };
    setNotifications((prev) => [newNotification, ...prev]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((not) => (not.id === id ? { ...not, isRead: true } : not))
    );
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  return {
    notifications,
    addNotification,
    markAsRead,
    clearAll,
    unreadCount: notifications.filter((not) => !not.isRead).length,
  };
}
