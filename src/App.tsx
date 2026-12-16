import { useState } from 'react';
import { ArrowUpRight, Box, Mail, Printer } from 'lucide-react';
import { DevelopingRoom3D } from './components/DevelopingRoom3D';
import { ProjectDialog } from './components/ProjectDialog';
import { ContactForm } from './components/ContactForm';
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ExperienceItem,
  type ProjectItem,
} from './data/cvData';

type ExpFilter = 'all' | ExperienceItem['category'];

const FILTER_OPTIONS: Array<{ id: ExpFilter; label: string }> = [
  { id: 'all', label: 'All Roles' },
  { id: 'frontend', label: 'Frontend & Email' },
  { id: 'ecommerce', label: 'E-Commerce & Odoo' },
  { id: 'qa', label: 'QA Testing' },
  { id: 'it', label: 'IT Infrastructure' },
];

export function App() {
  const [expFilter, setExpFilter] = useState<ExpFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleExperiences =
    expFilter === 'all'
      ? EXPERIENCES
      : EXPERIENCES.filter((item) => item.category === expFilter);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <header className="topbar">
        <div className="site-container topbar-inner">
          <a href="#top" className="brand-mark">
            <span className="brand-index">CV / 2026</span>
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <nav className="primary-nav" aria-label="Primary">
            <ul>
              <li>
                <a href="#developing-room">3D Room</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#projects">Projects</a>
              </li>
              <li>
                <a href="#skills">Skills</a>
              </li>
              <li>
                <a href="#education">Education</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn-outline"
              onClick={() => window.print()}
            >
              <Printer size={14} />
              Print CV
            </button>
            <a href="#contact" className="btn-solid">
              <Mail size={14} />
              Contact
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* 01 / Masthead & Profile */}
        <section id="top" className="masthead" aria-labelledby="hero-name">
          <div className="site-container">
            <div className="masthead-meta-row">
              <span>{PROFILE.location}</span>
              <span>{PROFILE.coordinates}</span>
              <span className="status-pill">
                <span className="status-dot" aria-hidden="true" />
                MSc Cybersecurity • Software Developer
              </span>
            </div>

            <div className="masthead-grid">
              <div>
                <p className="hero-eyebrow">01 / {PROFILE.headline}</p>
                <h1 id="hero-name" className="hero-title">
                  Armond <em>Koloshi</em>
                </h1>
                <p className="hero-summary">{PROFILE.summary}</p>
                <div className="hero-cta-row">
                  <a href="#developing-room" className="btn-solid">
                    <Box size={15} />
                    Explore 3D Developing Room
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    LinkedIn
                    <ArrowUpRight size={14} />
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>

              <aside className="contact-ledger" aria-label="Contact details">
                <h2 className="contact-ledger-title">Direct Coordinates</h2>
                <dl className="contact-list">
                  <div className="contact-row">
                    <dt>Phone</dt>
                    <dd>
                      <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                    </dd>
                  </div>
                  <div className="contact-row">
                    <dt>Email</dt>
                    <dd>
                      <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                    </dd>
                  </div>
                  <div className="contact-row">
                    <dt>LinkedIn</dt>
                    <dd>
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {PROFILE.linkedinDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="contact-row">
                    <dt>GitHub</dt>
                    <dd>
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {PROFILE.githubDisplay}
                      </a>
                    </dd>
                  </div>
                  <div className="contact-row">
                    <dt>Base</dt>
                    <dd>{PROFILE.location}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        {/* 02 / Interactive 3D Developing Room */}
        <DevelopingRoom3D />

        {/* 03 / Professional Experience */}
        <section id="experience" className="cv-section" aria-labelledby="experience-heading">
          <div className="site-container section-layout">
            <div className="section-rail">
              <span className="section-num">03 / WORK HISTORY</span>
              <h2 id="experience-heading" className="section-heading">
                Professional Experience
              </h2>
              <p className="section-note">
                Spanning responsive frontend &amp; Oracle Responsys campaigns, Odoo e-commerce
                systems, exploratory QA testing, and live tournament IT infrastructure.
              </p>
            </div>

            <div>
              <div className="filter-bar" role="group" aria-label="Filter experience by focus">
                {FILTER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className="filter-btn"
                    aria-pressed={expFilter === opt.id}
                    onClick={() => setExpFilter(opt.id)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <ol className="exp-list">
                {visibleExperiences.map((exp) => (
                  <li key={exp.id} className="exp-item">
                    <div className="exp-period">
                      <span>{exp.period}</span>
                      {exp.location && <span className="exp-location">{exp.location}</span>}
                    </div>
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                      <ul className="exp-bullets">
                        {exp.highlights.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                      <div className="tag-row">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 04 / Selected Projects */}
        <section id="projects" className="cv-section" aria-labelledby="projects-heading">
          <div className="site-container section-layout">
            <div className="section-rail">
              <span className="section-num">04 / DELIVERED WORK</span>
              <h2 id="projects-heading" className="section-heading">
                Selected Projects
              </h2>
              <p className="section-note">
                Production client websites built with React.js and full-stack database-backed
                administration panels.
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article key={project.id} className="project-card">
                  <div>
                    <div className="project-top-meta">
                      <span>{project.year}</span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-domain"
                      >
                        {project.domain}
                      </a>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-client">{project.client}</p>
                    <p className="project-summary">{project.summary}</p>
                    <ul className="project-highlights">
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tag-chip">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-actions">
                      <button
                        type="button"
                        className="btn-solid"
                        onClick={() => setSelectedProject(project)}
                      >
                        Inspect Build Notes
                      </button>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                      >
                        Live Site
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 05 / Technical Skills */}
        <section id="skills" className="cv-section" aria-labelledby="skills-heading">
          <div className="site-container section-layout">
            <div className="section-rail">
              <span className="section-num">05 / CAPABILITIES</span>
              <h2 id="skills-heading" className="section-heading">
                Technical Skills
              </h2>
              <p className="section-note">
                Core stack and operational capabilities drawn directly from frontend, email
                automation, Odoo e-commerce, QA testing, IT infrastructure, and cybersecurity work.
              </p>
            </div>

            <div className="skills-table-wrap">
              <table className="skills-table">
                <caption className="visually-hidden">
                  Technical skills organized by domain
                </caption>
                <tbody>
                  {SKILL_GROUPS.map((group) => (
                    <tr key={group.category}>
                      <th scope="row">{group.category}</th>
                      <td>
                        <ul className="skills-pill-list">
                          {group.items.map((item) => (
                            <li key={item} className="skill-pill">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 06 / Education & Languages */}
        <section id="education" className="cv-section" aria-labelledby="education-heading">
          <div className="site-container section-layout">
            <div className="section-rail">
              <span className="section-num">06 / ACADEMICS</span>
              <h2 id="education-heading" className="section-heading">
                Education &amp; Languages
              </h2>
              <p className="section-note">
                Formal computer engineering and IT foundations at the European University of Tirana.
              </p>
            </div>

            <div>
              <div className="edu-grid">
                {EDUCATION.map((edu) => (
                  <article key={edu.id} className="edu-card">
                    <div className="edu-header">
                      <h3 className="edu-degree">{edu.degree}</h3>
                      <span className="edu-period">{edu.period}</span>
                    </div>
                    <p className="edu-inst">{edu.institution}</p>
                    <ul className="exp-bullets">
                      {edu.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="lang-row" aria-label="Spoken languages">
                {PROFILE.languages.map((lang) => (
                  <div key={lang.name} className="lang-card">
                    <span className="lang-name">{lang.name}</span>
                    <span className="lang-level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 07 / Additional Information */}
        <section id="additional" className="cv-section" aria-labelledby="additional-heading">
          <div className="site-container section-layout">
            <div className="section-rail">
              <span className="section-num">07 / LOGISTICS</span>
              <h2 id="additional-heading" className="section-heading">
                Additional Details
              </h2>
              <p className="section-note">
                Mobility and travel readiness for on-site collaboration.
              </p>
            </div>

            <dl className="detail-row">
              {PROFILE.additionalInfo.map((item) => (
                <div key={item.label} className="detail-card">
                  <dt className="detail-label">{item.label}</dt>
                  <dd className="detail-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 08 / Contact Form */}
        <ContactForm />
      </main>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <span className="footer-mono">
            {PROFILE.name.toUpperCase()} • CURRICULUM VITAE • TIRANA, ALBANIA
          </span>
          <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <ProjectDialog
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
