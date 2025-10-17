import React from 'react';

const features = [
  "Certified Pre-Owned Vehicles",
  "Transparent Pricing Policy",
  "Premium After-Sales Service",
  "Flexible Financing Options",
  "Expert Consultation Team",
  "Comprehensive Warranty Coverage"
];

const WhyChooseUs = () => (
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
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: Image */}
          <div className="relative w-full md:w-1/2 rounded-3xl overflow-hidden h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=900&q=80"
              alt="Luxury car showroom"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>

          {/* Right: Content */}
          <div className="w-full md:w-1/2">
            <h2 
              className="text-4xl font-normal mb-6 leading-tight"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-gray-900">Why </span>
              <span className="text-red-600">Sphiron Showroom</span>
              <br />
              <span className="text-gray-900">is Your Trusted Partner</span>
            </h2>
            <p 
              className="text-gray-700 text-sm mb-6 font-normal leading-relaxed"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              For over a decade, Sphiron Showroom has been Kathmandu&apos;s destination for premium automobiles. We combine international standards with local expertise, ensuring every client finds their perfect vehicle with complete peace of mind and unmatched service excellence.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {features.map((feature, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center text-sm font-semibold"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  <span className="text-red-600 mr-2">
                    <svg
                      width="18"
                      height="18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="10 8 16 12 10 16" />
                    </svg>
                  </span>
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default WhyChooseUs;