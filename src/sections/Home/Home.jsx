import { useRef } from "react";
import {
  ArrowRight,
  Mail,
  Linkedin,
  Github,
  Youtube,
  BriefcaseBusiness,
  Layers3,
  Code2,
  Target,
} from "lucide-react";
import "./Home.scss";
import developerPortrait from "../../Image/profile.jpg";

const stats = [
  { icon: BriefcaseBusiness, value: "4+", label: "Years Experience" },
  { icon: Layers3, value: "5+", label: "Projects Delivered" },
  { icon: Code2, value: "React / Node.js", label: "Primary Stack" },
  { icon: Target, value: "Open to", label: "New Opportunities" },
];

export default function Home({ onNavigate }) {
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const offsetX = (x - 0.5) * 2;
    const offsetY = (y - 0.5) * 2;

    el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
    el.style.setProperty("--px", `${(offsetX * 26).toFixed(1)}px`);
    el.style.setProperty("--py", `${(offsetY * 22).toFixed(1)}px`);
  };

  const handleMouseLeave = () => {
    const el = sectionRef.current;
    if (!el) return;

    el.style.setProperty("--mx", "78%");
    el.style.setProperty("--my", "38%");
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  return (
    <section
      ref={sectionRef}
      className="home-section"
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bg-color-lines" aria-hidden="true" />
      <div className="cursor-spotlight" aria-hidden="true" />
      <div className="home-grid container">
        <div className="home-copy">
          <span className="hero-kicker">WELCOME TO MY PORTFOLIO</span>
          <h1>
            Hi, I'm
            <br />
            <span>Dnyaneshwar</span>
            <br />
            <em>Borate</em>
          </h1>
          <h2>Frontend / Full Stack Developer</h2>
          <div className="short-rule" />
          <p>
            Front End Developer with over 4 years of experience in designing and
            deploying responsive, user-focused web applications using
            cutting-edge technologies such as ReactJS, NextJS, HTML5, CSS3,
            JavaScript, TypeScript and passionate about full-stack development.
            Demonstrated success in driving user engagement, with
            achievements including a 20% increase in retention and a 30%
            reduction in transaction times through optimized solutions
          </p>
          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => onNavigate("projects")}
            >
              View Projects <ArrowRight size={18} />
            </button>
            <button
              className="btn btn-outline"
              onClick={() => onNavigate("contact")}
            >
              <Mail size={17} /> Contact Me
            </button>
          </div>
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/dnyaneshwar-borate-05b583174/"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>
            <a href="https://github.com/borate65" aria-label="GitHub">
              <Github />
            </a>
            <a href="https://www.youtube.com/" aria-label="YouTube">
              {/* <Youtube /> */}
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-glow" />
          <img src={developerPortrait} alt="Developer portrait placeholder" />
          <div className="floating-code">
            <Code2 size={30} />
          </div>
          <div className="visual-caption">
            <span>BUILDING DIGITAL</span>
            <strong>EXPERIENCES</strong>
          </div>
        </div>
      </div>
      <div className="stats-bar container">
        {/* react componunt can required to start with capitla laterr so that icon: Icon, */}
        {stats.map(({ icon: Icon, value, label }) => (
          <div className="stat-item" key={label}>
            <Icon />
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
