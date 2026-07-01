import React from 'react';
import { ChefHat, Map, Heart } from 'lucide-react';

export default function Footer({ darkMode }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`pt-16 pb-8 transition-colors duration-500 border-t ${
      darkMode 
        ? 'bg-obsidian text-gray-300 border-gold-500/10' 
        : 'bg-gold-50 text-gray-700 border-bronze-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-gray-700/10">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className={`p-2 rounded-full ${darkMode ? 'bg-gold-500/10' : 'bg-bronze-100'}`}>
                <ChefHat className={`h-6 w-6 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
              </div>
              <div className="flex flex-col leading-none">
                <span className={`text-lg font-bold font-serif tracking-wide ${darkMode ? 'text-gold-500' : 'text-bronze-800'}`}>
                  House of Chefs
                </span>
                <span className={`text-[9px] tracking-wider mt-0.5 ${darkMode ? 'text-gold-300/60' : 'text-bronze-500'}`}>
                  హౌస్ ఆఫ్ చెఫ్స్
                </span>
              </div>
            </div>
            
            <p className={`text-sm leading-relaxed font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Gachibowli's premier fine dining restaurant and cozy cafe destination. Serving quality woodfired pizza, Chicken Majestic, Dum Biryani, and rich desserts daily.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full border transition-all ${
                  darkMode ? 'border-gold-500/10 hover:bg-gold-500/10 text-gold-400' : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Instagram Link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full border transition-all ${
                  darkMode ? 'border-gold-500/10 hover:bg-gold-500/10 text-gold-400' : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Facebook Link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a 
                href="https://x.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full border transition-all ${
                  darkMode ? 'border-gold-500/10 hover:bg-gold-500/10 text-gold-400' : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Twitter X Link"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-2.5 rounded-full border transition-all ${
                  darkMode ? 'border-gold-500/10 hover:bg-gold-500/10 text-gold-400' : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Google Maps Listing"
              >
                <Map className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className={`text-base font-bold font-serif tracking-wider uppercase mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quick Navigation
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#home' },
                { name: 'About Our Kitchen', href: '#about' },
                { name: 'Popular Menu', href: '#menu' },
                { name: 'Why Choose Us', href: '#why-us' },
                { name: 'Guest Reviews', href: '#reviews' },
                { name: 'Table Booking', href: '#reservation' },
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className={`text-sm hover:underline font-light transition-colors ${
                      darkMode ? 'text-gray-400 hover:text-gold-500' : 'text-gray-600 hover:text-bronze-800'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h3 className={`text-base font-bold font-serif tracking-wider uppercase mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Restaurant Hours
            </h3>
            <ul className={`space-y-3 text-sm font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <li className="flex justify-between border-b border-gray-700/5 pb-2">
                <span>Monday - Sunday:</span>
                <span className="font-semibold text-right">11:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-gray-700/5 pb-2">
                <span>Dine-In Support:</span>
                <span className="font-semibold text-right">11:00 AM - 10:30 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Delivery/Pickup:</span>
                <span className="font-semibold text-right">11:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className={`text-base font-bold font-serif tracking-wider uppercase mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Contact Info
            </h3>
            <ul className={`space-y-4 text-sm font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              <li>
                <strong>Phone:</strong>
                <a href="tel:+919177134777" className="block hover:underline mt-1 font-semibold">
                  +91 91771 34777
                </a>
              </li>
              <li>
                <strong>Address:</strong>
                <span className="block mt-1 leading-relaxed">
                  69, 70, 71 Ground Floor, beside Dominos, Vinayak Nagar, Indira Nagar, Gachibowli, Hyderabad, TS 500032
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright details */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className={`text-xs font-light ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            &copy; {currentYear} House of Chefs. All rights reserved. Made with <Heart className="h-3 w-3 inline text-red-500 fill-red-500" /> in Hyderabad, India.
          </p>
          <div className="flex gap-4">
            <a href="#" className={`text-xs hover:underline ${darkMode ? 'text-gray-500 hover:text-gold-500' : 'text-gray-500 hover:text-bronze-800'}`}>
              Privacy Policy
            </a>
            <a href="#" className={`text-xs hover:underline ${darkMode ? 'text-gray-500 hover:text-gold-500' : 'text-gray-500 hover:text-bronze-800'}`}>
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
