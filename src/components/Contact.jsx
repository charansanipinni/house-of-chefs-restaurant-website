import React from 'react';
import { MapPin, Phone, Clock, MessageSquareText, ShieldAlert } from 'lucide-react';

export default function Contact({ darkMode }) {
  const whatsappUrl = 'https://wa.me/919177134777?text=Hi%20House%20of%20Chefs%20team%2C%20I%20would%20like%20to%20reserve%20a%20table%20or%20inquire%20about%20your%20menu.';

  return (
    <section 
      id="contact" 
      className={`py-24 transition-colors duration-500 overflow-hidden relative ${
        darkMode ? 'bg-obsidian text-white' : 'bg-gold-50 text-gray-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Contact & Directions
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Visit us in Gachibowli or order online. We are looking forward to hosting you!
          </p>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Details (5 Columns) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            <div className="space-y-6">
              
              {/* Address */}
              <div className={`p-6 rounded-2xl border flex gap-4 transition-all ${
                darkMode ? 'bg-charcoal/30 border-gold-500/10 hover:border-gold-500/25' : 'bg-white border-bronze-200 hover:border-bronze-300'
              }`}>
                <div className={`p-3 rounded-xl h-fit ${darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'}`}>
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-lg">Our Location</h3>
                  <p className={`text-sm font-light mt-1.5 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    69, 70, 71 Ground Floor, beside Dominos, Vinayak Nagar, Indira Nagar, Gachibowli, Hyderabad, Telangana 500032
                  </p>
                </div>
              </div>

              {/* Timings */}
              <div className={`p-6 rounded-2xl border flex gap-4 transition-all ${
                darkMode ? 'bg-charcoal/30 border-gold-500/10 hover:border-gold-500/25' : 'bg-white border-bronze-200 hover:border-bronze-300'
              }`}>
                <div className={`p-3 rounded-xl h-fit ${darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'}`}>
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-lg">Timings</h3>
                  <p className={`text-sm font-light mt-1.5 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Open Daily from 11:00 AM to 11:00 PM
                  </p>
                </div>
              </div>

              {/* Phone & Support */}
              <div className={`p-6 rounded-2xl border flex gap-4 transition-all ${
                darkMode ? 'bg-charcoal/30 border-gold-500/10 hover:border-gold-500/25' : 'bg-white border-bronze-200 hover:border-bronze-300'
              }`}>
                <div className={`p-3 rounded-xl h-fit ${darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'}`}>
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold font-serif text-lg">Call Support</h3>
                  <a 
                    href="tel:+919177134777" 
                    className={`text-base font-medium hover:underline block mt-1 ${
                      darkMode ? 'text-gold-400' : 'text-bronze-700'
                    }`}
                  >
                    +91 91771 34777
                  </a>
                </div>
              </div>

            </div>

            {/* Quick service details */}
            <div className={`p-6 rounded-2xl border flex flex-wrap gap-3 ${
              darkMode ? 'bg-charcoal/10 border-gold-500/5' : 'bg-gray-100/50 border-transparent'
            }`}>
              {['Dine-In', 'Kerbside Pickup', 'No-Contact Delivery', 'Online Ordering'].map((tag) => (
                <span 
                  key={tag}
                  className={`text-xs px-3.5 py-1.5 rounded-full font-medium ${
                    darkMode ? 'bg-charcoal/65 text-gray-300 border border-gold-500/10' : 'bg-white text-gray-700 border border-gray-200'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>

          {/* Interactive Google Map (7 Columns) */}
          <div className="lg:col-span-7 h-96 sm:h-[450px] rounded-3xl overflow-hidden shadow-xl border border-gold-500/10 relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.6341253457597!2d78.361877!3d17.4307689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93fa28aa687d%3A0xe543e06180630b91!2sHouse%20of%20Chefs%20-%20Fine%20Dining%20Restaurant%20%7C%20Cafe!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="House of Chefs Location Map"
            />
          </div>

        </div>

      </div>

      {/* Floating WhatsApp Widget */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 bg-[#25d366] text-white rounded-full shadow-2xl hover:scale-115 active:scale-95 transition-all duration-300 flex items-center justify-center border border-white/10 group cursor-pointer"
        aria-label="Contact on WhatsApp"
      >
        <MessageSquareText className="h-6 w-6" />
        
        {/* Hover Label */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs font-semibold tracking-wider font-sans uppercase pl-0 group-hover:pl-2">
          Chat With Us
        </span>
      </a>
    </section>
  );
}
