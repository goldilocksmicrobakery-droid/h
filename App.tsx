import React from 'react';
import { X, Plus, Minus, Trash2, CalendarRange, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const formatPKR = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-brand-bg border-l border-brand-peach/30 shadow-2xl flex flex-col animate-slide-in-right h-full">
          {/* Cart Header */}
          <div className="px-6 py-5 border-b border-brand-peach/20 flex items-center justify-between bg-brand-light-peach/45">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-brand-honey" />
              <h2 className="font-serif text-xl font-bold text-brand-cocoa">Your Pre-Order Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg hover:bg-brand-peach/20 text-brand-cocoa transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="relative mb-6">
                  <div className="h-20 w-20 rounded-full bg-brand-peach/20 flex items-center justify-center mx-auto text-brand-honey">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 rounded-full bg-brand-gold animate-ping"></span>
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-cocoa mb-2">Your cart is empty</h3>
                <p className="text-brand-cocoa/60 text-sm max-w-xs mb-8 leading-relaxed">
                  Browse our fresh sourdough breads, cookies, and brownies to start your custom pre-order!
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-xl bg-brand-cocoa text-white hover:bg-brand-honey font-semibold transition-colors duration-300"
                >
                  Start Exploring Shop
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-start space-x-4 p-3 rounded-xl bg-white border border-brand-peach/20 shadow-2xs group"
                >
                  {/* Thumbnail */}
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-brand-light-peach flex-shrink-0 border border-brand-peach/10">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-sm font-bold text-brand-cocoa leading-tight truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-xs text-brand-cocoa/50 font-mono mt-0.5">
                      {item.product.category}
                    </p>
                    <p className="text-sm font-mono font-bold text-brand-honey mt-1.5 leading-none">
                      {formatPKR(item.product.price)}
                    </p>
                  </div>

                  {/* Quantity Controls & Delete */}
                  <div className="flex flex-col items-end justify-between h-20">
                    {/* Delete Icon */}
                    <button
                      onClick={() => onUpdateQuantity(item.product.id, 0)}
                      className="text-brand-cocoa/40 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Plus/Minus Bar */}
                    <div className="flex items-center border border-brand-peach/25 rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2 py-1 bg-brand-light-peach/20 hover:bg-brand-peach/20 text-brand-cocoa transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-mono font-bold text-brand-cocoa">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2 py-1 bg-brand-light-peach/20 hover:bg-brand-peach/20 text-brand-cocoa transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer Checkout Actions */}
          {cartItems.length > 0 && (
            <div className="border-t border-brand-peach/25 bg-brand-light-peach/30 p-6 space-y-4">
              {/* Pricing breakdown */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-brand-cocoa/80">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold">{formatPKR(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-base text-brand-cocoa font-bold">
                  <span>Estimated Total</span>
                  <span className="font-mono text-brand-honey">{formatPKR(subtotal)}</span>
                </div>
              </div>

              {/* Notice reminding of preorder timeline */}
              <div className="flex items-center space-x-2 p-2.5 rounded-xl bg-amber-50 border border-amber-100 text-[11px] text-amber-800 leading-normal">
                <CalendarRange className="w-4 h-4 text-brand-honey flex-shrink-0" />
                <span>
                  Bakes require <strong>2 days advance notice</strong> for slow-fermentation process.
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-2 pt-2">
                <button
                  id="cart-checkout-btn"
                  onClick={onCheckout}
                  className="w-full inline-flex items-center justify-center py-4 px-6 rounded-xl bg-brand-cocoa hover:bg-brand-honey text-white font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group"
                >
                  <span>Proceed to Pre-Order</span>
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onClose}
                  className="w-full py-3 px-6 rounded-xl border border-brand-cocoa/20 text-brand-cocoa hover:bg-brand-peach/10 text-sm font-medium transition-colors duration-200 text-center"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
