import React from "react";
import { GitHubCalendar } from "react-github-calendar";
import StarField from "../Particles";

const CYAN = "#008080";

function Github() {
  return (
    <div
        style={{
            justifyContent: "center",
            paddingBottom: "10px",
            color: "white",
            position: "relative",
            padding: "5px 0",
        }}
    >
        <StarField id="github-stars" />

      <h1 className="project-heading pb-4" style={{ paddingBottom: "20px", textAlign: "center" }}>
        Days I <strong><span style={{ color: CYAN }}>Code</span></strong>
      </h1>
        <div style={{ display: "flex", justifyContent: "center", paddingBottom: "5px" }}>
        <GitHubCalendar
            username="Koenas-sally"
            blockSize={15}
            blockMargin={4}
            fontSize={14}
            theme={{
                dark: ["#f8f8ff ", "#008080", "#00a0a0", "#00bfbf", "#00ffff"],
            }}
            style={{ color: "#8892a0", maxWidth: "800px" }}
        />
        </div>
    </div>
  );
}

export default Github;