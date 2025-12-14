import React, { useState } from 'react';
import { MENU_DATA } from '../constants';

const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(MENU_DATA[0].id);

  const activeMenu = MENU_DATA.find(cat => cat.id === activeCategory);

  return (
    <section id="menu" className="py-24 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-3">Taste the Goodness</h2>
          <h3 className="text-4xl md:text-6xl font-serif font-bold text-brand-dark mb-4">Our Menu</h3>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
            From our famous pancakes to authentic Greek dinners, everything is made with care.
          </p>
        </div>

        {/* Menu Card Wrapper */}
        <div className="bg-white rounded-3xl shadow-xl min-h-[500px] transition-all duration-500 border border-gray-100 overflow-hidden">
          
          {/* Category Tabs - Now Sticky INSIDE the card with matching background */}
          <div className="sticky top-[60px] md:top-[68px] z-30 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 md:px-10 py-4 shadow-sm">
            <div className="flex overflow-x-auto md:flex-wrap justify-start md:justify-center gap-3 no-scrollbar pb-1">
              {MENU_DATA.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 whitespace-nowrap border ${
                    activeCategory === category.id
                      ? 'bg-brand-red border-brand-red text-white shadow-md shadow-red-200 transform scale-105'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100 hover:border-gray-300'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Content */}
          <div className="p-6 md:p-10">
            <div className="mb-8 pb-4 border-b border-gray-100 flex flex-col md:flex-row md:items-end justify-between gap-4">
               <div>
                 <h4 className="text-3xl font-serif font-bold text-brand-dark">{activeMenu?.title}</h4>
                 <div className="h-1 w-20 bg-brand-red mt-2 rounded-full"></div>
               </div>
               {activeMenu?.note && (
                 <p className="text-brand-blue bg-blue-50 px-4 py-2 rounded-lg text-sm font-medium border border-blue-100">
                   {activeMenu.note}
                 </p>
               )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {activeMenu?.items.map((item, index) => (
                <div key={index} className="flex justify-between items-start p-4 rounded-xl hover:bg-gray-50 transition-colors duration-200 border border-transparent hover:border-gray-100 group">
                  <div className="flex-1 pr-4">
                    <h5 className="font-bold text-gray-900 text-lg group-hover:text-brand-red transition-colors">
                      {item.name}
                    </h5>
                    {item.description && (
                      <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-block bg-brand-cream text-brand-dark font-bold px-3 py-1 rounded-lg text-sm border border-brand-cream group-hover:bg-brand-red group-hover:text-white group-hover:border-brand-red transition-all">
                      {item.price}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Special Dietary Note Footer */}
            <div className="mt-12 text-center text-xs text-gray-400 border-t border-gray-100 pt-6">
              * Prices and availability subject to change. Consuming raw or undercooked meats may increase your risk of foodborne illness.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;