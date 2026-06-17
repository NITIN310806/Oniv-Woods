import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Leaf, ShieldCheck, Compass, Users, Sparkles, Check, ArrowUpRight } from 'lucide-react';
import { TIMBER_LIBRARY_SPECIMENS } from '../data';
import TransparentLogo from './TransparentLogo';
import ScrollBlurReveal from './ScrollBlurReveal';

// Import local images as modules for proper Vite asset bundling
import modernLivingRoomImg from '../assets/images/modern_living_room_1781678060697.jpg';
import logoImg from '../assets/images/Logo.jpeg';
import readyBuiltCabinsImg from '../assets/images/ready_built_cabins_1781674899556.jpg';

interface HomeViewProps {
  onNavigate: (page: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="space-y-32 pb-0 bg-white text-black">
      
      {/* SECTION 1: Cinematic Hero Segment (Beautiful, Centered, Rich Background image) */}
      <section className="relative min-h-[92vh] flex flex-col justify-center items-center px-6 pt-24 pb-12 overflow-hidden border-b border-neutral-200">
        <div className="absolute inset-0 z-0">
          <img 
            src={modernLivingRoomImg} 
            alt="Oniv Woods Premium Interior Design Workspace" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        {/* Hero Central Float Card with Direct Overlay Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 text-center space-y-8 px-6 py-12 max-w-2xl mx-auto"
        >
          {/* Circular Brand Logo Badge */}
          <motion.div 
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="flex justify-center"
          >
            <TransparentLogo 
              src={logoImg} 
              alt="ONIV WOODS Brand Logo Badge" 
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.35em] font-extrabold block font-mono text-white/90">
              Handcrafted Premium Woodwork
            </span>
            <h1 className="text-4xl sm:text-[65px] font-serif tracking-tight leading-tight uppercase font-light text-white">
              ONIV WOODS
            </h1>
            <p className="text-[10px] sm:text-xs tracking-[0.16em] uppercase font-semibold leading-relaxed max-w-xl mx-auto text-white/70">
              Jepara Woodwork, Furniture & Global Export Solutions
            </p>
          </div>
          
          <div className="w-16 h-[1.5px] mx-auto bg-white/40" />

          <p className="text-xs sm:text-sm tracking-wide leading-relaxed font-sans max-w-lg mx-auto font-medium text-white/90 drop-shadow-sm">
            Based in Jepara, Indonesia—the world capital of carving craftsmanship. We design and handcraft exquisite solid wood tables, interlocking furniture, and custom architectural features. Exporting premium woodworks to over 30+ countries with 500+ projects completed globally.
          </p>

        </motion.div>

        {/* Dynamic down indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.25em] select-none animate-bounce font-mono text-white/80">
          Scroll Down
        </div>
      </section>

      {/* SECTION 2: Brand Ethos Statement (Elongates Page, Extremely Minimal) */}
      <section className="bg-white border-t border-b border-neutral-200/60 py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 grid md:grid-cols-12 gap-12 items-center">
          <ScrollBlurReveal className="md:col-span-5 text-left">
            <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-extrabold block mb-2">
              THE ART OF SLOW DESIGN
            </span>
            <blockquote className="font-serif text-2xl sm:text-3xl text-black italic leading-snug font-light text-balance">
              "We preserve the centuries-old carving tradition of Jepara, crafting solid timber into robust heirloom pieces."
            </blockquote>
          </ScrollBlurReveal>
          
          <div className="md:col-span-2 flex justify-center py-4">
            <div className="w-[1px] h-32 bg-neutral-200 hidden md:block" />
            <div className="w-24 h-[1px] bg-neutral-200 md:hidden" />
          </div>

          <ScrollBlurReveal delay={0.15} className="md:col-span-5 text-left space-y-4">
            <h3 className="font-serif text-lg font-light text-black uppercase tracking-wide">
              Traditional Jepara Joints & Carving
            </h3>
            <p className="text-xs text-neutral-800 leading-relaxed font-sans">
              Using traditional interlocking joints and Jeparan woodcrafting styles, our works are built to withstand different climates across the globe. By avoiding modern metal screws where possible, the wood remains intact, resilient, and ready to span generations.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[9px] font-mono tracking-wider uppercase text-black font-bold">
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600" />
                Global Container Cargo Export
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600" />
                Dried Kiln Teak and Mahogany
              </span>
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3 text-emerald-600" />
                Bespoke Sizing & Carvings
              </span>
            </div>
          </ScrollBlurReveal>
        </div>
      </section>

