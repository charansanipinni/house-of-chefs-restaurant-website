import React, { useState } from 'react';
import { Eye, X, ZoomIn } from 'lucide-react';

export default function Gallery({ darkMode }) {
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      title: 'Restaurant Interior',
      description: 'Sophisticated interior designed with golden lights and premium materials.',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
      tag: 'Interior'
    },
    {
      title: 'Dining Area',
      description: 'Elegant spacious tables designed to comfortable dining with family.',
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1000&q=80',
      tag: 'Dining'
    },
    {
      title: 'Signature Dishes',
      description: 'Gourmet plates served fresh and crafted beautifully by expert chefs.',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
      tag: 'Culinary'
    },
    {
      title: 'Outdoor Seating',
      description: 'Enjoy Gachibowli breeze with our gorgeous outdoor setting.',
      image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1000&q=80',
      tag: 'Ambience'
    },
    {
      title: 'Cafe Area',
      description: 'A cozy corner designed for coffee dates, work sessions, and quick snacks.',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
      tag: 'Cafe'
    }
  ];

  return (
    <section 
      id="gallery" 
      className={`py-24 transition-colors duration-500 ${
        darkMode ? 'bg-obsidian text-white' : 'bg-gold-50 text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            OUR ATMOSPHERE
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Inside House of Chefs
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Take a visual tour of our culinary creations and premium dining setups.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={item.title}
              onClick={() => setActiveImage(item)}
              className={`group cursor-pointer relative overflow-hidden rounded-3xl border transition-all duration-500 hover:shadow-xl aspect-4/3 ${
                darkMode ? 'border-gold-500/10 bg-charcoal/30' : 'border-bronze-200 bg-white'
              } ${index === 0 || index === 3 ? 'sm:col-span-2' : ''}`}
            >
              {/* Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

              {/* Hover content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-400 bg-gold-950/60 w-fit px-2.5 py-0.5 rounded-full border border-gold-500/20 mb-2">
                  {item.tag}
                </span>
                <h3 className="text-xl font-bold font-serif leading-snug flex items-center gap-2">
                  {item.title}
                  <Eye className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-gold-400" />
                </h3>
                <p className="text-xs text-gray-300 font-light mt-1.5 line-clamp-2 max-w-md">
                  {item.description}
                </p>
              </div>

              {/* Top magnifying icon */}
              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">
                <ZoomIn className="h-4 w-4 text-gold-400" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImage && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-8 backdrop-blur-md">
          {/* Close button */}
          <button
            onClick={() => setActiveImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Modal Container */}
          <div className="max-w-5xl w-full flex flex-col items-center">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden max-h-[70vh] border border-white/10 shadow-2xl">
              <img 
                src={activeImage.image} 
                alt={activeImage.title} 
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>
            
            {/* Caption */}
            <div className="text-center mt-6 max-w-xl text-white">
              <span className="text-xs uppercase font-bold tracking-widest text-gold-400">{activeImage.tag}</span>
              <h3 className="text-2xl font-bold font-serif mt-1">{activeImage.title}</h3>
              <p className="text-sm text-gray-400 font-light mt-2 leading-relaxed">{activeImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
