import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState<'loading' | 'welcome' | 'exiting'>('loading');

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setStage('welcome');
          }, 400);
          return 100;
        }
        // Realistic loading curves: slows down towards 90%
        const increment = prev < 50 ? 5 : prev < 85 ? 3 : 1;
        return Math.min(prev + increment, 100);
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  const handleEnterExperience = () => {
    setStage('exiting');
    setTimeout(() => {
      onComplete();
    }, 1200); // Allow time for full silk curtain lift
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-cream-bg font-sans select-none">
        {/* Background Royal Textures */}
        <div className="absolute inset-0 silk-overlay opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream-dark/20 to-transparent" />

        {/* Silk Curtain 1 (Left Lift) */}
        {stage === 'exiting' && (
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '-100%' }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#2d2a26] z-50 border-r border-champagne/40 flex items-center justify-end overflow-hidden"
          >
            <div className="absolute -right-20 h-[200%] w-40 bg-gradient-to-r from-transparent via-champagne/20 to-transparent rotate-12 blur-lg pointer-events-none" />
          </motion.div>
        )}

        {/* Silk Curtain 2 (Right Lift) */}
        {stage === 'exiting' && (
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#2d2a26] z-50 border-l border-champagne/40 flex items-center justify-start overflow-hidden"
          >
            <div className="absolute -left-20 h-[200%] w-40 bg-gradient-to-l from-transparent via-champagne/20 to-transparent rotate-12 blur-lg pointer-events-none" />
          </motion.div>
        )}

        {/* Core Loading / Welcome Experience Frame */}
        <div className="relative z-10 max-w-lg w-full px-6 flex flex-col items-center text-center">
          
          {/* Top Decorative Mandap Corner Arc */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 0.15, y: 0 }}
            transition={{ duration: 1.5 }}
            className="w-48 h-1 bg-rose-gold mb-12 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-champagne rotate-45 border border-rose-gold" />
          </motion.div>

          <AnimatePresence mode="wait">
            {stage === 'loading' ? (
              <motion.div
                key="loading-stage"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                 {/* Brand Logo Reveal */}
                <h1 className="font-serif-royal text-3xl md:text-4xl tracking-[0.3em] uppercase text-charcoal-gold mb-1 font-medium">
                  Vanya
                </h1>
                <p className="font-serif-editorial italic text-xs tracking-[0.2em] text-rose-gold uppercase mb-16">
                  Atelier & Heritage
                </p>

                {/* Circular Gold Loader with Needle Thread Motif */}
                <div className="relative w-24 h-24 mb-8 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      className="stroke-cream-dark fill-none"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="48"
                      cy="48"
                      r="40"
                      className="stroke-champagne-dark fill-none"
                      strokeWidth="3"
                      strokeDasharray="251.2"
                      animate={{ strokeDashoffset: 251.2 - (251.2 * progress) / 100 }}
                      transition={{ ease: 'easeOut' }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-mono text-xs tracking-widest text-rose-gold font-semibold">
                      {progress}%
                    </span>
                    <Sparkles className="w-3 h-3 text-champagne-dark mt-0.5 animate-pulse" />
                  </div>
                </div>

                <p className="font-serif-royal text-[10px] tracking-[0.3em] text-charcoal-gold/60 uppercase">
                  Threaded in Royalty...
                </p>
              </motion.div>
            ) : (
              stage === 'welcome' && (
                <motion.div
                  key="welcome-stage"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col items-center"
                >
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="mb-8 p-3 rounded-full bg-cream-dark/50 border border-champagne/40"
                  >
                    <div className="w-16 h-16 rounded-full bg-rose-gold flex items-center justify-center shadow-lg shadow-rose-gold/15">
                      <Sparkles className="w-6 h-6 text-charcoal-gold" />
                    </div>
                  </motion.div>

                  <h2 className="font-serif-royal text-2xl md:text-3xl tracking-[0.2em] text-charcoal-gold mb-4 uppercase">
                    Welcome to the Atelier
                  </h2>
                  <p className="font-serif-editorial text-sm md:text-base italic text-charcoal-gold/80 max-w-sm leading-relaxed mb-10">
                    A multi-sensory runway experience.
                  </p>

                  <div className="flex justify-center w-full">
                    <button
                      onClick={handleEnterExperience}
                      className="group flex items-center justify-center gap-2 px-8 py-4 bg-[#2d2a26] text-white rounded-sm font-serif-royal text-xs tracking-[0.2em] uppercase border border-[#2d2a26] hover:bg-rose-gold hover:border-rose-gold transition-all duration-500 shadow-md hover:shadow-xl cursor-pointer"
                    >
                      Enter Experience
                    </button>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>

          {/* Bottom Decorative Mandap Corner Arc */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.15, y: 0 }}
            transition={{ duration: 1.5 }}
            className="w-48 h-1 bg-rose-gold mt-12 relative"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-champagne rotate-45 border border-rose-gold" />
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
