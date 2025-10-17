import React from 'react';

const steps = [
  {
    number: "01.",
    title: "Initial Consultation",
    image: "https://images.unsplash.com/photo-1556742393-d75f468bfcb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "02.",
    title: "Vehicle Selection",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "03.",
    title: "Financing Options",
    image: "https://images.unsplash.com/photo-1554224311-beee8c201c74?auto=format&fit=crop&w=800&q=80"
  },
  {
    number: "04.",
    title: "Delivery & Support",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80"
  },
];

const BuyingProcessSection = () => (
  <>
    {/* Import Google Fonts */}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link 
      href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
      rel="stylesheet" 
    />

    <section className="py-20 bg-white relative overflow-hidden px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl font-normal mb-6"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            <span className="text-gray-900">Our Hassle-Free </span>
            <span className="text-red-600">Car Buying Process</span>
          </h2>
          <p 
            className="text-gray-700 text-sm max-w-3xl mx-auto font-normal leading-relaxed"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            At Sphiron Showroom, we believe in making your car-buying journey simple, transparent, and enjoyable. Our step-by-step process ensures you find the perfect vehicle with ease and confidence.
          </p>
        </div>

        {/* Steps Grid with Background Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="relative overflow-hidden rounded-3xl h-[300px] group cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${step.image})` }}
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div 
                  className="text-4xl font-semibold text-red-500 mb-2"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  {step.number}
                </div>
                <h3 
                  className="text-white text-xl font-semibold"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {step.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default BuyingProcessSection;