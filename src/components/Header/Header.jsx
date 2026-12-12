import { useState } from 'react';
import { Code2, Menu, X, Download } from 'lucide-react';
import './Header.scss';

const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Blog', 'Contact'];

export default function Header({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const go = (label) => {
    onNavigate(label.toLowerCase());
    // console.log(label.toLowerCase())
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <button className="brand" onClick={() => go('Home')} aria-label="Go to home">
          <Code2 size={28} /><span>Dnyaneshwar Borate</span>
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {links.map((link) => (
            <button key={link} className={activeSection === link.toLowerCase() ? 'nav-link active' : 'nav-link'} onClick={() => go(link)}>
              {link}
            </button>
          ))}
         
          <a className="resume-btn" href="/Dnyaneshwar-Borate-FrontEnd-Reactjs1.pdf" target="_blank" rel="noreferrer">
            Download Resume <Download size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}
