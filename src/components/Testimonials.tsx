import React from 'react';
import { motion } from 'motion/react';
import { testimonialsData } from '../data';
import { Heart, MapPin, Star, Sparkles } from 'lucide-react';

const ReviewCard = ({ item }: { item: typeof testimonialsData[0] }) => (
  <div className="bg-[#16040b]/80 backdrop-blur-md p-5 md:p-6 rounded-xl border border-rose-gold/15 hover:border-rose-gold/40 transition-all duration-500 shadow-[0_10px_30px_-10px_rgba(30,5,12,0.8)] group w-full">
    <div className="flex items-center gap-4 mb-4">
      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border border-champagne/30 shrink-0 shadow-inner">
        <img src={item.image} alt={item.coupleName} className="w-full h-full object-cover filter sepia-[20%] group-hover:sepia-0 group-hover:scale-110 transition-all duration-700 ease-out" />
      </div>
      <div>
        <h4 className="font-serif-royal text-[12px] md:text-[14px] text-champagne uppercase tracking-widest leading-tight mb-1.5">
          {item.coupleName}
        </h4>
        <div className="flex items-center gap-1.5 text-rose-gold/70">
          <MapPin className="w-3 h-3" />
          <span className="font-sans text-[9px] uppercase tracking-[0.2em]">{item.location}</span>
        </div>
      </div>
    </div>
    
    {/* Star Ratings */}
    <div className="flex items-center gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-3 h-3 text-rose-gold fill-rose-gold" />
      ))}
    </div>

    <p className="font-serif-editorial text-[13px] md:text-[15px] text-champagne/80 italic leading-relaxed">
      "{item.quote}"
    </p>

    <div className="mt-5 pt-4 border-t border-champagne/10 flex items-center justify-between">
      <span className="font-sans text-[8px] md:text-[9px] text-rose-gold uppercase tracking-[0.2em]">
        {item.clothingWear}
      </span>
      <Heart className="w-3 h-3 text-rose-gold/30" />
    </div>
  </div>
);

export default function Testimonials() {
  // Split data into 3 columns
  const col1 = testimonialsData.slice(0, 4);
  const col2 = testimonialsData.slice(4, 8);
  const col3 = testimonialsData.slice(8, 12);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-to-b from-[#1e0a19] to-[#160412] relative overflow-hidden flex flex-col items-center">
      {/* Background Lighting & Overlays */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-radial from-[#c68c98]/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-radial from-[#b84a5b]/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10 w-full flex flex-col lg:flex-row gap-12 lg:gap-16 items-center lg:items-stretch">
        
        {/* Left Side: Header & Context */}
        <div className="w-full lg:w-1/3 flex flex-col justify-center text-center lg:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center lg:justify-start gap-2.5 mb-5"
          >
            <div className="w-6 h-[1px] bg-rose-gold/40" />
            <span className="font-serif-royal text-[9px] md:text-[10px] tracking-[0.4em] text-champagne uppercase font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-rose-gold animate-pulse" />
              Wall of Praise
            </span>
            <div className="w-6 h-[1px] bg-rose-gold/40 lg:hidden" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif-royal text-4xl md:text-5xl lg:text-6xl text-champagne tracking-wide mb-6 leading-tight"
          >
            Letters to the <span className="font-serif-editorial italic text-rose-gold block mt-2">Atelier</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-serif-editorial text-sm md:text-base lg:text-lg italic text-champagne/60 leading-relaxed max-w-md mx-auto lg:mx-0"
          >
            "We do not merely sew threads of raw silk and velvet. We stitch together the emotional heritage of families. Read the blessings woven into our garments by hundreds of delighted brides and grooms around the world."
          </motion.p>
        </div>

        {/* Right Side: Cascading Waterfall Grid */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 h-[600px] md:h-[700px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] relative">
          
          {/* Column 1 (Scrolls Up) */}
          <div className="flex flex-col gap-4 md:gap-6 animate-marquee-up relative">
            {col1.map((item) => <ReviewCard key={item.id} item={item} />)}
            {/* Duplicated for infinite loop */}
            {col1.map((item) => <ReviewCard key={`${item.id}-dup`} item={item} />)}
          </div>

          {/* Column 2 (Scrolls Down) - Hidden on small mobile */}
          <div className="hidden md:flex flex-col gap-4 md:gap-6 animate-marquee-down relative" style={{ top: '-100%' }}>
            {col2.map((item) => <ReviewCard key={item.id} item={item} />)}
            {/* Duplicated for infinite loop */}
            {col2.map((item) => <ReviewCard key={`${item.id}-dup`} item={item} />)}
          </div>

          {/* Column 3 (Scrolls Up) - Hidden on mobile/tablet */}
          <div className="hidden lg:flex flex-col gap-4 md:gap-6 animate-marquee-up relative" style={{ animationDuration: '45s' }}>
            {col3.map((item) => <ReviewCard key={item.id} item={item} />)}
            {/* Duplicated for infinite loop */}
            {col3.map((item) => <ReviewCard key={`${item.id}-dup`} item={item} />)}
          </div>

        </div>

      </div>
    </section>
  );
}
