import React from 'react';
import { AiOutlineFacebook, AiOutlineInstagram, AiOutlineTwitter } from 'react-icons/ai';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a1a] text-gray-300 py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* 1. Brand Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <img 
              src="src/assets/coffeeLogo.png" 
              alt="Logo" 
              className="h-10 w-auto brightness-200" 
            />
            <span className="text-2xl font-bold text-white italic">Cafe Heaven</span>
          </div>
          <p className="text-sm leading-relaxed">
            Crafting the perfect cup of coffee since 2020. Visit us for an unforgettable experience of taste and aroma.
          </p>
          <div className="flex gap-4 text-2xl pt-2">
             <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-600 transition duration-200" aria-label="Facebook">
                  <AiOutlineFacebook className="text-white text-lg font-bold"/>
             </a>
                            
             <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-600 transition duration-200" aria-label="Twitter">
                  <AiOutlineTwitter className="text-white text-lg font-bold"/>
             </a>
                            
             <a href="#" className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 hover:bg-gray-600 transition duration-200" aria-label="YouTube">
                  <AiOutlineInstagram className="text-white text-lg font-bold"/>
             </a>
          </div>
        </div>

        {/* 2. Quick Links */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6 border-b border-amber-800 pb-2 inline-block">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#home" className="hover:text-amber-500 transition">Home</a></li>
            <li><a href="#about" className="hover:text-amber-500 transition">About Us</a></li>
            <li><a href="#menu" className="hover:text-amber-500 transition">Our Menu</a></li>
            <li><a href="#services" className="hover:text-amber-500 transition">Services</a></li>
            <li><a href="#gallery" className="hover:text-amber-500 transition">Gallery</a></li>
          </ul>
        </div>

        {/* 3. Opening Hours */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6 border-b border-amber-800 pb-2 inline-block">Opening Hours</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between"><span>Mon - Fri:</span> <span>8:00 AM - 9:00 PM</span></li>
            <li className="flex justify-between"><span>Saturday:</span> <span>9:00 AM - 10:00 PM</span></li>
            <li className="flex justify-between text-amber-500 font-bold"><span>Sunday:</span> <span>9:00 AM - 8:00 PM</span></li>
          </ul>
        </div>

        {/* 4. Newsletter / Call to Action */}
        <div>
          <h4 className="text-white font-bold text-lg mb-6 border-b border-amber-800 pb-2 inline-block">Location</h4>
          <p className="text-sm mb-4 italic">
            "Come find your cozy corner in the heart of Colombo."
          </p>
          <div className="bg-amber-900/20 p-4 rounded-xl border border-amber-900/30">
            <p className="text-xs text-amber-500 font-bold uppercase tracking-widest mb-1 font-sans">Visit Us</p>
            <p className="text-white text-sm uppercase">Colombo 07, Sri Lanka</p>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="max-w-6xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>© {currentYear} Cafe Heaven Coffee Shop. All Rights Reserved.</p>
        <p className="mt-2 uppercase tracking-widest">Designed for Coffee Lovers</p>
      </div>
    </footer>
  );
};

export default Footer;