import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Database,
  Server,
  Smartphone,
  Sparkles,
  Sun,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { blogArticles, experiences, processSteps, profile, projects, reasonsToWorkTogether, skills } from './siteData'

function PageMeta({ title, description, canonicalUrl }: { title: string; description: string; canonicalUrl?: string }) {
  const location = useLocation()

  useEffect(() => {
    document.title = title
    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) metaDescription.setAttribute('content', description)
    const canonical = document.querySelector('link[rel="canonical"]')
    const finalUrl = canonicalUrl ?? `${profile.website.replace(/\/$/, '')}${location.pathname}`
    if (canonical) canonical.setAttribute('href', finalUrl)
    const ogTitle = document.querySelector('meta[property="og:title"]')
    const ogDescription = document.querySelector('meta[property="og:description"]')
    const ogUrl = document.querySelector('meta[property="og:url"]')
    const twitterTitle = document.querySelector('meta[name="twitter:title"]')
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')
    if (ogTitle) ogTitle.setAttribute('content', title)
    if (ogDescription) ogDescription.setAttribute('content', description)
    if (ogUrl) ogUrl.setAttribute('content', finalUrl)
    if (twitterTitle) twitterTitle.setAttribute('content', title)
    if (twitterDescription) twitterDescription.setAttribute('content', description)
  }, [title, description, canonicalUrl, location.pathname])

  return null
}

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }

    const element = elementRef.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.12 })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={elementRef} className={`studio-reveal${visible ? ' is-visible' : ''} ${className}`}>{children}</div>
}

function AdZone({ enabled = false }: { enabled?: boolean }) {
  const location = useLocation()
  const allowedPaths = new Set(['/', '/about', '/projects', '/blog', '/contact'])
  if (!enabled || !allowedPaths.has(location.pathname)) return null

  return (
    <div className="ad-zone" aria-label="AdSense placement reserved for approved ads">
      <p>Ad space reserved for approved Google AdSense placement.</p>
    </div>
  )
}

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1))
      window.requestAnimationFrame(() => document.getElementById(targetId)?.scrollIntoView({ behavior, block: 'start' }))
    } else {
      window.scrollTo({ top: 0, behavior })
    }
  }, [location.pathname, location.hash])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-nav-section]'))
    if (!sections.length) return

    const observer = new IntersectionObserver((entries) => {
      const visibleSections = entries.filter((entry) => entry.isIntersecting)
      const current = visibleSections.sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (current) setActiveSection((current.target as HTMLElement).id)
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5, 1] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  const navItems = [
    { label: 'Work', to: '/#work', section: 'work' },
    { label: 'Services', to: '/#services', section: 'services' },
    { label: 'About', to: '/#about', section: 'about' },
    { label: 'Contact', to: '/#contact', section: 'contact' },
  ]

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Ankit Patel home page">
          <span className="brand-mark">a<span>.</span></span>
          <span className="brand-name">Ankit Patel<small>INDEPENDENT DEVELOPER</small></span>
        </Link>

        <nav id="main-navigation" className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = item.section
              ? location.pathname === '/' && activeSection === item.section
              : item.to === '/'
                ? location.pathname === '/' && activeSection === 'home'
                : location.pathname === item.to
            return (
            <Link key={item.to} to={item.to} aria-current={isActive ? (item.section ? 'location' : 'page') : undefined} onClick={() => setMenuOpen(false)} className={isActive ? 'nav-link active' : 'nav-link'}>
              {item.label}
            </Link>
            )
          })}
        </nav>

        <Link className="nav-cta" to="/#contact">Start a project <ArrowUpRight size={15} /></Link>

        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-pressed={theme === 'light'} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        <button className="mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="main-navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="footer section-wrap">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">a<span>.</span></span>
          <span className="brand-name">Ankit Patel<small>INDEPENDENT DEVELOPER</small></span>
        </Link>

        <div className="footer-links">
          <Link to="/#work">Work</Link>
          <Link to="/#services">Services</Link>
          <Link to="/#about">About</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/#contact">Contact</Link>
        </div>

        <div className="studio-footer-socials">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <span className="footer-copy">© {new Date().getFullYear()} Ankit Patel</span>
        <a className="back-top" href="#main-content">BACK TO TOP <ArrowUpRight size={13} /></a>
      </footer>
    </div>
  )
}

