import { useState } from 'react';
import { Calculator, CheckCircle2, ExternalLink, Image, Users } from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';

const projectIcons = {
  Calculator,
  Users,
};

export default function Projects() {
  const [ref, isInView] = useInView();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="section">
      <div
        ref={ref}
        className={`container reveal ${isInView ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Projects"
          title="Featured Applications"
          subtitle="Desktop GUI applications built with Python and Tkinter, emphasizing clean logic and usability."
        />

        <div className="projects-grid">
          {projectsData.map((project) => {
            const IconComponent = projectIcons[project.icon] || Calculator;

            return (
              <article key={project.id} className="glass-card project-card">
                <div className="project-placeholder" aria-label={project.placeholderLabel}>
                  <div className="project-placeholder-icon" aria-hidden="true">
                    <Image size={22} />
                  </div>
                  <p className="project-placeholder-title">{project.placeholderLabel}</p>
                  <span className="project-placeholder-hint">{project.placeholderHint}</span>
                </div>

                <div className="project-body">
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <IconComponent size={20} color="#93c5fd" aria-hidden="true" />
                  </div>

                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="project-highlights">
                    {project.highlights.map((point) => (
                      <li key={point} className="project-highlight-item">
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>Project Details</span>
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <span>GitHub</span>
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
