import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import SectionHeader from './SectionHeader';

export default function Education() {
  const [ref, isInView] = useInView();

  return (
    <section id="education" className="section">
      <div
        ref={ref}
        className={`container reveal ${isInView ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="Education"
          title="Academic Background"
          subtitle="Undergraduate engineering studies paired with hands-on software development practice."
        />

        <article className="glass-card education-card">
          <div className="education-top">
            <div className="education-title-group">
              <div className="education-icon-box" aria-hidden="true">
                <GraduationCap size={26} />
              </div>
              <div>
                <h3 className="education-degree">{educationData.degree}</h3>
                <p className="education-institution">{educationData.institution}</p>
              </div>
            </div>

            <div className="cgpa-badge">
              <Award size={18} aria-hidden="true" />
              <span>CGPA: {educationData.cgpa}</span>
            </div>
          </div>

          <div className="education-meta">
            <div className="education-meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{educationData.location}</span>
            </div>
            <div className="education-meta-item">
              <Calendar size={17} aria-hidden="true" />
              <span>{educationData.duration}</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
