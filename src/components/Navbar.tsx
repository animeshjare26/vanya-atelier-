import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageSquare, Calendar, Phone } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavigate, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      const runwayEl = document.getElementById('runway');
      if (runwayEl && window.scrollY >= runwayEl.offsetTop - 80) {
        setIsDarkBg(true);
      } else {
        setIsDarkBg(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'Collections', id: 'collections' },
    { label: 'Showroom', id: 'showroom' },
    { label: 'The Metamorphosis', id: 'couture-metamorphosis' },
    { label: 'Reviews', id: 'testimonials' },
    { label: 'Appointment', id: 'appointment' },
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  const textColorClass = isDarkBg ? 'text-champagne hover:text-white' : 'text-charcoal-gold hover:text-rose-gold';
  const mutedTextColorClass = isDarkBg ? 'text-champagne/70 hover:text-champagne' : 'text-charcoal-gold/70 hover:text-rose-gold';
  const subtitleColorClass = isDarkBg ? 'text-champagne/50' : 'text-charcoal-gold/50';

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 font-sans ${
          isScrolled 
            ? `glass-nav py-3 shadow-lg shadow-royal-pink/5` 
            : 'bg-transparent py-6'
        } ${isDarkBg && isScrolled ? 'bg-[#1e0a19]/90 border-b border-champagne/10' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Left: Interactive CTAs (Hidden on smaller screens) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 text-[10px] md:text-xs font-serif-royal tracking-widest font-semibold transition-colors group cursor-pointer ${isDarkBg ? 'text-champagne hover:text-white' : 'text-royal-pink/80 hover:text-royal-pink'}`}
            >
              <MessageSquare className={`w-3.5 h-3.5 group-hover:scale-110 transition-transform ${isDarkBg ? 'text-champagne' : 'text-royal-pink'}`} />
              WHATSAPP CONSULT
            </a>
          </div>

          {/* Center Left: Left Wing Menu (Medium+ screens) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {menuItems.slice(0, 3).map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 font-serif-royal text-[10px] lg:text-xs tracking-[0.2em] uppercase transition-colors duration-300 cursor-pointer ${
                  activeSection === item.id 
                    ? `font-semibold ${isDarkBg ? 'text-white' : 'text-charcoal-gold'}` 
                    : mutedTextColorClass
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-rose-gold"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Center: Brand Identity Logo */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex flex-col items-center mx-4 group select-none cursor-pointer"
          >
            <span className="font-serif-royal text-xl md:text-2xl lg:text-3xl tracking-[0.2em] text-rose-gold uppercase font-light group-hover:scale-102 transition-transform duration-500">
              Vanya
            </span>
            <span className={`font-serif-editorial text-[8px] md:text-[10px] tracking-[0.25em] uppercase italic -mt-1 font-medium transition-colors ${subtitleColorClass}`}>
              Atelier
            </span>
          </button>

          {/* Center Right: Right Wing Menu (Medium+ screens) */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {menuItems.slice(3).map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 font-serif-royal text-[10px] lg:text-xs tracking-[0.2em] uppercase transition-colors duration-300 cursor-pointer ${
                  activeSection === item.id 
                    ? `font-semibold ${isDarkBg ? 'text-white' : 'text-charcoal-gold'}` 
                    : mutedTextColorClass
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-rose-gold"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Right: Book Appointment CTA */}
          <div className="hidden lg:flex items-center gap-4 ml-8 lg:ml-12">
            <button
              onClick={() => handleLinkClick('appointment')}
              className={`px-6 py-2 border rounded-full text-[10px] uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer shadow-sm bg-transparent ${isDarkBg ? 'border-champagne text-champagne hover:bg-champagne hover:text-[#1e0a19]' : 'border-rose-gold text-charcoal-gold hover:bg-rose-gold hover:text-white'}`}
            >
              Book Visit
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => handleLinkClick('appointment')}
              className="p-1.5 rounded-full bg-rose-gold/10 text-rose-gold"
              title="Book Appointment"
            >
              <Calendar className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 transition-colors cursor-pointer ${isDarkBg ? 'text-champagne hover:bg-champagne/10' : 'text-charcoal-gold hover:bg-rose-gold/10'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </motion.nav>

      {/* Mobile Glass Drawer Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-x-0 top-0 z-30 pt-24 pb-8 px-6 glass-nav shadow-2xl flex flex-col items-center md:hidden"
          >
            {/* Top Border Pattern */}
            <div className="w-16 h-0.5 bg-rose-gold/20 mb-6" />

            <div className="flex flex-col gap-5 w-full text-center">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`font-serif-royal text-sm tracking-widest uppercase py-1 ${
                    activeSection === item.id 
                      ? 'text-rose-gold font-semibold' 
                      : 'text-charcoal-gold/70'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Micro CTAs inside mobile menu */}
            <div className="w-full h-[1px] bg-champagne/30 my-6" />
            
            <div className="flex flex-col gap-3 w-full max-w-xs">
              <button
                onClick={() => handleLinkClick('appointment')}
                className="w-full py-3 bg-charcoal-gold text-cream-bg font-serif-royal text-xs tracking-widest uppercase transition-colors"
              >
                Book Appointment
              </button>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 border border-rose-gold text-rose-gold font-serif-royal text-xs tracking-widest uppercase flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
