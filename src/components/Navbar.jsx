import React, { useState, useEffect } from 'react';
import { ChefHat, Sun, Moon, Menu as MenuIcon, X } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Popular Dishes', href: '#menu' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? (darkMode ? 'bg-obsidian/90 backdrop-blur-md shadow-lg border-b border-gold-500/10 py-3' : 'bg-white/95 backdrop-blur-md shadow-md border-b border-bronze-200 py-3')
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className={`p-2 rounded-full ${darkMode ? 'bg-gold-500/10' : 'bg-bronze-100'}`}>
              <ChefHat className={`h-8 w-8 ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`} />
            </div>
            <div className="flex flex-col leading-none">
              <span className={`text-xl font-bold font-serif tracking-wide ${darkMode ? 'text-gold-500' : 'text-bronze-800'}`}>
                House of Chefs
              </span>
              <span className={`text-[10px] tracking-wider mt-0.5 ${darkMode ? 'text-gold-300/60' : 'text-bronze-500'}`}>
                హౌస్ ఆఫ్ చెఫ్స్
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                  darkMode 
                    ? 'text-gray-300 hover:text-gold-500' 
                    : 'text-gray-700 hover:text-bronze-700'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Actions: Theme Toggle & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full transition-all duration-300 ${
                darkMode ? 'bg-charcoal hover:bg-gold-500/20 text-gold-500' : 'bg-gray-100 hover:bg-bronze-100 text-bronze-700'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            
            <a
              href="#reservation"
              className={`px-5 py-2.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 ${
                darkMode 
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-obsidian hover:shadow-lg hover:shadow-gold-500/20 hover:-translate-y-0.5' 
                  : 'bg-gradient-to-r from-bronze-800 to-bronze-700 text-white hover:shadow-lg hover:shadow-bronze-700/20 hover:-translate-y-0.5'
              }`}
            >
              Book A Table
            </a>
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${
                darkMode ? 'bg-charcoal text-gold-500' : 'bg-gray-100 text-bronze-700'
              }`}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${
                darkMode ? 'text-gray-400 hover:text-gold-500 hover:bg-charcoal' : 'text-gray-600 hover:text-bronze-700 hover:bg-gray-100'
              }`}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer/Menu */}
      <div className={`lg:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
      }`}>
        <div className={`px-4 pt-2 pb-6 space-y-2 ${
          darkMode ? 'bg-obsidian border-b border-gold-500/10' : 'bg-white border-b border-bronze-200'
        }`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-3 rounded-md text-base font-medium transition-all ${
                darkMode 
                  ? 'text-gray-300 hover:text-gold-500 hover:bg-charcoal' 
                  : 'text-gray-700 hover:text-bronze-700 hover:bg-gray-100'
              }`}
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-gray-700/20 px-3">
            <a
              href="#reservation"
              onClick={() => setIsOpen(false)}
              className={`block w-full text-center py-3 px-4 rounded-full font-medium text-base ${
                darkMode 
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-obsidian' 
                  : 'bg-gradient-to-r from-bronze-800 to-bronze-700 text-white'
              }`}
            >
              Book A Table
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
