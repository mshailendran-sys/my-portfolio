import { Code2, Database, Layout } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import SectionHeader from './SectionHeader';

const iconMap = {
  Code2,
  Layout,
  Database,
};

export default function Skills() {
  const [ref, isInView] = useInView();

  return (
    <section id="skills" className="section">
      <div
        ref={ref}
        className={`container reveal ${isInView ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Technologies"
          subtitle="Focused technical foundation in Python programming, desktop GUI development, and Oracle SQL."
        />

        <div className="skills-grid">
          {skillCategories.map((category) => {
            const IconComponent = iconMap[category.icon] || Code2;

            return (
              <article key={category.id} className="glass-card skill-card">
                <div className="skill-card-header">
                  <div className="skill-icon-box" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <h3 className="skill-category-title">{category.title}</h3>
                </div>

                <div className="skill-items">
                  {category.skills.map((skill) => (
                    <div key={`${category.id}-${skill.name}`}>
                      <div className="skill-item-top">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level">{skill.level}</span>
                      </div>
                      <div
                        className="skill-track"
                        role="progressbar"
                        aria-label={`${skill.name} proficiency`}
                        aria-valuenow={skill.percentage}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className="skill-fill"
                          style={{
                            width: isInView ? `${skill.percentage}%` : '0%',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
