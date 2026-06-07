import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-950 text-white sticky top-0 z-50 shadow-lg">
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        
        <h1 className="text-3xl font-extrabold cursor-pointer">
          Edu<span className="text-orange-500">React</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 font-medium">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>
          <li>
            <NavLink to="/courses">Courses</NavLink>
          </li>
          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-gray-600 px-6 py-3 rounded-xl hover:bg-orange-500">
          Get Started
        </button>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-900">
          <ul className="flex flex-col items-center gap-6 py-6 font-medium">
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/courses" onClick={() => setMenuOpen(false)}>
                Courses
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" onClick={() => setMenuOpen(false)}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </NavLink>
            </li>

            <button className="bg-orange-500 px-6 py-3 rounded-xl">
              Get Started
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;