import { useState } from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  const [open, setOpen] = useState(false);

  function ActiveHandle({ isActive }) {
    return isActive
      ? "text-white font-bold border-b-2 border-white pb-1"
      : "text-gray-200 hover:text-white transition";
  }

  return (
    <div className="bg-slate-700 px-6 py-4 shadow-md fixed top-0 left-0 w-full z-50">
      
      {/* Top bar */}
      <div className="flex justify-between items-center">
        
        <div className="font-bold text-xl text-white">
          Tabish Nawaz
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 text-sm sm:text-base">
          <NavLink className={ActiveHandle} to="/">Home</NavLink>
          <NavLink className={ActiveHandle} to="/about">About</NavLink>
          <NavLink className={ActiveHandle} to="/skills">Skills</NavLink>
          <NavLink className={ActiveHandle} to="/projects">Projects</NavLink>
          <NavLink className={ActiveHandle} to="/education">Education</NavLink>
          <NavLink className={ActiveHandle} to="/contact">Contact</NavLink>
        </nav>

        {/* Hamburger Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-slate-800 p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        
        <button
          className="text-white text-xl mb-6"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>

        <div className="flex flex-col gap-4">
          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/">
            Home
          </NavLink>

          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/about">
            About
          </NavLink>

          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/skills">
            Skills
          </NavLink>

          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/projects">
            Projects
          </NavLink>

          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/education">
            Education
          </NavLink>

          <NavLink onClick={() => setOpen(false)} className={ActiveHandle} to="/contact">
            Contact
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default NavBar;