import React from 'react';

const About = () => {
  return (
    <section id="about" className="relative z-10 py-20 px-4 bg-[#fdfaf7] overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        
        <div className="flex flex-col md:flex-row items-center gap-15">
          
          
          <div className="w-full md:w-1/2 text-center pt-8">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Cafe Heaven
            </h2>
            
            <div className="space-y-4 text-gray-700 leading-relaxed text-lg text-center md:text-center">
              <p>
                Cafe Heaven was born from a simple dream - to create a warm and welcoming space for coffee lovers. 
                What started as a small idea has grown into a place filled with passion, aroma, and love for quality coffee.
              </p>
              
              <p>
                Step inside Cafe Heaven and feel the calm. Our soft music, cozy interiors, and the rich smell of freshly 
                brewed coffee create the perfect atmosphere to relax, work, or catch up with friends. 
                Every corner of our shop is designed to make you feel at home.
              </p>

              <p>
                From handpicked coffee beans to skilled baristas, every detail matters to us. We serve more than 
                just coffee we serve experiences crafted with care, quality, and creativity. We invite you to 
                be a part of our journey and taste the difference.
              </p>
            </div>

            {/* Stats Sections */}
            <div className="mt-8 flex gap-6 items-center justify-center md:justify-center">
              <div className="text-center">
                <span className="block text-3xl font-bold text-amber-900">5+</span>
                <span className="text-sm text-gray-500 font-medium uppercase">Years Experience</span>
              </div>
              <div className="h-10 w-px bg-gray-300"></div>
              <div className="text-center">
                <span className="block text-3xl font-bold text-amber-900">20+</span>
                <span className="text-sm text-gray-500 font-medium uppercase">Coffee Blends</span>
              </div>
            </div>
          </div>

          
          <div className="w-full md:w-1/2">
            <div className="relative">
              <img 
                src="src/assets/Cafe.jpg" 
                alt="Our Cozy Coffee Shop"
                className="rounded-2xl shadow-2xl w-full h-100px object-cover" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
