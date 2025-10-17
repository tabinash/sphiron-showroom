"use client"
import React, { useState } from 'react';
import { ChevronRight, Zap, Shield, Award } from 'lucide-react';

const AttentionGrabberSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  const categories = [
    {
      name: "Luxury Sedans",
      icon: "🏆",
      image: "https://images.unsplash.com/photo-1563720360172-67b8f3dce741?auto=format&fit=crop&w=1200&q=80",
      title: "Redefine Elegance",
      description: "Experience unmatched comfort and sophistication",
      highlight: "From NPR 85 Lakh"
    },
    {
      name: "Performance SUVs",
      icon: "⚡",
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      title: "Power Unleashed",
      description: "Dominate every terrain with raw performance",
      highlight: "From NPR 1.2 Cr"
    },
    {
      name: "Electric Future",
      icon: "🔋",
      image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
      title: "Drive Tomorrow",
      description: "Sustainable luxury meets cutting-edge technology",
      highlight: "From NPR 95 Lakh"
    }
  ];

  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      <section className="relative py-20 bg-gradient-to-b from-gray-50 via-gray-100 to-gray-50 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-red-600 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-red-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-red-600/20 backdrop-blur-sm border border-red-500/30 rounded-full px-6 py-2 mb-6">
              <Zap className="w-4 h-4 text-red-500" />
              <span 
                className="text-red-600 text-xs font-semibold tracking-wider uppercase"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Discover Your Perfect Match
              </span>
            </div>
            <h2 
              className="text-4xl font-normal mb-6"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-gray-900">Choose Your </span>
              <span className="text-red-600">Category</span>
            </h2>
            <p 
              className="text-gray-700 text-sm max-w-2xl mx-auto font-normal leading-relaxed"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Every journey deserves the perfect vehicle. Explore our curated collections designed for every lifestyle.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {categories.map((category, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`group px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${
                  activeTab === idx
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/50'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
                }`}
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                <span className="text-xl">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* Dynamic Content Display */}
          <div className="relative">
            {categories.map((category, idx) => (
              <div
                key={idx}
                className={`transition-all duration-500 ${
                  activeTab === idx ? 'opacity-100 block' : 'opacity-0 hidden'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Image Side */}
                  <div className="relative rounded-3xl overflow-hidden h-[400px] group">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
                    
                    {/* Floating Badge */}
                    <div className="absolute top-6 right-6 bg-red-600 text-white px-4 py-2 rounded-full text-xs font-bold">
                      NEW
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="space-y-6">
                    <h3 
                      className="text-4xl font-normal text-gray-900"
                      style={{ fontFamily: 'Marcellus, serif' }}
                    >
                      {category.title}
                    </h3>
                    <p 
                      className="text-gray-700 text-sm leading-relaxed font-normal"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {category.description}
                    </p>

                    {/* Highlight Price */}
                    <div className="flex items-baseline gap-2">
                      <span 
                        className="text-2xl font-semibold text-red-600"
                        style={{ fontFamily: 'Marcellus, serif' }}
                      >
                        {category.highlight}
                      </span>
                      <span 
                        className="text-gray-600 text-sm"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      >
                        Starting price
                      </span>
                    </div>

                    {/* Feature Icons */}
                    <div className="flex gap-6 pt-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-red-600/10 rounded-full flex items-center justify-center">
                          <Shield className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <p 
                            className="text-gray-900 text-xs font-semibold"
                            style={{ fontFamily: 'Nunito, sans-serif' }}
                          >
                            Warranty
                          </p>
                          <p 
                            className="text-gray-600 text-xs"
                            style={{ fontFamily: 'Nunito, sans-serif' }}
                          >
                            5 Years
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-red-600/10 rounded-full flex items-center justify-center">
                          <Award className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <p 
                            className="text-gray-900 text-xs font-semibold"
                            style={{ fontFamily: 'Nunito, sans-serif' }}
                          >
                            Certified
                          </p>
                          <p 
                            className="text-gray-600 text-xs"
                            style={{ fontFamily: 'Nunito, sans-serif' }}
                          >
                            Premium
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button 
                      className="group bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-red-600/50"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      View Collection
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Stats Bar */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-gray-200 pt-8">
            <div className="text-center">
              <div 
                className="text-3xl font-semibold text-gray-900 mb-2"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                200+
              </div>
              <div 
                className="text-gray-600 text-sm"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Vehicles In Stock
              </div>
            </div>
            <div className="text-center">
              <div 
                className="text-3xl font-semibold text-gray-900 mb-2"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                24/7
              </div>
              <div 
                className="text-gray-600 text-sm"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Customer Support
              </div>
            </div>
            <div className="text-center">
              <div 
                className="text-3xl font-semibold text-gray-900 mb-2"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                100%
              </div>
              <div 
                className="text-gray-600 text-sm"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Satisfaction Guarantee
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AttentionGrabberSection;