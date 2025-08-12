import React from "react";
import { FaPlay, FaInfoCircle } from "react-icons/fa";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full">
      {/* Background Image */}
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/258d0f77-2241-4282-b613-8354a7675d1a/web/IN-en-20250721-TRIFECTA-perspective_cadc8408-df6e-4313-a05d-daa9dcac139f_medium.jpg"
        alt="Netflix Collage Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-[20%] left-6 md:left-16 max-w-xl text-white space-y-4 animate-slideUpFade">
        <h1 className="text-3xl md:text-2xl font-extrabold drop-shadow-lg">
          Stream the Best: From Thrillers to Heartwarmers
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-sm md:text-base">
          <span className="bg-gray-800 px-2 py-1 rounded">All Audiences</span>
          <span>2025</span>
          <span>Drama • Comedy • Thriller</span>
        </div>

        <p className="text-base md:text-lg text-gray-200 max-w-lg leading-relaxed">
          Your next favorite story is here — gripping dramas, laugh-out-loud
          comedies, mind-bending thrillers, and shows that’ll keep you hooked
          all night
        </p>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-2">
          <button className="flex items-center gap-2 bg-white text-black px-5 py-2 md:px-6 md:py-3 rounded font-bold hover:bg-gray-200 hover:scale-105 transition-transform shadow-lg">
            <FaPlay /> Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/70 text-white px-5 py-2 md:px-6 md:py-3 rounded font-bold hover:bg-gray-400/70 hover:scale-105 transition-transform backdrop-blur-sm shadow-lg">
            <FaInfoCircle /> More Info
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
