import React from 'react';

const Menu = () => {
  // Menu Items 6ක් (Coffee + Pastries)
  const menuItems = [
    {
      id: 1,
      name: "Classic Espresso",
      description: "Espresso combined with bittersweet mocha sauce and milk over ice",
      price: "450.00",
      image: "src/assets/Espressoo.jpg"
    },
    {
      id: 2,
      name: "Cappucciono",
      description: "A perfectly balanced blend of rich espresso, steamed milk, and a thick layer of creamy milk foam on top",
      price: "350.00",
      image: "src/assets/cappuccino.jpg"
    },
    
     {
      id: 3,
      name: "Latte",
      description: "A smooth and creamy coffee delight made with a generous amount of steamed milk and a light touch of espresso",
      price: "850.00",
      image: "src/assets/Latteee.png"
    },
    {
      id: 4,
      name: "Chocolate Cake",
      description: "A moist and decadent dark chocolate cake layered with rich ganache for the ultimate sweet treat",
      price: "300.00",
      image: "src/assets/chocolateCake.jpg"
    },
    {
      id: 5,
      name: "Croissant",
      description: "A classic French pastry, golden and flaky on the outside with a light, buttery layered interior",
      price: "750.00",
      image: "src/assets/croissant.jpg"
    },
    {
      id: 6,
      name: "Cinnamon Roll",
      description: "Soft, buttery dough swirled with aromatic cinnamon sugar and topped with a sweet glaze drizzle",
      price: "650.00",
      image: "src/assets/cinnamonRoll.jpg"
    }
  ];

  return (
    <section id="menu" className="py-24 px-4 bg-white min-h-screen">
    
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 italic">Our Menu</h2>
          
          <p className="mt-4 text-gray-600">Explore our handcrafted coffee and delicious pastries.</p>
        </div>

        {/* Menu Grid - Responsive design  */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {menuItems.map((item) => (
            <div 
              key={item.id} 
              className="group bg-[#fdfaf7] rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              {/* Image Section */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Price Tag */}
                <div className="absolute bottom-4 right-4 bg-white px-4 py-1 rounded-full shadow-md">
                  <span className="text-amber-900 font-bold">LKR {item.price}</span>
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.name}</h3>
                <p className="text-gray-600 leading-relaxed italic">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        
        <div className="text-center mt-16">
           <a 
             href="#contact" 
             className="inline-block bg-amber-800 hover:bg-amber-900 text-white px-10 py-3 rounded-full font-semibold transition duration-300"
           >
             Order Now
           </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
