import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, GitFork } from "lucide-react";

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#0f1318",
        border: hovered
          ? `1px solid ${project.tagColor}40`
          : "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.25s, box-shadow 0.25s",
        boxShadow: hovered
          ? `0 24px 56px rgba(0,0,0,0.5), 0 0 0 1px ${project.tagColor}20`
          : "none",
        position: "relative",
      }}
    >
      {/* Screenshot */}
      {project.screenshot && (
        <div style={{ position: "relative", height: 180, overflow: "hidden", background: "#1a1f28" }}>
          <img
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: project.imsgeFit || "cover",
              display: "block",
              opacity: hovered ? 1 : 0.85,
              transition: "opacity 0.3s, transform 0.4s",
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 60,
              background: "linear-gradient(transparent, #0f1318)",
            }}
          />

          {/* Full description overlay on hover */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(8, 12, 16, 0.92)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "20px 24px",
                }}
              >
                <p
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontWeight: 300,
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                    color: "#c8d0da",
                    margin: 0,
                    textAlign: "center",
                  }}
                >
                  {project.fullDescription || project.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Card body */}
      <div style={{ padding: "20px 28px 28px", display: "flex", flexDirection: "column", gap: 16, flex: 1 }}>
        <h3
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 700,
            fontSize: "1.5rem",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            color: "#f0ece3",
            whiteSpace: "pre-line",
            margin: 0,
            textAlign: "center",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 300,
            fontSize: "0.88rem",
            lineHeight: 1.7,
            color: "#8892a0",
            flex: 1,
            margin: 0,
          }}
        >
          {project.description}
        </p>

        {/* Stack tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.stack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.12 + i * 0.06 + 0.3 }}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.65rem",
                color: "#8892a0",
                background: "#1a1f28",
                padding: "3px 8px",
                borderRadius: 4,
                letterSpacing: "0.04em",
              }}
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* Demo + Repo links */}
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          {project.demoUrl && (
            
            <a href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.68rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: project.tagColor,
                background: `${project.tagColor}0f`,
                border: `1px solid ${project.tagColor}35`,
                padding: "8px 12px",
                borderRadius: 6,
                textDecoration: "none",
                transition: "background 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = `${project.tagColor}1f`)}
              onMouseLeave={e => (e.currentTarget.style.background = `${project.tagColor}0f`)}
            >
              <ExternalLink size={12} />
              Live Demo
            </a>
          )}
          {project.repoUrl && (
            
            <a href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.68rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "#8892a0",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "8px 12px",
                borderRadius: 6,
                textDecoration: "none",
                transition: "background 0.2s, color 0.2s",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.color = "#f0ece3";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                e.currentTarget.style.color = "#8892a0";
              }}
            >
              <GitFork size={12} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;