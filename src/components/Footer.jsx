import { Github, Linkedin, Mail } from 'lucide-react';
import { contactData, navLinks, profileData } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {currentYear} {profileData.name}. Built with React &amp; Modern CSS.
        </p>

        <nav aria-label="Footer Navigation" className="footer-links">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer-socials">
          <a
            href={contactData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={contactData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-link"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${contactData.email}`}
            className="social-icon-link"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
