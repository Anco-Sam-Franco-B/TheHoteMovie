import { create } from "zustand";
import tmdbApi from "../api/tmdb";

export const useMovieStore = create((set, get) => ({
  movies: [],
  tvs: [],
  all: [],
  nowPlaying: [],
  movie: null,
  trailer: null,
  cast: [],
  similar: [],
  recommendations: [],
  loading: false,
  error: null,
  language: "en-US",
  hasMore: true,
  page: 1,
  

  setLanguage: (lang) => set({ language: lang }),

  fetchTrendingMovies: async (timeWindow = "day") => {
    set({ loading: true, error: null });

    try {
      const { language } = get();

      const res = await tmdbApi.get(
        `/trending/movie/${timeWindow}`,
        {
          params: { language },
        }
      );

      set({
        movies: res.data.results,
        loading: false,
      });

    } catch (err) {
      set({
        loading: false,
        error: err.message,
      });
    }
  },
  handleSearch: async (query) => {
  const res = await tmdbApi.get("/search/movie", {
    params: {
      query,
      language: "en-US",
    },
  });
},

fetchTrendingTV: async (timeWindow = "day") => {
    set({ loading: true, error: null });

    try {
      const { language } = get();

      const res = await tmdbApi.get(
        `/trending/tv/${timeWindow}`,
        {
          params: { language },
        }
      );

      set({
        tvs: res.data.results,
        loading: false,
      });

    } catch (err) {
      set({
        loading: false,
        error: err.message,
      });
    }
  },

  fetchTrendingALL: async (timeWindow = "day") => {
    set({ loading: true, error: null });

    try {
      const { language } = get();

      const res = await tmdbApi.get(
        `/trending/all/${timeWindow}`,
        {
          params: { language },
        }
      );

      set({
        all: res.data.results,
        loading: false,
      });

    } catch (err) {
      set({
        loading: false,
        error: err.message,
      });
    }
  },

  fetchTrendingNowPlaying: async () => {
    set({ loading: true, error: null });

    try {
      const { language, page } = get();

      const res = await tmdbApi.get(
        `/movie/now_playing?language=${language}&page=${page}`,
        {
          params: { language, page },
        }
      );

        const newMovies = res.data.results;
        const allMovies = [...get().nowPlaying, ...newMovies];
      set({
        nowPlaying: allMovies,
        loading: false,
        hasMore: page < res.data.total_pages,
        page: page + 1,
      });

    } catch (err) {
      set({
        loading: false,
        error: err.message,
      });
    }
  },

  fetchMovieDetails: async (id) => {
    set({ loading: true });

    try {
      const [details, videos, credits, similar, recommendations] = await Promise.all([
        tmdbApi.get(`/movie/${id}`),
        tmdbApi.get(`/movie/${id}/videos`),
        tmdbApi.get(`/movie/${id}/credits`),
        tmdbApi.get(`/movie/${id}/similar`),
        tmdbApi.get(`/movie/${id}/recommendations?language=en-US&page=1`),
      ]);

      const trailer = videos.data.results.find(
        (v) => v.site === "YouTube" && v.type === "Trailer"
      );

      set({
        movie: details.data,
        trailer: trailer?.key || null,
        cast: credits.data.cast.slice(0, 10),
        similar: similar.data.results,
        recommendations: recommendations.data.results,
        loading: false,
      });

    } catch (err) {
      console.error(err);
      set({ loading: false });
    }
  },

}));