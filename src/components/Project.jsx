import React from "react";
import portfolio from "../assets/laptop.png";
import todo from "../assets/todoapp.png";
import appoinment from "../assets/docter.png";

const Project = () => {
  return (
    <section
      className="flex flex-col md:flex-col justify-center bg-primary py-5  "
      id="project"
    >
     <div className="  flex justify-center   ">
        <div className="flex flex-col justify-center text-[ #1e293b] items-center ">
                 <h1 className="relative inline-block text-3xl font-bold group cursor-pointer">
  Projects
  <span className="absolute left-1/2 bottom-0 h-[3px] w-0 bg-[#022950] 
  transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
</h1>
          <p className="  mt-1 pb-1 ">
            Get more details...
           
          </p>
        </div>
      </div>
     

      {/* project box */}
      <div className="px-20 py-5 flex flex-col gap-4 md:flex-row justify-between  ">
       <div className=" bg-white border-1 rounded-[15px] px-3 py-3 shadow-gray-800 border-gray-100 shadow-2xl">
        <div className="flex justify-center">
          <img src={portfolio} 
          className=" text-center w-60 h-55 md:w-60 md:h-55  rounded-[15px] animate-pulse" />
        </div>
        
          <div className="text-center  px-1 py-1">
            <h1 className="font-bold">Portfolio</h1>
            <p className="text-blue-700 font-bold">
              Html, CSS, Javascript and React
            </p>
              <a
    href="https://github.com/yourname/clinic-backend"
    target="_blank"
    rel="noreferrer"
  >
            <button className="bg-gray-800 border-gray text-white border-2 px-2 py-2  m-2 w-35 rounded-[30px]">
              Github
            </button>{" "}</a>
            <br />
            <a
  href="https://clinic-frontend-git-main-kumuthapriya-ds-projects.vercel.app/"
  target="_blank"
  rel="noreferrer"
>
            <button className="bg-blue-800 px-2 py-2 text-white m-2 w-35 rounded-[30px]">
              Live Demo
            </button>
            </a>
          </div>
        </div>

      <div className=" bg-white border-1 rounded-[15px] px-3 py-3 shadow-gray-800 border-gray-100 shadow-2xl">
        <div className="flex justify-center">
          <img src={appoinment} 
          className=" text-center w-60 h-55 md:w-60 md:h-55  rounded-[15px] animate-pulse" />
        </div>
          <div className="text-center  px-1 py-1">
            <h1 className="font-bold">Online appointment App</h1>
            <p className="text-blue-700 font-bold">
              React, Java and Spring Boot
            </p>
             <a
    href="https://github.com/KUMUTHAPRIYA/clinic-frontend"
    target="_blank"
    rel="noreferrer"
  >
            <button className="bg-gray-800 border-gray text-white border-2 px-2 py-2  m-2 w-35 rounded-[30px]">
              Github
            </button>{" "}</a>
            <br />
                     <a
  href="https://clinic-frontend-git-main-kumuthapriya-ds-projects.vercel.app/"
  target="_blank"
  rel="noreferrer"
>
            <button className="bg-blue-800 px-2 py-2 text-white m-2 w-35 rounded-[30px]">
              Live Demo
            </button>
            </a>

          </div>
        </div>

        <div className=" bg-white border-1  border-gray-100 shadow-xl shadow-gray-800 rounded-[15px] px-3 py-3">
          <div className="flex justify-center">
          <img src={todo} 
          className=" text-center w-60 h-55 md:w-60 md:h-55  rounded-[15px] animate-pulse" />
        </div>
          <div className="text-center  px-1 py-1">
            <h1 className="font-bold">To-Do App</h1>
            <p className="text-blue-700 font-bold">
              Html, CSS, Javascript and React
            </p>
             <a
    href="https://github.com/yourname/clinic-backend"
    target="_blank"
    rel="noreferrer"
  >
            <button className="bg-gray-800 border-gray text-white border-2 px-2 py-2  m-2 w-35 rounded-[30px]">
              Github
            </button>{" "}</a>
            <br />
            
          <a
  href="https://clinic-frontend-git-main-kumuthapriya-ds-projects.vercel.app/"
  target="_blank"
  rel="noreferrer"
>
            <button className="bg-blue-800  px-2 py-2 text-white m-2 w-35 rounded-[30px]">
              Live Demo
            </button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project;
