import React, { useRef } from "react";
import { FaPlay, FaInfoCircle, FaChevronLeft, FaChevronRight } from "react-icons/fa";



const SliderCards = ({shows}) => {
  const carouselRef = useRef(null);

  const scrollTrending = (direction) => {
    if (carouselRef.current) {
      const scrollAmount = direction === 1 ? 300 : -300;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="relative px-4 mt-12">
      {/* Header */}

      {/* Scroll Buttons */}
      <button
        className="hidden group-hover:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 text-white p-3 rounded-full hover:bg-black transition"
        onClick={() => scrollTrending(-1)}
      >
        <FaChevronLeft />
      </button>
      <button
        className="hidden group-hover:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/70 text-white p-3 rounded-full hover:bg-black transition"
        onClick={() => scrollTrending(1)}
      >
        <FaChevronRight />
      </button>

      {/* Card Carousel */}
      <div
        ref={carouselRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth group"
      >
        {shows.map((show, index) => (
          <div
            key={index}
            className="relative w-[160px] sm:w-[200px] md:w-[220px] lg:w-[250px] aspect-[2/3] bg-gray-900 rounded-lg overflow-hidden flex-shrink-0 hover:scale-105 hover:shadow-2xl transition-transform duration-300"
          >
            <img
              src={show.img}
              alt={show.title}
              className="w-full h-full object-cover"
            />
            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 p-4 space-y-2">
                <h3 className="text-lg font-bold text-white">{show.title}</h3>
                <p className="text-sm text-gray-300">{show.genre}</p>
                <div className="flex gap-2 mt-3">
                  <button className="flex items-center gap-2 bg-white text-black px-3 py-1 rounded hover:bg-gray-200 transition">
                    <FaPlay /> Play
                  </button>
                  <button className="flex items-center gap-2 bg-gray-800/70 text-white px-3 py-1 rounded hover:bg-gray-700 transition">
                    <FaInfoCircle /> Info
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SliderCards;
