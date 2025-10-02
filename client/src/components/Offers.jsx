import React from "react";
import offer_img from "../assets/Frontend_Assets/removebg.png";

const Offers = () => {
  return (
    <div className="max-w-7xl mx-auto p-12  mt-8 bg-gray-50 rounded-lg">
      {" "}
      {/* Light gray background */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        {" "}
        {/* Flex container */}
        {/* Left content */}
        <div className="offer-left flex-1 ml-10">
          <h1 className="tracking-wide text-6xl font-bold text-gray-800">
            Exclusive
          </h1>
          <h1 className="tracking-wide text-6xl font-bold text-gray-800 mt-1.5 mb-1.5">
            Offers For You
          </h1>
          <p className="text-gray-600 mt-2">Only One Best Sellers Products</p>
          <button className="offers-btn mt-4 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors">
            CHECK NOW
          </button>
        </div>
        {/* Right image */}
        <div className="offers-right flex-1">
          <img
            src={offer_img}
            alt="Special offers"
            className="w-96 max-w-full h-auto "
          />
        </div>
      </div>
    </div>
  );
};

export default Offers;
