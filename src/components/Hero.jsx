import React, { useEffect } from "react";
import mine from "../assets/mine.png";
import linkedin from "../assets/linkedin.png";
import git from "../assets/git.png";
import { FiDownload } from "react-icons/fi";

import "aos/dist/aos.css";
import AOS from "aos";

const Hero = () => {

  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);

  return (
    <section className="w-full  flex flex-col 
    md:flex-row items-center justify-center gap-12 px-6 py-15 pt-38">

      {/* Left Image */}
      <div data-aos="flip-right">
        <img
          src={mine}
          alt="profile" 
          className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover shadow-xl"
        />
      </div>

      {/* Right Content */}
      <div
        className="flex flex-col items-center md:items-start text-center md:text-left"
        data-aos="fade-left"
      >

        {/* Heading */}
        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
          Hi! I'm <br />
          <span className="text-blue-700">
            Kumuthapriya
          </span>
        </h1>

        {/* Role */}
        <p className="text-lg md:text-2xl text-blue-600 font-semibold mt-3">
          Java Full Stack Developer
        </p>

        {/* Social Links */}
        <div className="flex gap-6 mt-6">

          <a
            href="https://www.linkedin.com/in/kumuthapriya438/"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={linkedin}
              alt="linkedin"
              className="w-14 h-14 rounded-full hover:scale-110 transition duration-300"
            />
          </a>

          <a
            href="https://github.com/KUMUTHAPRIYA"
            target="_blank"
            rel="noreferrer"
          >
            <img
              src={git}
              alt="github"
              className="w-14 h-14 rounded-full hover:scale-110 transition duration-300"
            />
          </a>
        </div>

        {/* Resume Button */}
        <a href="/resume.pdf" download className="mt-8">
          <button
            className="flex items-center gap-3 bg-blue-700 hover:bg-blue-800 
            text-white px-6 py-3 rounded-full shadow-lg transition duration-300"
          >
            Resume
            <FiDownload className="text-xl animate-bounce" />
          </button>
        </a>
      </div>
    </section>
  );
};

export default Hero;