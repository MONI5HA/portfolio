/* eslint-disable react/prop-types -- Content is supplied by the portfolio constants and project data. */
import { useState } from 'react'
import { ABOUT_TEXT, CONTACT, education } from './constants/index.js'
import projects from './portfolio-projects.json'
import portrait from './assets/about.jpg'
import podcastImage from './assets/projects/project4.png'
import pavingImage from './assets/projects/image.png'

const categories = {
  'Applied AI': ['PodcastHM', 'FamClan', 'AI-Powered', 'BAMON'],
  'Web & Mobile': ['PodcastHM', 'FamClan', 'My-Tracker', 'CI/CD'],
  'Data & Analytics': ['Global Health', 'LINE OF CREDIT'],
  'DevOps': ['FamClan', 'CI/CD'],
}

const technologyGroups = {
  'Web & Mobile': ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Node.js', 'Android', 'Java', 'JavaScript', 'Kotlin'],
  'AI & Data': ['Python', 'RAG', 'AI agents', 'LLMs', 'FastAPI', 'SQL', 'MongoDB', 'Firebase', 'Power BI'],
  'Cloud & Delivery': ['AWS', 'Microsoft Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'CI/CD'],
  'Immersive Development': ['Unity', 'Blender', 'AR', 'VR'],
}

const technologyColors = {
  'Web & Mobile': '#89dbff',
  'AI & Data': '#c8a8ff',
  'Cloud & Delivery': '#ffbd87',
  'Immersive Development': '#a0efcb',
}

function Chips({ items }) {
  return <ul className="chips">{items.map(item => <li key={item}>{item}</li>)}</ul>
}

function TechnologyStack() {
  return (
    <section className="portfolio-section" id="technologies" aria-labelledby="technologies-title">
      <h2 id="technologies-title">Technologies</h2>
      <div className="technology-rack">
        {Object.entries(technologyGroups).map(([group, tools]) => (
          <section key={group} className="technology-bank" style={{ '--bank-accent': technologyColors[group] }}>
            <h3>{group}</h3>
            <ul>{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          </section>
        ))}
      </div>
    </section>
  )
}

export function ExperienceTimeline({ roles }) {
  const [selected, setSelected] = useState(0)
  const { company, role, location, overview, stories } = roles[selected]

  return (
    <section className="experience portfolio-section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="path-explorer">
        <div className="path-choices path-chronology" role="group" aria-label="Career timeline">
          {roles.map(({ company: name, role: title }, index) => (
            <button className="path-choice" key={name} type="button" aria-pressed={selected === index} aria-controls="experience-detail" onClick={() => setSelected(index)}>
              <span>{title}</span><strong>{name}</strong>
            </button>
          ))}
        </div>
        <div className="explorer-panel" id="experience-detail" aria-labelledby="experience-detail-title">
          <div key={company} className="explorer-content">
            <p className="eyebrow">{role}</p>
            <h3 id="experience-detail-title">{company}</h3>
            <p className="experience-location">{location}</p>
            <p className="experience-overview">{overview}</p>
            <div className="experience-stories">
              {stories.map(story => (
                <section className="experience-story" key={story.title}>
                  <h4>{story.title}</h4>
                  <p>{story.description}</p>
                  <Chips items={story.tools} />
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function EducationExplorer() {
  const [selected, setSelected] = useState(0)
  const item = education[selected]

  return (
    <section className="portfolio-section" id="education" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div className="path-explorer">
        <div className="path-choices" role="group" aria-label="Study paths">
          {education.map((program, index) => (
            <button key={program.role} type="button" className="path-choice" aria-pressed={selected === index} aria-controls="education-detail" onClick={() => setSelected(index)}>
              <span>{program.year}</span><strong>{program.role.replace('Masters in', 'Master of')}</strong>
            </button>
          ))}
        </div>
        <article className="explorer-panel" id="education-detail" aria-labelledby="education-detail-title">
          <div key={item.role} className="explorer-content">
            <p className="eyebrow">{item.year}</p>
            <h3 id="education-detail-title">{item.role.replace('Masters in', 'Master of')}</h3>
            <p className="study-school">{item.company}</p>
            <p>{item.description}</p>
            <h4>Coursework</h4>
            <Chips items={item.technologies.map(tech => tech.replace('Argument Reality', 'Augmented Reality'))} />
          </div>
        </article>
      </div>
    </section>
  )
}

export function PortfolioContent() {
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...Object.keys(categories)]
  const visible = filter === 'All' ? projects : projects.filter(project =>
    categories[filter].some(prefix => project.title.startsWith(prefix))
  )

  return (
    <>
      <section className="portfolio-section" id="project" aria-labelledby="projects-title">
        <div className="catalog-heading"><h2 id="projects-title">Projects</h2><span aria-live="polite">{visible.length} projects</span></div>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map(item => <button key={item} className="button" type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
        </div>
        <div className="project-grid">
          {visible.map(project => {
            const labels = Object.keys(categories).filter(category => categories[category].some(prefix => project.title.startsWith(prefix)))
            const image = project.title === 'PodcastHM' ? podcastImage : project.title.startsWith('CI/CD') ? pavingImage : null
            const variant = { 'Applied AI': 'ai', 'Web & Mobile': 'web', 'Data & Analytics': 'data', DevOps: 'delivery' }[labels[0]]
            return (
              <article className="project-card" key={project.title}>
                <div className={`project-visual project-visual--${variant}`} aria-hidden="true">
                  {image ? <img src={image} alt="" loading="lazy" /> : <><span className="project-orbit" /><span className="project-glyph">{{ ai: '✦', web: '⌘', data: '▥', delivery: '↗' }[variant]}</span></>}
                </div>
                <div className="project-body">
                  <Chips items={labels} />
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <details className="entry-details">
                    <summary>Project details</summary>
                    <p>{project.description}</p>
                  </details>
                  <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`View project: ${project.title} (opens in a new tab)`}>View project <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="portfolio-section about-panel" id="about" aria-labelledby="about-title">
        <img src={portrait} alt="Monisha Govindaraj" loading="lazy" />
        <div>
          <h2 id="about-title">About me</h2>
          <p>{ABOUT_TEXT.replace('With 5 years of professional experience, I have', 'In my professional work, I have')}</p>
          <p>I also build Android applications and work with cloud infrastructure, infrastructure as code, and deployment automation. I’ve earned certifications from Microsoft and Amazon and placed in hackathons.</p>
        </div>
      </section>

      <TechnologyStack />
      <EducationExplorer />
    </>
  )
}

export function PortfolioContact() {
  return (
    <footer id="contact" className="contact-console">
      <div className="contact-console-top"><span aria-hidden="true"><i /><i /><i /></span><p>Contact console</p></div>
      <div className="contact-console-body">
        <div>
          <p className="eyebrow"><i className="signal" /> {CONTACT.address.trim()}</p>
          <h2>Let’s connect<span>.</span></h2>
          <p>Have an engineering role or a project in mind? Tell me what you’re building.</p>
        </div>
        <ul>
          <li><a href={`mailto:${CONTACT.email}`}><span><strong>Email me</strong><small>{CONTACT.email}</small></span><span aria-hidden="true">↗</span></a></li>
          <li><a href="https://www.linkedin.com/in/mon15ha/"><strong>Connect on LinkedIn</strong><span aria-hidden="true">↗</span></a></li>
          <li><a href="https://github.com/MONI5HA"><strong>Explore my GitHub</strong><span aria-hidden="true">↗</span></a></li>
        </ul>
      </div>
    </footer>
  )
}
