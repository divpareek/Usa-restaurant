import React from 'react';
import { Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h4 className="text-2xl font-serif font-bold mb-2">USA Restaurant</h4>
            <p className="text-gray-400 text-sm">Classic American Comfort Food • Monticello, IN</p>
          </div>

          <div className="flex gap-4">
             <a href="https://www.facebook.com/usa.restaurant/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition-colors">
               <Facebook size={20} />
             </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} USA Restaurant. All rights reserved.</p>
          <p className="mt-2 text-xs">Menu items and prices are subject to change without notice.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;