import React from 'react';

const Gallery = () => {
 
  const images = [
    { id: 1, src: "src/assets/interior.jpg", alt: "Coffee Shop Interior" },
    { id: 2, src: "src/assets/makeCoffee.jpeg", alt: "Barista making coffee" },
    { id: 3, src: "src/assets/pastries.jpg", alt: "Fresh Pastries" },
    { id: 4, src: "src/assets/corner.jpg", alt: "Cozy Corner" },
    { id: 5, src: "src/assets/book.jpg", alt: "Book Art" },
    { id: 6, src: "src/assets/outdoor.jpg", alt: "Outdoor Seating" },
    { id: 7, src: "src/assets/enjoing.jpg", alt: "People enjoying coffee" },
    { id: 8, src: "src/assets/beans.jpg", alt: "Coffee beans" },
  ];

  return (
    <section id="gallery" className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 italic">Our Beautiful Moments</h2>
          
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            A glimpse into the charm, the aroma, and the cozy vibes of Cafe Heaven.
          </p>
        </div>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <div 
              key={image.id} 
              className="relative group overflow-hidden rounded-2xl h-64 shadow-md"
            >
              {/* Image */}
              <img 
                src={image.src} 
                alt={image.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              
              
            </div>
          ))}
        </div>

        
        <div className="mt-12 text-center">
          <p className="text-amber-900 font-semibold italic text-lg">
            "Every corner tells a story..."
          </p>
        </div>

      </div>
    </section>
  );
};

export default Gallery;