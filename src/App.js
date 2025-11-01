////import logo from './logo.svg';
import './App.css';
import React, { useState } from "react";
import Hero from "./components/Hero"
import Navbar from "./components/Navbar";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Education from './components/Education';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark-theme" : "light-theme"}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Hero darkMode={darkMode} setDarkMode={setDarkMode}/>
      <About  darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Education darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Skills darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Projects darkMode={darkMode} setDarkMode={setDarkMode} />
      <Contact darkMode={darkMode} setDarkMode={setDarkMode}/>
      <Footer darkMode={darkMode} setDarkMode={setDarkMode}/>
    
      
    </div>
  );
}

export default App;
