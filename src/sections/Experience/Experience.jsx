import { BriefcaseBusiness, MapPin, CalendarDays } from "lucide-react";
import "./Experience.scss";

const roles = [
  {
    company: "Tata Consultancy Services (TCS)",
    role: "Software Developer",
    period: "Jul 2026 – Present",
    location: "Mumbai",
    current: true,
   points: [
  "Developed and maintained frontend components for the TCS iON project using React JS, Angular, jQuery, JSP, HTML, and CSS.",
  "Designed and built reusable, responsive UI components to improve application usability and frontend performance.",
  "Integrated REST APIs to enable smooth, reliable data exchange between frontend interfaces and backend services.",
  "Built backend services using Node.js, Java, and Spring MVC for the Digital MailRoom product.",
  "Implemented mail injectors, automated job schedulers, and real-time event-driven features using Node.js, Express.js, Node Cron, and Socket.IO.",
  "Handled debugging, production issue resolution, ongoing maintenance, and performance optimization across application modules.",
],
  },
  {
    company: "Clover Infotech",
    role: "Software Developer",
    period: "Apr 2026 – Jun 2026",
    location: "Mumbai",
    points: [
      "Worked on developing and maintaining responsive web applications using JavaScript, React.js, HTML, CSS, and ChartJS,TypeScript,NextJS.",
      "Implemented dynamic UI components, reusable modules, and interactive dashboards for better user experience.",
      "Optimized application performance, fixed UI bugs, and improved cross-browser compatibility.",
      "Integrated REST APIs and handled real-time data updates using WebSocket connections.",
    ],
  },
  {
    company: "Nerve Solution",
    role: "Software Developer",
    period: "Jun 2023 – Apr 2026",
    location: "Mumbai",
    points: [
      "Tech Stack: ReactJS, NodeJS, SCSS, CSS, HTML5, JavaScript, TypeScript,Figma, Git, GitHub and Jira.",
      "Played a key role in the design-to-development workflow, collaborating with designers and product teams using Figma to ensure pixel-perfect UI implementations.",
      "Integrated real-time market data using Web Sockets, efficiently handling 50,000+ daily orders and positions, suring instant price updates and seamless user experience.",
      "Improved application performance through lazy loading, code splitting, advanced DOM manipulation, optimizing rendering logic, virtualization techniques and reducing rendering times by 15% and improving overall scalability.",
      "Collaborated with backend and QA teamsto deliver a reliable and scalable trading experience.",
      "Worked on end-to-end development of differenttrading projects usingNodeJS, ReactJS.",
      "Developed products for a trading web application to manage trades, utilizing ReactJS, NodeJS, Express.js, and Next.js.",
      "Implemented secure user authentication using JWT authentication.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">MY CAREER PATH</span>
          <h2>
            Work <span className="accent-text">Experience</span>
          </h2>
          <p>
            A timeline of my professional journey and the work I have
            contributed to.
          </p>
        </div>
        <div className="timeline">
          {roles.map((role) => (
            <article className="timeline-item" key={role.company}>
              <div className="timeline-dot" />
              <div className="experience-card card">
                <div className="experience-top">
                  <div className="company-mark">
                    <BriefcaseBusiness />
                  </div>
                  <div className="experience-heading">
                    <h3>{role.company}</h3>
                    <h4>{role.role}</h4>
                  </div>
                  {role.current && (
                    <span className="current-pill">Current</span>
                  )}
                </div>
                <div className="experience-meta">
                  <span>
                    <CalendarDays size={14} />
                    {role.period}
                  </span>
                  <span>
                    <MapPin size={14} />
                    {role.location}
                  </span>
                </div>
                <ul>
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
