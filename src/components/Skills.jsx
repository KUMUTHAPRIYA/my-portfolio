import React from "react";
import portfolio from "../assets/java.webp";
import todo from "../assets/spring.webp";
import appoinment from "../assets/react.webp";
import sql from "../assets/sql1.webp";
import tailwind from "../assets/tailwind.webp";
import git from "../assets/git1.webp";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

const Skills = () => {

   useEffect(() => {
      AOS.init({
        duration: 1000,
      });
    }, []);

  return (
    <section className="flex flex-col justify-center py-6 px-35" id="skills">
      
      {/* Heading */}
      <div className="flex justify-center">
        <div className="flex flex-col items-center text-[#1e293b]">
          
          <h1 className="relative inline-block text-3xl font-bold group cursor-pointer">
  Skills
  <span className="absolute left-1/2 bottom-0 h-[3px] w-0 bg-[#022950] 
  transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
</h1>
     
 
          <p className="mt-1">Explore those things...</p>
        </div>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 py-10 px-8 pr-5md:px-10">
        
        {/* Card */}
        <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg  w-60 h-60
  p-5  flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={appoinment}
            alt="React"
             className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">React</h1>
        </div>

         <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg  w-60 h-60
  p-5 flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={tailwind}
            alt="Tailwind"
            className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">Tailwind CSS</h1>
        </div>

              <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg  w-60 h-60
  p-5 flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={portfolio}
            alt="Java"
            className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">Java</h1>
        </div>

        <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg   w-60 h-60
  p-5 flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={todo}
            alt="Spring Boot"
            className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">Spring Boot</h1>
        </div>

              <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg  w-60 h-60 
  p-5 flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={sql}
            alt="MySQL"
             className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">MySQL</h1>
        </div>

              <div
  data-aos="fade-up"
  className="bg-gray-100 rounded-2xl shadow-lg w-60 h-60 
  p-5 flex flex-col items-center hover:scale-105 transition duration-300"
>
          <img
            src={git}
            alt="Git"
             className="w-28 h-28 md:w-32 md:h-32 object-contain"
          />
          <h1 className="font-bold mt-4 text-lg">Git</h1>
        </div>

      </div>
    </section>
  );
};

export default Skills;