import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_PRODUCTS, INITIAL_PRODUCERS, INITIAL_VERIFICATIONS, INITIAL_COLLECTIONS } from './mockData';
import { Product, Producer, VerificationRequest, CropCollection } from './types';

// Contexto y hooks
import { AuthProvider } from './contexts/AuthContext';
import { UserPreferencesProvider } from './contexts/UserPreferencesContexts'; // Importación añadida
import { useNotificaciones } from './hooks/useNotificaciones';

// Páginas de la nueva arquitectura
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { PerfilPublico } from './pages/PerfilPublico';
import { PerfilProductor } from './pages/PerfilProductor';
import PerfilComprador from './pages/PerfilComprador';
import { Notificaciones } from './pages/Notificaciones';
import { useAuth } from './hooks/useAuth';
import { RegistroComprador } from './pages/RegistroComprador';
import { RegistroProductor } from './pages/RegistroProductor';
import { PerfilCompradorPublico } from './pages/PerfilCompradorPublico';

// Importaciones de componentes existentes
import TopNavBar from './components/common/TopNavBar';
import AdminDashboardView from './components/AdminDashboardView';
import { Info, Sparkles, Sprout, Heart, User } from 'lucide-react';

export default function App() {
  return (
    <AuthProvider>
      <UserPreferencesProvider> {/* Provider añadido aquí */}
        <AppContent />
      </UserPreferencesProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const { user } = useAuth();
  // Estado de enrutamiento de navegación
  const [currentView, setCurrentView] = useState<'home' | 'notificaciones' | 'perfil_publico' | 'perfil_productor' | 'perfil_comprador' | 'perfil_comprador_publico' | 'login' | 'register_buyer' | 'register_producer' | 'admin'>('home');
  
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentView]);
  
  // Listas
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [collections, setCollections] = useState<CropCollection[]>(INITIAL_COLLECTIONS);
  const [producers, setProducers] = useState<Producer[]>(INITIAL_PRODUCERS);
  const [verifications, setVerifications] = useState<VerificationRequest[]>(INITIAL_VERIFICATIONS);
  
  // Manejador de colecciones
  const handleAddCollection = (newCol: CropCollection) => {
    setCollections(prev => [...prev, newCol]);
  };
  
  // Estados personalizados
  const [likedProducts, setLikedProducts] = useState<string[]>(['prod_4']); // Pre-like Col Rizada
  const [followedProducers, setFollowedProducers] = useState<string[]>(['finca_el_manantial']);
  const [selectedProducerId, setSelectedProducerId] = useState<string>('finca_el_manantial');
  const [isDemoGuideOpen, setIsDemoGuideOpen] = useState(true);

  // Hook para el centro de alertas
  const { notifications, addNotification, markAsRead, clearAll, unreadCount } = useNotificaciones();

  // Alternar "Me gusta"
  const handleToggleLike = (productId: string) => {
    setLikedProducts((prev) => {
      const isLiked = prev.includes(productId);
      const updated = isLiked ? prev.filter((id) => id !== productId) : [...prev, productId];
      
      // Agregar notificación personalizada para feedback de interacción
      if (!isLiked) {
        const prod = products.find(p => p.id === productId);
        if (prod) {
          addNotification(
            '¡Agregado a favoritos!',
            `Has guardado el lote de ${prod.name} en tus favoritos. Recibirás alertas si cambia de precio.`,
            'info'
          );
        }
      }
      return updated;
    });
  };

  // Acción "Me interesa"
  const handleMeInteresa = (product: Product) => {
    addNotification(
      'Interés registrado',
      `Has indicado que te interesa el lote de "${product.name}" de ${product.producerName}. Se ha enviado una notificación al productor.`,
      'success'
    );
  };

  // Agregar Producto (Acción del Dashboard del Productor)
  const handleAddProduct = (newProduct: Product) => {
    setProducts((prev) => [newProduct, ...prev]);
    
    // Simular que el comprador recibe notificación si sigue a este productor
    if (followedProducers.includes(newProduct.producerId)) {
      addNotification(
        'Nuevo producto de productor seguido',
        `${newProduct.producerName} acaba de publicar: ${newProduct.name}.`,
        'info'
      );
    } else {
      addNotification(
        'Nuevo Lote Publicado',
        `Tu lote de "${newProduct.name}" ha sido publicado en el mercado con éxito.`,
        'success'
      );
    }
  };

  // Alternar Disponibilidad (Acción del Productor)
  const handleToggleAvailability = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updatedAvailable = !p.available;
          addNotification(
            'Estado Actualizado',
            `El lote "${p.name}" ahora está ${updatedAvailable ? 'Disponible' : 'Pausado'}.`,
            'info'
          );
          return { ...p, available: updatedAvailable };
        }
        return p;
      })
    );
  };

  // Eliminar Producto (Acción del Productor)
  const handleDeleteProduct = (productId: string) => {
    const prod = products.find(p => p.id === productId);
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    if (prod) {
      addNotification(
        'Lote Removido',
        `El lote "${prod.name}" ha sido retirado de tu catálogo.`,
        'alert'
      );
    }
  };

  // Actualizar Producto (Edición del Productor)
  const handleUpdateProduct = (updatedProduct: Product) => {
    const updatedWithMeta: Product = {
      ...updatedProduct,
      isEdited: true,
      date: new Date().toISOString().split('T')[0]
    };
    setProducts((prev) => prev.map((p) => (p.id === updatedProduct.id ? updatedWithMeta : p)));
    addNotification(
      'Lote Actualizado',
      `Los detalles de tu lote "${updatedProduct.name}" han sido actualizados con éxito.`,
      'success'
    );
  };

  // Ver Perfil Público de un Comprador
  const [selectedBuyer, setSelectedBuyer] = useState<{
    name: string;
    avatarUrl: string;
    location: string;
    email: string;
    phone: string;
    buyerType: string;
    preferences: string[];
  }>({
    name: 'Juan Pérez',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    location: 'Miraflores, Lima',
    email: 'juan.perez@compras.pe',
    phone: '+51 987 654 321',
    buyerType: 'Restaurante / Negocio Gastronómico',
    preferences: ['Tomate Heirloom', 'Papa Amarilla', 'Col Rizada']
  });

  const handleSelectBuyer = (name: string) => {
    setSelectedBuyer({
      name: name,
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
      location: 'Miraflores, Lima',
      email: 'juan.perez@compras.pe',
      phone: '+51 987 654 321',
      buyerType: 'Restaurante / Negocio Gastronómico',
      preferences: ['Tomate Heirloom', 'Papa Amarilla', 'Col Rizada']
    });
    setCurrentView('perfil_comprador_publico');
  };

  // Manejadores de solicitudes de verificación
  const handleApproveRequest = (id: string) => {
    const req = verifications.find((r) => r.id === id);
    setVerifications((prev) => prev.filter((r) => r.id !== id));
    if (req) {
      // Crear nuevo registro de productor o actualizar estado
      const newProducer: Producer = {
        id: `finca_${Date.now()}`,
        farmName: req.farmName,
        producerName: req.producerName,
        avatarUrl: req.avatarUrl,
        bannerUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLgw1onNw77noHmtrTWxu6AyvtY9RwvGZgp3Nq5JnfwOUzrEFOMK1UN5EGs0X7D6IlB7kBYgEPKqYJK1hDcpapT4y3tCRUuIM7bJKiIajDg6uRzzpJrR5vf1vumnaBrB1sPdvykDilek6olM1VQQUizaqq6aHelilynnAfayvD_jzAyROu7CfDy-qfUv-BvB6y-Jria9csDsEjIPheWmuovjUNqA8yECLMWM3Vk2yK02Yu4ehHGIZ5K8CKkALFl7On5y8mYRMp5B0',
        rating: 5.0,
        reviewsCount: 1,
        description: 'Nueva finca registrada y verificada por el equipo administrativo de AgroNova. Comprometidos con el desarrollo rural sostenible.',
        location: req.location,
        showPhone: true,
        phone: '+51 999 888 777',
        isVerified: true,
        memberSince: '2026',
      };
      setProducers((prev) => [newProducer, ...prev]);
      addNotification(
        'Agricultor Verificado',
        `¡Felicidades! La finca "${req.farmName}" de "${req.producerName}" ha sido aprobada.`,
        'success'
      );
    }
  };

  const handleRejectRequest = (id: string) => {
    const req = verifications.find((r) => r.id === id);
    setVerifications((prev) => prev.filter((r) => r.id !== id));
    if (req) {
      addNotification(
        'Solicitud Rechazada',
        `La documentación de la finca "${req.farmName}" no cumple con los estándares mínimos.`,
        'alert'
      );
    }
  };

  // Manejadores de navegación
  const handleSelectProducer = (producerId: string) => {
    setSelectedProducerId(producerId);
    setCurrentView('perfil_publico');
  };

  const handleRegisterSuccess = (email: string) => {
    addNotification('Registro Completo', `Te damos la bienvenida a la comunidad de AgroNova.`, 'success');
    setCurrentView('home');
  };

  // Modelos de búsqueda
  const publicProducer = producers.find((p) => p.id === selectedProducerId) || producers[0];
  const loggedInProducer = producers.find((p) => p.id === 'finca_la_esperanza') || producers[1];

  return (
    <div className="bg-slate-50/40 min-h-screen text-slate-800 font-sans antialiased flex flex-col justify-between">
      
      {/* Barra de navegación cohesiva */}
      <TopNavBar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        unreadNotifications={unreadCount}
      />

      {/* Router de vistas principales */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentView === 'home' && (
              <Home
                products={products}
                onLike={handleToggleLike}
                likedProducts={likedProducts}
                userRole="buyer" // Simulación directa de comprador para pruebas
                onSelectProducer={handleSelectProducer}
                onMeInteresa={handleMeInteresa}
              />
            )}

            {currentView === 'perfil_publico' && (
              <PerfilPublico
                producer={publicProducer}
                products={products}
                collections={collections}
                onBack={() => setCurrentView('home')}
                onLike={handleToggleLike}
                likedProducts={likedProducts}
                userRole="buyer"
                onMeInteresa={handleMeInteresa}
              />
            )}

            {currentView === 'perfil_productor' && (
              <PerfilProductor
                producer={loggedInProducer}
                products={products}
                collections={collections}
                onAddCollection={handleAddCollection}
                likedProducts={likedProducts}
                followedProducers={followedProducers}
                onLike={handleToggleLike}
                onSelectProducer={handleSelectProducer}
                producers={producers}
                onAddProduct={handleAddProduct}
                onToggleAvailability={handleToggleAvailability}
                onDeleteProduct={handleDeleteProduct}
                onUpdateProduct={handleUpdateProduct}
              />
            )}

            {currentView === 'perfil_comprador' && (
              <PerfilComprador
                buyerUser={{
                  name: user?.name || 'Comprador AgroNova',
                  avatarUrl: user?.avatarUrl || 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80',
                  location: 'Lima, Perú'
                }}
                products={products}
                producers={producers}
                likedProducts={likedProducts}
                followedProducers={followedProducers}
                onLike={handleToggleLike}
                onMeInteresa={handleMeInteresa}
                onSelectProducer={handleSelectProducer}
              />
            )}

            {currentView === 'perfil_comprador_publico' && (
              <PerfilCompradorPublico
                buyer={selectedBuyer}
                onBack={() => setCurrentView('notificaciones')}
              />
            )}

            {currentView === 'notificaciones' && (
              <Notificaciones
                notifications={notifications}
                onMarkAsRead={markAsRead}
                onClearAll={clearAll}
                onNavigateHome={() => setCurrentView('home')}
                onSelectBuyer={handleSelectBuyer}
                onSelectProducer={handleSelectProducer}
                userRole={user?.role}
              />
            )}

            {currentView === 'login' && (
              <Login
                onSuccess={() => {
                  addNotification('Sesión Iniciada', 'Has ingresado correctamente a la plataforma.', 'success');
                  setCurrentView('home');
                }}
                onNavigateToRegister={(role) => {
                  setCurrentView(role === 'buyer' ? 'register_buyer' : 'register_producer');
                }}
              />
            )}

            {currentView === 'register_buyer' && (
              <RegistroComprador
                onBack={() => setCurrentView('login')}
                onSuccess={handleRegisterSuccess}
              />
            )}

            {currentView === 'register_producer' && (
              <RegistroProductor
                onBack={() => setCurrentView('login')}
                onSuccess={handleRegisterSuccess}
              />
            )}

            {currentView === 'admin' && (
              <AdminDashboardView
                requests={verifications}
                onApproveRequest={handleApproveRequest}
                onRejectRequest={handleRejectRequest}
                products={products}
                producers={producers}
                onDeleteProduct={handleDeleteProduct}
                onNavigate={(view) => {
                  if (view === 'feed') setCurrentView('home');
                  if (view === 'private_profile') setCurrentView('perfil_productor');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Pie de página de copyright */}
      <footer className="border-t border-slate-100 bg-white py-6 text-center text-xs text-slate-400">
        <p>© 2026 AgroNova S.A. Todos los derechos reservados. Desarrollado con ❤️ para los agricultores del Perú.</p>
      </footer>
    </div>
  );
}