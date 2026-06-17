import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TREE_HOUSE_PROJECTS } from '../data';
import { ShieldCheck, ArrowRight, Layers, Cpu, HelpCircle } from 'lucide-react';

interface HospitalityViewProps {
  onSuggestQuery: (query: string) => void;
}

export default function HospitalityView({ onSuggestQuery }: HospitalityViewProps) {
  const [selectedTreeHouse, setSelectedTreeHouse] = useState(TREE_HOUSE_PROJECTS[0]);

  return (
    <div className="space-y-16 py-24 px-6 sm:px-12 max-w-7xl mx-auto pb-20 bg-white text-black">
      
      {/* Editorial Page Hero */}
      <div className="space-y-4 text-left border-b border-neutral-200 pb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
          OUR CABINS // THE READY-BUILT MODELS
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-black tracking-tight leading-tight uppercase font-light">
          Our Wooden Cabins
        </h1>
        <div className="w-16 h-[2px] bg-black" />
        <p className="text-sm sm:text-base text-neutral-800 font-sans max-w-2xl leading-relaxed">
          Beautiful wood cabins, ready-made treehouses, and mountain retreats. Built off-site and assembled on your land safely, holding up beautifully against heavy snow, cold winds, or rains.
        </p>
      </div>

      {/* Interactive Dual Panel Showroom */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Modular Building Models selector */}
        <div className="lg:col-span-4 space-y-4 text-left">
          <span className="block text-[9px] uppercase tracking-widest text-neutral-500 font-bold font-mono">
            Our Ready-Built Cabins
          </span>
          <div className="flex flex-col gap-3">
            {TREE_HOUSE_PROJECTS.map((proj) => {
              const isSelected = selectedTreeHouse.id === proj.id;
              return (
                <button
                  key={proj.id}
                  onClick={() => setSelectedTreeHouse(proj)}
                  className={`w-full p-6 rounded-xl border text-left transition-all relative ${
                    isSelected 
                      ? 'bg-neutral-50 border-black shadow-md' 
                      : 'bg-transparent border-neutral-200 hover:bg-neutral-50 hover:border-black/50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-10 bg-black rounded-r-md" />
                  )}
                  <div className="space-y-2">
                    <span className="text-[8px] uppercase tracking-wider font-mono font-bold text-neutral-500 block">
                      {proj.woodType} // PREMIUM CABIN
                    </span>
                    <h4 className="font-serif text-lg font-bold text-black font-medium">
                      {proj.title}
                    </h4>
                    <p className="text-xs text-neutral-800 font-sans line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="border border-neutral-200 bg-neutral-50 p-5 rounded-xl space-y-3">
            <span className="block font-serif text-lg font-bold text-black font-medium">
              ✓ Safe Tree Support System
            </span>
            <p className="text-xs text-neutral-800 font-sans leading-relaxed">
              We do not drive metal nails or bolts directly into tree trunks. Instead, we use gentle, snug circular wooden cushions that hold the cabin securely and expand naturally as the tree trunk grows.
            </p>
          </div>
        </div>

        {/* Right Side: Dynamic Model Breakdown Details */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
          
          {/* Main Photo Gallery Visual transition */}
          <div className="aspect-[16/9] w-full overflow-hidden rounded-xl border border-neutral-200 relative">
            <AnimatePresence mode="wait">
              <motion.img
                key={selectedTreeHouse.id}
                className="w-full h-full object-cover"
                src={selectedTreeHouse.imageUrl}
                alt={selectedTreeHouse.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-xs text-white text-[8px] font-mono uppercase tracking-[0.2em] px-3 py-1 rounded">
              SOLID TIMBER BUILD
            </div>
          </div>

          {/* Symmetrical specification layouts */}
          <div className="grid sm:grid-cols-2 gap-8 text-left pt-2">
            
            <div className="space-y-4">
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  CABIN STYLE
                </span>
                <span className="block font-serif text-lg font-bold text-black">
                  {selectedTreeHouse.title}
                </span>
              </div>
              
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  SPRUCE OR TEAK SOURCE
                </span>
                <span className="block text-xs text-black font-sans font-medium">
                  {selectedTreeHouse.woodType}
                </span>
              </div>

              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  CABIN SIZE
                </span>
                <span className="block text-xs text-black font-mono font-bold">
                  {selectedTreeHouse.dimensions}
                </span>
              </div>

              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  SPECIAL COMFORT FEATURES
                </span>
                <p className="text-xs text-neutral-800 font-sans leading-relaxed">
                  {selectedTreeHouse.features}
                </p>
              </div>
            </div>

            <div className="space-y-4 border-l border-neutral-200 pl-6 sm:pl-8">
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  HOW IT KEEPS YOU WARM
                </span>
                <span className="block text-xs text-emerald-800 font-mono font-bold">
                  {selectedTreeHouse.insulationValue}
                </span>
              </div>

              <div>
                <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold mb-1 font-mono">
                  WEATHER STRENGTH
                </span>
                <span className="block text-xs text-black font-mono font-bold">
                  {selectedTreeHouse.windTolerance}
                </span>
              </div>

              <div className="bg-emerald-50/70 p-4 rounded-lg border border-emerald-100 space-y-1.5">
                <span className="block text-[9px] uppercase tracking-wider text-emerald-800 font-extrabold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>SAFE STRUCTURAL DESIGN</span>
                </span>
                <p className="text-xs text-emerald-950 font-sans leading-relaxed">
                  <strong>{selectedTreeHouse.structuralHighlight}</strong> This modular design is thoroughly tested by outdoor builders to keep you safe and warm in any region.
                </p>
              </div>
            </div>

          </div>

          <div className="pt-4 border-t border-neutral-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-neutral-500 font-mono max-w-sm text-left">
              * These layouts can be changed to fit your land perfectly. Just ask our AI assistant for advice on sizing.
            </p>
            <button
              onClick={() => {
                onSuggestQuery(`Tell me about the setup process, timeline, and delivery packages for ${selectedTreeHouse.title}`);
              }}
              className="w-full sm:w-auto px-6 py-3 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-md transition-colors whitespace-nowrap"
            >
              Ask About This Cabin
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
