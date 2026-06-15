import { motion } from "framer-motion";
import StarField from "../Particles";
import avatar from "../../Assets/avatar.png";

const CYAN = "#008080";
const GREEN = "#1db86a";

function Highlight({ children, color }) {
  return (
    <span style={{ color: color || CYAN, fontStyle: "italic", fontWeight: 500 }}>
      {children}
    </span>
  );
}

function Home() {
  return (
    <section
      id="about"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#080c10",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "0rem",    
        paddingBottom: "0rem",
      }}
    >
      <StarField id="home-stars" />

      <div style={{
        position: "relative",
        zIndex: 1,
        maxWidth: 1152,
        margin: "0 auto",
        padding: "2rem 1.5rem",
        width: "100%",
      }}>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#f0ece3",
            textAlign: "center",
            marginBottom: "4rem",
          }}
        >
          Let Me <span style={{ color: CYAN }}>Introduce</span> Myself
        </motion.h2>

        {/* Content row */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "5rem",
          flexWrap: "wrap",
        }}>

          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ flex: 1, minWidth: "280px" }}
          >
            {[
              <>
                I'm a Computer Science and Mathematics student and aspiring Software Engineer with a strong
                interest in building scalable, real-world systems that solve meaningful
                problems. I enjoy turning ideas into practical applications that combine
                clean architecture, performance, and usability.
              </>,
              <>
                I'm proficient in{" "}
                <Highlight>Java, Python, C++ and SQL</Highlight>
                {" "}— and I enjoy working across the full stack, from backend APIs to
                polished frontend interfaces.
              </>,
              <>
                My key areas of interest include developing{" "}
                <Highlight>Full-Stack Web Applications</Highlight> — like the{" "}
                <Highlight color={GREEN}>multi-vendor campus food ordering platform KuduDash</Highlight> {" "}
                ,<Highlight>Data Science</Highlight> while exploring new ways to bridge data and software engineering through my ongoing Data Science training at DataCamp.
              </>,
              <>
                Whenever possible, I love building projects with{" "}
                <Highlight>React.js</Highlight> and backend tools like{" "}
                <Highlight>Node.js and Express.js</Highlight>, with a growing focus on
                Python-based data workflows using Pandas and NumPy.
              </>,
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                  color: "#8892a0",
                  lineHeight: 1.9,
                  marginBottom: "1.6rem",
                }}
              >
                {para}
              </motion.p>
            ))}
          </motion.div>

          {/* Right — avatar */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            style={{ flexShrink: 0 }}
          >
            <div style={{ position: "relative", display: "inline-block" }}>
              {/* Glow ring */}
              <div style={{
                position: "absolute",
                inset: "-4px",
                borderRadius: "50%",
                background: `conic-gradient(${CYAN}, ${GREEN}, ${CYAN})`,
                zIndex: 0,
              }} />
              {/* White bg to create border effect */}
              <div style={{
                position: "absolute",
                inset: "3px",
                borderRadius: "50%",
                background: "#080c10",
                zIndex: 1,
              }} />
              <img
                src={avatar}
                alt="About avatar"
                style={{
                  width: "clamp(200px, 22vw, 320px)",
                  height: "clamp(200px, 22vw, 320px)",
                  borderRadius: "50%",
                  objectFit: "cover",
                  position: "relative",
                  zIndex: 2,
                  display: "block",
                  filter: "drop-shadow(0 0 30px rgba(0,212,255,0.2))",
                }}
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Home;