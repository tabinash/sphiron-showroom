import React from 'react';
import { User, Youtube, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600&display=swap"
        rel="stylesheet"
      />

      <footer className="w-full bg-black text-white py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-black/80 to-black/20" />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Column 1 - Logo & Description */}
            <div className="lg:col-span-1 space-y-6">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-full flex items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 40 40" fill="white">
                      <path d="M5 20 L10 15 L10 18 L15 18 L15 12 L20 12 L20 10 L25 10 L25 12 L30 12 L30 18 L35 18 L35 15 L40 20 L35 22 L30 22 L30 28 L25 30 L20 30 L15 28 L10 22 L5 22 Z" />
                      <ellipse cx="15" cy="26" rx="3" ry="2" />
                      <ellipse cx="30" cy="26" rx="3" ry="2" />
                    </svg>
                  </div>
                </div>
                <h2 
                  className="text-2xl font-normal text-white"
                  style={{ fontFamily: 'Marcellus, serif' }}
                >
                  Sphiron
                </h2>
              </div>

              <p 
                className="text-gray-300 text-sm font-light leading-relaxed"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Kathmandu&apos;s premier destination for luxury automobiles. Delivering excellence in automotive retail since 2010.
              </p>

              {/* Social Media Icons */}
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Profile"
                >
                  <User className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 text-white fill-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2 - Quick Links */}
            <div className="space-y-6">
              <h3 
                className="text-xl font-semibold text-white"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                Explore
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-red-500 hover:text-red-400 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Inventory
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Testimonials
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 3 - Services */}
            <div className="space-y-6">
              <h3 
                className="text-xl font-semibold text-white"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                Services
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    New Vehicle Sales
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Certified Pre-Owned
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Vehicle Financing
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Trade-In Program
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    After-Sales Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white hover:text-red-500 transition-colors text-sm font-normal inline-block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Extended Warranty
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4 - Contact Info */}
            <div className="space-y-6">
              <h3 
                className="text-xl font-semibold text-white"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                Get In Touch
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span 
                    className="text-white text-sm font-light leading-relaxed"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Kathmandu Valley, Bagmati Province, Nepal 44600
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <a
                    href="tel:+9771234567890"
                    className="text-white hover:text-red-500 transition-colors text-sm font-light"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    +977 98XX XXX XXX
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <a
                    href="mailto:info@sphiron.com"
                    className="text-white hover:text-red-500 transition-colors text-sm font-light"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    info@sphiron.com
                  </a>
                </li>
              </ul>

              {/* Legal Links */}
              <div className="pt-4">
                <div className="space-y-2">
                  <a
                    href="#"
                    className="text-gray-400 hover:text-red-500 transition-colors text-xs font-light block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-red-500 transition-colors text-xs font-light block"
                    style={{ fontFamily: 'Nunito, sans-serif' }}
                  >
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="mt-12 pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p 
                className="text-gray-300 text-sm font-light text-center md:text-left"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                © 2024 <span className="text-red-500 font-normal">Sphiron Showroom</span>. Driving Excellence Since 2010.
              </p>
              <p 
                className="text-gray-400 text-xs font-light text-center md:text-right"
                style={{ fontFamily: 'Nunito, sans-serif' }}
              >
                Authorized Dealer • <span className="text-red-500 font-normal">Premium Brand Partners</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;