      {/* SECTION 3: Specialty Categories (Clean, Minimal, No Bulky Boxes or Shadows) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        <ScrollBlurReveal className="text-left space-y-3">
          <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
            OUR SPECIALTIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-black tracking-tight font-light uppercase">
            Specialty Woodwork
          </h2>
          <p className="text-xs text-neutral-800 font-sans max-w-md leading-relaxed">
            Beautifully designed wood interiors, cozy cabins, and direct solid furniture pieces built with meticulous care and zero clutter.
          </p>
        </ScrollBlurReveal>

        {/* Clean list design instead of heavy boxes */}
        <div className="grid md:grid-cols-3 gap-12 pt-4">
          
          {/* Item 1: Custom Projects */}
          <ScrollBlurReveal 
            delay={0}
            yOffset={25}
            className="group cursor-pointer text-left space-y-4"
          >
            <div onClick={() => onNavigate('projects')}>
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-neutral-200 relative bg-white mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=1200" 
                  alt="Wood ceiling detail" 
                  className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-black text-[9px] font-mono font-bold uppercase tracking-wider">
                  <span>01 // Architecture</span>
                </div>
                <h3 className="text-lg font-serif font-light text-black group-hover:text-neutral-600 transition-colors uppercase tracking-wide">
                  Custom Wood Interiors
                </h3>
                <p className="text-xs text-neutral-800 leading-relaxed font-sans">
                  Acoustic timber ceilings, modular sliding wood panels, and custom cladding crafted for boutique lounges and residential chambers.
                </p>
                <div className="text-[9px] text-black font-bold uppercase tracking-wider flex items-center gap-1 pt-1">
                  <span>Browse Projects</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </ScrollBlurReveal>

          {/* Item 2: Solid Wood Furniture */}
          <ScrollBlurReveal 
            delay={0.1}
            yOffset={25}
            className="group cursor-pointer text-left space-y-4"
          >
            <div onClick={() => onNavigate('collections')}>
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-neutral-200 relative bg-white mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=1200" 
                  alt="Wood lounge chair" 
                  className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-black text-[9px] font-mono font-bold uppercase tracking-wider">
                  <span>02 // Furniture</span>
                </div>
                <h3 className="text-lg font-serif font-light text-black group-hover:text-neutral-600 transition-colors uppercase tracking-wide">
                  Interlocking Furniture
                </h3>
                <p className="text-xs text-neutral-800 leading-relaxed font-sans">
                  Lobby lounge chairs, heavy plank dining tables, and compact study desks built without nails or structural screws.
                </p>
                <div className="text-[9px] text-black font-bold uppercase tracking-wider flex items-center gap-1 pt-1">
                  <span>Browse Catalogue</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </ScrollBlurReveal>

          {/* Item 3: Prefab Cabins */}
          <ScrollBlurReveal 
            delay={0.2}
            yOffset={25}
            className="group cursor-pointer text-left space-y-4"
          >
            <div onClick={() => onNavigate('hospitality')}>
              <div className="aspect-[16/10] overflow-hidden rounded-lg border border-neutral-200 relative bg-white mb-4">
                <img 
                  src={readyBuiltCabinsImg} 
                  alt="Elevated forest cabin" 
                  className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1 text-black text-[9px] font-mono font-bold uppercase tracking-wider">
                  <span>03 // Structures</span>
                </div>
                <h3 className="text-lg font-serif font-light text-black group-hover:text-neutral-600 transition-colors uppercase tracking-wide">
                  Ready-Built Cabins
                </h3>
                <p className="text-xs text-neutral-800 leading-relaxed font-sans">
                  Cozy suspended tree cabins and weather-proof mountain retreats. Set up safely on solid river rocks or tree anchors.
                </p>
                <div className="text-[9px] text-black font-bold uppercase tracking-wider flex items-center gap-1 pt-1">
                  <span>Explore Cabins</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </div>
          </ScrollBlurReveal>

