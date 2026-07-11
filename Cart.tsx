import React from 'react';
import { ArrowRight, Leaf, Award, Compass } from 'lucide-react';

interface HeroProps {
  onExploreShop: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreShop }) => {
  // Exact path of the beautiful generated banner image
  const heroImage = '/src/assets/images/bakery_hero_banner_1783794436997.jpg';

  return (
    <div className="relative overflow-hidden bg-brand-light-peach py-12 sm:py-16 lg:py-24 border-b border-brand-peach/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-brand-peach/30 border border-brand-peach/50 text-brand-cocoa text-xs font-semibold tracking-wider uppercase mb-6 animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-brand-honey animate-pulse"></span>
              <span>100% Handcrafted Home Microbakery</span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-cocoa font-bold tracking-tight leading-[1.1] mb-6">
              Bakes made to be <span className="text-brand-honey italic">comforting, exciting</span>, and shared.
            </h1>
            
            <p className="text-brand-cocoa/80 text-base sm:text-lg lg:text-xl leading-relaxed mb-8 font-light">
              Welcome to <span className="font-semibold text-brand-cocoa">Goldilocks Microbakery</span>! Everything is baked in small batches, right in Irha's cozy home kitchen with raw, premium ingredients and 36 hours of artisan slow-fermentation care.
            </p>
            
            <div className="flex flex-col sm:flex-row sm:justify-center lg:justify-start gap-4">
              <button
                id="hero-explore-btn"
                onClick={onExploreShop}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-brand-cocoa text-white hover:bg-brand-honey font-semibold transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group"
              >
                <span>Browse Our Fresh Menu</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1.5 transition-transform" />
              </button>
              <a
                href="#about-section-link"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-brand-cocoa/20 text-brand-cocoa hover:bg-brand-peach/10 font-semibold transition-all duration-300"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('nav-tab-about')?.click();
                }}
              >
                Our Baking Philosophy
              </a>
            </div>

            {/* Micro-Features Row */}
            <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-brand-peach/30 text-left">
              <div className="flex flex-col">
                <div className="flex items-center text-brand-honey mb-1">
                  <Leaf className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-semibold">Premium Raw</span>
                </div>
                <span className="text-xs text-brand-cocoa/60">Quality, real ingredients</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-brand-honey mb-1">
                  <Award className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-semibold">Slow Fermented</span>
                </div>
                <span className="text-xs text-brand-cocoa/60">36-hr bread process</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center text-brand-honey mb-1">
                  <Compass className="w-5 h-5 mr-1.5" />
                  <span className="text-sm font-semibold">Small Batch</span>
                </div>
                <span className="text-xs text-brand-cocoa/60">Baked fresh, to order</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-span-6 relative">
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              {/* Decorative Frame */}
              <div className="absolute inset-0 bg-brand-peach/20 rounded-3xl transform rotate-3 scale-102"></div>
              
              <div className="relative rounded-3xl overflow-hidden border-4 border-brand-cocoa/15 shadow-xl bg-brand-peach/10">
                <img
                  src={heroImage}
                  alt="Goldilocks Microbakery artisan bakes: sourdough, cookies and brownies"
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float Card */}
                <div className="absolute bottom-6 left-6 right-6 bg-brand-bg/95 backdrop-blur-md p-5 rounded-2xl border border-brand-peach/40 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase font-mono tracking-widest text-brand-honey font-bold">Featured Bake</p>
                      <h4 className="font-serif text-lg text-brand-cocoa font-bold mt-0.5">Sourdough Braided Challah</h4>
                    </div>
                    <span className="px-3 py-1.5 rounded-lg bg-brand-peach/45 text-brand-cocoa font-mono text-sm font-bold">
                      PKR 650
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
