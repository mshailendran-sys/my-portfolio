import { aboutData } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';
import SectionHeader from './SectionHeader';

export default function About() {
  const [ref, isInView] = useInView();

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className={`container reveal ${isInView ? 'is-visible' : ''}`}
      >
        <SectionHeader
          eyebrow="About Me"
          title="Building Practical Software Foundations"
          subtitle="Focused on clean problem-solving, core programming concepts, and real-world software engineering."
        />

        <div className="glass-card about-card">
          <p className="about-text">{aboutData.summary}</p>

          <div className="about-highlights">
            {aboutData.highlights.map((item) => (
              <div key={item.label} className="highlight-box">
                <span className="highlight-label">{item.label}</span>
                <span className="highlight-value">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
