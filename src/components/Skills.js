import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaGitAlt,
} from "react-icons/fa";
import { SiDjango, SiMongodb, SiMysql, SiTailwindcss } from "react-icons/si";

// Icons mapping (should match DB icon values)
const iconMap = {
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  FaGitAlt,
  SiDjango,
  SiMongodb,
  SiMysql,
  SiTailwindcss,
};

// Normalize category names
const categoryTitleMap = {
  frontend: "Frontend",
  backend: "Backend",
  databaseTools: "Database & Tools",
  "Database & Tools": "Database & Tools",
  Frontend: "Frontend",
  Backend: "Backend",
};

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Single reusable fetch function
  const load = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/skills");
      const data = res.data;
      let normalized = [];

      if (Array.isArray(data)) {
        normalized = data.map((s, idx) => ({
          id: s.id ?? idx,
          category: s.category ?? s.group ?? "Others",
          name: s.name ?? s.skill ?? s.title ?? "Unnamed",
          icon: s.icon ?? s.iconName ?? "",
          color: s.color ?? "#ffffff",
          ...s,
        }));
      } else if (data && typeof data === "object") {
        normalized = Object.entries(data).flatMap(([key, arr]) =>
          (arr || []).map((s, idx) => ({
            id: s.id ?? `${key}-${idx}`,
            category: s.category ?? categoryTitleMap[key] ?? key,
            name: s.name ?? s.skill ?? "Unnamed",
            icon: s.icon ?? s.iconName ?? "",
            color: s.color ?? "#ffffff",
            ...s,
          }))
        );
      } else {
        console.warn("Unexpected skills payload:", data);
      }

      setSkills(normalized);
    } catch (err) {
      console.error("Error fetching skills:", err);
      alert("❌ Failed to fetch skills from API.");
    } finally {
      setLoading(false);
    }
  };

  //  Auto-load when page first opens
  useEffect(() => {
    load();
  }, []);

  // Group skills
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || "Others";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section
      id="skills"
      style={{
        
        //background: "linear-gradient(180deg, #0f172a, #1e293b)",//
        color: "white",
        padding: "80px 0",
        minHeight: "100vh",
      }}
    >
      <div className="container text-center">
        <h2 className="fw-bold mb-4" style={{ fontSize: "2.5rem", color:"#01fd16ff" }}>
          My Skills
        </h2>

       
        {/*  Display Skills */}
        {Object.entries(grouped).length === 0 ? (
          <p style={{ color: "#ddd" }}>No skills found.</p>
        ) : (
          Object.entries(grouped).map(([category, items]) => (
            <div
              key={category}
              className="card bg-dark text-light p-4 mb-5 shadow-lg rounded-4 border-0"
            >
              <h3
                className="fw-bold mb-4"
                style={{
                  color:
                    category.toLowerCase().includes("front")
                      ? "#38BDF8"
                      : category.toLowerCase().includes("back")
                      ? "#facc15"
                      : "#22c55e",
                }}
              >
                {category}
              </h3>

              <div className="row justify-content-center">
                {items.map((skill) => {
                  const Icon =
                    iconMap[skill.icon] || iconMap[skill.icon?.trim()];
                  return (
                    <div key={skill.id} className="col-6 col-md-2 mb-4">
                      {Icon ? (
                        <Icon size={60} color={skill.color || "#ffffff"} />
                      ) : (
                        <div
                          style={{
                            width: 60,
                            height: 60,
                            borderRadius: 8,
                            background: "#333",
                            display: "inline-block",
                          }}
                        />
                      )}
                      <p className="mt-2">{skill.name}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
      
    </section>
  );
};

export default Skills;
