import React from 'react';
import { motion } from 'motion/react';
import { Heart, MapPin, User, CheckCircle, Tag, Star } from 'lucide-react';
import { Product } from '../../types';
import { useNotificaciones } from '../../hooks/useNotificaciones';

interface AnuncioCardProps {
  product: Product;
  onLike: (productId: string) => void;
  isLiked: boolean;
  onSelectProducer: (producerId: string) => void;
  userRole: 'guest' | 'buyer' | 'producer' | 'admin';
  onClickCard: (product: Product) => void;
  onMeInteresa: (product: Product) => void;
}

export const AnuncioCard: React.FC<AnuncioCardProps> = ({
  product,
  onLike,
  isLiked,
  onSelectProducer,
  userRole,
  onClickCard,
  onMeInteresa,
}) => {
  return (
    <motion.div
      id={`product-card-${product.id}`}
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={() => onClickCard(product)}
      className="cursor-pointer bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-emerald-100 overflow-hidden flex flex-col h-full"
    >
      {/* Product Image & Tags */}
      <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
          <div className="bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-800 shadow-sm flex items-center gap-1.5 border border-emerald-50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {product.category}
          </div>
          {product.isEdited && (
            <div className="bg-blue-600/90 backdrop-blur-md px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider text-white shadow-sm">
              Editado
            </div>
          )}
        </div>

        {/* Growth Stage Tag */}
        <div className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-extrabold text-white shadow-sm uppercase tracking-wider flex items-center gap-1 ${
          product.growthStage === 'Recién Sembrado'
            ? 'bg-orange-600/95'
            : product.growthStage === 'En Crecimiento'
            ? 'bg-yellow-500/95'
            : product.growthStage === 'Listo para Cosecha'
            ? 'bg-emerald-600/95'
            : 'bg-slate-500/95'
        }`}>
          <Tag size={12} />
          {product.growthStage}
        </div>

        {/* Out of Stock Overlay */}
        {!product.available && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-rose-500 text-white font-bold text-xs uppercase px-4 py-2 rounded-full tracking-wider shadow-lg">
              Agotado / Reservado
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Producer Link */}
        <button
          id={`producer-btn-${product.id}`}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProducer(product.producerId);
          }}
          className="group flex items-center gap-2.5 text-left mb-3.5 hover:opacity-90"
        >
          <div className="w-8 h-8 rounded-full bg-emerald-50 border-2 border-emerald-500/20 flex items-center justify-center text-emerald-700 overflow-hidden">
            <User size={14} className="group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 group-hover:text-emerald-700 transition-colors flex items-center gap-1">
              {product.producerName}
              <CheckCircle size={12} className="text-emerald-500 fill-emerald-50" />
            </h4>
            <div className="flex items-center gap-0.5 mt-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-1">
              <MapPin size={10} />
              {product.producerLocation}
            </span>
          </div>
        </button>

        {/* Product Title */}
        <h3 className="text-sm font-extrabold text-slate-800 line-clamp-2 leading-snug mb-1 hover:text-emerald-800 transition-colors">
          {product.name}
        </h3>

        {/* Date / Publication date */}
        <div className="text-[10px] text-slate-400 font-semibold mb-2">
          Publicado el {product.date}
        </div>

        {/* Status update/comment block under product title */}
        {product.progressComment && (
          <p className="text-xs text-slate-500 italic mb-3 line-clamp-2">
            "{product.progressComment}"
          </p>
        )}

        {/* Status Text (e.g. Next Harvest) */}
        {product.statusText && (
          <div className="mb-4 text-[10px] font-bold text-emerald-700 bg-emerald-50/75 border border-emerald-100 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {product.statusText}
          </div>
        )}

        {/* Price Tag */}
        <div className="mt-auto pt-4 border-t border-slate-100 flex items-baseline justify-between">
          <div>
            <span className="text-[9px] text-slate-400 font-medium block">Precio sugerido</span>
            <span className="text-lg font-black text-slate-800">
              {product.price > 0 ? `S/. ${product.price.toFixed(2)}` : 'Por acordar'}
            </span>
            {product.price > 0 && (
              <span className="text-xs text-slate-400 ml-1">/ {product.unit}</span>
            )}
          </div>

          {/* Likes */}
          <button
            id={`like-btn-${product.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onLike(product.id);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
              isLiked
                ? 'bg-rose-50 text-rose-600 border border-rose-100'
                : 'bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100'
            }`}
          >
            <Heart
              size={14}
              className={`transition-transform duration-300 ${isLiked ? 'fill-rose-500 scale-110' : ''}`}
            />
            <span>{product.likes + (isLiked ? 1 : 0)}</span>
          </button>
        </div>

        {/* CTA Actions depending on role */}
        <div className="mt-5 flex flex-col gap-2">
          {userRole === 'buyer' ? (
            <button
              id={`me-interesa-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onMeInteresa(product);
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10 active:scale-95"
            >
              Me interesa
            </button>
          ) : userRole === 'guest' ? (
            <button
              id={`guest-action-btn-${product.id}`}
              onClick={(e) => {
                e.stopPropagation();
                onClickCard(product);
              }}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5"
            >
              Ver detalles
            </button>
          ) : (
            <div className="text-center py-2 bg-slate-50 border border-dashed border-slate-200 rounded-xl">
              <span className="text-[11px] font-medium text-slate-500">Vista de Productor / Admin</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

