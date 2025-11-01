import React from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="d-flex flex-column justify-content-center align-items-center text-center vh-100"
      style={{
        color: "#ffffff",
        padding: "0 20px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <h1
          className="fw-bold mb-3"
          style={{
            color: "#FFD700", // yellow accent
            transition: "color 0.3s ease",
          }}
        >
          Hi, I'm <span style={{ color: "#a855f7" }}>Ajay Anil Gogane</span> 👋
        </h1>

        <h2
          className="mb-4"
          style={{
            fontSize: "1.6rem",
            color: "#e2e8f0",
            transition: "color 0.3s ease",
          }}
        >
          <ReactTyped
            style={{
              color: "rgba(0, 204, 255, 1)", // blue color
              transition: "color 0.3s ease",
              fontWeight: "bold",
            }}
            strings={[
              "Python & Django Developer 💻",
              "Frontend Developer 🎨",
              "React Enthusiast ⚛️",
              "Full Stack Learner 🚀",
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
          />
        </h2>

        <div className="d-flex justify-content-center">
          <a
            href="https://github.com/ajayanilgogane"
            target="_blank"
            rel="noreferrer"
            className="btn btn-dark m-2 d-flex align-items-center gap-2 px-4 py-2"
            style={{
              fontSize: "1.1rem",
              borderRadius: "8px",
              backgroundColor: "#111827",
              border: "1px solid #4b5563",
              color: "#fff",
            }}
          >
            <FaGithub size={22} /> GitHub
          </a>

          <a
            href="https://linkedin.com/in/ajayanilgogane"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline-light m-2 d-flex align-items-center gap-2 px-4 py-2"
            style={{
              fontSize: "1.1rem",
              borderRadius: "8px",
              backgroundColor: "#0446fdff",
              border: "1px solid rgba(5, 167, 249, 1)",
              color: "#fff",
            }}
          >
            <FaLinkedin size={22} /> LinkedIn
          </a>
        </div>
      </motion.div>

  
    </section>
  );
};

export default Hero;
