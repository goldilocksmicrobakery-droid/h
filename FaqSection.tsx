import React from 'react';
import { ShoppingCart, Star, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  // Format PKR price with comma grouping
  const formattedPrice = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-brand-peach/30 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
      {/* Product Image Section */}
      <div className="relative aspect-4/3 overflow-hidden bg-brand-light-peach">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isSourdough && (
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-brand-cocoa text-white text-[10px] font-semibold tracking-wider uppercase font-mono shadow-xs">
              <Sparkles className="w-3 h-3 text-brand-gold fill-brand-gold" />
              <span>Sourdough Starter</span>
            </span>
          )}
          {product.rating >= 4.9 && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-brand-gold text-white text-[10px] font-bold tracking-wider uppercase font-mono shadow-xs">
              ★ Customer Favorite
            </span>
          )}
        </div>

        {/* Categories Marker */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-md text-brand-cocoa text-[10px] font-mono uppercase tracking-wider font-semibold shadow-xs">
          {product.category}
        </div>
      </div>

      {/* Product Info Section */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating and review counts */}
        <div className="flex items-center space-x-1 text-xs text-brand-honey font-medium mb-1.5">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 fill-current ${
                  i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-200'
                }`}
              />
            ))}
          </div>
          <span className="text-brand-cocoa/80">({product.reviewsCount})</span>
        </div>

        {/* Title */}
        <h3 className="font-serif text-lg text-brand-cocoa font-bold leading-tight group-hover:text-brand-honey transition-colors mb-2">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-brand-cocoa/70 text-xs leading-relaxed mb-4 flex-grow line-clamp-3">
          {product.description}
        </p>

        {/* Core Product Features Tags */}
        <div className="flex flex-wrap gap-1 mb-5">
          {product.features.map((feature) => (
            <span
              key={feature}
              className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded-md bg-brand-light-peach border border-brand-peach/15 text-brand-cocoa/75"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Price and Add to Cart Row */}
        <div className="flex items-center justify-between pt-3 border-t border-brand-peach/15 mt-auto">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-mono text-brand-cocoa/50 leading-none">Price</span>
            <span className="text-lg font-mono font-bold text-brand-cocoa mt-1 leading-none">
              {formattedPrice}
            </span>
          </div>

          <button
            id={`add-to-cart-${product.id}`}
            onClick={() => onAddToCart(product)}
            className="inline-flex items-center justify-center p-2.5 rounded-xl bg-brand-light-peach border border-brand-peach/40 text-brand-cocoa hover:bg-brand-cocoa hover:text-white transition-all duration-300 shadow-2xs cursor-pointer"
            title="Add to pre-order cart"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
