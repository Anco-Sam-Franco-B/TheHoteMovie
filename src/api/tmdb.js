import axios from "axios";

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    accept: "application/json",
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiYzdhOTIzMjU0ZWJkYzk4ZTMzODYxMWJiMmQ3ODBlMyIsIm5iZiI6MTczNTA5MzEzMy4wMjksInN1YiI6IjY3NmI2YjhkODU5NDYzMzk2M2E5ZjJhMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.UUGecYSHa-xd8DR2YRaRS1dRY2xEFBUBqrawKWoXB0g`, // 🔴 move to env in production
  },
});

export default tmdbApi;