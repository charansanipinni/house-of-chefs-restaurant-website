import React, { useState } from 'react';
import { Leaf, Flame, Sparkles, MessageSquareHeart } from 'lucide-react';

export default function Menu({ darkMode }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'Full Menu' },
    { id: 'starter', name: 'Starters' },
    { id: 'main', name: 'Mains & Indo-Chinese' },
    { id: 'soup-dessert', name: 'Soups & Desserts' },
    { id: 'veg', name: 'Vegetarian' },
    { id: 'non-veg', name: 'Non-Vegetarian' }
  ];

  const dishes = [
    {
      name: 'Chicken Majestic',
      category: 'starter',
      type: 'non-veg',
      price: 280,
      rating: 4.8,
      description: 'A Hyderabadi specialty! Dry shredded chicken stir-fried with green chilies, garlic, and curry leaves in a tangy buttermilk sauce.',
      image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d90ef8?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      name: 'Cream of Broccoli Soup',
      category: 'soup-dessert',
      type: 'veg',
      price: 180,
      rating: 4.5,
      description: 'A rich, velvety soup made with fresh garden broccoli florets, simmered in vegetable broth and finished with heavy cream.',
      image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&w=600&q=80',
      isPopular: false
    },
    {
      name: 'Gourmet Woodfired Pizza',
      category: 'main',
      type: 'veg',
      price: 320,
      rating: 4.9,
      description: 'Crisp hand-tossed crust topped with rich San Marzano tomato sauce, fresh mozzarella, exotic vegetables, and loaded with herbs.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      name: 'Veg Manchurian',
      category: 'starter',
      type: 'veg',
      price: 220,
      rating: 4.6,
      description: 'Crispy deep-fried mixed vegetable balls tossed in a flavorful, spicy, and tangy Indo-Chinese Manchurian gravy.',
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
      isPopular: false
    },
    {
      name: 'Wok Fried Rice',
      category: 'main',
      type: 'veg',
      price: 210,
      rating: 4.5,
      description: 'Fragrant Basmati rice stir-fried in a hot wok with finely chopped seasonal vegetables, light soy sauce, and aromatic Chinese spices.',
      image: 'https://images.unsplash.com/photo-1603133872878-6966b46179b5?auto=format&fit=crop&w=600&q=80',
      isPopular: false
    },
    {
      name: 'Special Hyderabadi Biryani',
      category: 'main',
      type: 'non-veg',
      price: 340,
      rating: 4.9,
      description: 'An iconic delicacy. Layers of long-grain Basmati rice, marinated chicken, and slow-cooked in the traditional Dum method with saffron.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      name: 'Paneer Malai Tikka',
      category: 'starter',
      type: 'veg',
      price: 260,
      rating: 4.7,
      description: 'Soft cubes of paneer marinated in fresh cream, cashew paste, cardamom, and grilled to golden perfection in the clay oven.',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    },
    {
      name: 'Sizzling Chocolate Brownie',
      category: 'soup-dessert',
      type: 'veg',
      price: 190,
      rating: 4.8,
      description: 'Fudgy, dense chocolate brownie served warm with a scoop of premium vanilla bean ice cream and drizzled with hot fudge sauce.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
      isPopular: true
    }
  ];

  const filteredDishes = dishes.filter(dish => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'veg') return dish.type === 'veg';
    if (activeFilter === 'non-veg') return dish.type === 'non-veg';
    return dish.category === activeFilter;
  });

  const handleOrder = (dishName) => {
    const message = encodeURIComponent(`Hi House of Chefs, I would like to order "${dishName}" for delivery/pickup.`);
    window.open(`https://wa.me/919177134777?text=${message}`, '_blank');
  };

  return (
    <section 
      id="menu" 
      className={`py-24 transition-colors duration-500 ${
        darkMode ? 'bg-charcoal/20 text-white' : 'bg-white text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            POPULAR SELECTIONS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Explore Our Culinary Masterpieces
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Curated from our finest ingredients, crafted with passion by our expert chefs.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-4 sm:px-6 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                activeFilter === cat.id
                  ? (darkMode ? 'bg-gold-500 text-obsidian shadow-lg shadow-gold-500/20' : 'bg-bronze-800 text-white shadow-lg shadow-bronze-800/20')
                  : (darkMode ? 'bg-charcoal hover:bg-charcoal/80 text-gray-300' : 'bg-gray-100 hover:bg-gray-200 text-gray-700')
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDishes.map((dish) => (
            <div
              key={dish.name}
              className={`flex flex-col rounded-3xl overflow-hidden border hover-card-premium ${
                darkMode ? 'bg-charcoal/30 border-gold-500/10' : 'bg-gold-50/50 border-bronze-200'
              }`}
            >
              {/* Dish Image */}
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                
                {/* Popular Badge */}
                {dish.isPopular && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-gold-600 to-gold-500 text-obsidian px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                    <Sparkles className="h-3 w-3" />
                    Signature
                  </div>
                )}

                {/* Diet Badge */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  {dish.type === 'veg' ? (
                    <>
                      <Leaf className="h-3.5 w-3.5 text-green-500" />
                      <span className="text-[10px] text-green-400 font-semibold uppercase">Veg</span>
                    </>
                  ) : (
                    <>
                      <Flame className="h-3.5 w-3.5 text-red-500" />
                      <span className="text-[10px] text-red-400 font-semibold uppercase">Non-Veg</span>
                    </>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`text-lg font-bold font-serif leading-snug ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {dish.name}
                    </h3>
                    <span className={`text-lg font-bold font-serif ${darkMode ? 'text-gold-400' : 'text-bronze-700'}`}>
                      ₹{dish.price}
                    </span>
                  </div>
                  <p className={`text-sm leading-relaxed font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-700/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className={`text-xs font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      {dish.rating}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => handleOrder(dish.name)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                      darkMode
                        ? 'border border-gold-500/30 text-gold-400 hover:bg-gold-500 hover:text-obsidian hover:border-transparent'
                        : 'border border-bronze-700/30 text-bronze-700 hover:bg-bronze-700 hover:text-white hover:border-transparent'
                    }`}
                  >
                    Order Online
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
