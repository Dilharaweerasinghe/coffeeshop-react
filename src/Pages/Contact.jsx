import React, { useState } from 'react';

const Contact = () => {
  
  const [formData, setFormData] = useState({
    name: '',
    item: '',
    quantity: '1'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppOrder = (e) => {
    e.preventDefault();
    const phoneNumber = "+94771234567"; 
    
    
    const message = `*New Order Request* ☕%0A----------------------%0A*Name:* ${formData.name}%0A*Order Item:* ${formData.item}%0A*Quantity:* ${formData.quantity}`;
    
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 px-4 bg-[#F8F5F2]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 italic">Get In Touch</h2>
          
          <p className="mt-4 text-gray-600">Place your order or visit us for a fresh brew.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info & Google Map */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm space-y-6">
              <h3 className="text-2xl font-bold text-amber-900">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <p className="font-bold text-gray-800">Address</p>
                  <p className="text-gray-600">No 12/1, Cafe Heaven, Colombo 07, Sri Lanka.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-bold text-gray-800">Email</p>
                  <p className="text-gray-600">hello@cafeheaven.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-2xl">📞</span>
                <div>
                  <p className="font-bold text-gray-800">Phone</p>
                  <p className="text-gray-600">+94 11 222 5678</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="w-full h-64 rounded-3xl overflow-hidden shadow-sm border-4 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.582721869!2d79.800129!3d6.927179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a70ad%3A0x319623838423405!2sColombo!5e0!3m2!1sen!2slk!4v1700000000000" 
                className="w-full h-full"
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/*  Order Form (WhatsApp) */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-amber-100">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Order via WhatsApp</h3>
            <form onSubmit={handleWhatsAppOrder} className="space-y-5">
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Item</label>
                <select 
                  name="item"
                  required
                  value={formData.item}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                >
                  <option value="">Choose a coffee/pastry</option>
                  <option value="Cappuccino">Cappuccino</option>
                  <option value="Latte">Latte</option>
                  <option value="Cinnamon Roll">Cinnamon Roll</option>
                  <option value="Chocolate Cake">Chocolate Cake</option>
                  <option value="Croissant">Croissant</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
                <input 
                  type="number" 
                  name="quantity"
                  min="1"
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-amber-900 hover:bg-amber-950 text-white font-bold py-4 rounded-xl shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
              >
                <span>🚀 Send Order to WhatsApp</span>
              </button>
              <p className="text-xs text-center text-gray-400 mt-4 italic">
                * This will open WhatsApp on your device with a pre-filled message.
              </p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;