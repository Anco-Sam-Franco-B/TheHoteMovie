import React from 'react'
import Home from './pages/Home'
import { Route, Routes } from 'react-router'
import Navbar from './components/NavBar'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'

function App() {
  return (
    <div className="bg-gradient-to-b from-black to-gray-900 text-xs min-h-screen text-white">
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movie/details/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  )
}

export default App
