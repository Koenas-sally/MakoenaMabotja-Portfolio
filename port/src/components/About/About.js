import React from "react";
import coder from "../../Assets/about.png";

const CYAN = "#008080";

function About() {
  return (
    <div
      style={{
        position: "relative",
        zIndex: 1,
        maxWidth: "1152px",
        margin: "0 auto",
        padding: "0 1.5rem 20px",
      }}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          color: "white",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "2rem",
          marginBottom: "20px",
        }}
      >
        Know Who <strong style={{ color: CYAN }}>I am</strong>
      </h1>

      {/* Two column layout */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {/* Left: Text */}
        <div
          style={{
            flex: 1,
            minWidth: "300px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.95rem",
            lineHeight: "2",
            color: "white",
          }}
        >
          <p>
            Hi everyone! I'm{" "}
            <span style={{ color: CYAN }}>Makoena Mabotja</span> from{" "}
            <span style={{ color: CYAN }}>Johannesburg, South Africa</span>.
            I recently completed my studies at the{" "}
            <span style={{ color: CYAN }}>University of the Witwatersrand</span> and start as a Software Engineer in January 2027.
          </p>

          <p style={{ marginTop: "24px" }}>
            Outside of coding, I love engaging in activities that keep me
            creative and inspired:
          </p>

          <ul style={{ listStyle: "none", padding: 0, marginTop: "12px" }}>
            {[
              "Reading",
              "Writing Poetry",
              "Building Puzzles and having family game nights",
            ].map((item) => (
              <li key={item} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <span style={{ color: CYAN }}>▹</span>
                {item}
              </li>
            ))}
          </ul>

          <blockquote
            style={{
              marginTop: "32px",
              borderLeft: `3px solid ${CYAN}`,
              paddingLeft: "16px",
              color: "#8892a0",
              fontStyle: "italic",
            }}
          >
            "At the end of the day, the day has to end"
            <br />
            <span style={{ color: CYAN }}>— Makoena Mabotja</span>
          </blockquote>
        </div>

        {/* Right: Illustration */}
        <div style={{ flex: 1, minWidth: "300px", display: "flex", justifyContent: "center" }}>
          <img src={coder} alt="coder illustration" style={{ maxWidth: "100%", width: "480px" }} />
        </div>
      </div>
    </div>
  );
}

export default About;