import React from 'react';
import { ChefHat, IndianRupee, Sparkles, Zap, HeartHandshake, Leaf } from 'lucide-react';

export default function WhyChooseUs({ darkMode }) {
  const points = [
    {
      title: 'Fresh Ingredients',
      description: 'We source fresh vegetables, premium quality meats, and local spices daily to guarantee unmatched taste and nutrition in every bite.',
      icon: Leaf
    },
    {
      title: 'Experienced Chefs',
      description: 'Our culinary artists bring years of expertise, specialized in crafting both authentic Indian classics and global delicacies.',
      icon: ChefHat
    },
    {
      title: 'Affordable Pricing',
      description: 'Experience luxury dining and high-quality food without the premium price tag. Average dishes cost between ₹200 to ₹400.',
      icon: IndianRupee
    },
    {
      title: 'Premium Ambience',
      description: 'Beautiful, Instagram-worthy aesthetic setup with cozy seating layouts, warm lighting, and standard luxury hospitality.',
      icon: Sparkles
    },
    {
      title: 'Fast Service',
      description: 'Whether you dine in, pick up kerbside, or order online, our synchronized kitchen processes ensure your order is served fresh and fast.',
      icon: Zap
    },
    {
      title: 'Family Friendly Environment',
      description: 'We provide spacious seating, a peaceful family atmosphere, and a highly courteous staff ready to make your dining special.',
      icon: HeartHandshake
    }
  ];

  return (
    <section 
      id="why-us" 
      className={`py-24 transition-colors duration-500 ${
        darkMode ? 'bg-obsidian text-white' : 'bg-gold-50 text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            OUR UNIQUE VALUE
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Why Dine At House of Chefs?
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            We believe that fine dining is more than just good food—it is about the details, hospitality, and unforgettable memories.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className={`p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
                  darkMode 
                    ? 'bg-charcoal/30 border-gold-500/10 hover:border-gold-500/30' 
                    : 'bg-white border-bronze-200 hover:border-bronze-300'
                }`}
              >
                <div className={`p-4 rounded-2xl w-fit mb-6 ${
                  darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'
                }`}>
                  <Icon className="h-6 w-6" />
                </div>
                
                <h3 className={`text-xl font-bold font-serif mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {point.title}
                </h3>
                
                <p className={`leading-relaxed text-sm font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
