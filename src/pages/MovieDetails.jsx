import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useMovieStore } from "../store/useMovieStore";
import VideoPlayer from "../components/VideoPlayer";
import MovieCard from "../components/MovieCard";


export default function MovieDetails() {
  const { id } = useParams();
  const [openPlayer, setOpenPlayer] = useState(false);

  const {
    movie,
    trailer,
    cast,
    similar,
    recommendations,
    fetchMovieDetails,
  } = useMovieStore();

  useEffect(() => {
    fetchMovieDetails(id);
  }, [id]);

  if (!movie) return <p className="text-white p-10">Loading...</p>;

  return (
    <div className="text-white w-full min-h-screen">

      {/* 🎬 HERO BACKDROP */}
      <div
        className="h-[70vh] bg-cover bg-center relative"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t -mt-24 from-black via-black/70 to-transparent" />
      </div>

      {/* 🎬 MOVIE INFO */}
      <div className="w-full -mt-60 relative px-8 max-md:px-2 py-8">

        <h1 className="text-4xl font-bold mb-4">
          {movie.title}
        </h1>

        <p className="text-gray-400 mb-2">
          ⭐ {movie.vote_average} • {movie.release_date}
        </p>

        <p className="max-w-3xl text-gray-300">
          {movie.overview}
        </p>

        <button
        onClick={() => setOpenPlayer(true)}
        className="bg-red-600 flex mt-5 items-center gap-2 text-white px-5 py-2 rounded"
        >
        ▶ Play
        </button>

        {/* 🎥 TRAILER */}
        {/* {trailer && (
          <>
                {openPlayer && trailer && (
                    <VideoPlayer
                        trailerKey={trailer}
                        onClose={() => setOpenPlayer(false)}
                    />
                    )}
          </>
        )} */}

        {/* 🎭 CAST */}
        <div className="mt-10 w-full">
          <h2 className="text-2xl mb-4">Top Cast</h2>

          <div className="flex gap-4 w-full overflow-x-auto">
            {cast.map((actor) => (
              <div key={actor.id} className="min-w-[70px]">
                <img
                  src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                  className="rounded-full w-[70px] h-[70px] object-cover"
                />
                <p className="text-xm mt-2 line-clamp-1">{actor.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 🎞️ SIMILAR MOVIES */}
        <div className="mt-10">
          <h2 className="text-2xl mb-4">Similar Movies</h2>

            <div className="gap-4 w-[54%] max-md:w-full grid grid-cols-2 sm:grid-cols-2 max-md:grid-cols-3 lg:grid-cols-8 xl:grid-cols-6  2xl:grid-cols-8">
                {similar.map((m) => (
                    <MovieCard key={m.id} movie={m} />
                ))}
            </div>
        </div>


        {/* 🎞️ RECOMMENDATIONS */}
        <div className="mt-10">
          <h2 className="text-2xl mb-4">Recommendations</h2>
            <div className="flex gap-4 flex-wrap">
                {recommendations.map((m) => (
                    <img
                        key={m.id}
                        src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
                        className="w-[120px] rounded-lg hover:scale-105 transition"
                    />
                ))}
            </div>
        </div>

      </div>
    </div>
  );
}