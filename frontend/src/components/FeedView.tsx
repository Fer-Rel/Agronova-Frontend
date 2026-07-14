import { motion } from 'motion/react';
import { Product } from '../types';

interface FeedViewProps {
  products: Product[];
  searchQuery: string;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onToggleLike: (productId: string) => void;
  likedProducts: string[];
  onSelectProducer: (producerId: string) => void;
  onAddToCart: () => void;
}

const CATEGORIES = [
  'Todos',
  'Fruta',
  'Verdura',
  'Tubérculo',
  'Grano',
  'Hierba',
  'Lácteo',
  'Otros',
];

export default function FeedView({
  products,
  searchQuery,
  selectedCategory,
  setSelectedCategory,
  onToggleLike,
  likedProducts,
  onSelectProducer,
  onAddToCart,
}: FeedViewProps) {
  // Filtrar productos basados en la categoría y la consulta de búsqueda
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'Todos' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.producerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.producerLocation.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-[72px] flex flex-col min-h-screen bg-background text-on-background">
      {/* Barra de filtro horizontal de categorías */}
      <nav className="sticky top-[72px] z-40 bg-surface/90 backdrop-blur-md w-full border-b border-surface-container-highest py-3 px-4 md:px-8 overflow-x-auto hide-scrollbar flex items-center gap-2">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full whitespace-nowrap font-sans font-semibold text-sm transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-tertiary-fixed text-primary hover:bg-primary-container hover:text-on-primary-container'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </nav>

      {/* Contenido principal */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-8 py-6">
        {/* Información de resultados */}
        <div className="mb-6 flex justify-between items-center">
          <h2 className="font-sans text-xl md:text-2xl font-bold text-on-surface">
            {selectedCategory === 'Todos' ? 'Todos los Productos' : `Categoría: ${selectedCategory}`}
          </h2>
          <span className="font-sans text-sm text-on-surface-variant font-medium">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'producto encontrado' : 'productos encontrados'}
          </span>
        </div>

        {/* Cuadrícula de productos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((p) => {
              const isLiked = likedProducts.includes(p.id);
              return (
                <motion.article
                  key={p.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className={`bg-surface-container-lowest rounded-xl border border-surface-container-highest overflow-hidden flex flex-col ambient-shadow group hover-lift relative ${
                    !p.available ? 'opacity-75 grayscale-[0.1]' : ''
                  }`}
                >
                  {/* Contenedor de la imagen */}
                  <div className="relative w-full aspect-[4/3] bg-surface-container overflow-hidden">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src={p.imageUrl}
                      alt={p.name}
                      loading="lazy"
                    />

                    {/* Badge de Agotado */}
                    {!p.available && (
                      <div className="absolute top-3 right-3 bg-surface-variant text-on-surface-variant font-sans font-bold text-xs px-2.5 py-1 rounded-full shadow-sm">
                        Agotado
                      </div>
                    )}

                    {/* Badge de Categoría */}
                    {p.available && (
                      <div className="absolute top-3 left-3 bg-primary-container/90 text-on-primary-container backdrop-blur-sm font-sans font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-sm capitalize">
                        {p.category}
                      </div>
                    )}
                  </div>

                  {/* Contenido del cuerpo */}
                  <div className="p-4 flex flex-col flex-1 gap-1">
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-sans text-base font-bold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                        {p.name}
                      </h3>

                      {/* Botón de favoritos */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleLike(p.id);
                        }}
                        className={`flex flex-col items-center shrink-0 cursor-pointer select-none transition-transform duration-100 active:scale-90 ${
                          isLiked ? 'text-error' : 'text-outline hover:text-error'
                        }`}
                        title={isLiked ? 'Quitar de favoritos' : 'Agregar a favoritos'}
                      >
                        <span 
                          className={`material-symbols-outlined text-[24px] ${isLiked ? 'fill' : ''}`}
                        >
                          favorite
                        </span>
                        <span className="font-sans text-[11px] font-medium mt-0.5">
                          {p.likes + (isLiked && !p.likedByUser ? 1 : !isLiked && p.likedByUser ? -1 : 0)}
                        </span>
                      </button>
                    </div>

                    {/* Enlace al productor */}
                    <div className="mt-1">
                      <button
                        onClick={() => onSelectProducer('finca_el_manantial')}
                        className="font-sans text-xs font-semibold text-secondary hover:text-primary hover:underline transition-colors text-left"
                      >
                        {p.producerName}
                      </button>
                    </div>

                    {/* Precio y Carrito */}
                    <div className="mt-auto pt-3 flex items-end justify-between">
                      <div>
                        {p.negotiable ? (
                          <span className="font-sans text-lg font-extrabold text-primary">
                            Negociable
                          </span>
                        ) : !p.available ? (
                          <span className="font-sans text-lg font-bold text-outline line-through opacity-60">
                            ${p.price.toFixed(2)} / {p.unit}
                          </span>
                        ) : (
                          <span className="font-sans text-xl font-extrabold text-primary">
                            ${p.price.toFixed(2)} <span className="text-xs font-semibold text-on-surface-variant font-sans">/ {p.unit}</span>
                          </span>
                        )}
                      </div>

                      {/* Botón de añadir al carrito */}
                      {p.available && (
                        <button
                          onClick={onAddToCart}
                          className="bg-primary hover:bg-primary-container text-on-primary p-2 rounded-lg flex items-center justify-center transition-colors shadow-sm active:scale-95 duration-150 cursor-pointer"
                          title="Añadir a la canasta"
                        >
                          <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface-container-low rounded-2xl border border-surface-container-highest">
            <span className="material-symbols-outlined text-6xl text-outline-variant fill mb-4">
              search_off
            </span>
            <p className="font-sans text-lg font-bold text-on-surface">No se encontraron productos</p>
            <p className="font-sans text-sm text-on-surface-variant mt-1">
              Prueba cambiando la categoría o usando palabras clave diferentes.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
              }}
              className="mt-4 bg-primary text-on-primary font-sans font-semibold text-xs py-2 px-4 rounded-lg hover:bg-primary-container transition-colors"
            >
              Ver todos los productos
            </button>
          </div>
        )}
      </main>

      {/* Pie de página */}
      <footer className="w-full py-10 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6 bg-surface-container-low border-t border-surface-container-highest mt-auto font-sans">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="text-xl font-extrabold text-secondary">AgroNova</span>
          <span className="text-xs text-on-surface-variant text-center md:text-left">
            © 2026 AgroNova Marketplace. Conectando crecimiento con estabilidad.
          </span>
        </div>
        <nav className="flex flex-wrap justify-center md:justify-end gap-x-6 gap-y-2">
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline opacity-80 hover:opacity-100 transition-all" href="#">Sobre Nosotros</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline opacity-80 hover:opacity-100 transition-all" href="#">Términos del Productor</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline opacity-80 hover:opacity-100 transition-all" href="#">Protección al Comprador</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline opacity-80 hover:opacity-100 transition-all" href="#">Soporte</a>
          <a className="text-xs text-on-surface-variant hover:text-primary hover:underline opacity-80 hover:opacity-100 transition-all" href="#">Política de Privacidad</a>
        </nav>
      </footer>
    </div>
  );
}