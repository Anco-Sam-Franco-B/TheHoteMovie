import React, { useEffect } from 'react'
import { useMovieStore } from '../store/useMovieStore';
import MovieCard from '../components/MovieCard';
import useInfiniteScroll from "../utils/useInfiniteScroll";
import { Link } from 'react-router';

function Movies() {
    const {
        nowPlaying,
        loading,
        error,
        fetchTrendingNowPlaying,
        launguage
    } = useMovieStore();

    const lastElementRef = useInfiniteScroll(fetchTrendingNowPlaying);

    useEffect(() => {
        fetchTrendingNowPlaying();
    }, [launguage]);

  return (
    <div>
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
        <div className="grid grid-cols-4 w-full overflow-hidden pt-20 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-8 p-4 gap-6">
            {nowPlaying.map((movie, index) => {
               const isLast = index === nowPlaying.length - 1;
                return (
                    <div ref={isLast ? lastElementRef : null} key={movie.id}>
                        <Link to={`/movie/details/${movie.id}`}>
                            <MovieCard movie={movie} />
                        </Link>
                    </div>
                );
            })}
        </div>
    </div>
  )
}

export default Movies
