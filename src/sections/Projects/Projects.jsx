import { ExternalLink, ArrowUpRight } from "lucide-react";
import "./Projects.scss";

const projects = [
  {
    title: "Kotak Neo (Trading App)",
    category: "Trading Platform",
    image:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&auto=format&fit=crop&q=85",
    tags: ["ReactJs", "JavaScript", "ChartJs", "SCSS", "NodeJs"],
    description:"Developed and maintained core front-end modules for a modern trading platform, focusing on responsive layouts across desktop and mobile viewports. Collaborated on new trading feature enhancements, built modular React components, and integrated REST/real-time APIs to handle live market updates, watchlists, and order execution smoothly.",
  },
  {
    title: "Prime 2 web Application",
    category: "Risk Management",
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&auto=format&fit=crop&q=85",
    tags: ["React", "Node.js", "BootStrap"],
   description: "Engineered scalable, data-driven interfaces using React and DevExtreme to support complex business workflows and high-volume reporting. Customized DevExtreme DataGrids, modals, and form controls with reusable wrappers, improving usability, data visibility, and front-end maintainability.",
  },
  {
    title: "Online Food Delivery",
    category: "Food Delivery app",
    image:"https://images.unsplash.com/photo-1601972602288-3be527b4f18a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    tags: ["React", "HTML", "JavaScript", "SCSS",'Java' ,'MYSQL'],
   description: "Developed a responsive food delivery web application enabling users to browse restaurants, customize menu items, manage their cart, and track orders in real time. Built reusable React UI components, integrated RESTful APIs for dynamic menus, search filtering, and checkout workflows, and ensured a seamless ordering experience across mobile and desktop devices.",
  },
];

export default function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">SELECTED WORK</span>
          <h2>
            Featured <span className="accent-text">Projects</span>
          </h2>
          <p>A few examples of applications and tools I have contributed to.</p>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card card" key={project.title}>
              <div className="project-image">
                <img src={project.image} alt={`${project.title} preview`} />
                <span>{project.category}</span>
                <a href="#contact" aria-label={`Ask about ${project.title}`}>
                  <ExternalLink size={17} />
                </a>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <p>{project.description}</p>
                <a className="project-more" href="#contact">
                  Discuss project <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
