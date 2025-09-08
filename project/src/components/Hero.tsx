import React from 'react';
import { Phone, MapPin, Mail } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-20">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Transform Your Truck
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-300 max-w-3xl mx-auto">
            Premium truck accessories and professional installation services in Victoria, Texas. From lift kits to custom lighting, we make your truck stand out.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="#contact" 
              className="bg-red-600 hover:bg-red-700 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Free Quote
            </a>
            <a 
              href="tel:+3615418856" 
              className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center transform hover:scale-105"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mt-16">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <MapPin className="h-8 w-8 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Location</h3>
              <p className="text-gray-300">9627 U.S. Hwy 87<br />Victoria, TX</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <Phone className="h-8 w-8 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Call Us</h3>
              <p className="text-gray-300">+36 1 541 8856</p>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <Mail className="h-8 w-8 text-red-500 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Email</h3>
              <p className="text-gray-300 text-sm">thefabricatedautoboutique@gmail.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}