import React from 'react';
import { Heart, Landmark, Flame, Compass } from 'lucide-react';

export const AboutUs: React.FC = () => {
  // Exact path of the beautiful generated baker portrait image
  const irhaPortrait = '/src/assets/images/baker_irha_portrait_1783794452285.jpg';

  return (
    <div className="bg-brand-bg py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase font-mono tracking-[0.25em] text-brand-honey font-bold">Behind the Flour</p>
          <h2 className="font-serif text-4xl sm:text-5xl text-brand-cocoa font-bold tracking-tight mt-2">
            Meet the Baker
          </h2>
          <div className="h-1 w-20 bg-brand-peach mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Story Block Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Portrait Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              {/* Decorative Frame Elements */}
              <div className="absolute inset-0 bg-brand-peach/30 rounded-2xl transform -rotate-2"></div>
              <div className="absolute inset-0 border border-brand-cocoa/10 rounded-2xl transform rotate-2"></div>
              
              <div className="relative rounded-2xl overflow-hidden border-2 border-brand-peach/40 shadow-xl">
                <img
                  src={irhaPortrait}
                  alt="Irha - Founder & Baker of Goldilocks Microbakery"
                  className="w-full h-[450px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay Tag */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-brand-cocoa text-white text-xs font-mono font-bold tracking-wider">
                  FOUNDER & HEAD BAKER
                </div>
              </div>
            </div>
          </div>

          {/* Core Bio Column */}
          <div className="lg:col-span-7">
            <div className="prose prose-brand max-w-none">
              <h3 className="font-serif text-2xl sm:text-3xl text-brand-cocoa font-bold mb-6 italic">
                "Hi, I’m Irha!"
              </h3>
              
              <div className="space-y-6 text-brand-cocoa/85 text-base sm:text-lg leading-relaxed font-light">
                <p>
                  I’ve always been a creative person, and somewhere along the way I realized engineering wasn’t where my heart was. Baking started as a passion, turned into a hobby, and eventually became <span className="font-semibold text-brand-cocoa">Goldilocks Microbakery</span>, my full-time dream.
                </p>
                
                <p>
                  I love creating bakes that are a little different. From cookies and brownies to artisan breads and seasonal pies, I’m always experimenting with new flavours and techniques. That curiosity led me to sourdough, which quickly became one of our best sellers.
                </p>
                
                <p>
                  Everything is baked in small batches, right here in my cozy home kitchen, with quality ingredients and lots of care. I introduce new flavours regularly because I believe there’s always something new and delicious to share.
                </p>
                
                <p>
                  Goldilocks is more than just a bakery to me. It’s a place where I bring together baking inspiration from around the world to create bakes that are comforting, exciting, and made to be enjoyed—whether it’s an indulgent brownie, a wholesome loaf of bread, or a flaky seasonal pie.
                </p>
                
                <p className="font-serif text-brand-honey text-xl font-bold italic pt-2">
                  Thank you for being here and supporting my little dream. I can’t wait to bake something special for you!
                </p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-brand-peach/30">
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-brand-light-peach/60 border border-brand-peach/25 text-center">
                <Landmark className="w-6 h-6 text-brand-honey mb-1.5" />
                <span className="text-xs text-brand-cocoa/60 uppercase tracking-wider font-mono">Kitchen</span>
                <span className="text-sm font-semibold text-brand-cocoa mt-0.5">100% Home</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-brand-light-peach/60 border border-brand-peach/25 text-center">
                <Flame className="w-6 h-6 text-brand-honey mb-1.5" />
                <span className="text-xs text-brand-cocoa/60 uppercase tracking-wider font-mono">Baking</span>
                <span className="text-sm font-semibold text-brand-cocoa mt-0.5">Small Batch</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-brand-light-peach/60 border border-brand-peach/25 text-center">
                <Compass className="w-6 h-6 text-brand-honey mb-1.5" />
                <span className="text-xs text-brand-cocoa/60 uppercase tracking-wider font-mono">Process</span>
                <span className="text-sm font-semibold text-brand-cocoa mt-0.5">Artisanal</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-brand-light-peach/60 border border-brand-peach/25 text-center">
                <Heart className="w-6 h-6 text-brand-honey mb-1.5" />
                <span className="text-xs text-brand-cocoa/60 uppercase tracking-wider font-mono">Values</span>
                <span className="text-sm font-semibold text-brand-cocoa mt-0.5">Made with Love</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
