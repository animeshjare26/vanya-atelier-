import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { runwayModels } from '../data';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function Runway() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400 + 24; // approx card width + gap
      scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="runway" className="py-24 md:py-32 bg-gradient-to-b from-[#d8a4b4] via-[#7a4869] to-[#2b0f24] text-cream-bg relative overflow-hidden">
      {/* Background Silk Texture and Spotlights */}
      <div className="absolute inset-0 silk-overlay opacity-5 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-rose-gold/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-champagne/10 blur-3xl pointer-events-none" />

      {/* Runway stage lights effect */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-champagne to-transparent opacity-40" />

      <div className="w-full relative z-10">
        
        {/* Editorial Heading Block */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left">
            <div className="flex items-center gap-1.5 mb-3">
              <span className="font-serif-royal text-[9px] md:text-[10px] tracking-[0.4em] text-champagne uppercase font-semibold">
                Live From The Atelier Runway
              </span>
            </div>
            <h2 className="font-serif-royal text-3xl md:text-5xl tracking-wide text-cream-bg font-medium uppercase flex items-center gap-4">
              The Virtual Runway <Sparkles className="w-6 h-6 text-rose-gold animate-pulse" />
            </h2>
            <p className="font-serif-editorial italic text-sm text-rose-gold tracking-wider mt-2">
              Scroll horizontally to experience our seasonal bridal design walkthrough
            </p>
          </div>

          {/* Luxury Controls */}
          <div className="flex items-center gap-4 hidden md:flex">
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full border border-champagne/20 flex items-center justify-center hover:bg-champagne hover:text-charcoal-gold transition-colors cursor-pointer"
              aria-label="Previous Outfit"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full border border-champagne/20 flex items-center justify-center hover:bg-champagne hover:text-charcoal-gold transition-colors cursor-pointer"
              aria-label="Next Outfit"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cinematic Horizontal Runway Carousel */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-12 w-full px-6 md:px-[max(48px,calc((100vw-80rem)/2+48px))]"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style dangerouslySetInnerHTML={{__html: `
            div::-webkit-scrollbar { display: none; }
          `}} />
          
          {runwayModels.map((model, idx) => (
            <motion.div
              key={model.id}
              className="relative min-w-[320px] md:min-w-[400px] w-[85vw] md:w-[400px] aspect-[4/6] shrink-0 snap-center rounded-[20px] overflow-hidden border border-champagne/30 group"
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={model.image}
                alt={model.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-gold via-charcoal-gold/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500" />
              
              {/* Overlay Details */}
              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="px-3 py-1 bg-rose-gold text-charcoal-gold font-serif-royal text-[9px] tracking-widest uppercase rounded-sm mb-3 inline-block shadow-md">
                  {model.collection}
                </span>
                <h3 className="font-serif-royal text-2xl text-champagne uppercase tracking-wide mb-1">
                  {model.name}
                </h3>
                <p className="font-serif-editorial italic text-sm text-cream-bg/90 mb-5">
                  {model.attire}
                </p>
                <div className="w-full h-[1px] bg-champagne/20 mb-5" />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-serif-royal text-[8px] tracking-widest text-champagne/60 uppercase mb-1">
                      Fabric Construction
                    </h4>
                    <p className="font-sans text-xs text-cream-bg/90 line-clamp-2">{model.fabric}</p>
                  </div>
                  <div className="text-right border-l border-champagne/20 pl-4">
                    <h4 className="font-serif-royal text-[8px] tracking-widest text-champagne/60 uppercase mb-1">
                      Karigari Craft
                    </h4>
                    <p className="font-sans text-xs text-cream-bg/90 line-clamp-2 flex items-center justify-end gap-1">
                      {model.craftsmanship}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Padding element for smooth end scrolling */}
          <div className="min-w-[20px] md:min-w-[40px] shrink-0" />
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden justify-center items-center gap-4 mt-2 mb-8">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-champagne/20 flex items-center justify-center active:bg-champagne active:text-charcoal-gold transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-champagne" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-champagne/20 flex items-center justify-center active:bg-champagne active:text-charcoal-gold transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-champagne" />
            </button>
        </div>
      </div>
    </section>
  );
}
