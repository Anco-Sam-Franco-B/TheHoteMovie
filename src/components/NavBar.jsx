import { useState } from "react";
import { Link } from "react-router";
import LanguageSelect from "./LanguageSelect";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-b from-black/90 to-transparent backdrop-blur-md text-white">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">

        {/* LOGO */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-red-600">
            MOVIEFLIX
          </span>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">

          <Link className="hover:text-gray-300 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-gray-300 transition" to="/movies">
            Movies
          </Link>

          <Link className="hover:text-gray-300 transition" to="/tv">
            TV Shows
          </Link>

          <Link className="hover:text-gray-300 transition" to="/trending">
            New & Popular
          </Link>
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          
      {/* FILTERS */}
      <div className="flex justify-center">
        <LanguageSelect />
      </div>

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search..."
            className="hidden md:block bg-black/40 border border-gray-700 px-3 py-1 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          {/* NOTIFICATIONS */}
          <button className="hidden md:block text-xl">🔔</button>

          {/* PROFILE */}
          <div className="hidden md:flex items-center gap-2 cursor-pointer">
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-8 h-8 rounded-full border border-gray-600"
            />
            <span className="text-sm">▼</span>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl"
          >
            ☰
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-black/95 border-t border-gray-800 px-4 py-4 space-y-4">

          <Link className="hover:text-gray-300 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-gray-300 transition" to="/movies">
            Movies
          </Link>

          <Link className="hover:text-gray-300 transition" to="/tv">
            TV Shows
          </Link>

          <Link className="hover:text-gray-300 transition" to="/trending">
            New & Popular
          </Link>

          <input
            type="text"
            placeholder="Search movies..."
            className="w-full bg-black border border-gray-700 px-3 py-2 rounded-md"
          />
        </div>
      )}
    </header>
  );
}