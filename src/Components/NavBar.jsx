import React, { useState, useEffect } from "react";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { FaBell } from "react-icons/fa";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Change navbar background on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 backdrop-blur-sm" : "bg-gradient-to-b from-black/70 to-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between p-4">
        
        {/* Logo + Links */}
        <div className="flex items-center gap-8">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg"
            alt="Netflix"
            className="h-6 cursor-pointer"
          />

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 text-[1rem]">
            {["Home", "TV Shows", "Movies", "New & Popular", "My List"].map((item) => (
              <a
                key={item}
                href="#"
                className="relative group text-white"
              >
                {item}
                <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>
        </div>

        {/* Right Side Icons */}
        <div className="flex items-center gap-4">
          {/* Search */}
          {searchOpen ? (
            <input
              type="text"
              placeholder="Search..."
              autoFocus
              onBlur={() => setSearchOpen(false)}
              className="px-3 py-1 rounded bg-white text-black text-sm focus:outline-none"
            />
          ) : (
            <FiSearch
              size={25}
              className="cursor-pointer text-white hover:text-gray-300"
              onClick={() => setSearchOpen(true)}
            />
          )}

          {/* Notifications */}
          <FaBell className="cursor-pointer text-white hover:text-gray-300" size={18} />

          {/* Profile */}
          <div className="relative group">
            <img
              src="https://via.placeholder.com/32"
              className="rounded cursor-pointer"
              alt="User"
            />
            <div className="absolute right-0 mt-2 w-40 bg-white rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
              <a href="#" className="block px-4 py-2 hover:bg-gray-200">Profile</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-200">Settings</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-200">Logout</a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black/90 px-4 py-3 space-y-2">
          {["Home", "TV Shows", "Movies", "New & Popular", "My List"].map((item) => (
            <a
              key={item}
              href="#"
              className="block py-1 border-b border-gray-700 hover:text-red-500"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default NavBar;
