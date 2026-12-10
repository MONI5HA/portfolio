import { useEffect, useRef, useState } from 'react'
import { ExperienceTimeline, PortfolioContact, PortfolioContent } from './PortfolioContent.jsx'
import DeploymentGame from './DeploymentGame.jsx'
import './studio.css'

const stations = [
  { name: 'AI Lab', icon: '✦', color: '#c8a8ff', skill: 'Applied AI', stack: 'RAG · AI agents · LLM integration', action: 'Ask the agent', prompt: 'How do I request access to a tool?', steps: ['Read question', 'Retrieve sources', 'Compose answer'], result: 'Submit a request in the IT portal with the tool name, your business reason, and manager approval.', sources: [['IT access guide', 'Use the IT portal. Include the tool name and your business reason.'], ['Approval policy', 'Your manager must approve access to internal tools.']], work: 'I built internal software at OLG that used retrieval-augmented generation and an AI agent to support employees.' },
  { name: 'App Workshop', icon: '⌘', color: '#89dbff', skill: 'Full-Stack', stack: 'React · Python · FastAPI · SQL', action: 'Send request', prompt: 'Create a software access request', steps: ['React form', 'FastAPI validation', 'SQL insert'], result: 'Request #1042 is saved and ready to track.', work: 'At OLG, I built internal application features with React and FastAPI, worked on Java Spring Boot services, and contributed to SQL database integrations.' },
  { name: 'Release Control', icon: '↗', color: '#ffbd87', skill: 'Software Delivery', stack: 'CI/CD · Docker · Azure DevOps', action: 'Deploy update', prompt: 'Release the latest app update', steps: ['Build container', 'Run checks', 'Deploy release'], result: 'The update is live in the demo environment.', work: 'At OLG, I worked on Azure deployments using Jenkins, Docker, and Octopus Deploy. At Cognizant, I automated build and release workflows with Azure DevOps and Docker.' },
]

