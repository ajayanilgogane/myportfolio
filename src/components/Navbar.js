import React from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import "../App.css";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav  style={{ border:"2px solid red"}} className="navbar navbar-expand-lg fixed-top navbar-light bg-light shadow-sm">
      <div className="container">
          <a
          className="navbar-brand fw-bold"
          href="#home"
          style={{
            color: darkMode ? "#FFD700" : "#2C3E50", //yellow in dark, navy in light
            transition: "color 0.3s ease",
          }}
        >
          Ajay Anil Gogane
        </a>
        <div className="d-flex align-items-center">
          <button
            className="btn btn-outline-secondary me-3"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <ul className="navbar-nav">
            <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
             <li className="nav-item"><a href="#education" className="nav-link">Education</a></li>
            <li className="nav-item"><a href="#skills" className="nav-link">Skills</a></li>
            <li className="nav-item"><a href="#projects" className="nav-link">Projects</a></li>
            <li className="nav-item"><a href="#contact" className="nav-link">Contact</a></li>
           
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;