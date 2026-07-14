import { Section } from "@/components/Section";
import { profile } from "@/data/profile";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Vedant Pandey home">
          <span className="brand-mark">VP</span>
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-content">
          <p className="eyebrow">{profile.role}</p>
          <h1>Building reliable cloud data platforms for analytics at scale.</h1>
          <p className="hero-summary">{profile.headline}</p>
          <div className="hero-actions">
            <a className="button primary" href={profile.resume} target="_blank" rel="noreferrer">Download resume</a>
            <a className="button secondary" href={`mailto:${profile.email}`}>Contact me</a>
          </div>
        </div>
        <aside className="hero-card" aria-label="Professional snapshot">
          <div>
            <span className="metric">5+</span>
            <p>Years cloud data and analytics delivery</p>
          </div>
          <div>
            <span className="metric">10</span>
            <p>Data pipelines built and maintained</p>
          </div>
          <div>
            <span className="metric">5GB</span>
            <p>Daily ETL/ELT processing experience</p>
          </div>
        </aside>
      </section>

      <Section id="about" eyebrow="About" title="Production-focused data engineering">
        <p className="lead">{profile.summary}</p>
        <div className="highlight-grid">
          {profile.highlights.map((item) => (
            <article className="highlight-card" key={item}>
              <span aria-hidden="true">•</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="work" eyebrow="Selected work" title="Projects and delivery themes">
        <div className="project-grid">
          {profile.projects.map((project) => (
            <article className="project-card" key={project.name}>
              <div className="project-topline">
                <span>{project.tag}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul>
                {project.impact.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="stack-list">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="Cloud data platform toolkit">
        <div className="skills-grid">
          {profile.skills.map((skill) => (
            <article className="skill-card" key={skill.group}>
              <h3>{skill.group}</h3>
              <div className="stack-list">
                {skill.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Career timeline">
        <div className="timeline">
          {profile.experience.map((role) => (
            <article className="timeline-item" key={`${role.company}-${role.title}-${role.period}`}>
              <div className="timeline-dot" aria-hidden="true" />
              <div>
                <p className="period">{role.period}</p>
                <h3>{role.title} - {role.company}</h3>
                <p className="location">{role.location}</p>
                <ul>
                  {role.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section eyebrow="Credentials" title="Certifications and education">
        <div className="credential-layout">
          <article className="credential-card">
            <h3>Certifications and awards</h3>
            <ul>
              {profile.certifications.map((certification) => <li key={certification}>{certification}</li>)}
            </ul>
          </article>
          <article className="credential-card">
            <h3>Education</h3>
            <p>{profile.education}</p>
          </article>
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let us build data products that hold up in production">
        <div className="contact-card">
          <div>
            <p className="lead">Available for cloud data engineering, platform modernization, ETL/ELT, Databricks, Azure, and analytics delivery conversations.</p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <span>{profile.location}</span>
            </div>
          </div>
          <a className="button primary" href={`mailto:${profile.email}?subject=Cloud%20Data%20Engineering%20Opportunity`}>Start a conversation</a>
        </div>
      </Section>
    </main>
  );
}
