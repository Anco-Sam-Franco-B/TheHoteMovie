import { ArrowBigLeft, ArrowBigRight } from "lucide-react";
import { useRef } from "react";

export default function MovieSlider({ title, movies }) {
  const containerRef = useRef(null);

  const scroll = (direction) => {
    const container = containerRef.current;

    if (!container) return;

    const scrollAmount = 100;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full py-6">

      {/* TITLE */}
      <h2 className="text-md font-bold text-white mb-3 px-4">
        {title}
      </h2>

      {/* LEFT BUTTON */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black text-white px-3 py-2"
      >
        <ArrowBigLeft/>
      </button>

      {/* RIGHT BUTTON */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black text-white px-3 py-2"
      >
       <ArrowBigRight/>
      </button>

      {/* SCROLL CONTAINER */}
      <div
        ref={containerRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide py-4 px-4 scroll-smooth"
      >

        {movies?.map((movie) => (
          <div
            key={movie.id}
            className="min-w-[100px] md:min-w-[120px] relative group cursor-pointer transition-transform duration-300 hover:scale-110"
          >

            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-[180px] object-cover rounded-lg shadow-lg"
            />

            {/* HOVER OVERLAY */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-2 rounded-lg">
              <p className="text-sm font-semibold">
                {movie.title}
              </p>
              <p className="text-xs text-gray-300">
                ⭐ {movie.vote_average}
              </p>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}