import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Synchronize HTML element class with dark mode state
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#0b0c10';
      document.body.style.color = '#f3f4f6';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#faf9f6';
      document.body.style.color = '#1f2937';
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen font-sans antialiased overflow-x-hidden ${
      darkMode ? 'bg-obsidian text-gray-200' : 'bg-gold-50 text-gray-800'
    }`}>
      
      {/* Navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Layout Sections */}
      <main>
        
        {/* Hero Banner */}
        <Hero darkMode={darkMode} />

        {/* Story details */}
        <About darkMode={darkMode} />

        {/* Popular Dishes */}
        <Menu darkMode={darkMode} />

        {/* Value Proposition */}
        <WhyChooseUs darkMode={darkMode} />

        {/* Customer Testimonials */}
        <Reviews darkMode={darkMode} />

        {/* Atmosphere/Food Gallery */}
        <Gallery darkMode={darkMode} />

        {/* Reservations Form */}
        <Reservation darkMode={darkMode} />

        {/* Location & Google Maps */}
        <Contact darkMode={darkMode} />

      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />

    </div>
  );
}
