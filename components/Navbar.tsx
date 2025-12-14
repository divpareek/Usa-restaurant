import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { RESTAURANT_INFO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Handle background style
      setScrolled(window.scrollY > 20);

      // Handle active section
      const sections = ['home', 'about', 'menu', 'gallery', 'contact'];
      
      // Find the current section
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Active if the top of the section is within the viewport (with some offset)
          // or if we are near the bottom of the page and it's the contact section
          return (rect.top <= 150 && rect.bottom >= 150);
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: 'home' }, // Added Home explicitly
    { name: 'About', href: 'about' },
    { name: 'Menu', href: 'menu' },
    { name: 'Gallery', href: 'gallery' },
    { name: 'Contact', href: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(id); // Set active immediately on click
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
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <a href="#" onClick={(e) => handleNavClick(e, 'home')} className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-brand-red' : 'text-white'}`}>
              USA <span className={scrolled ? 'text-brand-blue' : 'text-white'}>Restaurant</span>
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-sm font-medium uppercase tracking-wider transition-colors relative group ${
                  scrolled ? 'text-brand-dark' : 'text-white/90'
                } ${activeSection === link.href ? 'text-brand-red' : ''}`}
              >
                {link.name}
                {/* Underline indicator */}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-brand-red transition-all duration-300 ${
                  activeSection === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </a>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-brand-dark' : 'text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100">
          <div className="flex flex-col px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`#${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`font-medium text-lg border-b border-gray-100 pb-2 ${
                  activeSection === link.href ? 'text-brand-red' : 'text-brand-dark'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <a href={`tel:${RESTAURANT_INFO.phone}`} className="flex items-center gap-2 text-brand-blue">
                <Phone size={18} /> {RESTAURANT_INFO.phone}
              </a>
              <a href={RESTAURANT_INFO.mapsLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-brand-blue">
                <MapPin size={18} /> Get Directions
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;