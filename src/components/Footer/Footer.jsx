import { Code2, ArrowUp } from 'lucide-react';
import './Footer.scss';

export default function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <button className="footer-brand" onClick={() => onNavigate('home')}><Code2 /> Dnyaneshwar Borate</button>
        {/* <p>Designed & built with React.js and SCSS.</p> */}
        <button className="back-top" onClick={() => onNavigate('home')} aria-label="Back to top"><ArrowUp /></button>
        <small>© {new Date().getFullYear()} Dnyaneshwar Borate. All rights reserved.</small>
      </div>
    </footer>
  );
}
