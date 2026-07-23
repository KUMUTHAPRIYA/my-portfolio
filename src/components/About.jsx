import React from "react";
import aboutImg from "../assets/aboutus.png";
const About = () => {
  return (
    <section
      className="flex flex-col items-center md:justify-center 
       md:flex-row bg-primary px-6 py-5"
      id="about"
    >
      <div className=" w-full md:w-1/2 flex justify-center  ">
        <img src={aboutImg} alt="about me" className="pr-5 w-96" />
      </div>
      <div className=" w-full md:w-1/2 flex justify-center ">
        <div className="flex flex-col justify-center text-[ #1e293b] items-center ">
                 <h1 className="relative inline-block text-3xl font-bold group cursor-pointer">
 About Me
  <span className="absolute left-1/2 bottom-0 h-[3px] w-0 bg-[#022950] 
  transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
</h1>
          <p className="  mt-5 pb-1 ">
            I am a dedicated Java Full Stack Developer with strong knowledge in
            core{" "}
            <span className="text-blue-600 font-bold">
              Java, Spring Boot, REST APIs, React.js, and MySQL.
            </span>{" "}
            I have built a complete E-commerce web application with JWT
            authentication and backend Integration.{" "}
          
            I am passionate about writing clean code, learning new technologies
            and building scalable applications.My goal is to work in a reputed
            company where i can apply my skills and grow as a professional
            developer.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
