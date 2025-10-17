import React from 'react';

const blogs = [
  {
    img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80",
    date: "18 Sep 2024",
    time: "6 mins",
    comments: 38,
    title: "Car Reviews & Comparisons",
    desc: "Dive deep into expert reviews and side-by-side comparisons of the latest models on the market.",
    link: "#",
  },
  {
    img: "https://images.unsplash.com/photo-1563729784477-6a927f50f98d?auto=format&fit=crop&w=800&q=80",
    date: "21 Sep 2024",
    time: "5 mins",
    comments: 24,
    title: "Top Sedans of 2024",
    desc: "Discover this year's best sedans offering comfort, performance, and cutting-edge technology.",
    link: "#",
  },
  {
    img: "https://images.unsplash.com/photo-1581349482196-76f04618e0b0?auto=format&fit=crop&w=800&q=80",
    date: "25 Sep 2024",
    time: "7 mins",
    comments: 42,
    title: "Luxury Cars That Define Style",
    desc: "Explore the latest luxury cars that redefine comfort and innovation in the automotive world.",
    link: "#",
  },
];

const BlogSection = () => (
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
            <span className="text-gray-900">Your Source for </span>
            <span className="text-red-600">Automotive Insights</span>
          </h2>
          <p 
            className="text-gray-700 text-sm max-w-3xl mx-auto font-normal leading-relaxed"
            style={{ fontFamily: 'Nunito, sans-serif' }}
          >
            Welcome to our blog, where we provide the latest news, tips, and insights from the world of automobiles. Whether you&apos;re a seasoned car enthusiast or just starting your car-buying journey, our blog covers a wide range of topics to keep you informed and engaged.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, idx) => (
            <div 
              key={idx} 
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-200 flex flex-col group cursor-pointer hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative overflow-hidden h-[220px]">
                <img
                  src={blog.img}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div 
                  className="flex items-center text-gray-600 text-xs mb-3 gap-3 flex-wrap"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    <span>{blog.date}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>{blog.time}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                    </svg>
                    <span>{blog.comments}</span>
                  </span>
                </div>
                <h3 
                  className="text-xl font-semibold mb-2 text-gray-900"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {blog.title}
                </h3>
                <p 
                  className="text-gray-700 text-sm mb-6 font-normal leading-relaxed"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  {blog.desc}
                </p>
                <a 
                  href={blog.link} 
                  className="mt-auto text-red-600 font-semibold text-sm flex items-center gap-2 hover:gap-3 transition-all duration-300"
                  style={{ fontFamily: 'Nunito, sans-serif' }}
                >
                  Continue Reading
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                    <polyline points="12 5 19 12 12 19"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default BlogSection;