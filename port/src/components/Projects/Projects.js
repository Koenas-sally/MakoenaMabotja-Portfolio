import FadeUp from "../../hooks/useFadeUp";
import StarField from "../Particles";
import ProjectCard from "./ProjectCard";
import Kudu from "../../Assets/Projects/kududash.png";
import LSD from "../../Assets/Projects/campuskind.png";
import Data from "../../Assets/Projects/datacamp.png";
import Surrogate from "../../Assets/Projects/surrogate.png";
import Clinic from "../../Assets/Projects/clinic-certificate.jpg";

const BG = "#080c10";
const CYAN = "#008080";

const PROJECTS = [
  {
    id: 1,
    title: "KuduDash",
    tagColor: CYAN,
    description: "A multi-vendor food ordering platform built for campus life.",
    fullDescription:
    `KuduDash is a full-stack food ordering platform built for campus life. It lets students browse menus,
    place orders, and pay online, while vendors manage their menus and track orders through a centralised dashboard. 
    The platform solves the problem of long queues at campus food courts during peak hours.`,
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    screenshot: Kudu,
    demoUrl: "https://kudu-dash.vercel.app/",
    repoUrl: "https://github.com/Krazy5ive/KuduDash",
  },
  {
    id: 5,
    title: "Wits Clinic Scheduler",
    tagColor: "#1db86a",
    description: "A WhatsApp bot for booking clinic appointments and checking medication stock at Wits.",
    fullDescription:
      `Team project built for Creative Chaos 2026. Students can book, reschedule or cancel appointments,
      reserve medication and reach a staff member, all from WhatsApp. Staff get an admin panel with live chat
      and demand analytics.`,
    stack: ["Node.js", "Express.js", "MongoDB", "Twilio"],
    screenshot: Clinic,
    imageFit: "contain",
    demoUrl: null,
    repoUrl: null,
  },
  {
    id: 2,
    title: "Campus Kind",
    tagColor: "#a78bfa",
    description:
    `A peer-to-peer donation platform where students support each other with essentials like textbooks, meals, and more.`,
    fullDescription:
      `Built at an Adapt IT hackathon. Campus Kind is a community-driven donation platform built to make campus life better through peer support.
      Students can donate directly to fellow students facing financial hardship — covering essentials like textbooks, meals, and daily necessities. `,
    stack: ["JavaScript", "HTML", "CSS", "PHP", "SQL"],
    screenshot: LSD,
    demoUrl: "https://localdonationsystem.azurewebsites.net/src/ui/index.html",
    repoUrl: null,
  },
  {
    id: 3,
    title: "DataCamp Data Science Track",
    tagColor: "#38bdf8",
    description:
      "Structured progression through DataCamp's professional data science curriculum — covering statistical thinking, machine learning pipelines, and applied Python for real-world datasets.",
    stack: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL"],
    screenshot: Data,
    demoUrl: null,
    repoUrl: null,
  },
  {
    id: 4,
    title: "Surrogate Shopper",
    tagColor: CYAN,
    description:
    `Surrogate Shopper is a mobile app that connects volunteers with elderly and disabled 
    individuals, allowing them to receive essential items easily without needing to travel.`,
    fullDescription:
      `Surrogate Shopper is a mobile application designed to connect volunteers with individuals who face mobility challenges, such as the disabled and elderly, enabling them to get essential items delivered with ease.
      By leveraging volunteers and location services, Surrogate Shopper ensures that everyone can access necessities without leaving their homes. `,
    stack: ["Android Studio", "Java", "PHP", "SQL"],
    screenshot: Surrogate,
    demoUrl: "https://appetize.io/app/b_53jkcettslaps3r3rnbxam36ce",
    repoUrl: "https://github.com/Koenas-sally/SurrogateShopper.git",
  },
];

function Projects() {
  return (
    <section id="projects" style={{ background: BG, padding: "120px 0", position: "relative" }}>
      <StarField id="project-stars" />
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <FadeUp>
          <div style={{ marginBottom: 64 }}>
            <h2
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "2rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#f0ece3",
                textAlign: "center",
                marginBottom: 0,
              }}
            >
              My Recent <strong style={{ color: CYAN }}>Works</strong>
            </h2>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 250,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "#f0ece3",
                textAlign: "center",
                fontSize: "0.75rem",
                marginTop: 0,
              }}
            >
              Here are a few projects I've worked on recently
            </p>
          </div>
        </FadeUp>

        <div
          style={{
            display: "grid",
            gap: 24,
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;