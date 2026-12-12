import { useState } from 'react';
import Header from './components/Header/Header.jsx';
import Home from './sections/Home/Home.jsx';
import About from './sections/About/About.jsx';
import Skills from './sections/Skills/Skills.jsx';
import Projects from './sections/Projects/Projects.jsx';
import Experience from './sections/Experience/Experience.jsx';
import Blog from './sections/Blog/Blog.jsx';
import Contact from './sections/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';
import './App.scss';

const sections = ['home', 'about', 'skills', 'projects', 'experience', 'blog', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  // console.log(activeSection,setActiveSection)

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

  return (
    <div className="app-shell">
      <Header activeSection={activeSection} onNavigate={navigateTo} />
      <main>
        <Home onNavigate={navigateTo} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <Contact />
      </main>
      <Footer onNavigate={navigateTo} />
    </div>
  );
}
