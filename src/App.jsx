import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { projects } from './projects.js'
import './App.css'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const resumeUrl = import.meta.env.BASE_URL + 'Mya_Shwe_Sin_Hein_Resume.pdf'
const githubUrl = 'https://github.com/Emerald1302'
const linkedinUrl = 'https://www.linkedin.com/in/mya-shwe-sin-hein-090b49383'
const email = 'myashwe.s66@rsu.ac.th'
const sections = ['home', 'education', 'skills', 'work', 'about', 'contact']
const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
const skills = [
  { name: 'Frontend & mobile', icon: 'code', items: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Flutter'] },
  { name: 'Backend & databases', icon: 'database', items: ['Node.js', 'Express.js', 'FastAPI', 'Supabase', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB'] },
  { name: 'Programming', icon: 'terminal', items: ['Python', 'Dart'] },
  { name: 'Tools & design', icon: 'tools', items: ['Git', 'GitHub', 'Postman', 'Figma'] },
]
const filters = [
  { id: 'all', label: 'All projects' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
]

function getRoute() {
  const hash = window.location.hash.slice(1)
  if (hash === 'projects') return 'work'
  return sections.includes(hash) || projects.some((project) => project.id === hash) ? hash : 'home'
}

function Icon({ name, className = '' }) {
  const paths = {
    external: 'M5 19 19 5M6 5h13v13',
    right: 'M4 12h15m-6-6 6 6-6 6',
    down: 'M12 4v15m-6-6 6 6 6-6',
    download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
    close: 'm6 6 12 12M18 6 6 18',
    menu: 'M4 6h16M4 12h16M4 18h16',
    mail: 'M3 5h18v14H3zM3 5l9 8 9-8',
    github: 'M9 19c-4 1-4-2-6-2m12 4v-3.5c0-1 .3-1.8.7-2.2 2.3-.3 4.8-1.1 4.8-5A4 4 0 0 0 19 7c.1-.8.1-2-.5-3-1.4 0-3.5 1.6-3.5 1.6a12 12 0 0 0-6 0S6.9 4 5.5 4C4.9 5 4.9 6.2 5 7a4 4 0 0 0-1.5 3.3c0 3.9 2.5 4.7 4.8 5 .4.4.7 1.2.7 2.2V21',
    linkedin: 'M4 9h4v11H4zM6 4h.01M12 20V9h4v2c1-3 6-3 6 2v7h-4v-6c0-3-3-3-3 0v6',
    code: 'm8 6-6 6 6 6m8-12 6 6-6 6m-6 3 4-18',
    database: 'M3 5c0-4 18-4 18 0s-18 4-18 0Zm0 0v7c0 4 18 4 18 0V5M3 12v7c0 4 18 4 18 0v-7',
    terminal: 'M3 4h18v16H3zM7 8l4 4-4 4m6 0h4',
    tools: 'M14 6a5 5 0 0 0-6-4l3 3-3 3-3-3a5 5 0 0 0 4 6l8 8a2 2 0 0 0 3-3l-8-8c1-.5 2-1 2-2Z',
    location: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    education: 'm2 10 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v7',
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`size-4 shrink-0 ${className}`}><path d={paths[name]} /></svg>
}

function ExternalLink({ href, children, className = '', showIcon = true }) {
  return <a className={`inline-flex min-h-11 items-center justify-center gap-1.5 ${className}`} href={href} target="_blank" rel="noopener noreferrer">{children}{showIcon && <Icon name="external" />}</a>
}

function ResumeLink({ className = '' }) {
  return <a href={resumeUrl} download className={`inline-flex min-h-11 items-center justify-center gap-2 ${className}`}>Download résumé <Icon name="download" /></a>
}

function SocialLinks({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 ${className}`} aria-label="Social links">
      <a className="social-link" href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Icon name="github" className="size-5" /></a>
      <a className="social-link" href={linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Icon name="linkedin" className="size-5" /></a>
      <a className="social-link" href={`mailto:${email}`} aria-label="Email"><Icon name="mail" className="size-5" /></a>
    </div>
  )
}

function SectionHeading({ children, description }) {
  return <div className="section-heading"><h2 tabIndex={-1} className="section-title">{children}<span aria-hidden="true" className="text-lavender-deep">.</span></h2>{description && <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">{description}</p>}</div>
}

function ProjectInterfaceLink({ project, onPreview }) {
  return (
    <button type="button" className="interface-link flex min-h-11 cursor-pointer items-center gap-2.5 text-left text-sm font-medium text-muted-ink underline-offset-4 hover:text-lavender-deep hover:underline" onClick={() => onPreview(project)}>
      <img src={project.interface.src} alt="" className="h-9 w-16 rounded-md border border-line object-cover object-top" loading="lazy" />
      View interface
    </button>
  )
}

function ProjectCard({ project, selected, onSelect, onPreview, onClose }) {
  const detailsId = project.id + '-details'
  return (
    <article id={project.id} className={`project-card flex min-w-0 flex-col ${selected ? 'is-selected' : ''}`} data-reveal>
      <div className="project-card-inner">
        <div className="project-face project-front" aria-hidden={selected || undefined} inert={selected}>
          <div className={`project-art ${project.type === 'mobile' ? 'project-beauty' : ''}`} aria-label={`${project.name} project photos`}>
            {project.images.map((image) => <div className="photo-panel" key={image.alt}><img src={image.src} alt={image.alt} decoding="async" loading="lazy" /></div>)}
            <span className="project-badge">{project.status}</span>
          </div>
          <div className="flex flex-1 flex-col gap-2.5 p-4">
            <div>
              <p className="mb-1 text-xs font-medium text-lavender-deep">{project.category}</p>
              <h3 tabIndex={-1} className="text-xl font-semibold leading-tight tracking-[-0.025em]">{project.name}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">{project.cardDescription}</p>
            </div>
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">{project.stack.map((skill) => <li key={skill} className="tech-pill">{skill}</li>)}</ul>
            <ProjectInterfaceLink project={project} onPreview={onPreview} />
            <div className="mt-auto flex flex-col gap-1 border-t border-line pt-2.5">
              <ExternalLink href={project.link} className="project-primary rounded-md bg-lavender-deep px-3 py-2 text-sm font-semibold text-white hover:bg-ink">{project.linkLabel}</ExternalLink>
              <div className="flex flex-wrap justify-between gap-2">
                <button type="button" className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:text-lavender-deep" aria-expanded={selected} aria-controls={detailsId} onClick={() => onSelect(project.id)}>Project details</button>
                <ExternalLink href={project.repository} showIcon={false} className="text-sm underline underline-offset-4 hover:text-lavender-deep">{project.repositoryLabel}</ExternalLink>
              </div>
            </div>
          </div>
        </div>
        <div id={detailsId} className="project-face project-back gap-2.5 p-4" aria-hidden={!selected || undefined} inert={!selected}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-lavender-deep">Project details</span>
            <button type="button" onClick={onClose} className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md px-2 text-sm font-medium text-lavender-deep hover:bg-lavender-soft" aria-label={`Back to ${project.name} project card`}>Back <Icon name="close" /></button>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-lavender-deep">{project.category} · {project.status}</p>
            <h3 tabIndex={-1} className="text-xl font-semibold leading-tight tracking-[-0.025em]">{project.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-ink">{project.description}</p>
          </div>
          <div className="rounded-lg border border-line bg-paper p-2.5">
            <h4 className="mb-1 text-sm font-semibold">My contribution</h4>
            <p className="text-sm leading-relaxed text-muted-ink">{project.contribution}</p>
          </div>
          <div>
            <h4 className="mb-1 text-xs font-semibold text-muted-ink">Technologies</h4>
            <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">{project.stack.map((skill) => <li key={skill} className="tech-pill back-tech-pill">{skill}</li>)}</ul>
          </div>
          <ProjectInterfaceLink project={project} onPreview={onPreview} />
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-2.5">
            <ExternalLink href={project.link} className="project-primary rounded-md bg-lavender-deep px-4 py-2 text-sm font-semibold text-white hover:bg-ink">{project.linkLabel}</ExternalLink>
            <ExternalLink href={project.repository} showIcon={false} className="text-sm underline underline-offset-4 hover:text-lavender-deep">{project.repositoryLabel}</ExternalLink>
          </div>
        </div>
      </div>
    </article>
  )
}

function App() {
  const [route, setRoute] = useState(getRoute)
  const [activeSection, setActiveSection] = useState(() => sections.includes(route) ? route : 'work')
  const [projectFilter, setProjectFilter] = useState('all')
  const [menuOpen, setMenuOpen] = useState(false)
  const [previewProject, setPreviewProject] = useState(null)
  const selectedProject = projects.find((project) => project.id === route)
  const filteredProjects = projects.filter((project) => projectFilter === 'all' || project.type === projectFilter)
  const routeRef = useRef(route)
  const pendingScrollRef = useRef({ instant: true, focus: false })
  const pageRef = useRef(null)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)
  const dialogRef = useRef(null)

  const scrollToRoute = useCallback((next, { instant = false, focus = false, targetId, keepPosition = false } = {}) => {
    const isProject = projects.some((project) => project.id === next)
    const target = document.getElementById(targetId || next)
    if (!target) return
    const headerHeight = headerRef.current.offsetHeight
    pageRef.current.style.setProperty('--navigation-offset', headerHeight + 'px')
    target.classList.add('is-in-view')
    target.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-in-view'))
    if (focus) {
      const heading = isProject ? target.querySelector('.project-back h3') : target.querySelector('h1, h2, h3')
      heading?.focus({ preventScroll: true })
    }
    const top = target.getBoundingClientRect().top
    if (keepPosition && top >= headerHeight && top < window.innerHeight) return
    target.scrollIntoView({ block: 'start', behavior: instant || window.matchMedia(reducedMotionQuery).matches ? 'instant' : 'smooth' })
  }, [])

  const navigate = useCallback((next, { writeHistory = true, instant = false, focus = true, targetId, keepPosition = false } = {}) => {
    if (writeHistory && window.location.hash !== '#' + next) window.history.pushState(null, '', '#' + next)
    setMenuOpen(false)
    const project = projects.find((item) => item.id === next)
    if (project) setProjectFilter((filter) => filter === 'all' || filter === project.type ? filter : 'all')
    const options = { instant, focus, targetId, keepPosition }
    if (routeRef.current === next) {
      scrollToRoute(next, options)
      return
    }
    pendingScrollRef.current = options
    routeRef.current = next
    setRoute(next)
  }, [scrollToRoute])

  useLayoutEffect(() => {
    const options = pendingScrollRef.current
    if (!options) return
    pendingScrollRef.current = null
    scrollToRoute(route, options)
  }, [route, scrollToRoute])

  useEffect(() => {
    const restoreRoute = () => navigate(getRoute(), { writeHistory: false, instant: true, focus: false })
    const previousScrollRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    const frame = requestAnimationFrame(restoreRoute)
    window.addEventListener('hashchange', restoreRoute)
    window.addEventListener('popstate', restoreRoute)
    return () => {
      cancelAnimationFrame(frame)
      window.history.scrollRestoration = previousScrollRestoration
      window.removeEventListener('hashchange', restoreRoute)
      window.removeEventListener('popstate', restoreRoute)
    }
  }, [navigate])

  useEffect(() => {
    if (!menuOpen) return
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  useEffect(() => {
    const motion = window.matchMedia(reducedMotionQuery)
    const page = pageRef.current
    const header = headerRef.current
    let frameId = 0
    function updateScroll() {
      frameId = 0
      const offset = header.offsetHeight
      page.style.setProperty('--navigation-offset', offset + 'px')
      page.classList.toggle('motion-ready', !motion.matches)
      let section = 'home'
      const marker = offset + (window.innerHeight - offset) * 0.32
      for (const id of sections) {
        if (document.getElementById(id).getBoundingClientRect().top <= marker) section = id
      }
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY > 0 && window.scrollY >= maxScroll - 2) section = 'contact'
      setActiveSection(section)
      const hero = document.getElementById('home')
      hero.style.setProperty('--hero-shift', `${motion.matches ? 0 : Math.min(window.scrollY, hero.offsetHeight) * .12}px`)
      page.querySelectorAll('[data-reveal]:not(.is-in-view)').forEach((element) => {
        if (motion.matches || element.getBoundingClientRect().top < window.innerHeight * .96) element.classList.add('is-in-view')
      })
    }
    function scheduleUpdate() {
      if (!frameId) frameId = requestAnimationFrame(updateScroll)
    }
    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(page)
    resizeObserver.observe(header)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    motion.addEventListener('change', scheduleUpdate)
    scheduleUpdate()
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      motion.removeEventListener('change', scheduleUpdate)
      resizeObserver.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [projectFilter])

  function handleLink(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(id)
  }

  function openDetails(projectId) {
    navigate(projectId, { keepPosition: true })
  }

  function closeDetails() {
    navigate('work', { targetId: selectedProject.id, keepPosition: true })
  }

  function chooseFilter(filter) {
    setProjectFilter(filter)
    if (selectedProject && filter !== 'all' && filter !== selectedProject.type) {
      navigate('work', { instant: true, focus: false })
    }
  }

  function openPreview(project) {
    setPreviewProject(project)
    dialogRef.current.showModal()
  }

  return (
    <div ref={pageRef} className="portfolio min-h-screen bg-paper text-ink">
      <a className="skip-link" href="#work" onClick={(event) => handleLink(event, 'work')}>Skip to selected work</a>
      <header ref={headerRef} className="site-header">
        <div className="header-inner page-width">
          <a href="#home" onClick={(event) => handleLink(event, 'home')} aria-label="Mya Shwe Sin Hein, home" className="wordmark inline-flex min-h-11 items-center font-semibold tracking-[-0.035em] hover:text-lavender-deep">Mya Shwe Sin Hein</a>
          <nav id="main-navigation" className={`primary-nav ${menuOpen ? 'menu-open' : ''}`} aria-label="Main navigation">
            {navigation.map(({ id, label }) => <a key={id} href={'#' + id} onClick={(event) => handleLink(event, id)} aria-current={activeSection === id ? 'location' : undefined} className="nav-link">{label}</a>)}
          </nav>
          <button ref={menuButtonRef} type="button" className="menu-toggle cursor-pointer" aria-controls="main-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuOpen((open) => !open)}><Icon name={menuOpen ? 'close' : 'menu'} className="size-6" /></button>
        </div>
      </header>

      <main>
        <section id="home" className="hero" style={{ '--hero-backdrop': `url(${projects[0].interface.src})` }}>
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-content">
            <p className="availability"><span aria-hidden="true" className="availability-dot size-2 shrink-0 rounded-full bg-green-600" />Open to internships</p>
            <h1 tabIndex={-1} className="hero-title font-semibold tracking-[-0.04em]">I build thoughtful <span className="text-lavender-deep">web experiences.</span></h1>
            <p className="hero-description">I’m Mya Shwe Sin Hein, a Computer Science student at Rangsit University in Thailand, focused on creating responsive, user-friendly web interfaces using React, TypeScript and Tailwind CSS.</p>
            <div className="hero-actions">
              <a href="#work" onClick={(event) => handleLink(event, 'work')} className="primary-action inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper hover:bg-lavender-deep">View my work <Icon name="right" /></a>
              <ResumeLink className="resume-action rounded-full border border-lavender-line px-5 py-3 text-sm font-medium hover:bg-gallery" />
              <SocialLinks className="hero-social" />
            </div>
            <p className="hero-location flex items-center gap-2 text-sm text-muted-ink"><Icon name="location" />Myanmar · Thailand</p>
          </div>
          <a className="hero-scroll" href="#education" onClick={(event) => handleLink(event, 'education')} aria-label="Scroll to education"><Icon name="down" className="size-5" /></a>
        </section>

        <section id="education" className="portfolio-section bg-paper">
          <div className="page-width">
            <SectionHeading description="My academic background and ongoing technical learning.">Education &amp; certifications</SectionHeading>
            <div className="timeline" data-reveal>
              <article className="timeline-entry">
                <span className="timeline-marker" aria-hidden="true" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div><h3 className="text-xl font-semibold tracking-[-0.025em]">Bachelor’s degree in Computer Science</h3><p className="mt-1 flex items-center gap-2 text-sm text-muted-ink"><Icon name="education" />Rangsit University · Pathum Thani, Thailand</p></div>
                  <span className="timeline-date">Expected 2027</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-ink">GPA 3.89 / 4.00</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-ink">Relevant coursework includes database management, programming, computer vision and statistics.</p>
              </article>
              <article className="timeline-entry">
                <span className="timeline-marker" aria-hidden="true" />
                <h3 className="text-xl font-semibold tracking-[-0.025em]">Technical certifications</h3>
                <ul className="mt-3 grid gap-2 text-sm text-muted-ink sm:grid-cols-2">
                  <li>Claude Code 101</li>
                  <li>DataCamp Intermediate GitHub</li>
                  <li>DataCamp Intermediate Python</li>
                  <li>DataCamp Intermediate SQL</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="skills" className="portfolio-section bg-gallery">
          <div className="page-width">
            <SectionHeading>Technology stack</SectionHeading>
            <div className="skills-grid">
              {skills.map((group) => <article data-reveal key={group.name} className="skill-group"><h3 className="mb-4 flex items-center gap-2 border-b border-line pb-3 text-lg font-semibold"><Icon name={group.icon} className="size-5 text-lavender-deep" />{group.name}</h3><ul className="skill-items">{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul></article>)}
            </div>
          </div>
        </section>

        <section id="work" className="portfolio-section bg-paper">
          <div className="page-width">
            <SectionHeading>Featured projects</SectionHeading>
            <div className="project-filters" role="group" aria-label="Filter projects">
              {filters.map((filter) => <button key={filter.id} type="button" onClick={() => chooseFilter(filter.id)} className="filter-button cursor-pointer" aria-pressed={projectFilter === filter.id}>{filter.label}</button>)}
            </div>
            <div className="project-grid" data-count={filteredProjects.length}>
              {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} selected={selectedProject?.id === project.id} onSelect={openDetails} onPreview={openPreview} onClose={closeDetails} />)}
            </div>
          </div>
        </section>

        <section id="about" className="portfolio-section about-section bg-gallery">
          <div className="page-width">
            <div className="about-content" data-reveal>
              <SectionHeading>About me</SectionHeading>
              <p className="text-base leading-relaxed text-muted-ink sm:text-lg">I’m a Computer Science student from Myanmar, studying in Thailand. I enjoy building practical applications that bring together design, code and real-world needs. I’m currently expanding my skills in React and Supabase and looking for opportunities to contribute as a frontend development intern.</p>
              <ResumeLink className="mt-5 rounded-full border border-lavender-line px-5 py-3 text-sm font-medium hover:bg-lavender-soft" />
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-section contact-section bg-lavender-soft">
          <div className="page-width">
            <div className="contact-content" data-reveal>
              <SectionHeading>Let’s connect</SectionHeading>
              <p className="text-base leading-relaxed text-muted-ink">Open to internship opportunities and web development collaborations.</p>
              <a href={`mailto:${email}`} className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-lavender-deep"><Icon name="mail" />{email}</a>
              <SocialLinks className="mt-4 justify-center" />
            </div>
          </div>
        </section>
      </main>

      <dialog ref={dialogRef} className={`interface-dialog rounded-xl border border-line bg-paper p-4 text-ink sm:p-6 ${previewProject?.interface.portrait ? 'interface-portrait' : ''}`} aria-labelledby="interface-title" onClose={() => setPreviewProject(null)}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 id="interface-title" className="text-xl font-semibold tracking-[-0.03em]">{previewProject?.name} interface</h2>
          <button type="button" aria-label="Close interface preview" className="round-action cursor-pointer" onClick={() => dialogRef.current.close()}><Icon name="close" /></button>
        </div>
        {previewProject && <figure><img className="interface-image" src={previewProject.interface.src} alt={previewProject.interface.alt} /><figcaption className="mt-3 text-sm text-muted-ink">{previewProject.interface.caption}</figcaption></figure>}
      </dialog>
    </div>
  )
}

export default App
