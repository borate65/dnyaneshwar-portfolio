import { Atom, Braces, Database, GitBranch, Cloud, Server, Code2, Layers } from 'lucide-react';
import './Skills.scss';

const groups = [
  { title: 'Frontend', icon: Atom, skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS',, 'Angular'] },
  { title: 'Backend', icon: Server, skills: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST APIs', 'chartjs'] },
  { title: 'Database', icon: Database, skills: ['MySQL','MangoDB', 'SQL'] },
  { title: 'Tools & Others', icon: GitBranch, skills: ['Git', 'Docker', 'AWS', 'Linux',] },
];

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-heading"><span className="eyebrow">WHAT I WORK WITH</span><h2>Technical <span className="accent-text">Skills</span></h2><p>Technologies and tools I use to build, test and deliver applications.</p></div>
        <div className="skills-grid">{groups.map(({ title, icon: Icon, skills }) => <article className="skill-card card" key={title}><div className="skill-title"><Icon /><h3>{title}</h3></div><div className="skill-tags">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></article>)}</div>
      </div>
    </section>
  );
}
