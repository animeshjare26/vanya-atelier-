import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { collectionsData } from '../data';
import { Sparkles, Eye, Scissors, Layers, Check } from 'lucide-react';

export default function Collections() {
  const [activeTab, setActiveTab] = useState<'women' | 'men' | 'kids'>('women');
  const [detailMode, setDetailMode] = useState<'fit' | 'embroidery' | 'none'>('none');
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const tabs: ('women' | 'men' | 'kids')[] = ['women', 'men', 'kids'];
    const interval = setInterval(() => {
      setActiveTab((prev) => {
        const nextIndex = (tabs.indexOf(prev) + 1) % tabs.length;
        return tabs[nextIndex];
      });
      setDetailMode('none');
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const currentCollection = collectionsData.find((c) => c.category === activeTab)!;

  return (
    <section id="collections" className="py-24 md:py-32 bg-gradient-to-b from-cream-bg to-[#f8e5e8] relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-champagne/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-royal-pink/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title Block */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <div className="flex items-center gap-1.5 mb-3">
            <span className="font-serif-royal text-[9px] md:text-[10px] tracking-[0.4em] text-rose-gold uppercase font-semibold">
              The Living Archive
            </span>
          </div>
          <h2 className="font-serif-royal text-3xl md:text-5xl tracking-wide text-charcoal-gold font-medium mb-4">
            Curated Collections
          </h2>
          <div className="w-12 h-[1px] bg-rose-gold mb-4" />
          <p className="font-serif-editorial italic text-xs md:text-sm text-charcoal-gold/60 tracking-widest uppercase">
            Bespoke creations woven across generations
          </p>
        </div>

        {/* Tab Selection Bar (Luxury Pill Layout) */}
        <div className="flex justify-center gap-3 sm:gap-6 mb-16 border-b border-champagne/30 pb-4 max-w-lg mx-auto">
          {(['women', 'men', 'kids'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setDetailMode('none');
                setIsAutoPlaying(false);
              }}
              className="relative py-2.5 px-6 font-serif-royal text-xs md:text-sm tracking-widest uppercase transition-colors cursor-pointer"
            >
              <span className={`relative z-10 ${activeTab === tab ? 'text-rose-gold font-semibold' : 'text-charcoal-gold/50 hover:text-rose-gold'}`}>
                {tab === 'women' ? 'Bridal' : tab === 'men' ? 'Groom' : 'Kids'}
              </span>
              {activeTab === tab && (
                <motion.div
                  layoutId="collectionsActiveTab"
                  className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-rose-gold z-10"
                />
              )}
            </button>
          ))}
        </div>

        {/* Storytelling Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            {/* LEFT SIDE: STORY & SPECIFICATION DETAILS */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              <span className="font-serif-royal text-[10px] tracking-[0.3em] text-rose-gold uppercase font-bold mb-2">
                {currentCollection.subtitle}
              </span>
              <h3 className="font-serif-royal text-2xl md:text-4xl text-charcoal-gold mb-6 uppercase tracking-wide">
                {currentCollection.title}
              </h3>
              
              <p className="font-sans text-sm md:text-base text-charcoal-gold/85 leading-relaxed mb-8 tracking-wide">
                {currentCollection.description}
              </p>

              {/* Bullet Features (Luxury Icons) */}
              <div className="flex flex-col gap-4 mb-10 w-full">
                {currentCollection.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1 p-0.5 rounded-full bg-rose-gold/10 border border-rose-gold/20">
                      <Check className="w-3 h-3 text-rose-gold" />
                    </div>
                    <span className="font-sans text-xs md:text-sm text-charcoal-gold/80 leading-relaxed">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* interactive feature selection bars */}
              <div className="flex flex-wrap gap-3 w-full border-t border-champagne/30 pt-8">
                <button
                  onClick={() => setDetailMode(detailMode === 'embroidery' ? 'none' : 'embroidery')}
                  className={`flex items-center gap-2 px-5 py-3 font-serif-royal text-[10px] tracking-widest uppercase border transition-all duration-300 cursor-pointer ${
                    detailMode === 'embroidery'
                      ? 'bg-charcoal-gold text-cream-bg border-charcoal-gold'
                      : 'border-charcoal-gold/30 text-charcoal-gold hover:bg-charcoal-gold/5'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Embroidery Detail
                </button>

                <button
                  onClick={() => setDetailMode(detailMode === 'fit' ? 'none' : 'fit')}
                  className={`flex items-center gap-2 px-5 py-3 font-serif-royal text-[10px] tracking-widest uppercase border transition-all duration-300 cursor-pointer ${
                    detailMode === 'fit'
                      ? 'bg-charcoal-gold text-cream-bg border-charcoal-gold'
                      : 'border-charcoal-gold/30 text-charcoal-gold hover:bg-charcoal-gold/5'
                  }`}
                >
                  <Scissors className="w-3.5 h-3.5" />
                  Canvas Fitting Lounge
                </button>
              </div>
            </div>

            {/* RIGHT SIDE: INTERACTIVE IMAGE EXHIBIT */}
            <div className="lg:col-span-6 relative flex flex-col items-center">
              <div className="relative w-full max-w-[440px] aspect-[4/5] border border-champagne rounded-t-[180px] overflow-hidden shadow-2xl bg-cream-dark">
                
                {/* Slow-Motion Sliding Image Overlays based on state */}
                <AnimatePresence mode="wait">
                  {detailMode === 'none' && (
                    <motion.img
                      key="main-img"
                      src={currentCollection.mainImage}
                      alt={currentCollection.title}
                      referrerPolicy="no-referrer"
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.05, opacity: 0 }}
                      transition={{ duration: 1.2, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  {detailMode === 'embroidery' && (
                    <motion.img
                      key="detail-img"
                      src={currentCollection.detailImage}
                      alt={`${currentCollection.title} Embroidery Close Up`}
                      referrerPolicy="no-referrer"
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.1, opacity: 0 }}
                      transition={{ duration: 1.2, ease: 'easeInOut' }}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}

                  {detailMode === 'fit' && (
                    <motion.div
                      key="fit-overlay"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 bg-charcoal-gold/90 p-8 flex flex-col justify-center items-center text-center border-2 border-champagne"
                    >
                      <Layers className="w-10 h-10 text-champagne mb-4 animate-pulse" />
                      <h4 className="font-serif-royal text-lg text-champagne uppercase tracking-widest mb-2">
                        Canvas Fit Blueprint
                      </h4>
                      <p className="font-sans text-xs text-cream-bg/80 leading-relaxed max-w-xs mb-4">
                        {currentCollection.fittings}
                      </p>
                      <div className="w-16 h-0.5 bg-rose-gold" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Ambient vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-gold/25 via-transparent to-transparent pointer-events-none" />

                {/* Micro Spotlight sparkle effect */}
                <div className="absolute top-12 right-12 z-2 animate-pulse pointer-events-none">
                  <Sparkles className="w-5 h-5 text-champagne" />
                </div>
              </div>

              {/* Contextual Info Box beneath the Frame */}
              <AnimatePresence>
                {detailMode === 'embroidery' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.5 }}
                    className="mt-6 w-full max-w-[440px] bg-white border border-champagne p-5 shadow-lg"
                  >
                    <h5 className="font-serif-royal text-[10px] tracking-widest text-rose-gold font-bold uppercase mb-1 flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-champagne-dark" />
                      Karigari Inspection
                    </h5>
                    <p className="font-sans text-xs text-charcoal-gold/75 leading-relaxed">
                      {currentCollection.embroideryDetails}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
