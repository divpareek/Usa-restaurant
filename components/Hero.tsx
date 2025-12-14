import React from 'react';
import { ChevronDown, Utensils, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Improved Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop"
          alt="American Diner Interior"
          className="w-full h-full object-cover scale-105"
        />
        {/* Modern dark gradient: Darker at bottom for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-brand-dark/90"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-16">
        <div className="animate-fade-in-up">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-xl">
             <span className="w-2 h-2 rounded-full bg-brand-red animate-pulse"></span>
             Est. Monticello, IN
           </div>
           
           <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-lg">
             USA <span className="text-brand-red italic">Restaurant</span>
           </h1>
           
           <p className="text-xl md:text-2xl text-gray-100 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md mb-10">
             Where classic American comfort meets warm Greek hospitality.
           </p>

           <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <a
              href="#menu"
              onClick={(e) => handleScrollTo(e, 'menu')}
              className="group w-full sm:w-auto px-8 py-4 bg-brand-red hover:bg-red-700 text-white font-bold rounded-full transition-all transform hover:-translate-y-1 shadow-lg shadow-red-900/30 flex items-center justify-center gap-2"
            >
              <Utensils size={20} className="group-hover:rotate-12 transition-transform" />
              View Full Menu
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, 'contact')}
              className="group w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold rounded-full transition-all transform hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2"
            >
              <MapPin size={20} className="group-hover:scale-110 transition-transform" />
              Visit Us
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 cursor-pointer" onClick={(e) => handleScrollTo(e as any, 'about')}>
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;