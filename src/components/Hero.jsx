import { useEffect, useState } from "react";
import { useMovieStore } from "../store/useMovieStore";
import { PlayCircleIcon } from "lucide-react";

export default function Hero(props) {

  const [index, setIndex] = useState(0);

  const movie = props.movies?.[index];

  // 🔥 AUTO SLIDER LOGIC
  useEffect(() => {
    if (!props.movies?.length) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % props.movies.length);
    }, 4000); // change every 4s

    return () => clearInterval(interval);
  }, [props.movies]);

  if (!movie) return null;

  return (
    <div className="relative h-[80vh] overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />

      {/* CONTENT */}
      <div className="relative z-10 h-full flex items-end p-10 -mt-[150px]">

        <div className="max-w-xl space-y-4">

          <h1 className="text-4xl font-bold text-white transition-all duration-500">
            {movie.title || movie.name}
          </h1>

          <p className="text-gray-300 mt-3 line-clamp-3">
            {movie.overview}
          </p>

          <div className="mt-5 flex gap-4">
            <button className="bg-red-600 flex items-center gap-2 text-white px-5 py-2 rounded hover:scale-105 transition">
             <PlayCircleIcon /> Play
            </button>

            <button className="bg-gray-700 text-white px-5 py-2 rounded hover:scale-105 transition">
              More Info
            </button>
          </div>

        </div>
    
      </div>

      {/* 🎞️ POSTER STRIP (NETFLIX STYLE) */}
      <div className="absolute bottom-6 right-6 flex  gap-3 overflow-hidden max-w-[60%]">

        {props.movies?.slice(0, 8).map((m, i) => (
          <img
            key={m.id}
            src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
            onClick={() => setIndex(i)}
            className={`w-10 h-12 object-cover rounded-md cursor-pointer transition transform hover:scale-110 ${
              i === index ? "ring-2 ring-red-500 scale-95" : "opacity-70"
            }`}
            alt=""
          />
        ))}

      </div>

    </div>
  );
}