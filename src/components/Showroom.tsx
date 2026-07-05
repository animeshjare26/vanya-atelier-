import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { showroomHotspots } from '../data';
import { X, Sparkles, Check, Crown, ArrowRight, Eye } from 'lucide-react';

// Floating sparkle particle data
const sparkleParticles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  size: Math.random() * 6 + 3,
  delay: i * 0.7,
  x: Math.random() * 90 + 5,
  duration: Math.random() * 10 + 14,
  opacity: Math.random() * 0.4 + 0.15,
}));

export default function Showroom() {
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const activeSpot = showroomHotspots.find((s) => s.id === selectedSpotId) || null;

  // Parallax mouse tracking for subtle depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 30, stiffness: 100, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const decorX = useTransform(smoothX, [-0.5, 0.5], [-15, 15]);
  const decorY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedSpotId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedSpotId]);

  // Room card icon map
  const roomIcons: Record<string, React.ReactNode> = {
    'spot-bridal': <Crown className="w-4 h-4" />,
    'spot-groom': <Sparkles className="w-4 h-4" />,
    'spot-jewelry': <Eye className="w-4 h-4" />,
  };

  // Staggered entrance variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="showroom"
      className="py-24 md:py-36 bg-gradient-to-b from-[#f8e5e8] to-[#d8a4b4] relative overflow-hidden"
    >
      {/* Subtle radial ambient light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-radial from-champagne/30 to-transparent blur-3xl pointer-events-none opacity-60" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-radial from-rose-gold/10 to-transparent blur-3xl pointer-events-none" />

      {/* Decorative frame border */}
      <motion.div
        style={{ x: decorX, y: decorY }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] h-[88%] border border-champagne/25 rounded-[60px] pointer-events-none"
      />

      {/* Floating sparkle particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparkleParticles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{
              x: `${particle.x}%`,
              y: '-5%',
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: '105%',
              rotate: [0, 120, 240, 360],
              opacity: [0, particle.opacity, particle.opacity, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ width: particle.size, height: particle.size }}
            className="absolute rounded-full bg-gradient-to-br from-champagne-dark/40 to-rose-gold/20"
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* ── Section Heading ── */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          {/* Accent tag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 mb-5"
          >
            <div className="w-8 h-[1px] bg-rose-gold" />
            <span className="font-serif-royal text-[9px] md:text-[10px] tracking-[0.4em] text-rose-gold uppercase font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-champagne-dark" />
              Step Inside Our Atelier
            </span>
            <div className="w-8 h-[1px] bg-rose-gold" />
          </motion.div>

          {/* Main heading */}
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="font-serif-royal text-3xl md:text-5xl lg:text-[3.4rem] tracking-wide text-charcoal-gold font-medium mb-4 leading-tight"
          >
            The Flagship{' '}
            <span className="font-serif-editorial italic text-rose-gold font-light">
              Showroom
            </span>
          </motion.h2>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-20 h-[1.5px] bg-gradient-to-r from-transparent via-rose-gold to-transparent mb-5 origin-center"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif-editorial italic text-sm text-charcoal-gold/65 tracking-widest max-w-xl mx-auto"
          >
            Explore the exclusive chambers of our heritage atelier. Each room is a curated sanctuary designed for your most cherished moments.
          </motion.p>
        </div>

        {/* ── Showroom Room Cards ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8"
        >
          {showroomHotspots.map((spot, index) => {
            const isHovered = hoveredId === spot.id;
            return (
              <motion.div
                key={spot.id}
                variants={cardVariants}
                onMouseEnter={() => setHoveredId(spot.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedSpotId(spot.id)}
                className="showroom-room-card group relative rounded-[24px] overflow-hidden cursor-pointer"
                style={{ aspectRatio: '3/4' }}
              >
                {/* Room Image */}
                <motion.div
                  animate={{ scale: isHovered ? 1.08 : 1 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={spot.image}
                    alt={spot.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-gold/90 via-charcoal-gold/30 to-transparent transition-opacity duration-700" />

                {/* Hover glow border */}
                <motion.div
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 rounded-[24px] border-2 border-champagne/50 pointer-events-none z-10"
                />

                {/* Top: Category + Index */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                  <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-white">
                    {roomIcons[spot.id] || <Sparkles className="w-3 h-3" />}
                    <span className="font-serif-royal text-[8px] tracking-[0.25em] uppercase">
                      {spot.category}
                    </span>
                  </span>
                  <span className="font-mono text-[10px] text-champagne/70 tracking-widest">
                    0{index + 1}
                  </span>
                </div>

                {/* Bottom: Title + Description + CTA */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                  <h3 className="font-serif-royal text-xl md:text-2xl text-white font-medium tracking-wide mb-2 leading-snug">
                    {spot.title}
                  </h3>

                  {/* Description — reveals on hover */}
                  <motion.p
                    initial={false}
                    animate={{
                      height: isHovered ? 'auto' : 0,
                      opacity: isHovered ? 1 : 0,
                      marginBottom: isHovered ? 16 : 0,
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="font-sans text-[11px] text-champagne/85 leading-relaxed overflow-hidden"
                  >
                    {spot.description}
                  </motion.p>

                  {/* Enter CTA */}
                  <motion.div
                    animate={{
                      opacity: isHovered ? 1 : 0.6,
                      x: isHovered ? 0 : -5,
                    }}
                    transition={{ duration: 0.4 }}
                    className="flex items-center gap-2"
                  >
                    <span className="font-serif-royal text-[9px] tracking-[0.3em] text-champagne uppercase">
                      Explore Room
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-champagne group-hover:translate-x-1 transition-transform duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── CINEMATIC DETAIL MODAL ── */}
        <AnimatePresence>
          {activeSpot && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedSpotId(null)}
                className="fixed inset-0 bg-charcoal-gold/60 backdrop-blur-sm z-50"
              />

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: 40 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90%] md:max-w-4xl md:max-h-[85vh] z-50 overflow-y-auto rounded-[28px] glass-card bg-white/95 backdrop-blur-xl shadow-[0_40px_100px_rgba(92,44,53,0.25)] border border-champagne-dark/40"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedSpotId(null)}
                  className="absolute top-5 right-5 z-20 p-2.5 text-charcoal-gold hover:bg-rose-gold hover:text-white rounded-full transition-all duration-300 cursor-pointer shadow-sm border border-champagne/30 bg-white/80 backdrop-blur-md"
                  aria-label="Close Room Detail"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
                  {/* Left: Showcase Image */}
                  <div className="md:col-span-5 relative overflow-hidden rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none min-h-[280px] md:min-h-full">
                    <motion.img
                      initial={{ scale: 1.15 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      src={activeSpot.image}
                      alt={activeSpot.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover absolute inset-0"
                    />
                    {/* Image gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-gold/60 via-transparent to-charcoal-gold/10" />
                    {/* Category label */}
                    <div className="absolute bottom-5 left-5 flex items-center gap-2">
                      <div className="bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                        <span className="font-serif-royal text-[9px] tracking-[0.3em] text-white uppercase">
                          {activeSpot.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Content */}
                  <div className="md:col-span-7 p-8 md:p-10 flex flex-col justify-center">
                    {/* Room Title */}
                    <motion.h3
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.6 }}
                      className="font-serif-royal text-2xl md:text-3xl text-charcoal-gold font-medium tracking-wide mb-4 leading-tight"
                    >
                      {activeSpot.title}
                    </motion.h3>

                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="font-serif-editorial italic text-sm md:text-base text-charcoal-gold/75 leading-relaxed mb-6 border-l-2 border-rose-gold/60 pl-4"
                    >
                      {activeSpot.description}
                    </motion.p>

                    {/* Divider */}
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="w-full h-[1px] bg-gradient-to-r from-champagne via-champagne/30 to-transparent mb-6 origin-left"
                    />

                    {/* Highlights Label */}
                    <motion.h4
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.45 }}
                      className="font-serif-royal text-[9px] tracking-[0.3em] text-rose-gold font-bold uppercase mb-4 flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Boutique Exclusives
                    </motion.h4>

                    {/* Detail Items */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                      {activeSpot.details.map((detail, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + idx * 0.08, duration: 0.4 }}
                          className="flex items-start gap-2.5"
                        >
                          <div className="mt-0.5 p-1 rounded-full bg-champagne/30 shrink-0">
                            <Check className="w-3 h-3 text-rose-gold" />
                          </div>
                          <span className="font-sans text-[11px] text-charcoal-gold/80 leading-relaxed">
                            {detail}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Decorative bottom sparkle */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-8 flex items-center gap-2"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-gold animate-ping" />
                      <span className="font-serif-royal text-[8px] tracking-widest text-charcoal-gold/40 uppercase">
                        Private viewing available by appointment
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
