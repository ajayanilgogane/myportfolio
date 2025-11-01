import React, { useEffect, useState } from "react";
import axios from "axios";

const About = ({ darkMode, setDarkMode }) => {
  const [aboutData, setAboutData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/about")
      .then((res) => setAboutData(res.data))
      .catch((err) => console.error("Error fetching about data:", err));
  }, []);

  if (!aboutData) {
    return <p style={{ color: "white", textAlign: "center" }}>Loading...</p>;
  }

  return (
    <section
      id="about"
      style={{
    
        color: "#ffffffd0",
        padding: "80px 20px",
      }}
    >
      <div className="container d-flex flex-column flex-md-row align-items-center justify-content-center">
        {/* Image Section */}
        <div
          className="me-md-5 mb-4 mb-md-0"
          style={{
            
            position: "relative",
            transition: "transform 0.6s ease, box-shadow 0.6s ease, filter 0.6s ease",
            marginRight: "70px",
          }}
        >
          <img
            src={require(`../assets/${aboutData.image}`)}
            alt={aboutData.name}
            className="rounded-circle shadow-lg"
            style={{
              width: "240px",
              height: "240px",
              objectFit: "cover",
              border: "3px solid #ff66cc",
              transition:
                "transform 0.6s ease, box-shadow 0.6s ease, filter 0.6s ease",
              boxShadow: "0 6px 14px rgba(255, 102, 204, 0.3)",
              marginLeft: "-40px",
            }}
          />
        </div>

        {/* Text Section */}
    
        <div style={{ maxWidth: "600px" }}>
          <h2
            style={{
              fontSize: "2.3rem",
              fontWeight: "bold",
              marginBottom: "50px",
              color: "#ff99cc",
            }}
          >
            About Me
          </h2>
          <p style={{ lineHeight: "1.8", fontSize: "1.1rem", color: darkMode ? "#f9f8f5ff" : "#2C3E50", }}>
            {aboutData.intro}
          </p>
          <p style={{ lineHeight: "1.8", fontSize: "1.1rem", color: darkMode ? "#f9f8f5ff" : "#2C3E50" }}>
            {aboutData.details}
          </p>
        </div>
      </div>
   
    </section>
  );
};

export default About;
