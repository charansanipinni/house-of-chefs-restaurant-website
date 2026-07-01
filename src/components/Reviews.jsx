import React, { useState } from 'react';
import { Quote, Star, ArrowLeft, ArrowRight } from 'lucide-react';

export default function Reviews({ darkMode }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      text: "The pizza was really good and definitely the highlight of the meal.",
      author: "Aditi Rao",
      role: "Local Guide, Hyderabad",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      text: "Loved the Veg Manchurian and fried rice, both were flavorful and well prepared.",
      author: "Rohan K.",
      role: "Verified Foodie",
      rating: 4,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      text: "Overall, a good place for tasty food, especially pizza and Indo-Chinese dishes.",
      author: "Sneha Reddy",
      role: "Indira Nagar Resident",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    },
    {
      text: "Beautiful interiors with a classy and aesthetic setup.",
      author: "Vikram Malhotra",
      role: "Aesthetic Connoisseur",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
    }
  ];

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? reviews.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === reviews.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <section 
      id="reviews" 
      className={`py-24 transition-colors duration-500 overflow-hidden ${
        darkMode ? 'bg-charcoal/20 text-white' : 'bg-white text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            TESTIMONIALS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            What Our Guests Say
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Don't just take our word for it—read our actual guest experiences from Google Maps.
          </p>
        </div>

        {/* Desktop Review Grid & Mobile Carousel */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Main Review Card */}
          <div className={`p-8 sm:p-16 rounded-3xl border relative transition-all duration-500 ${
            darkMode ? 'bg-charcoal/30 border-gold-500/10' : 'bg-gold-50/50 border-bronze-200'
          }`}>
            <Quote className={`absolute top-8 right-8 h-12 w-12 opacity-15 ${
              darkMode ? 'text-gold-500' : 'text-bronze-700'
            }`} />

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-5 w-5 ${
                    i < reviews[currentIndex].rating 
                      ? 'text-yellow-400 fill-yellow-400' 
                      : 'text-gray-400/30'
                  }`} 
                />
              ))}
            </div>

            {/* Text */}
            <blockquote className={`text-lg sm:text-2xl font-serif italic mb-8 leading-relaxed ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              "{reviews[currentIndex].text}"
            </blockquote>

            {/* Profile info */}
            <div className="flex items-center gap-4">
              <img 
                src={reviews[currentIndex].avatar} 
                alt={reviews[currentIndex].author} 
                className="h-12 w-12 rounded-full object-cover border border-gold-500/30"
              />
              <div>
                <cite className="not-italic font-bold font-serif text-sm sm:text-base tracking-wide block">
                  {reviews[currentIndex].author}
                </cite>
                <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {reviews[currentIndex].role}
                </span>
              </div>
            </div>

          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-4 mt-8">
            {/* Dots */}
            <div className="flex gap-2 sm:mr-auto">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex 
                      ? (darkMode ? 'w-8 bg-gold-500' : 'w-8 bg-bronze-800') 
                      : (darkMode ? 'w-2.5 bg-gray-600' : 'w-2.5 bg-gray-300')
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className={`p-3 rounded-full border transition-all ${
                  darkMode 
                    ? 'border-gold-500/20 hover:bg-gold-500/10 text-gold-400' 
                    : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Previous Review"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className={`p-3 rounded-full border transition-all ${
                  darkMode 
                    ? 'border-gold-500/20 hover:bg-gold-500/10 text-gold-400' 
                    : 'border-bronze-700/20 hover:bg-bronze-700/10 text-bronze-700'
                }`}
                aria-label="Next Review"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