        </div>
      </section>

      {/* SECTION 4: Simple Sustainability & Lookup Callout (Very light banner) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12">
        <ScrollBlurReveal className="bg-white rounded-2xl border border-neutral-200 p-8 sm:p-12 text-left grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2 text-black text-[9px] font-mono font-bold uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>OFFICIAL SOLID BRASS BADGE VERIFICATION</span>
            </div>
            <h3 className="text-2xl font-serif text-black uppercase tracking-wide font-light">
              Trace Your Woodpiece
            </h3>
            <p className="text-xs text-neutral-800 font-sans max-w-xl leading-relaxed">
              Every table, chair, and desk built inside our workshops carries a solid brass registry badge. Type this number on our verification screen to view the original forest coordinates and craftsperson.
            </p>
          </div>
          <div className="md:col-span-4 flex md:justify-end">
            <button
              onClick={() => onNavigate('sustainability')}
              className="w-full md:w-auto px-6 py-3.5 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded transition-all duration-300 pointer-events-auto cursor-pointer"
            >
              Verify Registry Badge
            </button>
          </div>
        </ScrollBlurReveal>
      </section>

      {/* SECTION 5: Sustainable Specimens Library (Spacious, Pristine, White Panels) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 space-y-12">
        <ScrollBlurReveal className="text-left space-y-3">
          <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
            THE MATERIA LIBRARY
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-black tracking-tight font-light uppercase">
            The Timber Woods We Use
          </h2>
          <p className="text-xs text-neutral-800 font-sans max-w-md leading-relaxed">
            We work with highly durable wood species. Dried slowly over weeks to reduce bending and maximize fiber density.
          </p>
        </ScrollBlurReveal>

        {/* Thinned, ultra-minimal grid with no heavy box shadows */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TIMBER_LIBRARY_SPECIMENS.map((wood, sIdx) => (
            <ScrollBlurReveal 
              key={sIdx} 
              delay={sIdx * 0.08}
              yOffset={15}
              className="bg-white rounded-lg border border-neutral-200 overflow-hidden flex flex-col group justify-between"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img 
                  src={wood.imageUrl} 
                  alt={wood.species} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-101"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-2 left-2 bg-black/90 text-white text-[7px] font-mono uppercase tracking-wider px-2 py-0.5 rounded">
                  {wood.cert}
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-4">
                <div className="space-y-1">
                  <span className="block text-[8px] uppercase tracking-wider font-mono text-neutral-500 font-extrabold">
                    {wood.botanical}
                  </span>
                  <h4 className="font-serif text-sm font-light uppercase tracking-wide text-black">
                    {wood.species.replace(' Specimen', '')}
                  </h4>
                  <p className="text-[11px] text-neutral-800 font-sans leading-relaxed">
                    {wood.description}
                  </p>
                </div>
                <div className="border-t border-neutral-100 pt-3 flex justify-between items-center text-[9px] font-mono text-neutral-500">
                  <span>Avg Weight:</span>
                  <span className="font-bold text-black">{wood.density}</span>
                </div>
              </div>
            </ScrollBlurReveal>
          ))}
        </div>
      </section>

      {/* SECTION 6: Free Woodwork Tour Callout (Pristine ending block) */}
      <section className="bg-black text-white py-24">
        <ScrollBlurReveal className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400 font-extrabold block">
            VISIT OUR WORKPLACES
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif tracking-tight leading-tight uppercase font-light">
            Jepara Workshop & Export Showroom
          </h2>
          <div className="w-12 h-[1px] bg-white/30 mx-auto" />
          <p className="text-xs text-neutral-300 font-sans max-w-lg mx-auto leading-relaxed">
            Smell the raw fragrance of kiln-dried Teak logs, watch our local Jepara carving artisans construct intricate joint-work, and schedule a customized tour guide. Passes are free and open to everyone.
          </p>
          <div className="pt-4">
            <button 
              onClick={() => onNavigate('about')}
              className="px-8 py-3.5 border border-white hover:bg-white hover:text-black bg-transparent text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded transition-all duration-300 cursor-pointer"
            >
              Book Workshop Pass
            </button>
          </div>
        </ScrollBlurReveal>
      </section>

    </div>
  );
}
