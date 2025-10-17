import React from 'react';
import { Award, Shield, Clock } from 'lucide-react';

const PremiumQuoteSection = () => {
  return (
    <>
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossOrigin="anonymous"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />

      <section className="relative w-full h-[500px] overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80&auto=format&fit=crop"
            alt="Luxury car interior"
            className="w-full h-full object-cover"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black" />
        </div>

        {/* Content */}
        <div className="relative h-full flex items-center">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 gap-8">
            {/* Left side - reserved for background subject */}
            <div></div>

            {/* Right side - Quote content */}
            <div className="flex flex-col justify-center pb-16">
              {/* Premium Quote */}
              <h1
                className="text-4xl font-normal leading-tight mb-4"
                style={{ fontFamily: "Marcellus, serif" }}
              >
                <span className="text-white">Where Passion Meets </span>
                <span className="text-red-500">Precision</span>
              </h1>

              {/* Descriptive Message */}
              <p
                className="text-white text-sm font-semibold leading-relaxed mb-6"
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                Driving is more than motion — it&apos;s an expression of who you are. 
                At Sphiron, every vehicle tells a story of craftsmanship, power, and elegance. 
                We don&apos;t just sell cars — we deliver dreams engineered to perfection.
              </p>

              {/* Value Props - Quick bullets */}
              <div className="mb-8 space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Handpicked collection of premium automobiles
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    White-glove service from consultation to delivery
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                  <p className="text-white/90 text-xs font-medium" style={{ fontFamily: "Nunito, sans-serif" }}>
                    Lifetime relationship beyond the purchase
                  </p>
                </div>
              </div>

              {/* Trust Icons */}
              <div className="flex gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Award className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Certified
                    </p>
                    <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Authorized Dealer
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Protected
                    </p>
                    <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Full Warranty
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 bg-red-500/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Trusted
                    </p>
                    <p className="text-white/60 text-xs" style={{ fontFamily: "Nunito, sans-serif" }}>
                      Since 2010
                    </p>
                  </div>
                </div>
              </div>

              {/* Closing Quote */}
              <p
                className="text-white/80 text-sm italic border-l-2 border-red-500 pl-4"
                style={{ fontFamily: "Marcellus, serif" }}
              >
                &apos;The road is calling. Your legacy awaits.&apos;
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PremiumQuoteSection;