import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GENUINE_BADGES } from '../data';
import { VerifiedTag } from '../types';
import { ShieldCheck, Layers, Cpu, Compass, HelpCircle, Check, Loader2, Sparkles, Building } from 'lucide-react';

interface SustainabilityViewProps {
  onSuggestQuery: (query: string) => void;
}

export default function SustainabilityView({ onSuggestQuery }: SustainabilityViewProps) {
  const [badgeCode, setBadgeCode] = useState('');
  const [verifiedResult, setVerifiedResult] = useState<VerifiedTag | null>(null);
  const [verifiedError, setVerifiedError] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeCode.trim()) return;

    setIsVerifying(true);
    setVerifiedResult(null);
    setVerifiedError(null);

    // Simulated short delay for matching record
    setTimeout(() => {
      const cleanInput = badgeCode.trim().toLowerCase();
      const match = GENUINE_BADGES[cleanInput] || GENUINE_BADGES[cleanInput.toUpperCase()];
      if (match) {
        setVerifiedResult(match);
      } else {
        setVerifiedError(
          'We couldn\'t find this code in our records. Please try entering "101", "102", or "103" to test this look up.'
        );
      }
      setIsVerifying(false);
    }, 400);
  };

  return (
    <div className="space-y-16 py-24 px-6 sm:px-12 max-w-7xl mx-auto pb-20 bg-white text-black">
      
      {/* Editorial Page Hero */}
      <div className="space-y-4 text-left border-b border-neutral-200 pb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
          OUR QUALITY COMMITMENT // SUSTAINABLE FORESTRY
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-black tracking-tight leading-tight uppercase font-light">
          Sustainability & Quality
        </h1>
        <div className="w-16 h-[2px] bg-black" />
        <p className="text-base sm:text-lg text-neutral-800 font-serif italic max-w-2xl leading-relaxed">
          We follow a simple, five-step quality check to ensure every piece of wood is responsibly sourced, dried slowly to avoid cracking, and made by hand.
        </p>
      </div>

      {/* Progressive QA Grid */}
      <div className="space-y-12 text-left">
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-extrabold block font-mono">
            HOW WE BUILD RESPONSIBLY
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-black">
            Our Five Quality Steps
          </h2>
          <p className="text-xs sm:text-sm text-neutral-800 font-serif italic max-w-xl">
            Every table, cabin, and chair we make in our Jepara workshops goes through five steps before it reaches your home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-stretch">
          {[
            {
              step: '01',
              title: 'Responsible Sourcing',
              desc: 'We only use trees harvested legally from protected forests, matching official environmental laws.',
              imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=600'
            },
            {
              step: '02',
              title: 'Slow Kiln Drying',
              desc: 'We dry our woods slowly over ninety days. This keeps the moisture down to 8% or 10% to prevent the wood from cracking or bending later.',
              imageUrl: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=600'
            },
            {
              step: '03',
              title: 'Ultrasonic Scan Check',
              desc: "We scan inside the wood with a safe ultrasound tool to find any tiny cracks or weak spots that can't be seen from the outside.",
              imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&q=80&w=600'
            },
            {
              step: '04',
              title: 'Precise Shaping',
              desc: 'We carve the wood blocks down to exact sizes, ensuring every joint fits together tightly without any gaps.',
              imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600'
            },
            {
              step: '05',
              title: 'Artisan Joint Assembly',
              desc: 'A skilled craftsperson puts the final timber pieces together by hand, making sure they fit tightly before signing off.',
              imageUrl: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?auto=format&fit=crop&q=80&w=600'
            }
          ].map((qa, index) => (
            <div 
              key={index} 
              className="bg-white border border-neutral-200 rounded-xl overflow-hidden relative flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300 h-full"
            >
              {/* Step Image with Overlay */}
              <div className="aspect-[16/11] w-full overflow-hidden border-b border-neutral-100 bg-neutral-100 relative">
                <img 
                  src={qa.imageUrl} 
                  alt={qa.title} 
                  className="w-full h-full object-cover filter brightness-[0.95]" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 left-2 bg-black/90 backdrop-blur-xs text-white text-[8px] font-mono font-bold px-2 py-0.5 rounded tracking-widest">
                  STEP {qa.step}
                </div>
              </div>

              {/* Text content stretched nicely */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-1">
                    <h4 className="font-serif text-[11px] font-bold text-neutral-900 uppercase tracking-wider leading-tight">
                      {qa.title}
                    </h4>
                    <span className="font-serif text-xl font-black text-black leading-none shrink-0">
                      {qa.step}
                    </span>
                  </div>
                  <div className="h-[1px] w-full bg-neutral-100" />
                  <p className="text-[10.5px] text-neutral-600 leading-relaxed font-sans">
                    {qa.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-[1px] bg-neutral-200" />

      {/* Live Badge Registry Block */}
      <div className="max-w-3xl mx-auto space-y-8 text-center pt-4">
        
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
            BRASS BADGE LOOKUP
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif text-black tracking-tight">
            Check Your Wood's Signature Badge
          </h2>
          <div className="w-12 h-[1px] bg-black mx-auto" />
          <p className="text-xs text-neutral-800 leading-relaxed max-w-sm mx-auto font-sans">
            Type the number printed on your piece's solid brass badge to see where the wood was sourced and who made it.
          </p>
        </div>

        <div className="bg-neutral-50 p-6 sm:p-10 rounded-2xl border border-neutral-200 shadow-xs text-left">
          <form onSubmit={handleVerifyCode} className="space-y-4 font-sans">
            <label htmlFor="brass-badge-input" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">
              BADGE NUMBER (REGISTRY NO.)
            </label>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                id="brass-badge-input"
                type="text" 
                required
                placeholder="Try Entering 101, 102, or 103" 
                value={badgeCode}
                onChange={(e) => setBadgeCode(e.target.value)}
                className="flex-1 bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-colors"
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={isVerifying || !badgeCode.trim()}
                className="px-6 py-3 bg-black hover:bg-neutral-800 disabled:bg-neutral-200 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {isVerifying ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Searching Registry...</span>
                  </span>
                ) : (
                  'Lookup Wood'
                )}
              </button>
            </div>
            <p className="text-[9px] text-neutral-500 italic">
              * Genuine items from our woodshop have a solid brass badge to guarantee they are original.
            </p>
          </form>

          {/* Ledger Response Light box */}
          <AnimatePresence mode="wait">
            {verifiedResult && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mt-6 p-6 bg-white border border-neutral-200 rounded-xl space-y-4 shadow-sm text-xs"
              >
                <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                  <span className="font-extrabold text-neutral-800 uppercase tracking-widest text-[9px] flex items-center gap-1.5 font-mono">
                    <ShieldCheck className="w-4 h-4 text-emerald-700" />
                    Original Handcrafted Woodpiece Verified
                  </span>
                  <span className="bg-black text-white font-mono text-[9px] px-2.5 py-0.5 rounded font-bold">
                    Ref: ONIV-{verifiedResult.code}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px] font-sans">
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">WOOD TYPE</span>
                    <span className="block font-serif font-bold text-black">{verifiedResult.woodType}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">CRAFTSPERSON</span>
                    <span className="block font-semibold text-black">{verifiedResult.leadCraftsman}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">COMPLETED ON</span>
                    <span className="block font-medium text-black">{verifiedResult.completionDate}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">MADE FOR</span>
                    <span className="block font-serif font-bold text-black">{verifiedResult.originalOwner}</span>
                  </div>
                </div>

                <div className="border-t border-neutral-100 pt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] text-neutral-800 gap-2">
                  <div className="flex items-center gap-1.5 font-mono">
                    <Compass className="w-3.5 h-3.5 text-black" />
                    <span>Assembly Location Geocode:</span>
                    <strong className="text-black">{verifiedResult.geotagCoordinates || 'Unknown'}</strong>
                  </div>
                  <div className="flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Workshop:</span>
                    <strong className="text-black">{verifiedResult.locationAssembled}</strong>
                  </div>
                </div>
              </motion.div>
            )}

            {verifiedError && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-6 p-4 bg-red-50 border border-red-200 text-xs text-red-900 rounded-lg text-left"
              >
                {verifiedError}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
