import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPLETED_PROJECTS } from '../data';
import { ArrowRight, Layers, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface ProjectsViewProps {
  onSuggestQuery: (query: string) => void;
}

export default function ProjectsView({ onSuggestQuery }: ProjectsViewProps) {
  const [selectedProject, setSelectedProject] = useState<typeof COMPLETED_PROJECTS[0] | null>(null);

  return (
    <div className="space-y-16 py-24 px-6 sm:px-12 max-w-7xl mx-auto pb-20 bg-white text-black">
      
      {/* Editorial Page Hero */}
      <div className="space-y-4 text-left border-b border-neutral-200 pb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
          OUR PROJECTS // CUSTOM INTERIORS & DECORATIVE WOODS
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-black tracking-tight leading-tight uppercase font-light">
          Custom Wood Interiors
        </h1>
        <div className="w-16 h-[2px] bg-black" />
        <p className="text-sm sm:text-base text-neutral-800 font-sans max-w-2xl leading-relaxed">
          Browse our wooden walls, quiet ceilings, and water-proof resort designs created for boutique spaces, hotels, and beautiful retreats around the world.
        </p>
      </div>

      {/* Projects Grid Display */}
      <div className="grid md:grid-cols-3 gap-8">
        {COMPLETED_PROJECTS.map((proj, idx) => (
          <div 
            key={idx} 
            className="group space-y-4 text-left cursor-pointer"
            onClick={() => setSelectedProject(proj)}
          >
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-neutral-200 relative shadow-sm group-hover:shadow-md transition-all">
              <img 
                src={proj.imageUrl} 
                alt={proj.title} 
                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs text-black text-[9px] font-mono font-bold px-2.5 py-1 rounded-sm shadow-xs shadow-black/5">
                NO. 0{idx + 1}
              </div>
            </div>
            
            <div className="space-y-1.5">
              <div className="flex items-center gap-1.5 text-neutral-500 text-[9px] font-bold font-mono uppercase">
                <MapPin className="w-3 h-3 text-black" />
                <span>{proj.place}</span>
              </div>
              <h3 className="text-lg font-serif font-bold text-black group-hover:text-neutral-600 transition-colors">
                {proj.title}
              </h3>
              <p className="text-xs text-neutral-800 font-sans leading-relaxed">
                {proj.description}
              </p>
              
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="bg-neutral-100 text-black border border-neutral-200 rounded px-2 py-0.5 text-[8px] font-mono uppercase">
                  {proj.woodUsed}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic Detail Panel or Lightbox */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-6" onClick={() => setSelectedProject(null)}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full border border-neutral-200 shadow-2xl overflow-hidden text-left"
              onClick={e => e.stopPropagation()}
            >
              <div className="aspect-[16/9] overflow-hidden relative">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 bg-black/85 hover:bg-black text-white p-2 rounded-full transition-colors text-xs"
                >
                  ✕
                </button>
                <div className="absolute bottom-4 left-4 bg-black/85 backdrop-blur-xs text-white text-[9px] font-mono uppercase tracking-[0.15em] px-3 py-1 rounded">
                  {selectedProject.place}
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-bold block">PROJECT DETAILS</span>
                  <h3 className="text-2xl font-serif font-bold text-black">{selectedProject.title}</h3>
                  <p className="text-xs text-neutral-800 font-sans leading-relaxed">{selectedProject.description}</p>
                </div>

                <div className="border-t border-b border-neutral-100 py-4 select-none">
                  <div>
                    <span className="block text-[8px] text-neutral-500 uppercase tracking-wider font-bold mb-0.5">WOOD USED</span>
                    <span className="block font-serif text-black text-xs font-bold truncate">{selectedProject.woodUsed}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[10px] text-neutral-500 font-sans max-w-xs leading-relaxed">
                    * All wood is responsibly cut, fully certified, and tracked from healthy forests.
                  </p>
                  <button 
                    onClick={() => {
                      onSuggestQuery(`Tell me about the wood materials and traditional joints used in the ${selectedProject.title}`);
                      setSelectedProject(null);
                    }}
                    className="w-full sm:w-auto px-5 py-3 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.15em] rounded-md transition-all flex items-center justify-center gap-2"
                  >
                    <span>Ask About This Design</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
