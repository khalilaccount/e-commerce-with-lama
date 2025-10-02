import React from "react";
import arrow_icon from "../assets/Admin_Assets/arrow_icon.svg";
import store from "../assets/Frontend_Assets/store-facade.jpg";

const Hero = () => {
  return (
    <div
      className="hero relative w-full h-[80vh] flex items-center mt-16 justify-center text-white"
      style={{
        backgroundImage: `url(${store})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark overlay to control opacity */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero content */}
      <div className="relative z-10 text-center ">
        <div>
          <h1 className="text-4xl md:text-6xl sm:text-5xl leading-normal font-medium mb-7  ">
            Your Everyday Shop for <br /> Everything New
          </h1>

          <div className="flex items-center gap-2 justify-center cursor-pointer hero-btn ">
            <span className="font-medium">Latest Collection</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-chevron-down-icon lucide-chevron-down"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
