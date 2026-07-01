import React from 'react';
import { ChefHat, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function About({ darkMode }) {
  return (
    <section 
      id="about" 
      className={`py-24 transition-colors duration-500 ${
        darkMode ? 'bg-obsidian text-white' : 'bg-gold-50 text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            OUR STORY
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Welcome to House of Chefs
          </h2>
          <div className="flex justify-center items-center gap-2 mt-4">
            <div className={`h-[1px] w-12 ${darkMode ? 'bg-gold-500/50' : 'bg-bronze-700/50'}`} />
            <ChefHat className={`h-5 w-5 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
            <div className={`h-[1px] w-12 ${darkMode ? 'bg-gold-500/50' : 'bg-bronze-700/50'}`} />
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Story Text */}
          <div className="space-y-6">
            <h3 className={`text-2xl sm:text-3xl font-serif font-semibold leading-snug ${darkMode ? 'text-gold-300' : 'text-bronze-900'}`}>
              Gachibowli's favorite fine dining destination for families and food enthusiasts.
            </h3>
            
            <p className={`leading-relaxed text-base font-light ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Located in the heart of Vinayak Nagar, Indira Nagar, Gachibowli, House of Chefs combines a premium atmosphere with highly curated, premium culinary creations. Whether you are coming in for our cozy cafe vibes or a sophisticated fine dining dinner with family, we create unforgettable culinary experiences.
            </p>
            
            <p className={`leading-relaxed text-base font-light ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Our kitchen takes pride in serving high-quality ingredients, from local Telugu delicacies to signature continental dishes, pizzas, and desserts, all priced thoughtfully to offer maximum value and premium quality.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              
              <div className={`p-4 rounded-2xl border transition-all ${
                darkMode ? 'bg-charcoal/40 border-gold-500/10' : 'bg-white border-bronze-200'
              }`}>
                <Sparkles className={`h-6 w-6 mb-2 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
                <h4 className="font-semibold text-sm tracking-wide font-serif mb-1">Premium Ambience</h4>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Classy, cozy, and aesthetic interiors.</p>
              </div>

              <div className={`p-4 rounded-2xl border transition-all ${
                darkMode ? 'bg-charcoal/40 border-gold-500/10' : 'bg-white border-bronze-200'
              }`}>
                <Heart className={`h-6 w-6 mb-2 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
                <h4 className="font-semibold text-sm tracking-wide font-serif mb-1">Family Friendly</h4>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Comfortable setup for all ages.</p>
              </div>

              <div className={`p-4 rounded-2xl border transition-all ${
                darkMode ? 'bg-charcoal/40 border-gold-500/10' : 'bg-white border-bronze-200'
              }`}>
                <ShieldCheck className={`h-6 w-6 mb-2 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
                <h4 className="font-semibold text-sm tracking-wide font-serif mb-1">Unmatched Quality</h4>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Fresh produce and experienced chefs.</p>
              </div>

            </div>
          </div>

          {/* Right Column: Visual Collages */}
          <div className="relative">
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold-500/10 aspect-video lg:aspect-square bg-[#faf9f6]">
              <img 
                src="/hoc-logo.jpg" 
                alt="House of Chefs Official Seal"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            
            {/* Small Floating Card */}
            <div className={`absolute -bottom-6 -left-6 p-6 rounded-2xl border shadow-xl hidden sm:block ${
              darkMode ? 'bg-obsidian border-gold-500/20' : 'bg-white border-bronze-200'
            }`}>
              <p className={`text-3xl font-bold font-serif ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>4.4 / 5</p>
              <p className={`text-xs font-semibold uppercase tracking-widest mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                466+ Google Reviews
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
