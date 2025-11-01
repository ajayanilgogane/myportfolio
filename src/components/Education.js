import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const Education = ({darkMode, setDarkMode}) => {
  const [educationData, setEducationData] = useState([]);
  <Education darkMode={darkMode} />

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/education")
      .then((res) => setEducationData(res.data))
      .catch((err) => console.error("Error fetching education:", err));
  }, []);

  const sectionStyle = {
    
    color: "#ffffff",
    padding: "100px 10%",
    minHeight: "100vh",
  };

  const headingStyle = {
    fontSize: "3rem",
    textAlign: "center",
    marginBottom: "60px",
    color: "#a855f7",
    textTransform: "uppercase",
    letterSpacing: "2px",
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "30px",
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(168, 85, 247, 0.3)",
    borderRadius: "15px",
    padding: "30px 40px",
    width: "100%",
    maxWidth: "700px",
    boxShadow: "0 4px 20px rgba(168, 85, 247, 0.15)",
    transition: "transform 0.4s ease, box-shadow 0.4s ease",
  };

  const cardHover = {
    transform: "translateY(-8px)",
    boxShadow: "0 8px 30px rgba(168, 85, 247, 0.4)",
  };

  const titleStyle = {
    fontSize: "1.6rem",
    fontWeight: "bold",
    color: "#c084fc",
    marginBottom: "10px",
  };

  const textStyle = {
    fontSize: "1.1rem",
    color: darkMode ? "#f9f8f5ff" : "#2C3E50", //change colors according to the mode
    transition: "color 0.3s ease",
    fontWeight:"bold",
    margin: "6px 0",
    lineHeight: "1.6",
  };
    return (
      
    <section id="education" style={sectionStyle}>
      <h1 style={headingStyle}>Education</h1>

      <div style={containerStyle}>
        {educationData.map((edu) => (
          <div
            key={edu.id}
            style={cardStyle}
            onMouseOver={(e) => Object.assign(e.currentTarget.style, cardHover)}
            onMouseOut={(e) => Object.assign(e.currentTarget.style, cardStyle)}
          >
            <h2 style={titleStyle}>{edu.degree}</h2>
            <p style={textStyle}>{edu.board_university}</p>
            <p style={textStyle}>Passing Year: {edu.passing_year}</p>
            <p style={textStyle}>
              <strong>Grade:</strong> {edu.grade}
            </p>
          </div>
        ))}
      </div>
   
    </section>
  );
};

export default Education;
