import React, { useState } from 'react';
import { CalendarDays, Users, Clock, Send, MessageCircleCheck, Gift, Check, Cake, Sparkles } from 'lucide-react';

export default function Reservation({ darkMode }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dob: '',
    guests: '2',
    date: '',
    time: '19:00',
    requests: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('hoc_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate network latency
    setTimeout(() => {
      const newBooking = {
        ...formData,
        id: Date.now(),
        status: 'Confirmed'
      };

      const updated = [newBooking, ...bookings];
      setBookings(updated);
      localStorage.setItem('hoc_bookings', JSON.stringify(updated));
      setIsSubmitting(false);
      setShowModal(true);
    }, 1200);
  };

  const handleWhatsAppConfirm = () => {
    const text = `Hi House of Chefs, I have made a table reservation:\n\n*Name*: ${formData.name}\n*Phone*: ${formData.phone}\n*Date of Birth*: ${formData.dob}\n*Guests*: ${formData.guests}\n*Date*: ${formData.date}\n*Time*: ${formData.time}\n*Requests*: ${formData.requests || 'None'}\n\n🎉 Please register my birthday for the 50% discount token and festival/anniversary offers!`;
    window.open(`https://wa.me/919177134777?text=${encodeURIComponent(text)}`, '_blank');
    setShowModal(false);
    // Reset form
    setFormData({
      name: '',
      phone: '',
      dob: '',
      guests: '2',
      date: '',
      time: '19:00',
      requests: ''
    });
  };

  return (
    <section 
      id="reservation" 
      className={`py-24 transition-colors duration-500 overflow-hidden relative ${
        darkMode ? 'bg-charcoal/20 text-white' : 'bg-white text-gray-800'
      }`}
    >
      {/* Background glowing gradients */}
      {darkMode && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs font-semibold tracking-widest uppercase ${darkMode ? 'text-gold-500' : 'text-bronze-700'}`}>
            BOOKING & OFFERS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight mt-2">
            Reserve Your Culinary Table
          </h2>
          <p className={`mt-4 font-light ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Secure your spot at House of Chefs for special family dates, dinners, or casual coffee sessions.
          </p>
        </div>

        {/* Content Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Reservation Policy & Offer Info (Left 5 Columns) */}
          <div className={`lg:col-span-5 p-8 sm:p-10 rounded-3xl flex flex-col justify-between border ${
            darkMode ? 'bg-charcoal/45 border-gold-500/10' : 'bg-gold-50/50 border-bronze-200'
          }`}>
            <div className="space-y-8">
              <div>
                <h3 className={`text-2xl font-bold font-serif mb-6 ${darkMode ? 'text-gold-400' : 'text-bronze-800'}`}>
                  Dining Guidelines
                </h3>
                
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className={`p-2.5 rounded-xl h-fit ${darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'}`}>
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base">Reservation Grace Period</h4>
                      <p className={`text-xs sm:text-sm font-light mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        We hold reservations for up to 15 minutes past your scheduled time. Please call if you are delayed.
                      </p>
                    </div>
                  </li>

                  <li className="flex gap-4">
                    <div className={`p-2.5 rounded-xl h-fit ${darkMode ? 'bg-gold-500/10 text-gold-500' : 'bg-bronze-100 text-bronze-700'}`}>
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm sm:text-base">Large Party Booking</h4>
                      <p className={`text-xs sm:text-sm font-light mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        For parties larger than 8 guests, please reach out to us directly via call or WhatsApp.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Special Loyalty Offers Card */}
              <div className={`p-6 rounded-2xl border ${
                darkMode ? 'bg-obsidian/60 border-gold-500/20' : 'bg-white border-bronze-300'
              } space-y-4`}>
                <h4 className={`text-lg font-bold font-serif flex items-center gap-2 ${darkMode ? 'text-gold-400' : 'text-bronze-800'}`}>
                  <Gift className="h-5 w-5 text-gold-500" />
                  Exclusive Guest Perks
                </h4>
                
                <div className="space-y-3.5">
                  <div className="flex gap-3">
                    <Cake className="h-5 w-5 text-pink-500 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-light leading-relaxed">
                      <strong>50% Birthday Discount</strong>: Register your date of birth during booking. We will send a 50% discount token directly to your WhatsApp on your birthday!
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <Sparkles className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-light leading-relaxed">
                      <strong>10% - 20% Occasion Offers</strong>: Get exclusive discounts on local festivals (Sankranti, Diwali) or when celebrating your dining anniversary.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Highlight */}
            <div className="mt-8 pt-8 border-t border-gray-700/10">
              <span className={`text-xs font-semibold uppercase tracking-wider block ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Need Immediate Help?
              </span>
              <a 
                href="tel:+919177134777" 
                className={`text-lg sm:text-xl font-bold font-serif hover:underline mt-1 block ${
                  darkMode ? 'text-gold-500' : 'text-bronze-700'
                }`}
              >
                +91 91771 34777
              </a>
            </div>

          </div>

          {/* Form (Right 7 Columns) */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit}
              className={`p-8 sm:p-10 rounded-3xl border space-y-6 ${
                darkMode ? 'bg-charcoal/30 border-gold-500/10' : 'bg-white border-bronze-200'
              }`}
            >
              
              <div className="grid grid-cols-1 sm:grid-cols-1 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-name" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="res-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-phone" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="res-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  />
                </div>

                {/* Date of Birth */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-dob" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Date of Birth * (For 50% Off Birthday Gift)
                  </label>
                  <input
                    type="date"
                    id="res-dob"
                    name="dob"
                    required
                    value={formData.dob}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Date */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-date" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Reservation Date *
                  </label>
                  <input
                    type="date"
                    id="res-date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  />
                </div>

                {/* Time */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-time" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Time Slot *
                  </label>
                  <input
                    type="time"
                    id="res-time"
                    name="time"
                    required
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  />
                </div>

                {/* Guests */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="res-guests" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    Guests Number *
                  </label>
                  <select
                    id="res-guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all ${
                      darkMode 
                        ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                        : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                    }`}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                      <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Special Requests */}
              <div className="flex flex-col gap-2">
                <label htmlFor="res-requests" className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Special Requests / Notes
                </label>
                <textarea
                  id="res-requests"
                  name="requests"
                  rows="3"
                  value={formData.requests}
                  onChange={handleChange}
                  placeholder="e.g. Birthday setup, high chair for toddlers, window table, vegetarian selections..."
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all resize-none ${
                    darkMode 
                      ? 'bg-charcoal border-gold-500/10 text-white focus:border-gold-500' 
                      : 'bg-gray-50 border-bronze-200 text-gray-800 focus:border-bronze-700'
                  }`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-full font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting 
                    ? 'opacity-70 cursor-not-allowed'
                    : ''
                } ${
                  darkMode 
                    ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-obsidian shadow-lg hover:shadow-gold-500/20' 
                    : 'bg-gradient-to-r from-bronze-800 to-bronze-700 text-white shadow-lg hover:shadow-bronze-700/20'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Checking Availability...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Reserve My Table & Unlock Offers
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-md">
          <div className={`max-w-md w-full p-8 rounded-3xl border shadow-2xl text-center space-y-5 animate-fade-in ${
            darkMode ? 'bg-charcoal border-gold-500/20 text-white' : 'bg-white border-bronze-200 text-gray-800'
          }`}>
            
            {/* Checked Icon */}
            <div className="h-14 w-14 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto border border-green-500/30">
              <Check className="h-7 w-7" />
            </div>

            {/* Content */}
            <div>
              <h3 className="text-2xl font-bold font-serif">Table Requested!</h3>
              <p className={`text-sm mt-1.5 font-light ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                Your reservation at **House of Chefs** has been compiled successfully. To confirm it immediately on WhatsApp, click the button below.
              </p>
            </div>

            {/* Locked Offers Banner */}
            <div className={`p-4 rounded-2xl border text-left text-xs space-y-2.5 ${
              darkMode ? 'bg-gold-500/5 border-gold-500/20 text-gold-200' : 'bg-yellow-50 border-yellow-300 text-amber-900'
            }`}>
              <p className="font-bold flex items-center gap-1.5 text-sm font-serif">
                <Gift className="h-4 w-4" /> Offers Locked In:
              </p>
              <div className="space-y-1.5 font-light">
                <p>🎂 <strong>50% Birthday Coupon (Pending)</strong>: Will be dispatched on your registered birthday ({formData.dob}) via WhatsApp!</p>
                <p>🎁 <strong>Festive & Anniversary Code</strong>: Use code <strong className="font-bold border-b border-dashed border-current">CHEFSLOYAL20</strong> for 20% off on your next visit!</p>
              </div>
            </div>

            {/* Booking Details Box */}
            <div className={`p-4 rounded-2xl text-left text-xs space-y-1.5 border ${
              darkMode ? 'bg-obsidian/50 border-gold-500/10' : 'bg-gray-50 border-bronze-200'
            }`}>
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Registered Birthday:</strong> {formData.dob}</p>
              <p><strong>Guests:</strong> {formData.guests}</p>
              <p><strong>Date & Time:</strong> {formData.date} at {formData.time}</p>
              {formData.requests && <p><strong>Requests:</strong> {formData.requests}</p>}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleWhatsAppConfirm}
                className="w-full py-3.5 rounded-full font-bold text-sm tracking-wider uppercase bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2 shadow-lg shadow-green-600/20 cursor-pointer"
              >
                <MessageCircleCheck className="h-5 w-5" />
                Confirm on WhatsApp
              </button>
              
              <button
                onClick={() => {
                  setShowModal(false);
                  setFormData({
                    name: '',
                    phone: '',
                    dob: '',
                    guests: '2',
                    date: '',
                    time: '19:00',
                    requests: ''
                  });
                }}
                className={`w-full py-3.5 rounded-full text-xs font-semibold ${
                  darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Close & Return
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
