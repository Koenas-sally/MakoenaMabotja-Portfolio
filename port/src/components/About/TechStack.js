import React from "react";
import CPP from "../../Assets/TechIcons/C++.svg";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import Express from "../../Assets/TechIcons/Express.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Java from "../../Assets/TechIcons/Java.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import MySQL from "../../Assets/TechIcons/MySQL.svg";
import Postman from "../../Assets/TechIcons/Postman.svg";
import Github from "../../Assets/TechIcons/GitHub.svg";
import Numpy from "../../Assets/TechIcons/NumPy.svg";
import Pandas from "../../Assets/TechIcons/Pandas.svg";

const CYAN = "#008080";

const skills = [
  { icon: Java, label: "Java" },  
  { icon: Python, label: "Python" },
  { icon: CPP, label: "C++" },
  { icon: MySQL, label: "MySQL" },
  { icon: Mongo, label: "MongoDB" },
  { icon: Javascript, label: "JavaScript" },
  { icon: Node, label: "Node.js" },
  { icon: Express, label: "Express.js" },
  { icon: ReactIcon, label: "React.js" },  
  { icon: Github, label: "GitHub" },
  { icon: Numpy, label: "NumPy" },
  { icon: Pandas, label: "Pandas" },
  { icon: Postman, label: "Postman" },
];

function Pill({ icon, label }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 20px",
        borderRadius: "50px",
        border: `1px solid ${CYAN}60`,
        background: `${CYAN}10`,
        color: "white",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "0.9rem",
        whiteSpace: "nowrap",
        transition: "all 0.2s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${CYAN}25`;
        e.currentTarget.style.borderColor = CYAN;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = `${CYAN}10`;
        e.currentTarget.style.borderColor = `${CYAN}60`;
      }}
    >
      <img src={icon} alt={label} style={{ width: 24, height: 24 }} />
      {label}
    </div>
  );
}

function Techstack() {
  return (
    <div style={{ position: "relative", zIndex: 1, padding: "20px 0", textAlign: "center" }}>
      <h1 style={{ color: "white", marginBottom: "40px", fontFamily: "'JetBrains Mono', monospace" }}>
        Professional <strong style={{ color: CYAN }}>Skillset</strong>
      </h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {skills.map((skill) => (
          <Pill key={skill.label} icon={skill.icon} label={skill.label} />
        ))}
      </div>
    </div>
  );
}

export default Techstack;