function HomePage() {
  const services = [
    { title: 'Web design & development', description: 'Considered, responsive websites that make your offer clear and give people a confident next step.' },
    { title: 'Web applications', description: 'Custom React experiences, dashboards and digital tools built around how your business works.' },
    { title: 'Mobile app development', description: 'React Native applications for iOS and Android, designed for useful everyday interactions.' },
    { title: 'E-commerce development', description: 'Thoughtful storefronts and checkout journeys that make browsing and buying feel straightforward.' },
    { title: 'Backend & API development', description: 'Node.js services, integrations and data flows that connect your product reliably.' },
  ]

  const homeJsonLd = useMemo(() => ({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${profile.website}#person`,
        name: profile.name,
        jobTitle: profile.role,
        email: profile.email,
        url: profile.website,
        sameAs: [profile.linkedin, profile.github],
        address: { '@type': 'PostalAddress', addressLocality: profile.location },
      },
      {
        '@type': 'WebSite',
        '@id': `${profile.website}#website`,
        name: `${profile.name} — Portfolio`,
        url: profile.website,
        publisher: { '@id': `${profile.website}#person` },
        inLanguage: 'en',
      },
    ],
  }), [])

  return (
    <>
      <PageMeta title="Freelance Web Developer & React Native Developer | Ankit Patel" description="Freelance React and React Native developer building modern websites, mobile apps, e-commerce stores and custom web applications for businesses worldwide." />
      <JsonLd data={homeJsonLd} />

      <section className="studio-hero" id="home" data-nav-section>
        <div className="studio-hero-inner">
          <div className="studio-hero-kicker studio-hero-enter"><span>INDEPENDENT DEVELOPER</span><span>VALSAD, INDIA · WORKING WORLDWIDE</span></div>
          <h1 className="studio-hero-title"><span>Digital</span><span>Experiences.</span><span className="studio-hero-last">Built to Move</span><span className="studio-hero-last">Businesses Forward<span className="studio-period">.</span></span></h1>
          <div className="studio-hero-bottom studio-hero-enter">
            <p>I design and develop websites, applications and digital experiences that help businesses turn ideas into reality.</p>
            <div className="studio-hero-links">
              <Link className="studio-link studio-link-dark" to="/#contact">Start a project <ArrowUpRight size={17} /></Link>
              <Link className="studio-link" to="/#work">Explore my work <ArrowDownRight size={17} /></Link>
            </div>
          </div>
          <div className="studio-hero-art studio-hero-enter" aria-hidden="true">
            <span className="studio-orbit studio-orbit-one" />
            <span className="studio-orbit studio-orbit-two" />
            <span className="studio-monogram">AP</span>
            <span className="studio-art-label">THOUGHTFUL BY DESIGN<br />BUILT FOR WHAT’S NEXT</span>
            <span className="studio-art-index">01 — 05</span>
          </div>
          <a className="studio-scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><span className="studio-scroll-line" /></a>
        </div>
      </section>

      <section className="studio-intro">
        <div className="studio-intro-index">01 / A PRACTICAL CREATIVE PARTNER</div>
        <p>Good digital work does more than look the part. <span>It makes the next step easier</span> — for your customers, your team and your business.</p>
        <a href="#about" className="studio-text-link">A little about me <ArrowDownRight size={16} /></a>
      </section>

      <section className="studio-work" id="work" data-nav-section>
        <div className="studio-section-heading">
          <Reveal><div><span className="studio-eyebrow">02 / SELECTED WORK</span><h2>Made to work.<br /><span>Built to feel right.</span></h2></div></Reveal>
          <Reveal><p>A selection of mobile and web products across logistics, operations, events and commerce.</p></Reveal>
        </div>
        <div className="studio-project-list">
          {projects.map((project, index) => (
            <Reveal className={`studio-project studio-project-${index % 2 ? 'reverse' : 'forward'}`} key={project.slug}>
              <Link className="studio-project-visual" to={`/projects/${project.slug}`} aria-label={`View ${project.name} case study`}>
                <div className="studio-project-art" role="img" aria-label={`${project.name} interface concept`}>
                  <ProjectVisual type={project.slug} />
                </div>
                <span className="studio-project-open"><ArrowUpRight size={20} /></span>
                <span className="studio-project-count">0{index + 1} / 0{projects.length}</span>
              </Link>
              <div className="studio-project-info">
                <span className="studio-eyebrow">{project.category}</span>
                <Link to={`/projects/${project.slug}`} className="studio-project-title"><h3>{project.name}</h3><ArrowUpRight size={22} /></Link>
                <p>{project.summary}</p>
                <div className="studio-tech-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <Link className="studio-text-link" to={`/projects/${project.slug}`}>Explore case study <ArrowRight size={16} /></Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="studio-services" id="services" data-nav-section>
        <div className="studio-section-heading studio-services-heading">
          <Reveal><div><span className="studio-eyebrow">03 / WHAT I DO</span><h2>Ideas into<br /><span>useful things.</span></h2></div></Reveal>
          <Reveal><p>Independent design-minded development, from the first conversation to the details that make a product work.</p></Reveal>
        </div>
        <div className="studio-service-list">
          {services.map((service, index) => (
            <Reveal className="studio-service-row" key={service.title}>
              <span className="studio-service-number">0{index + 1}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ArrowUpRight className="studio-service-arrow" size={19} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="studio-about" id="about" data-nav-section>
        <div className="studio-about-inner">
          <Reveal className="studio-about-label"><span className="studio-eyebrow">04 / A LITTLE ABOUT ME</span><span className="studio-about-mark">AP<span>.</span></span></Reveal>
          <Reveal className="studio-about-copy">
            <h2>Independent by nature.<br /><span>Thoughtful by design.</span></h2>
            <p>I’m Ankit, an independent developer bringing technical craft and creative thinking together to build digital products with a clear purpose. I care about how an experience feels, how it works, and how easily it can grow with the people who use it.</p>
            <p>From mobile applications to web platforms, I work across the details and the bigger picture — making considered choices that serve real business needs.</p>
            <div className="studio-skills"><span>React</span><span>React Native</span><span>JavaScript</span><span>TypeScript</span><span>Node.js</span><span>Express.js</span><span>MongoDB</span><span>Redux</span><span>API integrations</span></div>
            <a className="studio-text-link" href={profile.github} target="_blank" rel="noreferrer">Explore GitHub <ArrowUpRight size={16} /></a>
          </Reveal>
        </div>
      </section>

      <section className="studio-process" id="process">
        <div className="studio-section-heading">
          <Reveal><div><span className="studio-eyebrow">05 / THE PROCESS</span><h2>Clear steps.<br /><span>Good work.</span></h2></div></Reveal>
          <Reveal><p>A collaborative process keeps the project focused, the decisions grounded and the outcome aligned with your goals.</p></Reveal>
        </div>
        <div className="studio-process-list">
          {processSteps.slice(0, 5).map((step, index) => (
            <Reveal className="studio-process-row" key={step.title}>
              <span className="studio-process-number">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="studio-contact" id="contact" data-nav-section>
        <div className="studio-contact-inner">
          <Reveal className="studio-contact-copy">
            <span className="studio-eyebrow">06 / YOUR NEXT MOVE</span>
            <h2>Have an idea?<br /><span>Let’s build something great.</span></h2>
            <p>Tell me a little about what you’re planning. I’ll get back to you with a thoughtful response and a practical next step.</p>
            <a className="studio-contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={18} /></a>
            <div className="studio-contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
            </div>
          </Reveal>
          <Reveal className="studio-contact-form-wrap">
            <p className="studio-eyebrow">LET’S TALK ABOUT YOUR PROJECT</p>
            <ProjectInquiryForm />
          </Reveal>
        </div>
      </section>

      <AdZone enabled={false} />
    </>
  )
}

function AboutPage() {
  return (
    <>
      <PageMeta title="About | Ankit Patel" description="Learn about Ankit Patel, a React Native and React.js developer focused on reliable product delivery, mobile UX, and practical engineering." canonicalUrl="https://www.ankitdeveloper.in/about" />
      <div className="page-shell section-wrap">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> ABOUT</span>
          <h1>Building products people can trust.</h1>
          <p>I’m a mobile and web developer focused on clear user experiences, dependable engineering, and practical product delivery.</p>
        </header>

        <div className="content-grid two-col">
          <article className="content-card">
            <h2>Overview</h2>
            <p>I work across React Native and React.js to create digital products that feel polished, work reliably, and solve real operational problems.</p>
            <p>My background has included logistics, inventory workflows, employee systems, event booking, and commerce experiences. That range has shaped how I think about product design, integration complexity, and engineering trade-offs.</p>
          </article>

          <aside className="content-card accent-panel">
            <h3>Core focus</h3>
            <ul className="check-list">
              <li>Mobile app architecture with real-world integrations</li>
              <li>Readable UI, product clarity, and smooth interactions</li>
              <li>Workflow-driven features for operations teams</li>
              <li>Web experiences optimized for usability and performance</li>
            </ul>
          </aside>
        </div>

        <div className="page-section">
          <SectionHeading eyebrow="SKILLS" title="What I bring to a product team." note="A mix of engineering discipline and product-minded thinking." />
          <div className="skills-grid multi-lines">
            {skills.map((group) => (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-top"><span className="skill-icon"><SkillIcon icon={group.icon} /></span><span className="skill-index">•</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

function ProjectsPage() {
  return (
    <>
      <PageMeta title="Projects | Ankit Patel" description="Case studies spanning React Native, web products, logistics, warehouse workflows, event booking, and commerce experiences." canonicalUrl="https://www.ankitdeveloper.in/projects" />
      <div className="page-shell section-wrap">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> FEATURED PROJECTS</span>
          <h1>Solutions designed for real workflows.</h1>
          <p>Selected work across transportation, inventory operations, workforce tools, events, and commerce.</p>
        </header>

        <div className="project-list page-project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className="project-card-visual"><ProjectVisual type={project.slug} /></div>
              <div className="project-card-body">
                <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
                <div className="project-title-row"><h3>{project.name}</h3><span className="project-number">•</span></div>
                <p>{project.summary}</p>
                <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-card-bottom">
                  <Link className="project-link" to={`/projects/${project.slug}`}>Read case study <ArrowUpRight size={14} /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}

function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) return <NotFoundPage />

  return (
    <>
      <PageMeta title={`${project.name} | Ankit Patel`} description={project.summary} canonicalUrl={`https://www.ankitdeveloper.in/projects/${project.slug}`} />
      <div className="page-shell section-wrap case-study">
        <header className="page-hero">
          <span className="eyebrow"><span className="eyebrow-dot" /> {project.category}</span>
          <h1>{project.name}</h1>
          <p>{project.tagline}</p>
        </header>

        <div className="content-grid case-grid">
          <div className="content-card case-main">
            <section>
              <h2>Project overview</h2>
              <p>{project.summary}</p>
            </section>
            <section>
              <h2>The problem</h2>
              <p>{project.problem}</p>
            </section>
            <section>
              <h2>My role and responsibilities</h2>
              <p>{project.role}</p>
              <ul className="bullet-list">{project.responsibilities.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h2>Key features</h2>
              <ul className="bullet-list">{project.features.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h2>Challenges and solutions</h2>
              <ul className="bullet-list">{project.challenges.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h2>Outcome</h2>
              <p>{project.outcome}</p>
            </section>
          </div>

          <aside className="content-card case-sidebar">
            <div className="project-visual-detail"><ProjectVisual type={project.slug} /></div>
            <div className="meta-block">
              <h3>Project details</h3>
              <dl>
                <div><dt>Category</dt><dd>{project.category}</dd></div>
                <div><dt>Type</dt><dd>{project.year}</dd></div>
              </dl>
            </div>
            <div className="meta-block">
              <h3>Stack</h3>
              <div className="project-tags compact-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function BlogPage() {
  const publishedArticles = blogArticles.filter((article) => article.status === 'published')
  const drafts = blogArticles.filter((article) => article.status === 'draft')

  return (
    <>
      <PageMeta title="Blog | Ankit Patel" description="Technical articles on React Native performance, payments, deployment, APIs, and practical product engineering insights." canonicalUrl="https://www.ankitdeveloper.in/blog" />
      <div className="page-shell section-wrap">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> TECHNICAL BLOG</span>
          <h1>Writing about product engineering and modern frontend work.</h1>
          <p>Practical notes on mobile and web products, build reliability, integrations, and product thinking.</p>
        </header>

        <div className="article-grid">
          {publishedArticles.map((article) => (
            <article className="article-card" key={article.slug}>
              <div className="article-topline"><span>{article.categories[0]}</span><span>{article.readTime}</span></div>
              <h2>{article.title}</h2>
              <p>{article.excerpt}</p>
              <div className="article-footer">
                <Link to={`/blog/${article.slug}`}>Read article <ArrowRight size={15} /></Link>
                <time>{new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time>
              </div>
            </article>
          ))}
        </div>

        {drafts.length > 0 && (
          <div className="page-section">
            <SectionHeading eyebrow="DRAFTS" title="Unpublished drafts" note="These are intentionally kept out of the public index until they are ready to be published." />
            <div className="draft-list">{drafts.map((draft) => <div className="draft-item" key={draft.slug}><span>{draft.title}</span><strong>Unpublished</strong></div>)}</div>
          </div>
        )}
      </div>
    </>
  )
}

function BlogArticlePage() {
  const { slug } = useParams()
  const article = blogArticles.find((item) => item.slug === slug)

  if (!article) return <NotFoundPage />
  if (article.status !== 'published') return <NotFoundPage />

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    author: { '@type': 'Person', name: profile.name },
    datePublished: article.publishedAt,
    mainEntityOfPage: `https://www.ankitdeveloper.in/blog/${article.slug}`,
  }

  return (
    <>
      <PageMeta title={`${article.title} | Ankit Patel`} description={article.excerpt} canonicalUrl={`https://www.ankitdeveloper.in/blog/${article.slug}`} />
      <JsonLd data={jsonLd} />

      <div className="page-shell section-wrap article-page">
        <header className="page-hero article-hero">
          <span className="eyebrow"><span className="eyebrow-dot" /> {article.categories.join(' · ')}</span>
          <h1>{article.title}</h1>
          <div className="article-meta-row"><span>{profile.name}</span><span>{article.readTime}</span><time>{new Date(article.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</time></div>
          <p>{article.excerpt}</p>
        </header>

        <div className="article-layout">
          <article className="content-card article-body">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <div className="article-conclusion"><h2>Conclusion</h2><p>Good engineering is rarely about doing more things at once. It is about choosing the right constraints, eliminating unnecessary friction, and keeping the product dependable as it grows.</p></div>
          </article>

          <aside className="content-card article-sidebar">
            <h3>Related reading</h3>
            <ul className="related-list">{blogArticles.filter((item) => item.status === 'published' && item.slug !== article.slug).slice(0, 3).map((item) => <li key={item.slug}><Link to={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul>
          </aside>
        </div>
      </div>
    </>
  )
}

function ProjectInquiryForm() {
  const [formData, setFormData] = useState({ name: '', email: '', projectType: '', budget: '', message: '' })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [emailDraft, setEmailDraft] = useState('')

  const validate = () => {
    const nextErrors: { [key: string]: string } = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!formData.email.trim()) nextErrors.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email address.'
    if (!formData.projectType.trim()) nextErrors.projectType = 'Select a project type.'
    if (!formData.message.trim()) nextErrors.message = 'Message is required.'
    else if (formData.message.trim().length < 20) nextErrors.message = 'Please share a few more details.'
    return nextErrors
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setEmailDraft('')
      window.requestAnimationFrame(() => document.querySelector<HTMLElement>('.contact-form [aria-invalid="true"]')?.focus())
      return
    }

    const subject = encodeURIComponent(`Project inquiry: ${formData.projectType.trim()}`)
    const budgetLine = formData.budget.trim() ? `\nBudget: ${formData.budget.trim()}` : ''
    const body = encodeURIComponent(`Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nProject type: ${formData.projectType.trim()}${budgetLine}\n\n${formData.message.trim()}`)
    setEmailDraft(`mailto:${profile.email}?subject=${subject}&body=${body}`)
  }

  return (
    <form className="contact-form studio-inquiry-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>Name</span>
        <input type="text" autoComplete="name" required aria-invalid={Boolean(errors.name)} value={formData.name} onChange={(event) => { setEmailDraft(''); setFormData({ ...formData, name: event.target.value }) }} />
        {errors.name && <small role="alert">{errors.name}</small>}
      </label>

      <label>
        <span>Email</span>
        <input type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} value={formData.email} onChange={(event) => { setEmailDraft(''); setFormData({ ...formData, email: event.target.value }) }} />
        {errors.email && <small role="alert">{errors.email}</small>}
      </label>

      <label>
        <span>Project type</span>
        <select required aria-invalid={Boolean(errors.projectType)} value={formData.projectType} onChange={(event) => { setEmailDraft(''); setFormData({ ...formData, projectType: event.target.value }) }}>
          <option value="">Select a project type</option>
          <option>Website Development</option>
          <option>React Web Development</option>
          <option>React Native Mobile App</option>
          <option>E-commerce Development</option>
          <option>Custom Web Application</option>
          <option>API &amp; Backend Development</option>
          <option>Other</option>
        </select>
        {errors.projectType && <small role="alert">{errors.projectType}</small>}
      </label>

      <label>
        <span>Budget <em>(optional)</em></span>
        <input type="text" placeholder="Example: USD 2,000–5,000" value={formData.budget} onChange={(event) => { setEmailDraft(''); setFormData({ ...formData, budget: event.target.value }) }} />
      </label>

      <label>
        <span>Project description</span>
        <textarea required aria-invalid={Boolean(errors.message)} value={formData.message} onChange={(event) => { setEmailDraft(''); setFormData({ ...formData, message: event.target.value }) }} rows={5} />
        {errors.message && <small role="alert">{errors.message}</small>}
      </label>

      <button className="studio-link studio-link-dark studio-form-submit" type="submit">Let’s talk about your project <ArrowUpRight size={17} /></button>
      {emailDraft && <p className="form-success" role="status">Your message has not been sent. <a href={emailDraft}>Open your email draft</a> and press Send in your mail app.</p>}
    </form>
  )
}

function ContactPage() {
  return (
    <>
      <PageMeta title="Contact | Ankit Patel" description="Contact Ankit Patel for React Native and React.js consulting, product development, or technical collaboration." canonicalUrl="https://www.ankitdeveloper.in/contact" />
      <div className="page-shell section-wrap contact-page-shell">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> CONTACT</span>
          <h1>Let’s Discuss Your Project.</h1>
          <p>Get a free project estimate and a practical next step for your website or application.</p>
        </header>

        <div className="content-grid contact-layout">
          <div className="content-card">
            <h2>Send a message</h2>
            <ProjectInquiryForm />
          </div>
          <aside className="content-card contact-sidebar">
            <h3>Direct contact</h3>
            <div className="contact-detail"><Mail size={16} /><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <div className="contact-detail"><Smartphone size={16} /><a href={`tel:${profile.phone}`}>{profile.phone}</a></div>
            <div className="contact-detail"><MapPin size={16} /><span>{profile.location}</span></div>
            <div className="social-stack">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
              <a href={`https://wa.me/91${profile.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><Smartphone size={16} /> WhatsApp</a>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function PrivacyPage() {
  return (
    <>
      <PageMeta title="Privacy Policy | Ankit Patel" description="Privacy policy for the Ankit Patel portfolio website, covering analytics, cookies, ads, and contact forms." canonicalUrl="https://www.ankitdeveloper.in/privacy-policy" />
      <div className="page-shell section-wrap legal-page">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> PRIVACY POLICY</span>
          <h1>Privacy policy</h1>
        </header>

        <div className="content-card legal-card">
          <p>This website is operated by Ankit Patel. We respect your privacy and aim to be transparent about the data we collect and why.</p>
          <h2>Information we collect</h2>
          <p>We may collect information you provide directly, such as when you contact us through the website or email. This may include your name, email address, and message content.</p>
          <h2>Analytics and cookies</h2>
          <p>We may use analytics tools and basic cookies to understand traffic trends, measure website performance, and improve content quality. These tools may collect standard usage information such as browser type, device type, pages visited, and referral information.</p>
          <h2>Advertising</h2>
          <p>The site may use Google AdSense or similar advertising services only after a compliant and approved configuration is in place. Advertising partners may use cookies or similar technologies to provide personalised or contextual ads. We do not intentionally collect sensitive personal data for advertising purposes.</p>
          <h2>Contact information</h2>
          <p>If you contact us using the form or email, we use that information only to respond to your inquiry, evaluate a project opportunity, or provide the information requested.</p>
          <h2>Third-party links</h2>
          <p>Our website may contain links to external websites, including GitHub, LinkedIn, Google Play, and other project references. We are not responsible for the privacy practices or content of those external sites.</p>
          <h2>Changes</h2>
          <p>We may update this policy from time to time to reflect website practices or legal requirements. Continued use of the site indicates acceptance of the updated policy.</p>
        </div>
      </div>
    </>
  )
}

function TermsPage() {
  return (
    <>
      <PageMeta title="Terms and Conditions | Ankit Patel" description="Terms and conditions for the personal portfolio website and related client communication." canonicalUrl="https://www.ankitdeveloper.in/terms-and-conditions" />
      <div className="page-shell section-wrap legal-page">
        <header className="page-hero compact">
          <span className="eyebrow"><span className="eyebrow-dot" /> TERMS AND CONDITIONS</span>
          <h1>Website terms</h1>
        </header>

        <div className="content-card legal-card">
          <p>By using this website, you agree to these terms and conditions. The website is provided for informational and professional portfolio purposes.</p>
          <h2>Content</h2>
          <p>The content on this website is intended to describe my professional work, technical background, project experience, and contact information. It is provided for informational purposes only.</p>
          <h2>Professional relationship</h2>
          <p>Any contact or inquiry sent via the website does not create an attorney-client, employment, or binding contractual relationship unless separately agreed in writing.</p>
          <h2>Intellectual property</h2>
          <p>All text, design elements, code examples, and project descriptions are the property of the site owner unless clearly cited otherwise. You may not reproduce or repurpose the content without permission.</p>
          <h2>External links</h2>
          <p>We may link to external products, social profiles, or partner websites. We are not responsible for the content or availability of external websites.</p>
          <h2>Limitation of liability</h2>
          <p>This website is provided on an “as is” basis. We do not guarantee uninterrupted availability, complete accuracy, or suitability for every purpose.</p>
          <h2>Changes</h2>
          <p>We may update these terms without prior notice. Continued use of the website after updates indicates acceptance of the revised terms.</p>
        </div>
      </div>
    </>
  )
}

function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found | Ankit Patel" description="The requested page could not be found on the Ankit Patel portfolio website." canonicalUrl="https://www.ankitdeveloper.in/404" />
      <div className="page-shell section-wrap not-found-shell">
        <div className="not-found-card">
          <span className="eyebrow"><span className="eyebrow-dot" /> 404</span>
          <h1>Page not found.</h1>
          <p>The page you’re looking for doesn’t exist or may have moved. Let’s get you back to a useful place.</p>
          <div className="not-found-actions">
            <Link className="button button-primary" to="/">Back home</Link>
            <Link className="button button-quiet" to="/projects">View projects</Link>
          </div>
        </div>
      </div>
    </>
  )
}

function SkillIcon({ icon }: { icon: string }) {
  if (icon === 'smartphone') return <Smartphone size={19} />
  if (icon === 'globe') return <Globe2 size={19} />
  if (icon === 'layers') return <Layers3 size={19} />
  if (icon === 'server') return <Server size={19} />
  if (icon === 'database') return <Database size={19} />
  if (icon === 'tools') return <Wrench size={19} />
  return <Zap size={19} />
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'yellowsoft-taxi-service')
    return (
      <div className="project-visual visual-taxi">
        <div className="map-grid" />
        <svg className="map-route" viewBox="0 0 440 210" aria-hidden="true">
          <path d="M 28 166 C 74 160, 75 96, 135 104 S 198 160, 236 113 S 300 38, 340 72 S 390 104, 414 42" fill="none" stroke="#69a9ff" strokeWidth="3" strokeDasharray="5 7" />
          <circle cx="28" cy="166" r="6" fill="#69a9ff" />
          <circle cx="414" cy="42" r="6" fill="#69a9ff" />
        </svg>
        <div className="map-pin pin-a">A</div>
        <div className="map-pin pin-b">B</div>
        <div className="mini-car">↗</div>
        <span className="visual-caption">LIVE RIDE · TRACKING</span>
      </div>
    )

  if (type === 'warehouse-management-system')
    return (
      <div className="project-visual visual-warehouse">
        <div className="warehouse-card">
          <span className="mono-label">INVENTORY / LIVE</span>
          <div className="inventory-row"><span className="barcode">▥</span><span><b>SKU-2048</b><small>Storage bin A-12</small></span><i>+24</i></div>
          <div className="inventory-row"><span className="barcode">▥</span><span><b>SKU-8312</b><small>Storage bin C-04</small></span><i>+08</i></div>
          <div className="scan-line" />
        </div>
        <div className="rfid-orb">RFID<span>SCAN READY</span></div>
      </div>
    )

  if (type === 'project-management-system')
    return (
      <div className="project-visual visual-project">
        <div className="task-board">
          <div className="task-head"><span>SPRINT BOARD</span><span>•••</span></div>
          <div className="task-column">
            <small>IN PROGRESS <b>02</b></small>
            <div className="task-card"><i className="task-blue" /><b>Mobile UI refresh</b><span>Design system · 4 tasks</span></div>
            <div className="task-card"><i className="task-purple" /><b>API integration</b><span>Employee module</span></div>
          </div>
          <div className="task-footer"><span>◉ Team workspace</span><span>↗</span></div>
        </div>
      </div>
    )

  if (type === 'table-visit-inc')
    return (
      <div className="project-visual visual-table">
        <div className="event-card">
          <span className="mono-label">UPCOMING EVENT</span>
          <div className="event-art"><div className="event-ring ring-one" /><div className="event-ring ring-two" /><span>TV</span></div>
          <div className="event-info"><div><b>Late Night Social</b><small>Table reservation confirmed</small></div><span className="confirm"><Check size={14} /></span></div>
        </div>
      </div>
    )

  return (
    <div className="project-visual visual-kunj">
      <div className="product-bottle bottle-one" />
      <div className="product-bottle bottle-two" />
      <div className="visual-label">KUNJ <span>SKINCARE / DAILY RITUAL</span></div>
      <div className="visual-orb" />
    </div>
  )
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return (
    <div className="section-heading">
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </div>
  )
}

export default function App() {
  return <AppLayout />
}
