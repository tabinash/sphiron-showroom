"use client"
import React from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What documents do I need to bring when purchasing a car?",
    answer: "You'll need a valid ID (citizenship or passport), proof of address, and if financing, income verification documents. Our team will guide you through the complete documentation process."
  },
  {
    question: "Can I trade in my old car when buying a new one?",
    answer: "Yes! We offer competitive trade-in values. Our experts will evaluate your vehicle and provide a fair market price that can be applied directly to your new purchase."
  },
  {
    question: "What are the different types of cars available?",
    answer: "We offer luxury sedans, performance SUVs, electric vehicles, sports cars, and family crossovers from premium brands like BMW, Mercedes, Audi, and more."
  },
  {
    question: "How do I search for a specific car model?",
    answer: "Use our advanced search filters on the inventory page to narrow down by brand, model, year, price range, and features. Our sales team can also help you find your perfect match."
  },
  {
    question: "Can I schedule a test drive?",
    answer: "Absolutely! Schedule a test drive online or call us. We offer flexible timing including evenings and weekends to accommodate your schedule."
  },
 
];

const FAQSection = () => {
 const openIndex =null;


  return (
    <>
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Marcellus&family=Nunito:wght@300;400;500;600;700&display=swap" 
        rel="stylesheet" 
      />

      <section className="py-20 bg-gradient-to-b from-gray-50 to-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            
            <h2 
              className="text-4xl font-normal mb-6"
              style={{ fontFamily: 'Marcellus, serif' }}
            >
              <span className="text-gray-900">Frequently </span>
              <span className="text-red-600">Asked Questions</span>
            </h2>
            <p 
              className="text-gray-700 text-sm max-w-3xl mx-auto font-normal leading-relaxed"
              style={{ fontFamily: 'Nunito, sans-serif' }}
            >
              Find answers to common questions about our vehicles, services, and buying process. Can&apos;t find what you&apos;re looking for? Our team is here to help.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4 mb-12">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`border-2 rounded-3xl overflow-hidden transition-all duration-300 ${
                  openIndex === idx 
                    ? 'border-red-600 shadow-lg shadow-red-600/10 bg-white' 
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors duration-300"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                      openIndex === idx ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <span 
                        className="text-sm font-semibold"
                        style={{ fontFamily: 'Nunito, sans-serif' }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <span 
                      className={`text-sm font-semibold transition-colors duration-300 ${
                        openIndex === idx ? 'text-gray-900' : 'text-gray-800'
                      }`}
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown 
                    className={`w-5 h-5 flex-shrink-0 ml-3 transition-all duration-300 ${
                      openIndex === idx ? 'rotate-180 text-red-600' : 'rotate-0 text-gray-400'
                    }`}
                  />
                </button>
                
                {/* Answer */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === idx ? 'max-h-48' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 pl-[72px]">
                    <p 
                      className="text-gray-700 text-sm font-normal leading-relaxed"
                      style={{ fontFamily: 'Nunito, sans-serif' }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        
        </div>
      </section>
    </>
  );
};

export default FAQSection;