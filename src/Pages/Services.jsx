import React from 'react';


const Services = () => {
  const services = [
    {
      id: 1,
      title: "Dine-In",
      description: "Enjoy your coffee in our cozy, ambient space designed for relaxation.",
      icon: "☕"
    },
    {
      id: 2,
      title: "Takeaway",
      description: "In a hurry? Grab your favorite brew to go with our quick takeaway service.",
      icon: "🛍️"
    },
    {
      id: 3,
      title: "Free Wi-Fi",
      description: "Stay connected while you sip. High-speed internet for all our customers.",
      icon: "🌐"
    },
    {
      id: 4,
      title: "Work/Study Space",
      description: "Quiet corners and power outlets available for productive sessions.",
      icon: "💻"
    },
    {
      id: 5,
      title: "Live Music Showcase",
      description: "Relax with soothing acoustic performances on weekend evenings.",
      icon: "🎸"
    }
  ];

  return (
    <section id="services" className="py-24 px-4 bg-[#F8F5F2]">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Services</h2>
          
          <p className="mt-4 text-gray-600 max-w-xl mx-auto italic">
            Beyond just coffee, we provide the perfect environment for your daily lifestyle.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-amber-200 text-center flex flex-col items-center group"
            >
              {/* Icon Container */}
              <div className="w-20 h-20 bg-amber-50 rounded-2xl flex items-center justify-center text-4xl mb-6 group-hover:bg-amber-800 group-hover:scale-110 transition-all duration-300">
                <span>{service.icon}</span>
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}

         
          <div className="hidden lg:flex bg-amber-900 p-8 rounded-3xl shadow-lg items-center justify-center text-center">
             <div>
                <h3 className="text-2xl font-bold text-white mb-2">Visit Us Today!</h3>
                <p className="text-amber-200">Experience the best coffee atmosphere in town.</p>
             </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;