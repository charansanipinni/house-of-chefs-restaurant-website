import React from 'react';
import { UtensilsCrossed, CalendarDays, Star } from 'lucide-react';

export default function Hero({ darkMode }) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />
      
      {/* Dark overlay gradients */}
      <div className={`absolute inset-0 transition-opacity duration-500 ${
        darkMode 
          ? 'bg-gradient-to-b from-obsidian/75 via-obsidian/85 to-obsidian' 
          : 'bg-gradient-to-b from-black/60 via-black/70 to-white'
      }`} />

      {/* Hero Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10 py-24">
        
        {/* Rating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-gold-500/30 animate-fade-in">
          <Star className="h-4 w-4 text-gold-500 fill-gold-500" />
          <span className="text-xs font-semibold tracking-wider text-gold-200">
            4.4/5 RATING (466+ REVIEWS)
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif tracking-tight leading-[1.1] mb-6 text-white">
          Experience <span className="text-gold-500">Fine Dining</span> <br className="hidden sm:inline" />
          Like Never Before
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-gray-200 mb-10 leading-relaxed font-light">
          Delicious food, cozy ambience, and unforgettable moments at House of Chefs.
          Indulge in Gachibowli's favorite dining destination.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#reservation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 bg-gradient-to-r from-gold-600 to-gold-500 text-obsidian shadow-lg shadow-gold-500/20 hover:shadow-gold-500/40 hover:-translate-y-1"
          >
            <CalendarDays className="h-5 w-5" />
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 border border-white/30 text-white bg-white/10 hover:bg-white/20 hover:-translate-y-1 hover:border-gold-500/50"
          >
            <UtensilsCrossed className="h-5 w-5" />
            View Menu
          </a>
        </div>

        {/* Quick Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 pt-8 border-t border-white/10 text-white/90">
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-gold-400 font-serif">11 AM - 11 PM</p>
            <p className="text-xs tracking-wider text-white/50 uppercase mt-1">Open Daily</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-gold-400 font-serif">₹200 - ₹400</p>
            <p className="text-xs tracking-wider text-white/50 uppercase mt-1">Cost Per Person</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-gold-400 font-serif">Vinayak Nagar</p>
            <p className="text-xs tracking-wider text-white/50 uppercase mt-1">Gachibowli, Hyd</p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-bold text-gold-400 font-serif">Dine-In & Pickup</p>
            <p className="text-xs tracking-wider text-white/50 uppercase mt-1">Multiple Services</p>
          </div>
        </div>

      </div>

      {/* Bottom fade line */}
      <div className={`absolute bottom-0 left-0 w-full h-24 pointer-events-none ${
        darkMode ? 'bg-gradient-to-t from-obsidian to-transparent' : 'bg-gradient-to-t from-white to-transparent'
      }`} />
    </section>
  );
}
