import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, MessageSquare, Phone, ChevronRight, Check, Award, Scissors, PenTool, Ruler } from 'lucide-react';

export default function Appointment() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    wardrobeType: 'Bridal Lehenga (Rent)',
    branch: 'Udaipur Flagship Palace',
    notes: ''
  });

  const [bookingCompleted, setBookingCompleted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date) {
      alert('Please fill out the required fields to schedule your consultation.');
      return;
    }
    setBookingCompleted(true);
  };

  return (
    <section id="appointment" className="py-12 md:py-16 bg-gradient-to-b from-[#160412] to-[#0f020c] text-cream-bg relative overflow-hidden">
      
      {/* Background Wedding Decor Theme and Lights */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <img
          src="/images/indian_rental_showroom_racks_1783245610167.png"
          alt="Luxury Wedding Setting"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-103"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-gold via-transparent to-charcoal-gold" />
      </div>

      {/* Radial Gold Lighting Overlay */}
      <div className="absolute inset-0 z-1 pointer-events-none bg-radial from-champagne/10 to-transparent mix-blend-screen" />

      {/* Floating Sparkle Elements */}
      <div className="absolute top-12 left-1/4 animate-pulse z-1">
        <Sparkles className="w-6 h-6 text-champagne/30" />
      </div>
      <div className="absolute bottom-12 right-1/4 animate-pulse z-1">
        <Sparkles className="w-8 h-8 text-champagne/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* LEFT COLUMN: HERO CALL TO ACTION */}
          <div className="lg:col-span-5 text-left flex flex-col items-start">
            <div className="flex items-center gap-1.5 mb-3">
              <Calendar className="w-4 h-4 text-champagne" />
              <span className="font-serif-royal text-[9px] md:text-[10px] tracking-[0.4em] text-champagne uppercase font-semibold">
                Begin Your Design Legacy
              </span>
            </div>

            <h2 className="font-serif-royal text-3xl md:text-5xl tracking-wide text-white uppercase font-medium leading-[1.15] mb-4">
              Your Perfect <br />
              Wedding Look <br />
              <span className="font-serif-editorial italic text-champagne">Begins Here</span>
            </h2>

            <p className="font-sans text-xs md:text-sm text-cream-bg/75 leading-relaxed mb-6 max-w-sm">
              Schedule a private, 90-minute design consultation. Experience our exquisite silk fabrics, review sketches with our lead couturiers, and get fitted in our bespoke luxury fitting lounges.
            </p>

            {/* Quick action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <a
                href="https://wa.me/919999999999?text=Hi, I would like to book a private couture appointment."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 bg-[#2d2a26] hover:bg-rose-gold text-white font-serif-royal text-[10px] tracking-widest uppercase transition-colors duration-500 w-full sm:w-auto cursor-pointer rounded-sm"
              >
                <MessageSquare className="w-4 h-4" />
                WhatsApp Us
              </a>

              <a
                href="tel:+919999999999"
                className="flex items-center justify-center gap-2 px-6 py-3.5 border border-champagne/30 hover:border-champagne text-champagne font-serif-royal text-[10px] tracking-widest uppercase transition-colors duration-500 w-full sm:w-auto cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                Call VIP Desk
              </a>
            </div>

            {/* Small reassurance tag */}
            <div className="mt-8 flex items-center gap-2">
              <Award className="w-4 h-4 text-champagne-dark" />
              <span className="font-sans text-[10px] text-cream-bg/50">
                No fee is charged for design & draping consultations.
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE FORM OR SUCCESS INVITATION */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!bookingCompleted ? (
                <motion.form
                  key="appointment-form"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.6 }}
                  onSubmit={handleSubmit}
                  className="bg-[#f9f8f6] p-6 sm:p-8 text-left space-y-4 shadow-2xl relative overflow-hidden group rounded-sm"
                >
                  {/* Decorative Elements - Tailor's Sketchpad Theme */}
                  
                  {/* Stitched Inner Border */}
                  <div className="absolute inset-2 border-2 border-dashed border-charcoal-gold/20 pointer-events-none rounded-sm" />
                  
                  {/* Measuring Tape Accent on Left */}
                  <div className="absolute top-0 left-0 bottom-0 w-6 bg-[#ecd599] border-r border-[#d4be88] flex flex-col justify-start py-2 z-0 overflow-hidden">
                    {[...Array(30)].map((_, i) => (
                      <div key={i} className="flex flex-col items-start gap-[2px] mb-[2px] w-full">
                        <div className="flex items-center w-full">
                          <div className="w-3 h-[1.5px] bg-charcoal-gold/50" />
                          {i % 2 === 0 && <span className="text-[6px] ml-0.5 font-sans font-bold text-charcoal-gold/60">{i / 2 + 1}</span>}
                        </div>
                        <div className="w-1 h-[1px] bg-charcoal-gold/30" />
                        <div className="w-2 h-[1px] bg-charcoal-gold/30" />
                        <div className="w-1 h-[1px] bg-charcoal-gold/30" />
                      </div>
                    ))}
                  </div>

                  {/* Thread Graphic Top Right */}
                  <div className="absolute -top-10 -right-10 w-32 h-32 border-[1px] border-rose-gold/30 rounded-full opacity-50 pointer-events-none" />
                  <div className="absolute -top-12 -right-8 w-40 h-40 border-[1px] border-rose-gold/20 rounded-full opacity-50 pointer-events-none" />

                  <div className="relative z-10 pl-4">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-charcoal-gold/10">
                      <div className="flex items-center gap-2">
                        <Scissors className="w-5 h-5 text-rose-gold -rotate-90" />
                        <h3 className="font-serif-royal text-lg text-charcoal-gold uppercase tracking-widest">
                          Bespoke Fitting Request
                        </h3>
                      </div>
                      <Ruler className="w-4 h-4 text-charcoal-gold/30" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
                      {/* Name */}
                      <div className="flex flex-col relative group/input">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-1 flex items-center gap-2">
                           Client Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Priyashella Kapoor"
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-2 text-sm font-serif-editorial italic tracking-wide outline-none text-charcoal-gold placeholder-charcoal-gold/30 transition-colors"
                        />
                      </div>
                      
                      {/* Phone */}
                      <div className="flex flex-col relative group/input">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-1 flex items-center gap-2">
                           Contact Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 99887 76655"
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-2 text-sm font-serif-editorial italic tracking-wide outline-none text-charcoal-gold placeholder-charcoal-gold/30 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
                      {/* Email */}
                      <div className="flex flex-col relative">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-1 flex items-center gap-2">
                           Email Address
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. priya@gmail.com"
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-2 text-sm font-serif-editorial italic tracking-wide outline-none text-charcoal-gold placeholder-charcoal-gold/30 transition-colors"
                        />
                      </div>

                      {/* Date */}
                      <div className="flex flex-col relative">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-1 flex items-center gap-2">
                           Preferred Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-1.5 text-sm font-serif-editorial italic outline-none text-charcoal-gold transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
                      {/* Wardrobe category */}
                      <div className="flex flex-col">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-2">
                          Wardrobe Department
                        </label>
                        <select
                          name="wardrobeType"
                          value={formData.wardrobeType}
                          onChange={handleInputChange}
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-2 text-xs font-serif-editorial italic text-charcoal-gold outline-none cursor-pointer appearance-none"
                        >
                          <option value="Bridal Lehenga (Rent)">Bridal Lehenga (Rent)</option>
                          <option value="Bridal Lehenga (Buy)">Bridal Lehenga (Buy)</option>
                          <option value="Groom Sherwani (Rent)">Groom Sherwani (Rent)</option>
                          <option value="Groom Sherwani (Buy)">Groom Sherwani (Buy)</option>
                          <option value="Kids Festive Wear (Rent)">Kids Festive Wear (Rent)</option>
                          <option value="Kids Festive Wear (Buy)">Kids Festive Wear (Buy)</option>
                        </select>
                      </div>

                      {/* Showroom Branch */}
                      <div className="flex flex-col">
                        <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-2">
                          Preferred Lounge
                        </label>
                        <select
                          name="branch"
                          value={formData.branch}
                          onChange={handleInputChange}
                          className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-2 text-xs font-serif-editorial italic text-charcoal-gold outline-none cursor-pointer appearance-none"
                        >
                          <option value="Udaipur Flagship Palace">Udaipur Flagship Palace</option>
                          <option value="Jaipur Royal Court">Jaipur Royal Court</option>
                          <option value="Mumbai High Couture Mansion">Mumbai High Couture Mansion</option>
                          <option value="Bespoke Digital Consulting">Bespoke Video Consultation</option>
                        </select>
                      </div>
                    </div>

                    {/* Consultation Notes */}
                    <div className="flex flex-col relative mt-1">
                      <label className="font-serif-royal text-[10px] tracking-widest uppercase text-charcoal-gold/60 mb-1 flex items-center gap-2">
                        <PenTool className="w-3.5 h-3.5 text-rose-gold" />
                        Design Notes / Sketch Ideas
                      </label>
                      <textarea
                        name="notes"
                        rows={2}
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="e.g. Interested in custom gold monograms woven inside..."
                        className="bg-transparent border-b-2 border-dashed border-charcoal-gold/30 focus:border-rose-gold py-1 text-sm font-serif-editorial italic tracking-wide outline-none text-charcoal-gold placeholder-charcoal-gold/30 resize-none leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group w-full py-3 mt-4 bg-charcoal-gold text-cream-bg font-serif-royal text-xs tracking-[0.2em] uppercase hover:bg-rose-gold transition-colors duration-500 cursor-pointer flex items-center justify-center gap-3 rounded-sm shadow-lg"
                    >
                      <Scissors className="w-4 h-4 text-cream-bg group-hover:rotate-180 transition-transform duration-700" />
                      Draft My Appointment
                    </button>
                  </div>
                </motion.form>
              ) : (
                /* MAJESTIC DIGITAL INVITATION CARD (On Success) */
                <motion.div
                  key="appointment-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="bg-[#f9f8f6] text-charcoal-gold border-2 border-dashed border-rose-gold p-6 sm:p-8 text-center flex flex-col items-center shadow-2xl relative rounded-sm"
                >
                  {/* Outer border pattern representing a physical card */}
                  <div className="absolute inset-2 border border-charcoal-gold/20 pointer-events-none rounded-sm" />
                  
                  {/* Pin at the top */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-rose-gold shadow-md shadow-black/20" />
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-[1px] h-2.5 bg-gray-400" />

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                    className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 mt-4 border border-dashed border-emerald-300"
                  >
                    <Check className="w-8 h-8" />
                  </motion.div>

                  <h3 className="font-serif-royal text-2xl tracking-[0.2em] text-charcoal-gold uppercase mb-2">
                    Fitting Booked
                  </h3>
                  <p className="font-serif-editorial italic text-xs tracking-[0.15em] text-rose-gold uppercase mb-8">
                    Vanya Atelier &bull; Sketchpad
                  </p>

                  <div className="w-12 h-[1px] bg-charcoal-gold/30 mb-8" />

                  <p className="font-serif-editorial text-sm md:text-base italic max-w-sm leading-relaxed mb-6">
                    "We have drafted your request, {formData.name}. Our master tailors and stylists will prepare your swatches."
                  </p>

                  {/* Booking details list */}
                  <div className="w-full max-w-md bg-transparent border-t-2 border-b-2 border-dashed border-charcoal-gold/20 py-4 px-6 text-left space-y-3 mb-10 font-sans text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-charcoal-gold/50 flex items-center gap-2">
                        <PenTool className="w-3 h-3" /> DEPARTMENT:
                      </span>
                      <span className="font-semibold text-rose-gold uppercase font-serif-editorial italic text-sm">{formData.wardrobeType}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-charcoal-gold/50 flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> DATE:
                      </span>
                      <span className="font-semibold text-charcoal-gold font-serif-editorial italic text-sm">{formData.date}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-charcoal-gold/50 flex items-center gap-2">
                        <Ruler className="w-3 h-3" /> LOCATION:
                      </span>
                      <span className="font-semibold text-charcoal-gold uppercase font-serif-editorial italic text-sm">{formData.branch}</span>
                    </div>
                  </div>

                  <p className="font-serif-royal text-[9px] tracking-widest text-rose-gold uppercase font-semibold mb-6 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Check your SMS/Email for your Entry Pass
                  </p>

                  <button
                    onClick={() => {
                      setBookingCompleted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        date: '',
                        wardrobeType: 'Bridal Lehenga (Rent)',
                        branch: 'Udaipur Flagship Palace',
                        notes: ''
                      });
                    }}
                    className="px-6 py-2.5 border border-dashed border-charcoal-gold/40 hover:border-charcoal-gold text-charcoal-gold font-serif-royal text-[10px] tracking-widest uppercase transition-colors"
                  >
                    Draft Another Visit
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
