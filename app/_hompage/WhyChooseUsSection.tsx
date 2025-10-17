import React from 'react';

const galleryImages = [
  "https://images.unsplash.com/photo-1517949908114-720226b864c1?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1616401788028-9c84f8b92db1?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1605559424843-9e4c0f6a3c87?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1502872364588-894d7d2c9e04?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=500&q=80",
  "https://images.unsplash.com/photo-1517949908114-720226b864c1?auto=format&fit=crop&w=500&q=80",
];

const GallerySection = () => (
  <>
    {/* Import Google Fonts */}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link 
      href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
      rel="stylesheet" 
    />

    <section className="py-20 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl font-normal mb-6"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            <span className="text-gray-900">Our </span>
            <span className="text-red-600">Gallery</span>
          </h2>
          <p 
            className="text-gray-700 text-sm max-w-3xl mx-auto font-normal leading-relaxed"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            At Sphiron Showroom, we believe in making your car-buying journey simple, transparent, and enjoyable. Explore our collection of premium vehicles.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4  gap-8 justify-items-center">
          {galleryImages.map((img, idx) => (
            <div
              key={idx}
              className="w-full aspect-square rounded-3xl overflow-hidden shadow-md bg-gray-100 group cursor-pointer"
            >
              <img
                src={img}
                alt={`Gallery car ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default GallerySection;