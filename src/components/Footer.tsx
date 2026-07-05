import React from 'react';
import { Instagram, Facebook, Compass, Mail, Phone, MapPin, Clock, Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f020c] text-cream-bg pt-20 pb-10 border-t border-champagne/15 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 silk-overlay opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-rose-gold/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Animated Filigree Decorative Border (Traditional Mughal Arc representation) */}
        <div className="flex items-center justify-center gap-4 mb-16 opacity-30">
          <div className="h-[1px] bg-gradient-to-r from-transparent to-champagne flex-grow" />
          <div className="w-4 h-4 bg-transparent border border-champagne rotate-45 flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-champagne" />
          </div>
          <div className="h-[1px] bg-gradient-to-l from-transparent to-champagne flex-grow" />
        </div>

        {/* Core Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 text-left">
          
          {/* Column 1: Brand Logotype & Socials */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <span className="font-serif-royal text-2xl md:text-3xl tracking-[0.2em] text-champagne uppercase font-semibold mb-2">
              Vanya
            </span>
            <span className="font-serif-editorial text-xs tracking-[0.2em] text-rose-gold uppercase italic mb-6">
              Atelier & Heritage
            </span>
            
            <p className="font-sans text-xs text-cream-bg/60 leading-relaxed mb-8 max-w-sm">
              We weave traditional heritage wire craftsmanship and pure handloom silks into structural wedding masterpieces, creating unforgettable memories for elite families worldwide.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-4">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full border border-champagne/20 hover:border-champagne hover:text-champagne flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full border border-champagne/20 hover:border-champagne hover:text-champagne flex items-center justify-center transition-colors">
                <Compass className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full border border-champagne/20 hover:border-champagne hover:text-champagne flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Index */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="font-serif-royal text-[10px] tracking-widest text-champagne uppercase font-bold mb-6">
              Menu Index
            </h4>
            <ul className="space-y-3 font-serif-royal text-xs text-cream-bg/75">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-champagne transition-colors cursor-pointer">
                  Top Sanctuary
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-champagne transition-colors cursor-pointer">
                  Couture Catalog
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('runway')} className="hover:text-champagne transition-colors cursor-pointer">
                  Showcase Runway
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('showroom')} className="hover:text-champagne transition-colors cursor-pointer">
                  Digital Salon
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('couture-metamorphosis')} className="hover:text-champagne transition-colors cursor-pointer">
                  The Metamorphosis
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Coordinates */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <h4 className="font-serif-royal text-[10px] tracking-widest text-champagne uppercase font-bold mb-6">
              Palace Coordinates
            </h4>
            <ul className="space-y-4 font-sans text-xs text-cream-bg/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-champagne-dark mt-0.5 flex-shrink-0" />
                <span>
                  The Heritage Palace, Sector 4, Opposite Lake Pichola, Udaipur, Rajasthan, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-champagne-dark flex-shrink-0" />
                <span>+91 294 8876 543 / +91 99999 99999</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-champagne-dark flex-shrink-0" />
                <span>concierge@vanyaatelier.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Salon Opening Hours */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <h4 className="font-serif-royal text-[10px] tracking-widest text-champagne uppercase font-bold mb-6">
              Boutique Hours
            </h4>
            <ul className="space-y-4 font-sans text-xs text-cream-bg/75 w-full">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-champagne-dark mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-white">MONDAY - SUNDAY</p>
                  <p className="text-cream-bg/60 mt-0.5">11:00 AM - 08:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-champagne-dark mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="font-semibold text-white">VIP SUITE FITTINGS</p>
                  <p className="text-cream-bg/60 mt-0.5">By Private Booking Only</p>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-champagne/10 mb-8" />

        {/* Bottom Credits & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] text-cream-bg/40">
          <p>© {currentYear} Vanya Atelier & Heritage. All Rights Reserved.</p>
          <p className="tracking-widest uppercase flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-champagne-dark animate-spin-slow" />
            Designed for unforgettable moments
          </p>
        </div>

      </div>
    </footer>
  );
}
