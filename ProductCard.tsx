import React from 'react';
import { ShoppingBag, Heart, HelpCircle, BookOpen, Store } from 'lucide-react';
import { BakeryLogo } from './BakeryLogo';

interface NavbarProps {
  activeTab: 'shop' | 'about' | 'reviews' | 'faqs' | 'tracking';
  setActiveTab: (tab: 'shop' | 'about' | 'reviews' | 'faqs' | 'tracking') => void;
  cartCount: number;
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  toggleCart,
}) => {
  const navItems = [
    { id: 'shop', label: 'Bakery Shop', icon: Store },
    { id: 'about', label: 'Meet Irha', icon: BookOpen },
    { id: 'reviews', label: 'Customer Love', icon: Heart },
    { id: 'faqs', label: 'Baking FAQs', icon: HelpCircle },
  ] as const;

  return (
    <nav className="sticky top-0 z-40 bg-brand-bg/90 backdrop-blur-md border-b border-brand-peach/30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo Brand */}
          <div
            className="flex items-center cursor-pointer transform hover:scale-105 transition-transform duration-300"
            onClick={() => setActiveTab('shop')}
          >
            <BakeryLogo size="sm" showText={false} className="mr-2" />
            <div className="flex flex-col">
              <span className="font-serif uppercase text-brand-cocoa text-xl tracking-[0.18em] font-bold leading-none">
                Goldilocks
              </span>
              <span className="text-[10px] uppercase font-mono tracking-[0.3em] text-brand-honey mt-1 font-medium">
                Microbakery
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-2 px-1 py-2 text-sm font-medium transition-all duration-300 border-b-2 ${
                    isActive
                      ? 'text-brand-honey border-brand-honey font-semibold'
                      : 'text-brand-cocoa/70 border-transparent hover:text-brand-honey'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Actions: Cart and Mobile menu toggle */}
          <div className="flex items-center space-x-4">
            <button
              id="cart-toggle-btn"
              onClick={toggleCart}
              className="relative p-3 rounded-full bg-brand-light-peach border border-brand-peach/40 text-brand-cocoa hover:bg-brand-peach/25 hover:text-brand-honey transition-all duration-300 shadow-xs group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-honey text-[10px] font-bold text-white shadow-xs animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation tab rail */}
      <div className="md:hidden border-t border-brand-peach/20 bg-brand-light-peach/85 overflow-x-auto scrollbar-none flex justify-around px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-tab-mobile-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 py-1 px-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-brand-peach/40 text-brand-cocoa font-semibold'
                  : 'text-brand-cocoa/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[11px] font-medium whitespace-nowrap">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
