import React, { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import logo from "../assets/logo.png";

const Header = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <header className="bg-white shadow-md w-full fixed top-0 left-0 z-50">

      {/* Navbar */}
      <div className="flex justify-between items-center px-5 py-4">

        {/* Logo */}
        <img
          src={logo}
          alt="logo"
          className="h-12 w-12 rounded-full object-cover " data-aos="fade-up-right"
        />

        {/* Desktop Menu */}
        <nav className="hidden md:block">
          <ul className="flex gap-8 font-bold text-black">
            <li><a href="/">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#project">Projects</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setToggleMenu(!toggleMenu)}
          className="md:hidden z-50"
        >
          {toggleMenu ? (
            <HiOutlineX className="w-8 h-8 text-black" />
          ) : (
            <HiOutlineMenu className="w-8 h-8 text-black" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-white shadow-lg transition-all duration-300 ${
          toggleMenu ? "block" : "hidden"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-8 font-bold text-black">

          <li onClick={() => setToggleMenu(false)}>
            <a href="/">Home</a>
          </li>

          <li onClick={() => setToggleMenu(false)}>
            <a href="#about">About</a>
          </li>

          <li onClick={() => setToggleMenu(false)}>
            <a href="#project">Projects</a>
          </li>

          <li onClick={() => setToggleMenu(false)}>
            <a href="#skills">Skills</a>
          </li>

          <li onClick={() => setToggleMenu(false)}>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;