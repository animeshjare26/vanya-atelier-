import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Sparkles, Calendar } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onBook: () => void;
}

// Custom Magnetic Effect Wrapper using framer-motion/react
interface MagneticProps {
  children: React.ReactElement;
  range?: number;
  strength?: number;
}

function Magnetic({ children, range = 60, strength = 0.35 }: MagneticProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 150, mass: 0.1 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    
    // Relative mouse position from the center of the button
    const mouseX = clientX - (left + width / 2);
    const mouseY = clientY - (top + height / 2);

    // Apply distance formula
    const distance = Math.sqrt(mouseX * mouseX + mouseY * mouseY);

    if (distance < range) {
      // Pull towards cursor with dampening strength
      x.set(mouseX * strength);
      y.set(mouseY * strength);
    } else {
      // Return to center
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block w-full sm:w-auto"
    >
      <motion.div style={{ x: smoothX, y: smoothY }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

export default function Hero({ onExplore, onBook }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  // Track mouse coordinates for 3D Parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Set up spring systems for smooth, weighted drift
  const springConfig = { damping: 25, stiffness: 120, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Map spring outputs to different parallax translation layers
  const bgX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-20, 20]);
  
  const spotX = useTransform(smoothX, [-0.5, 0.5], [-40, 40]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], [-40, 40]);

  const modelX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const modelY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const frontX = useTransform(smoothX, [-0.5, 0.5], [15, -15]);
  const frontY = useTransform(smoothY, [-0.5, 0.5], [15, -15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate relative position (-0.5 to 0.5)
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Petals data for floating effect
  const petals = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    size: Math.random() * 12 + 8,
    delay: i * 0.4,
    x: Math.random() * 80 + 10,
    duration: Math.random() * 8 + 12,
  }));

  // Framer-motion animation variants for staggered text entrance
  const titleContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.3,
      }
    }
  };

  const lineVariants = {
    hidden: { opacity: 0, y: 35, skewY: 1.5 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: {
        duration: 0.95,
        ease: [0.16, 1, 0.3, 1], // Cinematic cubic-bezier
      }
    }
  };

  const subheadlineVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.85,
      }
    }
  };

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream-bg pt-20"
    >
      {/* 1. CINEMATIC VIDEO BACKGROUND WITH DEPTH-OF-FIELD & OVERLAYS */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
        {/* Subtle blur overlay to simulate premium Depth of Field */}
        <div className="absolute inset-0 backdrop-blur-[1.2px] bg-cream-bg/45 z-1 pointer-events-none" />
        
        {/* Cinematic Tailoring Background Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-35 scale-100' : 'opacity-0 scale-105'
          }`}
          onLoadedData={() => setVideoLoaded(true)}
          onEnded={(e) => {
            e.currentTarget.play().catch(() => {});
          }}
        >
          <source src="https://assets.mixkit.co/videos/32432/32432-720.mp4" type="video/mp4" />
          <source src="https://assets.mixkit.co/videos/11698/11698-720.mp4" type="video/mp4" />
        </video>

        {/* Fallback Luxury Palace/Showroom Image (Before video loads or if video fails) */}
        {!videoLoaded && (
          <motion.div
            style={{ x: bgX, y: bgY, scale: 1.05 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <img
              src="/images/indian_rental_showroom_racks_1783245610167.png"
              alt="Luxury Indian Showroom Racks"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-30 filter blur-[2px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream-bg via-transparent to-cream-bg/60" />
          </motion.div>
        )}
      </div>

      {/* 2. SPOTLIGHT LAYER: Radial lighting glow */}
      <motion.div
        style={{ x: spotX, y: spotY }}
        className="absolute inset-0 z-1 pointer-events-none opacity-45 mix-blend-screen"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-radial from-champagne/45 to-transparent blur-3xl" />
      </motion.div>

      {/* 3. CORE CONTENT GRID */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full py-12">
        
        {/* Left Side: Luxury Typography & Copy with Dynamic Animations */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Sparkle Subhead */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 mb-4"
          >
            <div className="w-6 h-[1px] bg-rose-gold" />
            <span className="font-serif-royal text-[10px] md:text-xs tracking-[0.4em] text-rose-gold uppercase font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-champagne-dark" />
              Authentic Heritage Quality
            </span>
          </motion.div>

          {/* Cinematic Animated Headline */}
          <motion.h1 
            variants={titleContainerVariants}
            initial="hidden"
            animate="visible"
            className="font-serif-royal text-4xl sm:text-5xl md:text-6xl tracking-wide text-charcoal-gold font-medium leading-[1.1] mb-6"
          >
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineVariants} className="block">
                Premium Indian
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineVariants} className="font-serif-editorial italic text-rose-gold font-light block">
                Wedding Attire
              </motion.span>
            </div>
            <div className="overflow-hidden block py-1">
              <motion.span variants={lineVariants} className="block">
                For Rent & Purchase.
              </motion.span>
            </div>
          </motion.h1>

          {/* Cinematic Animated Subheadline */}
          <motion.p 
            variants={subheadlineVariants}
            initial="hidden"
            animate="visible"
            className="font-sans text-sm md:text-base text-charcoal-gold/80 max-w-lg leading-relaxed mb-10 tracking-wide"
          >
            Discover premium traditional Indian wedding collections crafted for unforgettable moments. Step into our digital showroom to explore authentic heritage attires available for rent and purchase.
          </motion.p>

          {/* Action Buttons wrapped with elegant Magnetic Effect */}
          <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto items-center">
            {/* CTA 1: Explore Collections with Magnetic Wrapper */}
            <Magnetic>
              <button
                onClick={onExplore}
                className="group w-full sm:w-auto bg-[#2d2a26] text-white px-8 py-4 text-[11px] uppercase tracking-[0.3em] rounded-sm flex items-center justify-center gap-4 hover:bg-rose-gold transition-colors duration-500 shadow-md cursor-pointer"
              >
                Explore Rentals & Sales
                <span className="text-xs text-[#d4af37] group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </Magnetic>

            {/* CTA 2: Book Showroom Visit with Magnetic Wrapper */}
            <Magnetic>
              <button
                onClick={onBook}
                className="w-full sm:w-auto py-2 border-b border-[#2d2a26] text-[11px] uppercase tracking-[0.3em] text-[#2d2a26] hover:text-rose-gold hover:border-rose-gold transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 bg-transparent"
              >
                <Calendar className="w-4 h-4 text-charcoal-gold" />
                Book Showroom Visit
              </button>
            </Magnetic>
          </div>

          {/* Small Status Indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-12 flex items-center gap-3"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-rose-gold animate-ping" />
            <span className="font-serif-royal text-[9px] tracking-widest text-charcoal-gold/50 uppercase">
              Boutique Rental Lounge Open: Daily 11 AM - 8 PM
            </span>
          </motion.div>
        </div>

        {/* Right Side: Fabric Swatch Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="lg:col-span-6 flex justify-center lg:justify-end relative"
        >
          <div className="relative w-full max-w-[420px] h-[450px] flex items-center justify-center gap-3">
            
            {/* Swatch 1: Bridal */}
            <motion.div
              style={{ y: modelY, x: modelX }}
              className="relative w-1/3 h-[75%] rounded-full overflow-hidden border border-champagne-dark/30 shadow-xl mt-12 bg-cream-bg"
            >
              <img src="/images/indian_bridal_fabric_detail_1783245580266.png" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" alt="Bridal Fabric" />
              <div className="absolute bottom-6 left-0 w-full flex justify-center">
                <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 text-[7px] uppercase tracking-[0.2em] text-charcoal-gold font-serif-royal rounded shadow-sm border border-champagne/30">Women</span>
              </div>
            </motion.div>

            {/* Swatch 2: Groom */}
            <motion.div
              style={{ y: bgY, x: bgX }}
              className="relative w-1/3 h-[90%] rounded-full overflow-hidden border border-champagne-dark/30 shadow-2xl -mt-8 bg-cream-bg z-10"
            >
              <img src="/images/indian_groom_fabric_detail_1783245589927.png" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" alt="Groom Fabric" />
              <div className="absolute bottom-8 left-0 w-full flex justify-center">
                <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 text-[7px] uppercase tracking-[0.2em] text-charcoal-gold font-serif-royal rounded shadow-sm border border-champagne/30">Men</span>
              </div>
            </motion.div>

            {/* Swatch 3: Kids */}
            <motion.div
              style={{ y: frontY, x: frontX }}
              className="relative w-1/3 h-[65%] rounded-full overflow-hidden border border-champagne-dark/30 shadow-lg mt-24 bg-cream-bg"
            >
              <img src="/images/kids_detail_embroidery_1783246038685.png" className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500" alt="Kids Fabric" />
              <div className="absolute bottom-5 left-0 w-full flex justify-center">
                <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 text-[7px] uppercase tracking-[0.2em] text-charcoal-gold font-serif-royal rounded shadow-sm border border-champagne/30">Kids</span>
              </div>
            </motion.div>

            {/* Sparkle Decoration */}
            <motion.div
               animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.3, 1, 0.3], rotate: [0, 45, 0] }}
               transition={{ duration: 3, repeat: Infinity }}
               className="absolute top-1/4 -right-4 z-10 pointer-events-none"
            >
               <Sparkles className="w-6 h-6 text-champagne" />
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* 4. FLOATING PETALS AND SPARKLES (Cinematic Overlay) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-2">
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{
              x: `${petal.x}%`,
              y: '-10%',
              rotate: 0,
              opacity: 0,
            }}
            animate={{
              y: '110%',
              rotate: [0, 180, 360],
              opacity: [0, 0.6, 0.6, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              width: petal.size,
              height: petal.size,
            }}
            className="absolute rounded-[100%_0%_100%_100%] bg-gradient-to-br from-rose-gold/25 to-champagne/15 shadow-sm"
          />
        ))}
      </div>

      {/* 5. CINEMATIC SCROLL INDICATOR */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10 pointer-events-none">
        <span className="font-serif-royal text-[8px] tracking-[0.3em] text-charcoal-gold uppercase font-medium">
          Scroll to explore
        </span>
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-charcoal-gold to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="absolute top-0 left-0 right-0 h-4 bg-rose-gold"
          />
        </div>
      </div>
    </div>
  );
}
