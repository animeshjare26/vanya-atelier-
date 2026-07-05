import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';

// Modular components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';

import Showroom from './components/Showroom';
import CoutureMetamorphosis from './components/CoutureMetamorphosis';
import Testimonials from './components/Testimonials';
import Appointment from './components/Appointment';
import Footer from './components/Footer';

export default function App() {
  const [preloaderComplete, setPreloaderComplete] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Multi-Section Scroll spy/intersection tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'collections', 'showroom', 'couture-metamorphosis', 'testimonials', 'appointment'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div id="app-root" className="relative min-h-screen selection:bg-[#2d2a26] selection:text-white font-sans overflow-x-hidden">
      
      {/* 1. CINEMATIC TEXTURE / GRAIN OVERLAY */}
      <div className="grain-overlay" />

      {/* 2. CUSTOM BESPOKE CURSOR */}
      <CustomCursor />

      {/* 3. IMMERSIVE INITIAL PRELOADER */}
      {!preloaderComplete && (
        <Preloader
          onComplete={() => setPreloaderComplete(true)}
        />
      )}

      {/* 4. MAIN COUTURE RUNWAY EXPERIENCE */}
      {preloaderComplete && (
        <>
          {/* Glassmorphism Navigation Bar */}
          <Navbar onNavigate={handleNavigation} activeSection={activeSection} />

          {/* Core Visual Sections */}
          <main className="relative z-10">
            {/* Hero Section */}
            <Hero
              onExplore={() => handleNavigation('collections')}
              onBook={() => handleNavigation('appointment')}
            />

            {/* Collections Showcase Catalog */}
            <Collections />

            {/* Virtual Walkthrough Showroom */}
            <Showroom />

            {/* Couture Metamorphosis */}
            <CoutureMetamorphosis />

            {/* Emotions & Stories & Testimonials */}
            <Testimonials />

            {/* Appointment Consultation & RSVP */}
            <Appointment />
          </main>

          {/* Footer Coordinates & Hours */}
          <Footer onNavigate={handleNavigation} />

          {/* FLOATING VIP SERVICE CONTROL PANEL (Bottom Right) */}
          <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
            
            {/* Back to top VIP icon */}
            <button
              onClick={() => handleNavigation('home')}
              className="w-12 h-12 rounded-full bg-[#2d2a26] text-rose-gold flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform duration-300 cursor-pointer"
              title="Return to Top"
            >
              <Sparkles className="w-4 h-4 text-rose-gold animate-spin-slow" />
            </button>

          </div>
        </>
      )}

    </div>
  );
}
