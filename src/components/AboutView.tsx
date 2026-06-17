import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Clock, MapPin, Calendar, Compass, ShieldCheck, Mail, Sparkles } from 'lucide-react';

const COUNTRIES = [
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'Indonesia', code: '+62', flag: '🇮🇩' },
  { name: 'United States', code: '+1', flag: '🇺🇸' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { name: 'Australia', code: '+61', flag: '🇦🇺' },
  { name: 'Singapore', code: '+65', flag: '🇸🇬' },
  { name: 'Germany', code: '+49', flag: '🇩🇪' },
  { name: 'Japan', code: '+81', flag: '🇯🇵' },
  { name: 'Canada', code: '+1', flag: '🇨🇦' },
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' }
];

interface AboutViewProps {
  onSuggestQuery: (query: string) => void;
  selectedLocation?: string;
}

export default function AboutView({ onSuggestQuery, selectedLocation }: AboutViewProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(COUNTRIES[0]);
  const [visitorPhone, setVisitorPhone] = useState('+91 ');
  const [visitorWorkshop, setVisitorWorkshop] = useState(selectedLocation || 'Jepara Workshop, Indonesia');
  const [visitorNeeds, setVisitorNeeds] = useState('');
  const [bookingPassCode, setBookingPassCode] = useState<string | null>(null);
  const [showPassModal, setShowPassModal] = useState(false);

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorEmail.trim() || !visitorPhone.trim()) return;

    // Simple ticket pass reference code
    const generatedCode = `ONIV-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingPassCode(generatedCode);
    setShowPassModal(true);
  };

  return (
    <div className="space-y-16 py-24 px-6 sm:px-12 max-w-7xl mx-auto pb-20 bg-white text-black">
      
      {/* Editorial Page Hero */}
      <div className="space-y-4 text-left border-b border-neutral-200 pb-8">
        <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
          OUR STORY // VISIT OUR WORKSHOPS
        </span>
        <h1 className="text-4xl sm:text-6xl font-serif text-black tracking-tight leading-tight uppercase font-light">
          About Us & Tours
        </h1>
        <div className="w-16 h-[2px] bg-black" />
        <p className="text-sm sm:text-base text-neutral-800 font-sans max-w-2xl leading-relaxed">
          We make beautiful wood furniture slowly by hand, mixing old-fashioned chisels and wedges with modern cutting tools. Come visit our woodshops in Jepara, Indonesia.
        </p>
      </div>

      {/* Narrative & Map Coordinates Grid */}
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        
        {/* Narrative columns */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="space-y-2">
            <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-bold block">
              OUR ETHICS
            </span>
            <h2 className="text-2xl sm:text-3.5xl font-serif text-black uppercase">
              Real Wood, Carved Slowly By Hand.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans">
            At Oniv Woods, we combine modern wood design precision with centuries of classic Jepara carpentry. We spend our lives building furniture and structural assemblies directly for private homes, hotel lounges, and luxury retreats.
          </p>
          <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed font-sans">
            All our furniture and premium wood frames are constructed inside our artisan workshops in Jepara, Indonesia. Every timber log is legally harvested, fully certified, and dried slowly in specialized kilns to ensure maximum lifespan without warping or cracking.
          </p>
          
          <div className="pt-2 border-t border-neutral-200 flex items-center gap-1.5 text-[10px] text-neutral-500 font-mono leading-relaxed">
            <Clock className="w-4 h-4 text-black shrink-0" />
            <span>ESTABLISHED IN THE HEART OF JEPARA // GLOBAL EXPORTS</span>
          </div>
        </div>

        {/* Physical Workshops Profile List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200 space-y-3 shadow-xs text-left">
            <span className="block text-[9px] uppercase tracking-widest text-neutral-500 font-bold font-mono">
              OUR JEPARA HEADQUARTERS & WORKSHOP
            </span>
            <p className="text-sm text-black leading-relaxed font-sans">
              Address: <strong className="font-bold text-black font-semibold">Jl. Taman Siswa Pekeng, RT.03/RW.03, Wonosari, Tahunan, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah 59415, Indonesia</strong>.
            </p>
            <p className="text-xs text-neutral-800 leading-relaxed">
              Our central manufacturing workshop. Walk through our massive outdoor timber yards, watch master carvers chisel gorgeous botanical relief designs by hand, and smell fresh Indonesian teak and mahogany shavings.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-[10px] text-neutral-500 font-mono">
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-black" />
                Coords: 26.9124° N, 75.7873° E
              </span>
              <span>Hours: Mon-Sat: 8:00 AM – 5:00 PM (IST)</span>
            </div>
          </div>

          <div className="bg-neutral-50 p-5 rounded-2xl border border-neutral-200 space-y-3 shadow-xs text-left">
            <span className="block text-[9px] uppercase tracking-widest text-[#78716c] font-bold font-mono">
              GLOBAL EXPORT & TRADE DEPOT
            </span>
            <p className="text-sm text-black leading-relaxed font-sans">
              Address: <strong className="font-bold text-black font-semibold">Jepara Furniture Trade Center, Central Java, India</strong>.
            </p>
            <p className="text-xs text-neutral-800 leading-relaxed">
              Our specialized export and container-handling hub. We service global cargo shipping, customize bulk orders for international hospitality projects, and clear regulatory timber clearances for global buyers.
            </p>
            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-1 text-[10px] text-neutral-500 font-mono">
              <span className="flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-black" />
                Coords: 26.2389° N, 73.0243° E
              </span>
              <span>Exports: 30+ Countries Worldwide</span>
            </div>
          </div>
        </div>

      </div>

      <div className="h-[1px] bg-neutral-200" id="visit-booking-form-anchor" />

      {/* Visitor Boarding Pass booking form */}
      <div className="max-w-4xl mx-auto w-full space-y-8 pt-4">
        
        <div className="text-left space-y-3">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.25em] text-neutral-500 font-bold block font-mono">
              CONTACT
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-black leading-tight">
              Get in Touch
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed">
            We welcome everyone—furniture designers, wood lovers, trade delegates, and students. Register under our visitor system to secure a tour of our drying yards and active carving rooms.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200 shadow-sm space-y-6 text-left w-full">
          <div className="space-y-1">
            <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-extrabold block">CONTACT PASS</span>
          </div>

          <form onSubmit={handleBookVisit} className="space-y-4 text-xs font-sans">
            <div className="grid sm:grid-cols-2 gap-4">
              
              <div className="space-y-1">
                <label htmlFor="form-guest-name" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Your Name</label>
                <input 
                  id="form-guest-name"
                  type="text" 
                  required 
                  placeholder="e.g. Jean-Luc"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="form-guest-email" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Email Address</label>
                <input 
                  id="form-guest-email"
                  type="email" 
                  required 
                  placeholder="e.g. curator@designatelier.com"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Region</label>
                <select
                  value={selectedCountry.name}
                  onChange={(e) => {
                    const country = COUNTRIES.find(c => c.name === e.target.value) || COUNTRIES[0];
                    setSelectedCountry(country);
                    setVisitorPhone(country.code + ' ');
                  }}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.flag} {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="form-guest-phone" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Contact Number</label>
                <input 
                  id="form-guest-phone"
                  type="text" 
                  required
                  value={visitorPhone}
                  onChange={(e) => setVisitorPhone(e.target.value)}
                  placeholder={`${selectedCountry.code} 9876543210`}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all font-mono"
                />
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="form-guest-shop" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Select Woodshop Location</label>
                <select 
                  id="form-guest-shop"
                  value={visitorWorkshop}
                  onChange={(e) => setVisitorWorkshop(e.target.value)}
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all"
                >
                  <option value="Jepara Headquarters, Indonesia">Jepara Workshop, Indonesia</option>
                  <option value="Global Export Depot, India">Global Export Depot, India</option>
                </select>
              </div>

              <div className="space-y-1 sm:col-span-2">
                <label htmlFor="form-guest-needs" className="block text-[10px] uppercase tracking-wider text-neutral-500 font-bold">Describe Your Needs or Requirements</label>
                <textarea 
                  id="form-guest-needs"
                  rows={4}
                  value={visitorNeeds}
                  onChange={(e) => setVisitorNeeds(e.target.value)}
                  placeholder="Tell us what you are looking for (e.g. custom dimensions, preferred teak grade, specific carvings, project design, or special tour interest)..."
                  className="w-full bg-white border border-neutral-200 rounded-lg px-4 py-3 text-xs text-black focus:outline-none focus:border-black transition-all resize-y min-h-[90px] font-sans"
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full py-4 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-lg transition-colors cursor-pointer"
            >
              GET IN TOUCH
            </button>
          </form>
        </div>

      </div>

      {/* Ticket Pass modal */}
      <AnimatePresence>
        {showPassModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-6" onClick={() => setShowPassModal(false)}>
            <motion.div 
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-2xl max-w-md w-full border border-neutral-200 shadow-2xl p-8 space-y-6 text-left relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center space-y-1.5">
                <span className="text-[9px] uppercase tracking-widest text-neutral-500 font-extrabold block font-mono">CONTACT PASS</span>
                <h3 className="text-2xl font-serif font-bold text-black">Your Contact Pass</h3>
                <p className="text-xs text-neutral-500 font-sans">Show this when you get in touch or arrive at our facilities.</p>
              </div>

              {/* Ticket Card Style */}
              <div className="border border-dashed border-neutral-200 p-5 rounded-xl space-y-4 bg-neutral-50">
                <div className="flex justify-between items-center border-b border-neutral-200 pb-3">
                  <span className="text-xs font-serif font-bold text-black uppercase tracking-wider">ONIV WOODS</span>
                  <div className="text-right">
                    <span className="block text-[8px] text-neutral-500 uppercase font-bold">PASS NO.</span>
                    <span className="block font-mono text-xs font-bold text-black">{bookingPassCode}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-[11px] font-sans">
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">GUEST</span>
                    <span className="block font-bold text-black">{visitorName}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">CONTACT EMAIL</span>
                    <span className="block text-black truncate">{visitorEmail}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">CONTACT NUMBER</span>
                    <span className="block font-semibold text-black">{visitorPhone}</span>
                  </div>
                  <div>
                    <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">DEPOT SITE</span>
                    <span className="block text-black font-bold leading-tight">{visitorWorkshop.split(',')[0]}</span>
                  </div>
                  {visitorNeeds && (
                    <div className="col-span-2 pt-2 border-t border-neutral-100">
                      <span className="block text-neutral-500 text-[8px] uppercase tracking-wider font-bold mb-0.5">SPECIFIED NEEDS</span>
                      <p className="text-black text-[10px] leading-relaxed italic bg-neutral-100/60 p-2 rounded-md border border-neutral-100 font-sans max-h-[80px] overflow-y-auto">
                        "{visitorNeeds}"
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t border-neutral-200 pt-3 text-center">
                  <span className="text-[10px] text-emerald-800 font-bold block uppercase tracking-wider">
                    ✓ FREE TOUR ENTRY APPROVED
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setShowPassModal(false)}
                  className="w-full py-3 bg-black hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-lg transition-colors text-center"
                >
                  Save / Print Pass
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
