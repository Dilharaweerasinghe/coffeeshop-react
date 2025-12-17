import React from 'react';

const Home = () => {
  return (
  
    <section 
      id="home" 
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <img 
          src="src/assets/coffeewallpaper.png" 
          alt="Coffee Shop Hero"
          className="w-full h-full bg-cover opacity-60"
        />
      </div>

      {/* Content */}
     {/* Home/Hero Content Container */}
<div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 flex flex-col items-start justify-center h-full">
  
  {/* Text Content Section */}
  <div className="text-left max-w-3xl"> 
    
    {/* Shop Name */}
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-4 drop-shadow-2xl">
      Cafe Heaven
    </h1>
    
    {/* Tagline with Span tags if needed */}
    <p className="text-xl md:text-2xl text-yellow-500 font-medium italic mb-8">
      <span className="block md:inline">"Brewed Fresh Daily"</span> 
      <span className="ml-2 hidden md:inline text-white opacity-80">| Best in Town</span>
    </p>
    
    {/* Button */}
    <a 
      href="#menu" 
      className="inline-block bg-amber-800 hover:bg-amber-900 text-white px-10 py-3 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-amber-900/40"
    >
      Explore Menu
    </a>

  </div>
</div>
    </section>
  );
};

export default Home;
