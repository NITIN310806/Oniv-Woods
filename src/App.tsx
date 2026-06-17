import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Globe, ChevronDown, Compass, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

// Import our custom sub-components
import HomeView from './components/HomeView';
import ProjectsView from './components/ProjectsView';
import CollectionsView from './components/CollectionsView';
import HospitalityView from './components/HospitalityView';
import SustainabilityView from './components/SustainabilityView';
import AboutView from './components/AboutView';
import ChatDrawer from './components/ChatDrawer';
import TransparentLogo from './components/TransparentLogo';

// Import static images for proper bundling
import animationsImg from './assets/images/Animations.jpeg';
import logoImg from './assets/images/Logo.jpeg';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#/projects') return 'projects';
    if (hash === '#/collections') return 'collections';
    if (hash === '#/hospitality') return 'hospitality';
    if (hash === '#/sustainability') return 'sustainability';
    if (hash === '#/about') return 'about';
    return 'home';
  });

  const [isIntroLoading, setIsIntroLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialMsg, setChatInitialMsg] = useState<string | undefined>(undefined);
  const [selectedTourLocation, setSelectedTourLocation] = useState<string>('Jepara Workshop, Indonesia');
  const [currentLang, setCurrentLang] = useState<string>('EN');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState<boolean>(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // URL Hash Sync - listens to browser back/forward buttons & direct link sharing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      let computedPage = 'home';
      if (hash === '#/projects') computedPage = 'projects';
      else if (hash === '#/collections') computedPage = 'collections';
      else if (hash === '#/hospitality') computedPage = 'hospitality';
      else if (hash === '#/sustainability') computedPage = 'sustainability';
      else if (hash === '#/about') computedPage = 'about';

      setCurrentPage(computedPage);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: string) => {
    if (page === 'home') {
      window.location.hash = '';
    } else {
      window.location.hash = `#/${page}`;
    }
  };

  const handleTriggerAISuggestion = (suggestion: string) => {
    setChatInitialMsg(suggestion);
    setIsChatOpen(true);
  };

  const handleClearTriggerMsg = () => {
    setChatInitialMsg(undefined);
  };

  const handleRouteToTour = (location: string) => {
    setSelectedTourLocation(location);
    navigateTo('about');
    setTimeout(() => {
      const formNode = document.getElementById('visit-booking-form-anchor');
      if (formNode) {
        formNode.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-sans transition-all selection:bg-black/10 selection:text-black">
      
      {/* Elegantly styled simple 2.2-second startup splash screen */}
      <AnimatePresence>
        {isIntroLoading && (
          <motion.div
            key="intro-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] bg-neutral-950 flex flex-col items-center justify-center text-white overflow-hidden"
          >
            {/* Cinematic background image of a wooden canopy cabin/forest builds with higher contrast and rich tones */}
            <motion.div 
              initial={{ scale: 1.05, opacity: 0 }}
              animate={{ scale: 0.97, opacity: 1 }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 w-full h-full"
            >
              <img 
                src={animationsImg}
                alt="Woodland Cabin Background"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/45" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95, filter: 'blur(4px)' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center px-6 relative z-10"
            >
              <TransparentLogo 
                src={logoImg} 
                alt="ONIV WOODS Logo" 
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain select-none mb-5"
                referrerPolicy="no-referrer"
              />
              <h1 className="text-xl sm:text-2xl font-bold tracking-[0.3em] uppercase text-white mb-2 ml-[0.3em] font-sans">
                ONIV WOODS
              </h1>
              <p className="text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-neutral-400 font-extrabold max-w-xs sm:max-w-md">
                AUTHORIZED TIMBER BUILDS
              </p>
              
              {/* Thin sophisticated progress line */}
              <div className="w-28 sm:w-36 h-[1.5px] bg-neutral-800/80 mt-8 rounded-full overflow-hidden relative">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeInOut" }}
                  className="absolute left-0 top-0 bottom-0 bg-white"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 
        PREMIUM GLOBAL CLIENT HEADER 
        Maintains the elephant seal, name logo, language toggles, and multi-page routing layout.
      */}
      <header id="site-header" className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-4 sm:px-12 py-2.5 sm:py-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-3 lg:gap-0">
          
          {/* Logo & Signature Branding clickable to Home */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group" 
            onClick={() => navigateTo('home')}
          >
            {/* Elegant Brand Logo Image */}
            <TransparentLogo 
              src={logoImg} 
              alt="ONIV WOODS Logo" 
              className="w-10 h-10 object-contain transition-all duration-300 group-hover:scale-105 select-none"
              referrerPolicy="no-referrer"
            />
 
            <div className="text-left">
              <span className="block font-sans text-sm sm:text-base font-extrabold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-black">
                ONIV WOODS
              </span>
              <span className="block text-[7px] tracking-[0.16em] uppercase text-black/60 font-extrabold">
                AUTHORIZED TIMBER BUILDS
              </span>
            </div>
          </div>
 
          {/* Navigation Links */}
          <nav className="flex items-center justify-center flex-wrap gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-1.5 max-w-full py-1 px-4 lg:px-0">
            {[
              { id: 'projects', label: 'PROJECTS' },
              { id: 'collections', label: 'COLLECTIONS' },
              { id: 'hospitality', label: 'HOSPITALITY' },
              { id: 'sustainability', label: 'SUSTAINABILITY' },
              { id: 'about', label: 'ABOUT US' },
            ].map((tab) => {
              const isActive = currentPage === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => navigateTo(tab.id)}
                  className={`text-[10px] uppercase tracking-[0.15em] font-semibold py-1 transition-all relative shrink-0 outline-none ${
                    isActive ? 'text-black' : 'text-neutral-500 hover:text-black'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-black rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
 
          {/* Right Global Accessor Tools */}
          <div className="flex items-center gap-4 sm:gap-6 text-black select-none text-[10px] font-semibold shrink-0">
            {/* Interactive Language Selector */}
            <div ref={langMenuRef} className="relative z-50">
              <button
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="flex items-center gap-1 cursor-pointer uppercase tracking-[0.15em] hover:opacity-75 transition-all py-1.5 focus:outline-none"
              >
                <Globe className="w-3.5 h-3.5 animate-pulse" />
                <span>{currentLang}</span>
                <ChevronDown className={`w-3 h-3 text-black transition-transform duration-300 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </button>
 
              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-48 bg-white border border-neutral-200 rounded-lg shadow-xl py-1 text-left list-none"
                  >
                    {[
                      { code: 'EN', name: 'English' },
                      { code: 'ZH', name: 'Chinese (中文)' },
                      { code: 'JA', name: 'Japanese (日本語)' },
                      { code: 'HI', name: 'Hindi (हिन्दी)' },
                      { code: 'ES', name: 'Spanish (Español)' },
                      { code: 'FR', name: 'French (Français)' }
                    ].map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setCurrentLang(lang.code);
                          setIsLangMenuOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-[10px] tracking-wider uppercase transition-colors hover:bg-neutral-50 flex items-center justify-between outline-none ${
                          currentLang === lang.code ? 'text-black font-extrabold bg-neutral-100/50' : 'text-neutral-600 font-medium'
                        }`}
                      >
                        <span className="font-sans">{lang.name}</span>
                        {currentLang === lang.code && <span className="w-1.5 h-1.5 bg-black rounded-full" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <button
              onClick={() => handleRouteToTour('Jepara Workshop, Indonesia')}
              className="font-semibold text-black hover:opacity-70 tracking-[0.15em] uppercase border-b border-transparent hover:border-black transition-all py-1 shrink-0"
            >
              Request Quote
            </button>
          </div>

        </div>
      </header>

      {/* Main Page Content Body with Animated Transitions */}
      <main className="flex-1 mt-[168px] sm:mt-[160px] lg:mt-[80px] bg-transparent">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            {currentPage === 'home' && <HomeView onNavigate={navigateTo} />}
            {currentPage === 'projects' && <ProjectsView onSuggestQuery={handleTriggerAISuggestion} />}
            {currentPage === 'collections' && <CollectionsView onSuggestQuery={handleTriggerAISuggestion} onSetSelectedLocation={handleRouteToTour} />}
            {currentPage === 'hospitality' && <HospitalityView onSuggestQuery={handleTriggerAISuggestion} />}
            {currentPage === 'sustainability' && <SustainabilityView onSuggestQuery={handleTriggerAISuggestion} />}
            {currentPage === 'about' && <AboutView onSuggestQuery={handleTriggerAISuggestion} selectedLocation={selectedTourLocation} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 
        SOCIALLY SINCERE & STRITCLY MINIMAL B2B FOOTER 
        Adopting visual rules to establish certified seller presence.
      */}
      <footer id="brand-footer" className="bg-black text-neutral-300 py-16 px-6 sm:px-12 border-t border-neutral-800 mt-auto">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="grid sm:grid-cols-3 gap-12 items-start text-left">
            
            {/* Column 1: Elephant branding seal and auth */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <TransparentLogo 
                  src={logoImg} 
                  alt="ONIV WOODS Brand Logo" 
                  className="w-8 h-8 object-contain select-none"
                  referrerPolicy="no-referrer"
                />
                <h5 className="font-serif text-base font-bold tracking-[0.18em] text-white">ONIV WOODS</h5>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed max-w-sm font-sans text-neutral-400">
                Based in Jepara, Indonesia—the world capital of carving craftsmanship. We manufacture and export premium, sustainably sourced Teak and Mahogany furniture. Exporting to over 30+ countries with hundreds of bespoke interior projects completed.
              </p>
              <div className="pt-2 text-[9px] text-neutral-400 font-mono">
                JEPARA INDONESIA // REGISTERED EXPORTER LICENSE
              </div>
            </div>

            {/* Column 2: Multi-Page Directory Navigation Index */}
            <div className="space-y-4">
              <span className="block text-[9px] uppercase tracking-widest text-[#78716c] font-bold">
                DIRECT LINK DIRECTORY
              </span>
              <ul className="text-xs space-y-3 font-medium text-[#e7e5e4] font-sans">
                <li>
                  <button onClick={() => navigateTo('home')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Home Portal Hub
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('projects')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Turnkey Architectural Projects
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('collections')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Hospitality Furniture Collection
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('hospitality')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Prepackaged Wooden Houses (CLT/Glulam)
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('sustainability')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Quality Assurance & Brass Badge Registry
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('about')} className="hover:text-white transition-colors outline-none cursor-pointer">
                    Jepara Workshop Tour Reservation
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Authenticated maker certification seal */}
            <div className="space-y-4 text-left">
              <span className="block text-[9px] uppercase tracking-widest text-[#78716c] font-bold">
                ORIGINAL MAKER TRUST
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans text-neutral-400">
                We supply directly to luxury projects, hotels, and wholesalers. Every authentic consignment ships direct from Central Java with genuine certified brass registry badges.
              </p>
              <div className="p-4 bg-neutral-900 rounded-xl border border-neutral-800 text-xs font-sans text-white flex flex-col gap-2">
                <div>
                  <span className="font-sans font-bold uppercase tracking-wider text-[8px] text-neutral-400 block mb-0.5">
                    AUTHENTIC MAKER SEAL
                  </span>
                  ONIV WOODS. Registered and Genuine Indonesian Craftsmanship.
                </div>
              </div>
            </div>

          </div>

          {/* Symmetrical border separator and final simple labelings */}
          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#78716c] tracking-wide font-sans">
            <div className="text-left max-w-md">
              <span className="block font-bold text-neutral-300">HQ Address:</span>
              Jl. Taman Siswa Pekeng, RT.03/RW.03, Wonosari, Tahunan, Kec. Tahunan, Kabupaten Jepara, Jawa Tengah 59415, Indonesia
            </div>
            
            <div className="flex gap-6 shrink-0">
              <span>Phone: +62 291 594 115</span>
              <span>Email: info@onivwoods.com</span>
            </div>

            <div className="text-right shrink-0">
              <span>© 2026 ONIV WOODS. ALL RIGHTS RESERVED.</span>
            </div>
          </div>

        </div>
      </footer>

      {/* 
        PREMIUM DESIGN LAB COMPANION SIDE DRAWER & FLOATING BUTTON
      */}
      <AnimatePresence>
        {!isChatOpen && (
          <motion.button
            key="floating-chat-trigger"
            onClick={() => setIsChatOpen(true)}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            whileHover={{ scale: 1.05 }}
            className="fixed bottom-6 right-6 z-30 bg-white/95 backdrop-blur-md text-black border-2 border-black p-4 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer select-none group outline-none"
          >
            <div className="relative">
              <Sparkles className="w-5 h-5 text-black animate-pulse" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full border border-white" />
            </div>
            <div className="text-left font-sans pr-1">
              <span className="block text-[8px] uppercase tracking-widest text-neutral-500 font-extrabold pb-0.5">Lab Portal</span>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-black">Enquire AI</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <ChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialMessage={chatInitialMsg}
        onClearInitialMessage={handleClearTriggerMsg}
        language={currentLang}
      />

    </div>
  );
}
