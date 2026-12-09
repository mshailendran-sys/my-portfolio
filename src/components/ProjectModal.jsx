import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Image, X } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <h3 id="modal-project-title" className="modal-title">
          {project.title}
        </h3>

        <div className="project-tags">
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <p className="modal-summary">{project.summary}</p>

        <div className="project-placeholder" style={{ marginBottom: '1.25rem' }}>
          <div className="project-placeholder-icon" aria-hidden="true">
            <Image size={22} />
          </div>
          <p className="project-placeholder-title">{project.placeholderLabel}</p>
          <span className="project-placeholder-hint">{project.placeholderHint}</span>
        </div>

        <ul className="project-highlights" style={{ marginBottom: '1.5rem' }}>
          {project.highlights.map((point) => (
            <li key={point} className="project-highlight-item">
              <CheckCircle2 size={16} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="project-actions">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>View GitHub Profile</span>
            <ExternalLink size={15} />
          </a>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
