import React from 'react';
import { MapPin, Phone, Clock } from 'lucide-react';
import { RESTAURANT_INFO } from '../constants';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-dark rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          
          {/* Info Side */}
          <div className="lg:w-1/3 p-10 md:p-14 bg-brand-dark text-white flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 p-10 opacity-10">
               <MapPin size={200} />
            </div>
            
            <h3 className="text-3xl font-serif font-bold mb-8 relative z-10">Get in Touch</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <MapPin size={24} className="text-brand-red" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Visit Us</h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-2">{RESTAURANT_INFO.address}</p>
                  <a href={RESTAURANT_INFO.mapsLink} target="_blank" rel="noreferrer" className="text-brand-cream text-sm font-bold border-b border-brand-red pb-0.5 hover:text-white transition-colors">
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <Phone size={24} className="text-brand-red" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-gray-300 text-sm mb-1">Orders & Reservations</p>
                  <a href={`tel:${RESTAURANT_INFO.phone}`} className="text-xl font-bold hover:text-brand-red transition-colors">
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/20">
                  <Clock size={24} className="text-brand-red" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-green-400 font-bold text-sm mb-1">Open Daily</p>
                  <p className="text-gray-300 text-sm">6:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Side */}
          <div className="lg:w-2/3 h-[400px] lg:h-auto bg-gray-200">
             <iframe 
                width="100%" 
                height="100%" 
                style={{border:0, filter: 'grayscale(0%) contrast(1.1)'}} 
                loading="lazy" 
                allowFullScreen 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3032.730335013063!2d-86.7663!3d40.7589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88139a661919420b%3A0x6b4c538e1465e638!2s1515%20N%20Main%20St%2C%20Monticello%2C%20IN%2047960!5e0!3m2!1sen!2sus!4v1625680000000!5m2!1sen!2sus"
                title="Google Maps Location"
             ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;