import { useEffect } from "react";
import { useMovieStore } from "../store/useMovieStore";
import MovieSlider from "../components/MovieSlider";
import Hero from "../components/Hero";

function Home() {
  const {
    movies,
    loading,
    error,
    fetchTrendingMovies,
    language,
    tvs,
    fetchTrendingTV,
    fetchTrendingALL,
    all
  } = useMovieStore();

  useEffect(() => {
    fetchTrendingMovies("day");
    fetchTrendingTV("day");
    fetchTrendingALL("day");
  }, [language]);

  return (
    <div>


      {/* CONTENT */}
      <main className="max-w-7xl mx-auto pt-10">

        {loading && (
          <p className="text-center text-gray-400">
            Loading movies...
          </p>
        )}

        {error && (
          <p className="text-center text-red-500">
            {error}
          </p>
        )}

        <Hero movies={movies}/>
        <MovieSlider
          movies={all}
          title="🔥 Trending Now" 
        />
        <MovieSlider
          movies={movies}
          title="🔥 Trending Movies" 
        />
        {/* GRID */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div> */}
        <MovieSlider
          movies={tvs}
          title="🔥 Trending TV" 
        />
      </main>
    </div>
  );
}

export default Home;