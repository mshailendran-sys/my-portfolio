import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { contactData, profileData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-dot" aria-hidden="true" />
            <span>{profileData.availability}</span>
          </div>

          <h1 className="hero-title">
            {profileData.greeting}{' '}
            <span className="gradient-text">{profileData.name}</span>
          </h1>

          <p className="hero-headline">{profileData.headline}</p>

          <blockquote className="hero-quote">
            &ldquo;{profileData.tagline}&rdquo;
          </blockquote>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
            <a
              href={profileData.resumeUrl}
              download={profileData.resumeFilename}
              className="btn btn-ghost"
            >
              <Download size={17} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <span className="hero-socials-label">Connect:</span>
            <a
              href={contactData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={contactData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-link"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${contactData.email}`}
              className="social-icon-link"
              aria-label="Send Email"
              title={contactData.email}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame-wrapper">
            <div className="profile-glow" aria-hidden="true" />
            <div className="profile-ring">
              <div className="profile-image-container">
                <img
                  src={profileData.photo}
                  alt="Portrait of Shailendran M"
                  className="profile-image"
                  width="330"
                  height="330"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
