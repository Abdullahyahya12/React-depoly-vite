import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinkStyle = ({ isActive }) =>
    `relative after:absolute after:left-0 after:-bottom-1
    after:h-[2px] after:w-0 after:bg-orange-500
    after:transition-all after:duration-300
    hover:after:w-full hover:text-orange-500
    transition-all duration-300
    ${isActive ? "text-orange-500 after:w-full" : ""}`;

  return (
    <nav className="bg-blue-950 text-white sticky top-0 z-50 shadow-lg">
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold cursor-pointer transition-all duration-500 hover:scale-110">
          Edu<span className="text-orange-500 animate-pulse">React</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-medium">
          <li>
            <NavLink to="/" className={navLinkStyle}>
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/courses" className={navLinkStyle}>
              Courses
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className={navLinkStyle}>
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className={navLinkStyle}>
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-[#6e6e83] px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:bg-orange-500 hover:scale-110 hover:shadow-lg">
          Get Started
        </button>

        {/* Mobile Icon */}
        <button
          className="md:hidden text-3xl transition-transform duration-300 hover:scale-110"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-6 py-6 bg-blue-900 font-medium">
          <li>
            <NavLink
              to="/"
              className="hover:text-orange-500 transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/courses"
              className="hover:text-orange-500 transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Courses
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className="hover:text-orange-500 transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className="hover:text-orange-500 transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>
          </li>

          <button className="bg-orange-500 px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-110 hover:shadow-lg">
            Get Started
          </button>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;