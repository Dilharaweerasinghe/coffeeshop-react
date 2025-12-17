import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed w-full z-40 bg-[#F8F5F2] shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo Section */}
          <div className="flex items-center gap-4">
            <a href="#home">
              <img
                src={"src/assets/coffeeLogo.png"}
                alt="Logo"
                className="h-10 w-auto object-contain"
              />
            </a>
            <a href="#home" className="text-xl md:text-2xl font-bold text-gray-800">
              Cafe Heaven
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-amber-800 font-medium transition duration-300"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-800 hover:text-amber-800 focus:outline-none"
            >
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      
      <div 
        className={`md:hidden bg-white transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-screen opacity-100 py-4 shadow-inner" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-gray-700 px-4 py-3 rounded-xl text-base font-medium transition-all duration-150 
                         cursor-pointer hover:bg-amber-50 
                         active:bg-amber-800 active:text-white active:scale-95 
                         select-none touch-manipulation"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


