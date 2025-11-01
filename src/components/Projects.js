import React, { useEffect, useState } from "react";
import axios from "axios";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/projects")
      .then((res) => setProjects(res.data))
      .catch((err) => console.error("Error fetching projects:", err));
  }, []);

  return (
    <section
      id="projects"
      style={{
       
        //background: "linear-gradient(135deg, #0f172a, #1e1b4b)",//
        color: "white",
        padding: "80px 20px",
        minHeight: "100vh",
        transition: "background-color 0.3s ease",
      }}
    >
      <h2
        className="text-center fw-bold mb-5"
        style={{ color: "#a78bfa", fontSize: "2.5rem" }}
      >
        Projects
      </h2>

      <div className="d-flex flex-column align-items-center">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="card mb-5 shadow-lg border-0"
            style={{
              width: "85%",
              background:
                "linear-gradient(145deg, rgba(17,24,39,0.9), rgba(30,41,59,0.95))",
              color: "white",
              borderRadius: "20px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.03)";
              e.currentTarget.style.boxShadow =
                "0 10px 30px rgba(147,51,234,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 15px rgba(0,0,0,0.5)";
            }}
          >
            <div className="card-body p-4">
              <h4
                className="fw-bold mb-3"
                style={{ color: "#c084fc", fontSize: "1.8rem" }}
              >
                {proj.title}
              </h4>
              <p className="text-light mb-3" style={{ fontSize: "1.1rem" }}>
                {proj.description}
              </p>
              <p className="text-info mb-3">
                <strong>Tech Stack:</strong> {proj.tech}
              </p>
              <a
                href={proj.link}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light px-4 py-2"
                style={{
                  borderRadius: "10px",
                  borderColor: "#a78bfa",
                  color: "white",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#9333ea";
                  e.currentTarget.style.borderColor = "#9333ea";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "#a78bfa";
                }}
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
         
    </section>
  );
};

export default Projects;