const experience = [
  {
    company: 'Ontario Lottery and Gaming',
    role: 'Software Developer · From 2025',
    location: 'Toronto, Ontario, Canada',
    overview: 'Built internal products for employees and worked across the full delivery lifecycle at OLG, from Figma design and application development to Azure deployments, database migration, and on-call production support.',
    stories: [
      {
        title: 'From Figma designs to working product features',
        description: 'Designed a new product in Figma and built features across React, Vue, and Angular applications. Worked on Java Spring Boot backend services and built internal application features with Python and FastAPI. Integrated single sign-on (SSO) so users could access the application with their organizational accounts.',
        tools: ['Figma', 'React', 'Vue', 'Angular', 'Java', 'Spring Boot', 'FastAPI', 'SSO'],
      },
      {
        title: 'AI tools for employees',
        description: 'Built an internal employee-facing application using retrieval-augmented generation (RAG) and an AI agent. Also worked with Model Context Protocol (MCP) as part of my applied AI work.',
        tools: ['RAG', 'AI agents', 'MCP'],
      },
      {
        title: 'SQL Server migration across staging and production',
        description: 'Worked on migrating databases from SQL Server to Azure SQL Database across two environments, staging and production. Contributed to production SQL code and database deployments, data cleanup, and data migration. Used Python scripts for data work and supported batch and ETL workflows.',
        tools: ['SQL Server', 'Azure SQL Database', 'Python', 'ActiveBatch', 'SSIS', 'Sybase'],
      },
      {
        title: 'Application deployments on Azure',
        description: 'Worked across the full Azure deployment process, from source control and builds to containerized releases. Used GitHub, Jenkins, TeamCity, Docker, and Octopus Deploy across CI/CD workflows, Terraform for infrastructure as code, and Snyk for security scanning.',
        tools: ['Microsoft Azure', 'GitHub', 'Jenkins', 'TeamCity', 'Docker', 'Octopus Deploy', 'Terraform', 'Snyk'],
      },
      {
        title: 'On-call production support',
        description: 'Participated in the on-call rotation for production applications. Used observability tools to investigate issues and worked with Jira and ServiceNow to track engineering work and support requests.',
        tools: ['Observability tooling', 'Jira', 'ServiceNow', 'On-call support'],
      },
      {
        title: 'Monthly reporting and a Power Apps prototype',
        description: 'Built a Power BI dashboard for monthly reporting and integrated Power Automate into the reporting workflow. Designed a small Power Apps proof of concept to explore how a workflow could work as a low-code application.',
        tools: ['Power BI', 'Power Automate', 'Power Apps'],
      },
    ],
  },
  {
    company: 'Heptre Techworks',
    role: 'Lead Developer · 2023–2024',
    location: 'Remote',
    overview: 'Led development of two applications for one product, a full-stack web application and an Android app. Built features across the product while supporting the team through code reviews, documentation, and Scrum.',
    stories: [
      {
        title: 'Full-stack web application',
        description: 'Built a responsive web application with Angular and Tailwind CSS. Integrated Firebase authentication and real-time data updates so users could sign in and see changes as they happened.',
        tools: ['Angular', 'Tailwind CSS', 'Firebase'],
      },
      {
        title: 'Android development for the same product',
        description: 'Developed the Android application alongside the web application, giving the product two ways for users to access it.',
        tools: ['Android', 'Mobile development'],
      },
      {
        title: 'AI features inside the product',
        description: 'Integrated large language models for predictive text and chat. The predictive text helped users compose input, and the chatbot gave them a way to ask for help within the application.',
        tools: ['LLM integration', 'Predictive text', 'Chatbots'],
      },
      {
        title: 'Technical leadership and collaboration',
        description: 'Reviewed code, documented implementation decisions, and shared knowledge with teammates. Helped introduce Scrum to make development work and progress more visible.',
        tools: ['Code review', 'Documentation', 'Scrum', 'Git'],
      },
    ],
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Software Developer · 2021–2023',
    location: 'Chennai, India',
    overview: 'Built a sales analytics application with React and Java Spring Boot. Integrated Salesforce dashboard reporting into the application and worked on the data workflows and AI features behind the reporting experience.',
    stories: [
      {
        title: 'Full-stack development for sales analytics',
        description: 'Built React features and Java Spring Boot backend services for a database-backed sales analytics application. Connected the interface to backend APIs so users could access sales performance information within the product.',
        tools: ['React', 'Java', 'Spring Boot', 'JavaScript', 'API integration'],
      },
      {
        title: 'Salesforce dashboards inside the application',
        description: 'Integrated Salesforce Analytics dashboards into the application. Connected Salesforce Analytics with backend services for data synchronization and used Tableau CRM to present sales performance metrics.',
        tools: ['Salesforce Analytics', 'Tableau CRM', 'Dashboards'],
      },
      {
        title: 'Data collection and Salesforce Dataflows',
        description: 'Worked on data collection and Salesforce Dataflow workflows that prepared sales data for reporting. Used ETL processes and SAQL to work with the datasets behind the dashboards.',
        tools: ['Salesforce Dataflows', 'SAQL', 'ETL'],
      },
      {
        title: 'Machine learning for sales insights',
        description: 'Integrated machine learning models into the sales analytics application to surface insights alongside sales performance metrics.',
        tools: ['Machine learning', 'Sales analytics'],
      },
      {
        title: 'Faster application releases',
        description: 'Automated build and deployment pipelines using Azure DevOps and Docker. The work reduced deployment time by 40%.',
        tools: ['Azure DevOps', 'Docker', 'CI/CD'],
      },
    ],
  },
  {
    company: '3Edge Solutions',
    role: 'Software DevOps Intern · 2020–2021',
    location: 'Chennai, India',
    overview: 'Supported the Examination Discount App across deployment automation, API integration, and monitoring.',
    stories: [
      {
        title: 'Deployment and infrastructure support',
        description: 'Supported application infrastructure and deployment automation. Worked with Docker and Kubernetes and coordinated with teammates across functions to streamline release cycles.',
        tools: ['Docker', 'Kubernetes', 'Virtual machines', 'CI/CD'],
      },
      {
        title: 'Third-party API integration',
        description: 'Helped integrate third-party APIs used by the Examination Discount App and supported the application as those integrations were deployed.',
        tools: ['API integration'],
      },
      {
        title: 'Real-time monitoring',
        description: 'Set up Prometheus to give the team visibility into the running application and its infrastructure.',
        tools: ['Prometheus', 'Monitoring'],
      },
    ],
  },
]

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash)

  useEffect(() => {
    function onHashChange() {
      setRoute(window.location.hash)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (route === '#/reality') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('coming-soon')?.focus({ preventScroll: true })
    }
  }, [route])

  if (route === '#/reality') {
    return <main className="coming-soon"><h1 id="coming-soon" tabIndex={-1}>Coming soon</h1></main>
  }

  return <Portfolio />
}

