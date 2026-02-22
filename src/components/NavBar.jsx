import { TiHome } from "react-icons/ti";
import { FaUser } from "react-icons/fa";
import { IoMdBriefcase, IoIosFolder } from "react-icons/io";
import { RiContactsBook3Fill } from "react-icons/ri";
import { Link } from "react-scroll";

export function NavBar() {


  const items = [
    { name: "Home", icon: <TiHome />, to: "home" },
    { name: "About Me", icon: <FaUser />, to: "about" },
    { name: "Experience", icon: <IoMdBriefcase />, to: "experience" },
    { name: "Projects", icon: <IoIosFolder />, to: "projects" },
    { name: "Contact", icon: <RiContactsBook3Fill />, to: "contact" },
  ]

  return (
    <nav>
      <div>
        <div className="flex flex-col gap-4 text-white font-jersey text-xl sm:text-4xl fixed right-6 top-1/2 -translate-y-1/2 z-50">
          {items.map((item) => (
            <Link 
              key={item.name}
              to={item.to} 
              spy={true} 
              smooth={true} 
              duration={500}>
              <div 
                key={item.name} 
                className="group flex flex-row-reverse items-center gap-3 transition-all duration-300 ease-in-out cursor-pointer text-white">
                  <div className="min-w-[26px] text-center text-2xl sm:text-4xl hover:text-[#ffa2a0] duration-250">
                    {item.icon}
                  </div>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-jersey">
                  {item.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}