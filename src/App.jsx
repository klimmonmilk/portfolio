import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { NavBar } from "./components/NavBar";
import { Projects } from "./components/Projects";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

export default function App() {
  return (
    <div className="w-full bg-black">
      <NavBar />

      <div className="relative bg-[url(https://i.pinimg.com/originals/cc/68/71/cc6871e3aeadd1e3b78a4d0be5573eae.gif)] 
                      bg-cover bg-top bg-no-repeat w-full">
        
        <section id="home">
          <div className="h-screen flex flex-col justify-center pl-5 sm:pl-20 text-white font-jersey">
            <p className="sm:text-3xl text-l text-[#e6d3d2]">Welcome everyone! My name is</p>
            <p className="text-4xl sm:text-8xl">Sirada Choolek</p>
            <p className="text-xl sm:text-4xl pt-2 pl-7 sm:pl-10 text-[#ffa2a0] flex">Software Developer
              <a href="https://github.com/klimmonmilk" target="_blank"><FaGithub className="ml-4 hover:text-white cursor-pointer duration-500" /></a> 
              <a href="https://www.linkedin.com/in/siradachoo" target="_blank"><FaLinkedin className="ml-4 hover:text-white cursor-pointer duration-500" /></a>
            </p>
          </div>
        </section>

        <section id="about">
          <About />
        </section>

        <section id="experience">
          <Experience />
        </section>
        

        <section id="projects" className="relative">
          <Projects />
          <div className="h-40 bg-gradient-to-t from-black to-transparent" />
        </section>
      </div>
      
      {/* <div className="relative bg-[url(https://i.pinimg.com/originals/de/ae/cb/deaecb99387868f9f5acc2e113b36308.gif)] 
                      bg-cover bg-top bg-no-repeat w-full"> */}
        <section id="contact">
          <Contact />
        </section>
      {/* </div> */}
    </div>
  );
}