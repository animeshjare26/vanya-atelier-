import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Motion values for smooth custom cursor following
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring settings for delayed flowing fabric trail effect
  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const trailConfig = { damping: 20, stiffness: 120, mass: 1.2 };

  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const trailXSpring = useSpring(cursorX, trailConfig);
  const trailYSpring = useSpring(cursorY, trailConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const checkHover = () => {
      const hovers = document.querySelectorAll(
        'button, a, input, select, textarea, [role="button"], .interactive-hotspot, .clickable'
      );
      
      const addHoverState = () => setIsHovered(true);
      const removeHoverState = () => setIsHovered(false);

      hovers.forEach((element) => {
        element.addEventListener('mouseenter', addHoverState);
        element.addEventListener('mouseleave', removeHoverState);
      });

      return () => {
        hovers.forEach((element) => {
          element.removeEventListener('mouseenter', addHoverState);
          element.removeEventListener('mouseleave', removeHoverState);
        });
      };
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Initial setup for hover detection
    const cleanupHover = checkHover();

    // Recheck hover states periodically (for dynamic elements and page swaps)
    const hoverInterval = setInterval(checkHover, 1500);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cleanupHover();
      clearInterval(hoverInterval);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[10000] overflow-hidden hidden md:block">
      {/* 1. Pearl Flowing Fabric Trail (Lagging Spring) */}
      <motion.div
        style={{
          x: trailXSpring,
          y: trailYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          opacity: isHovered ? 0.3 : 0.15,
        }}
        className="absolute w-12 h-12 rounded-full border border-champagne-dark/50 bg-gradient-to-tr from-champagne/10 to-rose-gold/20 shadow-lg shadow-champagne/10"
      />

      {/* 2. Main Cursor: Embroidery Needle and Pearl Sparkle */}
      <motion.div
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute flex items-center justify-center"
      >
        {/* Needle Ring */}
        <motion.div
          animate={{
            scale: isClicking ? 0.8 : isHovered ? 1.3 : 1,
            rotate: isHovered ? 45 : 0,
          }}
          className="relative w-5 h-5 rounded-full border border-rose-gold bg-cream-bg/40 flex items-center justify-center shadow-md"
        >
          {/* Sparkle Center (Pearl) */}
          <div className="w-1.5 h-1.5 rounded-full bg-champagne-dark" />
        </motion.div>

        {/* Embroidery Needle diagonal line */}
        <motion.div
          animate={{
            height: isHovered ? '24px' : '18px',
            rotate: isHovered ? -35 : -15,
            x: isHovered ? 6 : 4,
            y: isHovered ? -10 : -6,
          }}
          className="absolute w-[1.5px] bg-gradient-to-t from-champagne-dark to-rose-gold origin-bottom-left shadow-sm"
        />

        {/* Small sparkling glow particle */}
        {isHovered && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.8, 1] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="absolute -top-3 -right-3 w-1.5 h-1.5 rounded-full bg-champagne shadow-glow"
          />
        )}
      </motion.div>
    </div>
  );
}
