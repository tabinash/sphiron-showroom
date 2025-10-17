"use client"
import React from 'react';
import { Play, Star, Clock, Eye } from 'lucide-react';

const reviews = [
  {
    img: "https://images.unsplash.com/photo-1617531653520-bd466656c569?auto=format&fit=crop&w=800&q=80",
    title: "BMW X5 M Sport",
    subtitle: "Luxury Meets Performance",
    category: "Luxury SUV",
    rating: 4.9,
    views: "12K",
    duration: "8:45",
    featured: true,
  },
  {
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=500&q=80",
    title: "Subaru Outback",
    subtitle: "The Adventurer's Choice",
    category: "Crossover",
    rating: 4.7,
    views: "8.2K",
    duration: "6:30",
  },
  {
    img: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=500&q=80",
    title: "Mercedes E-Class",
    subtitle: "Refined Elegance",
    category: "Luxury Sedan",
    rating: 4.8,
    views: "9.5K",
    duration: "7:15",
  },
  {
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=500&q=80",
    title: "Audi Q7",
    subtitle: "Innovation Redefined",
    category: "Premium SUV",
    rating: 4.6,
    views: "7.8K",
    duration: "5:50",
  },
];

const CarReviewSection = () => {
  const hoveredIndex = null;

  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      <section className="py-20 bg-gradient-to-b from-white to-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header with Stats */}
          <div className="flex flex-col md:flex-row justify-between items-center md:items-center mb-16 gap-6">
            <div>
              
              <h2 
                className="text-4xl font-normal mb-3"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                <span className="text-gray-900">Expert </span>
                <span className="text-red-600">Car Reviews</span>
              </h2>
              <p 
                className="text-gray-700 text-sm max-w-2xl font-normal leading-relaxed"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Watch in-depth reviews from our automotive experts and make informed decisions.
              </p>
            </div>
            
            {/* View All Button */}
            <button 
              className="bg-white border-2 border-red-600 text-red-600 font-semibold text-sm px-6 py-3 rounded-full hover:bg-red-600 hover:text-white transition-all duration-300 whitespace-nowrap"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              View All Reviews
            </button>
          </div>

          {/* Review Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Featured Main Review - Takes 2 columns */}
            <div 
              className="lg:col-span-2 relative rounded-3xl overflow-hidden h-[450px] group cursor-pointer"
            
            >
              <img
                src={reviews[0].img}
                alt={reviews[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`bg-red-600 rounded-full w-20 h-20 flex items-center justify-center transition-all duration-300 ${
                  hoveredIndex === 0 ? 'scale-110 shadow-2xl shadow-red-600/50' : 'scale-100'
                }`}>
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </div>
              </div>

              {/* Top Badge */}
              <div className="absolute top-6 left-6 flex gap-2">
                <div className="bg-red-600 text-white px-3 py-1.5 rounded-full text-xs font-bold">
                  FEATURED
                </div>
                <div className="bg-black/40 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {reviews[0].duration}
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-white text-sm font-semibold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      {reviews[0].rating}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Eye className="w-4 h-4 text-white" />
                    <span className="text-white text-sm font-semibold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                      {reviews[0].views} views
                    </span>
                  </div>
                </div>
                <h3 
                  className="text-white text-2xl font-semibold mb-1"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {reviews[0].title}
                </h3>
                <p 
                  className="text-white/90 text-sm mb-2"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {reviews[0].subtitle}
                </p>
                <span 
                  className="text-red-400 text-xs font-semibold uppercase tracking-wider"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {reviews[0].category}
                </span>
              </div>
            </div>

            {/* Side Reviews Column */}
            <div className="flex flex-col gap-6">
              {reviews.slice(1).map((review, idx) => (
                <div 
                  key={idx}
                  className="relative rounded-3xl overflow-hidden h-[142px] group cursor-pointer"
                  
                >
                  <img
                    src={review.img}
                    alt={review.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                  
                  {/* Play Button */}
                  <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                    <div className={`bg-red-600 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 ${
                      hoveredIndex === idx + 1 ? 'scale-110 shadow-lg shadow-red-600/50' : 'scale-100'
                    }`}>
                      <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {review.duration}
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-4 flex flex-col justify-end">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-xs font-semibold" style={{ fontFamily: 'Nunito, sans-serif' }}>
                          {review.rating}
                        </span>
                      </div>
                      <span 
                        className="text-white/70 text-xs"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      >
                        {review.views} views
                      </span>
                    </div>
                    <h4 
                      className="text-white text-base font-semibold mb-0.5"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {review.title}
                    </h4>
                    <p 
                      className="text-white/80 text-xs"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {review.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CarReviewSection;