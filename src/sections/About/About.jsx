import { MapPin, GraduationCap, BriefcaseBusiness, Heart } from "lucide-react";
import "./About.scss";
import developerPortrait from "../../image/profile.jpg";
const facts = [
  { icon: MapPin, text: "Airoli, Navi Mumbai" },
  { icon: GraduationCap, text: "Bachelor of Engineering" },
  { icon: BriefcaseBusiness, text: "FrontEnd/Full Stack Developer" },
  // { icon: Heart, text: "Married" },
];

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>
            About <span className="accent-text">Me</span>
          </h2>
          <p>
            A developer focused on creating useful, intuitive and reliable
            digital experiences.
          </p>
        </div>
        <div className="about-layout">
          <div className="about-photo card">
            <img src={developerPortrait} alt="Portrait placeholder" />
            {/* <span className="photo-tag">Frontend Developer</span> */}
          </div>
          <div className="about-description">
            <h3>
              I'm <span className="accent-text">Dnyaneshwar Borate</span>
            </h3>
            <h4>Frontend / Full Stack Developer</h4>
            <p>
              I have 4+ years of experience building responsive web applications
              and interactive user interfaces. My work includes translating
              business requirements into clean, maintainable code, integrating
              APIs and improving application performance.
            </p>
            <div className="fact-grid">
              {facts.map(({ icon: Icon, text }) => (
                <div className="fact" key={text}>
                  <Icon size={18} />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="journey-card card">
            <div className="journey-icon">
              <GraduationCap />
            </div>
            <h3>Engineering Focus</h3>
            <p>
             Building responsive, maintainable web applications with React.js, Node.js, and data-driven interfaces designed for smooth everyday workflows.
            </p>
            {/* <div className="journey-line">
              <span>F</span>
              <i />
              <span>Software Development</span>
            </div> */}
          </aside>
        </div>
      </div>
    </section>
  );
}
