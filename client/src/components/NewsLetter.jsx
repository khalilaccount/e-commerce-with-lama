import React from "react";

const NewsLetter = () => {
  return (
    <div className="bg-gradient-to-r from-gray-100 to-white py-12 px-6 shadow-xl max-w-7xl mx-auto my-10">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">
        Stay Updated with Our Newsletter
      </h1>
      <p className="text-gray-800 text-center mb-8 max-w-md mx-auto">
        Subscribe to our newsletter to receive the latest news.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
        <input
          type="email"
          placeholder="Enter your email address"
          className="px-4 py-3 rounded-lg border border-gray-300 shadow-sm focus:ring-2 focus:ring-gray-400 focus:outline-none w-full sm:w-auto flex-grow"
        />
        <button className="bg-gray-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors shadow-md whitespace-nowrap cursor-pointer">
          Subscribe Now
        </button>
      </div>
      <p className="text-blue-100 text-xs text-center mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  );
};

export default NewsLetter;
