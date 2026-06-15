import React from "react";
import vsCode from "../../Assets/TechIcons/vscode.svg";
import intelliJ from "../../Assets/TechIcons/intellij-idea.svg";
import Android from "../../Assets/TechIcons/Android Studio.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import Linux from "../../Assets/TechIcons/Linux.svg";

const CYAN = "#008080";

const tools = [
  { icon: vsCode, label: "VS Code" },
  { icon: intelliJ, label: "IntelliJ" },
  { icon: Android, label: "Android Studio" },
  { icon: Git, label: "Git" },
  { icon: Linux, label: "Linux"},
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

function Toolstack() {
  return (
    <div style={{ position: "relative", zIndex: 1, padding: "40px 0", textAlign: "center" }}>      
      <h1 style={{ color: "white", marginBottom: "20px", fontFamily: "'JetBrains Mono', monospace" }}>
        Tools <strong style={{ color: CYAN }}>I use</strong>
      </h1>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "16px",
          maxWidth: "1000px",
          margin: "0 auto",
          paddingTop: "0em",
        }}
      >
        {tools.map((tool) => (
          <Pill key={tool.label} icon={tool.icon} label={tool.label} />
        ))}
      </div>
    </div>
  );
}

export default Toolstack;