function Portfolio() {
  const [position, setPosition] = useState(0)
  const [selected, setSelected] = useState(0)
  const [visited, setVisited] = useState([])
  const [progress, setProgress] = useState(-1)
  const [unsupportedQuestion, setUnsupportedQuestion] = useState(false)
  const dialog = useRef(null)
  const studioDialog = useRef(null)
  const station = stations[selected]
  const finished = progress === station.steps.length
  const steps = unsupportedQuestion ? ['Read question', 'Search sources', 'Report missing evidence'] : station.steps
  const result = unsupportedQuestion ? 'The sample documents do not contain a time estimate. Check the IT portal for the latest guidance.' : station.result

  useEffect(() => {
    if (progress < 0 || finished) return
    const timer = window.setTimeout(() => setProgress(progress + 1), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550)
    return () => window.clearTimeout(timer)
  }, [progress, finished])

  useEffect(() => {
    function openFromStudioLink() {
      const modal = studioDialog.current
      if (window.location.hash === '#studio' && !modal.open) {
        modal.showModal()
        modal.querySelector('.reality-board')?.focus({ preventScroll: true })
      }
    }

    openFromStudioLink()
    window.addEventListener('hashchange', openFromStudioLink)
    return () => window.removeEventListener('hashchange', openFromStudioLink)
  }, [])

  function openStudio() {
    const modal = studioDialog.current
    modal.showModal()
    window.requestAnimationFrame(() => {
      if (modal.open) modal.querySelector('.reality-board')?.focus({ preventScroll: true })
    })
  }

  function openStation(index) {
    setUnsupportedQuestion(false)
    setSelected(index)
    setPosition(index)
    setProgress(-1)
    setVisited(previous => previous.includes(index) ? previous : [...previous, index])
    dialog.current.showModal()
  }

  function move(event) {
    const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!direction) return
    event.preventDefault()
    const next = (position + direction + stations.length) % stations.length
    event.currentTarget.querySelectorAll('.station')[next].focus()
  }

  return (
    <>
      <header className="site-header wrap">
        <a className="monogram" href="#" aria-label="Monisha Govindaraj home">MG<span>.</span></a>
        <nav aria-label="Main navigation"><button className="studio-nav-button" type="button" onClick={openStudio} aria-haspopup="dialog">Studio</button><a href="#deployment">Featured work</a><a href="#experience">Experience</a><a href="#project">Projects</a><a href="#about">About</a><a href="#technologies">Technologies</a><a href="#education">Education</a><a href="#contact">Contact</a></nav>
      </header>
      <main className="wrap">
        <section className="hero hero-portfolio">
          <div className="intro">
            <p className="eyebrow"><i className="signal" /> Forward Deployed Engineer</p>
            <h1>Monisha<br /> Govindaraj<span>.</span></h1>
            <h2>Applied AI &amp; Software Delivery</h2>
            <p>I build AI tools for real workflows, integrate them with applications and data, and automate how software gets shipped.</p>
            <div className="actions"><button className="button primary" type="button" onClick={openStudio} aria-haspopup="dialog">Try Developer Studio <span aria-hidden="true">↗</span></button><a className="button" href="#/reality">Enter in Reality <span aria-hidden="true">↗</span></a></div>
          </div>

          <section className="studio" aria-labelledby="studio-title">
            <div className="studio-top"><h2 id="studio-title">Workstations</h2><span>{visited.length}/3 explored</span></div>
            <div className="room" onKeyDown={move}>
              <div className="window" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="floor" aria-hidden="true" />
              <div className="stations">
                {stations.map((item, index) => <button key={item.name} className="station" style={{ '--accent': item.color }} onFocus={() => setPosition(index)} onClick={() => openStation(index)}>
                  <span className="desk" aria-hidden="true"><span className="monitor">{item.icon}</span></span><span className="station-label">{item.name}</span>
                </button>)}
              </div>
              <div className="avatar-track" aria-hidden="true"><span className="avatar" style={{ '--position': position }}><i /><b /></span></div>
            </div>
            <p className="controls">Choose a station <span>·</span> <kbd>←</kbd> <kbd>→</kbd> to move</p>
          </section>
        </section>

        <section className="skills" aria-labelledby="skills-title">
          <h2 id="skills-title">Core skills</h2>
          <div className="skill-grid">{[1, 0, 2].map(index => {
            const item = stations[index]
            return <button key={item.name} style={{ '--accent': item.color }} onClick={() => openStation(index)}><span className="skill-icon" aria-hidden="true">{item.icon}</span><span><strong>{item.skill}</strong><small>{item.stack}</small></span><span aria-hidden="true">↗</span></button>
          })}</div>
        </section>

        <section className="portfolio-section deployment" id="deployment" aria-labelledby="deployment-title">
          <div className="deployment-header">
            <div>
              <p className="eyebrow">Featured work · Ontario Lottery and Gaming</p>
              <h2 id="deployment-title">Applied AI for employee workflows</h2>
              <p>I built internal software for employees using retrieval-augmented generation and an AI agent. My work at OLG also included Java Spring Boot and FastAPI services, Azure deployments, SQL migration across staging and production, and on-call support.</p>
            </div>
            <button className="button primary" type="button" onClick={() => openStation(0)}>Try the AI workflow <span aria-hidden="true">↗</span></button>
          </div>
          <div className="deployment-grid">
            <article><h3>Build around a workflow</h3><p>At OLG, I built software for employees. At Heptre, I led development across the web and Android apps for one product and integrated predictive text and chat.</p></article>
            <article><h3>Integrate systems</h3><p>At Cognizant, I built React and Spring Boot features and integrated Salesforce dashboards into the application. At OLG, I worked across React, FastAPI, and database systems.</p></article>
            <article><h3>Ship and support</h3><p>At Cognizant, I automated builds and releases with Azure DevOps and Docker. At 3Edge, I supported deployments and set up Prometheus monitoring.</p></article>
          </div>
        </section>
        <ExperienceTimeline roles={experience} />
        <PortfolioContent />
        <PortfolioContact />
      </main>

      <dialog className="developer-studio" ref={studioDialog} aria-labelledby="developer-studio-title">
        <form method="dialog"><button className="close" aria-label="Close Developer Studio">×</button></form>
        <h2 id="developer-studio-title">Developer Studio</h2>
        <DeploymentGame />
</dialog>

      <dialog ref={dialog} onClose={() => setProgress(-1)} aria-labelledby="station-title" style={{ '--accent': station.color }}>
        <form method="dialog"><button className="close" aria-label="Close station">×</button></form>
        <p className="eyebrow">Illustrative demo</p>
        <h2 id="station-title">{station.name}</h2>
        {selected === 0 && (
          <fieldset className="demo-options" disabled={progress >= 0 && !finished}>
            <legend>Choose a sample question</legend>
            <label><input type="radio" name="knowledge-check" checked={!unsupportedQuestion} onChange={() => { setUnsupportedQuestion(false); setProgress(-1) }} /> Supported by sources</label>
            <label><input type="radio" name="knowledge-check" checked={unsupportedQuestion} onChange={() => { setUnsupportedQuestion(true); setProgress(-1) }} /> Missing evidence</label>
          </fieldset>
        )}
        <div className="scenario"><p>{unsupportedQuestion ? 'How long does approval take?' : station.prompt}</p><button className="button primary" disabled={progress >= 0 && !finished} onClick={() => setProgress(0)}>{finished ? 'Run again' : station.action}</button></div>
        <ol className="sequence" aria-label="Workflow steps">{steps.map((step, index) => <li key={step} data-state={index < progress ? 'done' : index === progress ? 'running' : 'idle'}>{step}</li>)}</ol>
        <div aria-live="polite">
          {progress >= 0 && !finished && <p className="sr-only">{steps[progress]} in progress</p>}
          {finished && <p className="result">{result}</p>}
        </div>
        {finished && !unsupportedQuestion && station.sources?.map(([title, content]) => <details key={title}><summary>{title}</summary><p>{content}</p></details>)}
        <div className="work-note"><h3>From my experience</h3><p>{station.work}</p></div>
      </dialog>
    </>
  )
}



