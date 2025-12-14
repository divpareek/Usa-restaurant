import React from 'react';
import { Star, Clock, Users, Coffee } from 'lucide-react';
import { RESTAURANT_INFO } from '../constants';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-cream/50 skew-x-12 translate-x-20 z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-3">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark mb-6 leading-tight">
              A Family Tradition in <span className="italic text-brand-blue">Monticello</span>
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Welcome to <strong>USA Restaurant</strong>, a staple in the Monticello community. We are a family-owned establishment dedicated to serving hearty, homemade meals with a smile. Whether you're craving fluffy buttermilk pancakes at 2 PM or a savory Greek gyro for dinner, our kitchen is ready to serve you.
            </p>
            
            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4 group">
                <div className="p-3 bg-yellow-50 rounded-full text-yellow-600 group-hover:bg-yellow-100 transition-colors">
                  <Star size={24} fill="currentColor" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Top Rated</h4>
                  <p className="text-xs text-gray-500">{RESTAURANT_INFO.rating} Stars ({RESTAURANT_INFO.reviewCount}+)</p>
                </div>
              </div>
              
              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4 group">
                <div className="p-3 bg-blue-50 rounded-full text-brand-blue group-hover:bg-blue-100 transition-colors">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">All Day Breakfast</h4>
                  <p className="text-xs text-gray-500">Pancakes anytime</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4 group">
                <div className="p-3 bg-green-50 rounded-full text-green-600 group-hover:bg-green-100 transition-colors">
                  <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Family Friendly</h4>
                  <p className="text-xs text-gray-500">Kids & Senior menus</p>
                </div>
              </div>

              <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex items-center gap-4 group">
                <div className="p-3 bg-red-50 rounded-full text-brand-red group-hover:bg-red-100 transition-colors">
                  <Coffee size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark">Fresh Coffee</h4>
                  <p className="text-xs text-gray-500">Free refills (Hot)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Grid with modern styling */}
          <div className="relative order-1 lg:order-2">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-red/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-brand-blue/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
            
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <div className="transform hover:scale-[1.02] transition-transform duration-500">
                 <img 
                    src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                    alt="Delicious Breakfast" 
                    className="rounded-2xl shadow-xl w-full h-48 md:h-72 object-cover"
                  />
              </div>
              <div className="transform hover:scale-[1.02] transition-transform duration-500 delay-100">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                  alt="Family dining" 
                  className="rounded-2xl shadow-xl w-full h-48 md:h-72 object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;