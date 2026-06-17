import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FURNITURE_COLLECTIONS } from '../data';
import { Sparkles, ArrowRight, ShieldCheck, HelpCircle, Activity } from 'lucide-react';

interface CollectionsViewProps {
  onSuggestQuery: (query: string) => void;
  onSetSelectedLocation: (loc: string) => void;
}

export default function CollectionsView({ onSuggestQuery, onSetSelectedLocation }: CollectionsViewProps) {
  const [selectedPiece, setSelectedPiece] = useState(FURNITURE_COLLECTIONS[0]);
  const [selectedFinish, setSelectedFinish] = useState<'oil' | 'beeswax' | 'charred'>('oil');

  const finishes = {
    oil: {
      name: 'Warm Satin Oil',
      desc: 'Soaks deep into the wood to show off its natural rich dark lines. Gives the surface a soft, smooth, non-shiny feel.',
      tag: 'MATTE SATIN OIL'
    },
    beeswax: {
      name: 'Pure Organic Beeswax',
      desc: 'A safe, natural wax rubbed by hand into the wood grain. It guards the wood against spilled water and gives it a wonderful, fresh scent.',
      tag: 'ORGANIC BEESWAX'
    },
    charred: {
      name: 'Traditional Charred Finish',
      desc: 'A classic Japanese style where we lightly singe the outer wood with fire. This naturally protects the piece from bad weather, water, and damp or humid environments.',
      tag: 'FIRE CHARRED COAT'
    }
  };

  return (
    <div className="space-y-16 py-24 px-6 sm:px-12 max-w-7xl mx-auto pb-20 bg-white text-black">
      
      {/* Editorial Page Hero */}
      <div className="space-y-4 text-left border-b border-neutral-200 pb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
          OUR COLLECTIONS // SOLID WOOD FURNITURE
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-black tracking-tight leading-tight uppercase font-light">
          Our Furniture
        </h1>
        <div className="w-16 h-[2px] bg-black" />
        <p className="text-sm sm:text-base text-neutral-800 font-sans max-w-2xl leading-relaxed">
          Strong wooden pieces built by hand to handle busy rooms and humid or dry climates beautifully. Assembled using classic, snug wooden locks without metal screws.
        </p>
      </div>

      {/* Showroom Interactive Portal */}
      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Product Selector Tabs */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {FURNITURE_COLLECTIONS.map(piece => (
            <button
              key={piece.id}
              onClick={() => setSelectedPiece(piece)}
              className={`p-6 text-left rounded-xl transition-all duration-300 border ${
                selectedPiece.id === piece.id 
                  ? 'bg-neutral-100 border-black text-black shadow-md' 
                  : 'bg-white border-neutral-200 text-neutral-500 hover:border-black hover:text-black'
              }`}
            >
              <span className="block text-[8px] uppercase tracking-[0.2em] font-extrabold text-neutral-500 mb-1 font-mono">
                {piece.woodType}
              </span>
              <span className="text-lg font-serif font-bold block">
                {piece.name}
              </span>
            </button>
          ))}

          <div className="p-5 bg-neutral-50 border border-neutral-200 rounded-xl text-left space-y-2 mt-4">
            <span className="text-[8px] font-mono tracking-widest text-neutral-500 uppercase font-bold block">
              CUSTOM ORDERS FOR YOUR SPACE
            </span>
            <p className="text-[11px] text-neutral-800 leading-relaxed">
              Every wood table, chair, and shelf we make is built by hand to order. If you need a custom size or a set for your home, office, or luxury business, click below to ask our design helper.
            </p>
          </div>
        </div>

        {/* Right Side: Showcase Console */}
        <div className="lg:col-span-8 bg-white p-6 sm:p-10 rounded-2xl border border-neutral-200 shadow-sm grid md:grid-cols-12 gap-8 items-center min-h-[450px]">
          
          {/* Piece Image with Finish Color Grading Indicator */}
          <div className="md:col-span-6 space-y-4">
            <div className="aspect-[4/5] overflow-hidden rounded-xl border border-neutral-200 relative bg-neutral-50 shadow-inner">
              <img 
                src={selectedPiece.imageUrl} 
                alt={selectedPiece.name} 
                className="w-full h-full object-cover transition-all duration-700 ease-out brightness-100"
                referrerPolicy="no-referrer"
              />

              {/* No colored overlays to keep product image natural and clear */}

              <div className="absolute top-3 right-3 bg-black/85 backdrop-blur-xs text-white text-[7px] font-mono uppercase tracking-widest px-2.5 py-1 rounded">
                {finishes[selectedFinish].tag}
              </div>
            </div>
            <p className="text-[9px] uppercase tracking-wider text-neutral-500 text-center font-mono">
              Current View: {selectedPiece.name} ({finishes[selectedFinish].name})
            </p>
          </div>

          {/* Piece Specifications Panel */}
          <div className="md:col-span-6 space-y-6 text-left">
            <div className="space-y-1.5">
              <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold block font-mono">
                {selectedPiece.woodType}
              </span>
              <h3 className="text-2xl font-serif font-bold text-black">
                {selectedPiece.name}
              </h3>
            </div>

            <div className="h-[1px] bg-neutral-100" />

            {/* Interactive Varnish Finishes */}
            <div className="space-y-2">
              <span className="block text-[8px] uppercase tracking-wider text-neutral-500 font-bold font-mono">
                CHOOSE A NATURAL WOOD FINISH
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(finishes) as Array<keyof typeof finishes>).map(key => (
                  <button
                    key={key}
                    onClick={() => setSelectedFinish(key)}
                    className={`px-2.5 py-2 border rounded-lg text-[9px] font-bold uppercase tracking-wider text-center transition-all ${
                      selectedFinish === key 
                        ? 'bg-black border-black text-white shadow-xs' 
                        : 'bg-white border-neutral-200 text-neutral-500 hover:border-black hover:text-black'
                    }`}
                  >
                    {key}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-neutral-800 font-sans leading-relaxed italic bg-neutral-50 p-3 rounded-lg border border-neutral-200">
                <strong>{finishes[selectedFinish].name}:</strong> {finishes[selectedFinish].desc}
              </p>
            </div>

            {/* Core Timber Sourcing and Handwork Details */}
            <div className="space-y-4 pt-1">
              <div>
                <span className="block text-[9px] uppercase tracking-wide text-neutral-500 font-bold mb-0.5">
                  How we build it
                </span>
                <p className="text-xs text-black leading-relaxed font-sans">
                  {selectedPiece.madeByHand}
                </p>
              </div>

              <div>
                <span className="block text-[9px] uppercase tracking-wide text-neutral-500 font-bold mb-0.5">
                  Where the wood comes from
                </span>
                <p className="text-xs text-black leading-relaxed font-sans">
                  {selectedPiece.sourceForest}
                </p>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <button
                onClick={() => {
                  onSuggestQuery(`Tell me about the design, wood type, and custom sizing for the ${selectedPiece.name}`);
                }}
                className="px-5 py-2.5 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.15em] rounded-md transition-all flex items-center gap-1.5"
              >
                <span>Ask About This Item</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
