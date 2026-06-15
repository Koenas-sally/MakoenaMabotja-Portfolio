import Github from "./Github";
import StarField from "../Particles";
import Techstack from "./TechStack";
import Toolstack from "./ToolStack";
import About from "./About";

const CYAN = "#008080";
const GREEN = "#1db86a";
const BG = "#080c10";

function Skills() {
  return (
    <section id="skills" 
    style={{ 
      background: BG, 
      padding: "120px 0",
      minHeight: "100vh",
      position: "relative"
    }}>
      <StarField id="skills-stars" />

      <div style={{ position: "relative", zIndex: 1 }}>
        <About />
        <Techstack />
        <Toolstack />
        <Github />
      </div>

    </section>
  );
}


export default Skills;