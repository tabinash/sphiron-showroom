"use client";

import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <>
      {/* Import Google Fonts */}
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

      <header className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <svg
              width="140"
              height="50"
              viewBox="0 0 140 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <text
                x="0"
                y="28"
                fontFamily="Marcellus, serif"
                fontSize="24"
                fill="#DC2626"
                fontWeight="bold"
              >
                SPHIRON
              </text>
              <text
                x="2"
                y="42"
                fontFamily="Nunito, sans-serif"
                fontSize="9"
                fill="#6B7280"
                letterSpacing="1"
              >
                LUXURY AUTOMOBILES
              </text>
              <path
                d="M12 20 Q70 5 128 20"
                stroke="#DC2626"
                strokeWidth="2"
                fill="none"
                opacity="0.3"
              />
            </svg>
          </Link>

          {/* Navigation */}
          <nav
            className="flex items-center gap-8"
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            <Link
              href="/"
              className="text-red-600 font-semibold text-sm"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-900 font-medium text-sm hover:text-red-600 transition-colors duration-300"
            >
              About Us
            </Link>
            <Link
              href="/blog"
              className="text-gray-900 font-medium text-sm hover:text-red-600 transition-colors duration-300"
            >
              Blog
            </Link>
            <Link
              href="/services"
              className="text-gray-900 font-medium text-sm hover:text-red-600 transition-colors duration-300"
            >
              Services
            </Link>
            <Link
              href="/pages"
              className="text-gray-900 font-medium text-sm hover:text-red-600 transition-colors duration-300"
            >
              Pages
            </Link>
          </nav>

          {/* Search Box */}
          <button
            className="flex items-center bg-red-50 hover:bg-red-100 rounded-full px-6 py-3 transition-colors duration-300 group"
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            <span className="text-gray-900 font-medium text-sm mr-2">
              Search
            </span>
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              viewBox="0 0 24 24"
              className="group-hover:stroke-red-600 transition-colors duration-300"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
