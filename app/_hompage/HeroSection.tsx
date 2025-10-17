import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />
      
      <section className="relative w-full h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80"
            alt="Luxury sports car"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        {/* Main Content - Left Aligned */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            {/* Premium Badge */}
            <div className="inline-flex items-center gap-2 bg-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span 
                className="text-red-400 text-xs font-semibold tracking-wider uppercase"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                2024 Collection Available
              </span>
            </div>

            {/* Main Heading */}
            <h1 
              className="text-5xl md:text-6xl lg:text-7xl font-normal mb-6 leading-tight"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-white">Drive Your </span>
              <br />
              <span className="text-red-500">Dreams</span>
            </h1>

            {/* Description */}
            <p 
              className="text-gray-300 text-lg max-w-xl font-light leading-relaxed mb-8"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Experience automotive excellence at Kathmandu&apos;s premier luxury showroom. Where passion meets precision.
            </p>

            {/* Quick Stats */}
            <div className="flex gap-8 mb-10 flex-wrap">
              <div>
                <div 
                  className="text-3xl font-semibold text-white mb-1"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  50+
                </div>
                <div 
                  className="text-gray-400 text-sm"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Premium Brands
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl font-semibold text-white mb-1"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  5000+
                </div>
                <div 
                  className="text-gray-400 text-sm"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Happy Owners
                </div>
              </div>
              <div>
                <div 
                  className="text-3xl font-semibold text-white mb-1"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  15+
                </div>
                <div 
                  className="text-gray-400 text-sm"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Years Excellence
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <button 
                className="group bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-red-600/50"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Explore Inventory
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                className="group bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                  <Play className="w-4 h-4 fill-white text-white" />
                </div>
                Watch Showroom Tour
              </button>
            </div>
          </div>
        </div>

        {/* Floating Price Card - Bottom Right */}
        <div className="absolute bottom-8 right-8 bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 max-w-xs hidden lg:block">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1617531653520-bd466656c569?auto=format&fit=crop&w=200&q=80"
                alt="Featured car"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 
                className="text-white text-base font-semibold mb-1"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                BMW X5 M Sport
              </h3>
              <p 
                className="text-gray-400 text-xs"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                2024 Model
              </p>
            </div>
          </div>
          <div className="flex items-baseline gap-2 mb-3">
            <span 
              className="text-2xl font-semibold text-white"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              NPR 2.8 Cr
            </span>
            <span 
              className="text-sm text-gray-400 line-through"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              3.2 Cr
            </span>
          </div>
          <button 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm py-3 rounded-full transition-colors"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            View Details
          </button>
        </div>


      </section>
    </>
  );
};

export default Hero;