import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 bg-blue-950 text-white sticky top-0 z-50 shadow-lg">

      
      <h1 className="text-3xl font-extrabold cursor-pointer transition-all duration-500 hover:scale-110">
        Edu<span className="text-orange-500 animate-pulse">React</span>
      </h1>

      
      <ul className="hidden md:flex gap-10 font-medium">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
             `relative after:absolute after:left-0 after:-bottom-1
               after:h-[2px] after:w-0 after:bg-orange-500
               after:transition-all after:duration-300
               hover:after:w-full hover:text-orange-500
                ${isActive ? "text-orange-500 after:w-full" : ""
              }`
            }
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              `relative after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:bg-orange-500
                after:transition-all after:duration-300
                hover:after:w-full hover:text-orange-500
                ${isActive ? "text-orange-500 after:w-full" : ""
              }`
            }
          >
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `relative after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:bg-orange-500
                after:transition-all after:duration-300
                hover:after:w-full hover:text-orange-500
                ${isActive ? "text-orange-500 after:w-full" : ""
              }`
            }
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `relative after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0 after:bg-orange-500
                after:transition-all after:duration-300
                hover:after:w-full hover:text-orange-500
                ${isActive ? "text-orange-500 after:w-full" : ""
              }`
            }
          >
            Contact
          </NavLink>
        </li>
      </ul>

      
      <button className="bg-[#6e6e83] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-orange-500 hover:scale-110 hover:shadow-lg">
        Get Started
      </button>

    </nav>
  );
}

export default Navbar;