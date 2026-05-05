import { PlayCircleIcon } from "lucide-react";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const title = movie.title || movie.name;
  const date = movie.release_date || movie.first_air_date;
  const rating = movie.vote_average?.toFixed(1);

  return (
    <div className="bg-slate-900 w-[140px] max-md:w-[125px]  h-[200px] rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 relative overflow-hidden">

      <img
        src={IMAGE_BASE + movie.poster_path}
        alt={title}
        className="w-full h-full object-cover"
      />

      <div className="p-4 absolute bg-gradient-to-t from-black/100 to-transparent inset-0 transition flex flex-col justify-end">
        <h2 className="font-bold text-md line-clamp-1">
          {title}
        </h2>

        <div className="flex justify-between absolute top-1 right-1 bg-gray-950/70 text-xs px-2 py-1 rounded-full text-gray-100 mt-1">
          <span>⭐ {rating}</span>
        </div>

        <div className="flex justify-between absolute top-[40%] w-10 h-10 left-[31.5%] bg-red-600/50  items-center text-xs px-2 py-1 rounded-full text-gray-100 mt-1">
          <button><PlayCircleIcon/></button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;