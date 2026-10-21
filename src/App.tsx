import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, Code2, ExternalLink, Github,
  Globe2, Layers3, Linkedin, Mail, MapPin, Menu, Smartphone, X, Zap,
} from 'lucide-react'

const profile = {
  name: 'Ankit Patel',
  role: 'React Native & React Developer',
  email: 'abpatel147@gmail.com',
  phone: '9099359409',
  location: 'Valsad, Gujarat, India',
  linkedin: 'https://www.linkedin.com/in/ankit-patel-005668176/',
  github: 'https://github.com/ankit123409',
  resume: 'https://drive.google.com/file/d/16Emo-Xzgat55HH4D_gb_o3lFh003B8Na/view?usp=sharing',
}

const skills = [
  { title: 'Mobile development', icon: Smartphone, items: ['React Native', 'Android', 'iOS', 'React Native Config'] },
  { title: 'Web development', icon: Globe2, items: ['React.js', 'JavaScript', 'TypeScript', 'Responsive UI'] },
  { title: 'State & data', icon: Layers3, items: ['Redux Toolkit', 'REST APIs', 'Firebase', 'Socket.io'] },
  { title: 'Integrations', icon: Zap, items: ['Google Maps', 'Stripe', 'Razorpay', 'Git & GitHub'] },
]

const projects = [
  {
    number: '01', name: 'YellowSoft Taxi Service', category: 'MOBILE · LOGISTICS', year: 'Product',
    description: 'A white-label ride-hailing platform with dedicated rider and driver experiences, live location updates, and flexible product branding.',
    tags: ['React Native', 'Google Maps', 'Socket.io', 'Firebase', 'Stripe'],
    href: 'https://play.google.com/store/apps/developer?id=YelowSoft+Inc&hl=en_IN',
    visual: 'taxi', icon: '↗',
  },
  {
    number: '02', name: 'Warehouse Management System', category: 'MOBILE · INVENTORY', year: 'Enterprise',
    description: 'A rugged-device inventory workflow for RFID and barcode scanning, from receiving and put-away to picking, packing, and shipping.',
    tags: ['React Native', 'Chainway C72', 'RFID', 'Offline Sync'],
    href: '', visual: 'warehouse', icon: '▦',
  },
  {
    number: '03', name: 'Project Management System', category: 'MOBILE · PRODUCTIVITY', year: 'Enterprise',
    description: 'An employee and project workspace connecting attendance, leave requests, work-from-home workflows, sprints, tasks, and releases.',
    tags: ['React Native', 'Firebase', 'Redux Toolkit', 'Role-based Access'],
    href: 'https://play.google.com/store/apps/details?id=com.bizworkhq&hl=en_IN', visual: 'project', icon: '⌘',
  },
  {
    number: '04', name: 'Table Visit Inc.', category: 'MOBILE · EVENTS', year: 'Consumer app',
    description: 'A club table-booking and event RSVP experience with instant booking updates and secure in-app payments.',
    tags: ['React Native', 'Socket.io', 'Apple Pay', 'Stripe'],
    href: 'https://play.google.com/store/apps/details?id=com.tablevisit.app&hl=en_IN', visual: 'table', icon: '✳',
  },
  {
    number: '05', name: 'Kunj Skin', category: 'WEB · E-COMMERCE', year: 'Live website',
    description: 'A skincare commerce experience covering product discovery, cart and order flows, coupons, payments, and shipping integration.',
    tags: ['React.js', 'Node.js APIs', 'Razorpay', 'E-commerce'],
    href: 'https://www.kunjskin.in/', visual: 'kunj', icon: '↗',
  },
]

const experiences = [
  { role: 'React Native Developer', company: 'Peerbits Solution Pvt. Ltd.', period: 'Professional experience', detail: 'Building and maintaining cross-platform mobile applications, API integrations, reusable UI components, and production-ready app experiences.' },
  { role: 'Product-focused development', company: 'Mobile & web projects', period: 'Across 5 projects', detail: 'Worked across ride-hailing, warehouse operations, project management, event bookings, and e-commerce — balancing usability, reliability, and delivery.' },
]

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } } }

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="section-heading">
    <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
    <h2>{title}</h2>
    {note && <p>{note}</p>}
  </motion.div>
}

function ProjectVisual({ type }: { type: string }) {
  if (type === 'kunj') return <div className="project-visual visual-kunj"><div className="product-bottle bottle-one" /><div className="product-bottle bottle-two" /><div className="visual-label">KUNJ <span>SKINCARE / DAILY RITUAL</span></div><div className="visual-orb" /></div>
  if (type === 'taxi') return <div className="project-visual visual-taxi"><div className="map-grid" /><svg className="map-route" viewBox="0 0 440 210" aria-hidden="true"><path d="M 28 166 C 74 160, 75 96, 135 104 S 198 160, 236 113 S 300 38, 340 72 S 390 104, 414 42" fill="none" stroke="#69a9ff" strokeWidth="3" strokeDasharray="5 7"/><circle cx="28" cy="166" r="6" fill="#69a9ff"/><circle cx="414" cy="42" r="6" fill="#69a9ff"/></svg><div className="map-pin pin-a">A</div><div className="map-pin pin-b">B</div><div className="mini-car">↗</div><span className="visual-caption">LIVE RIDE · TRACKING</span></div>
  if (type === 'warehouse') return <div className="project-visual visual-warehouse"><div className="warehouse-card"><span className="mono-label">INVENTORY / LIVE</span><div className="inventory-row"><span className="barcode">▥</span><span><b>SKU-2048</b><small>Storage bin A-12</small></span><i>+24</i></div><div className="inventory-row"><span className="barcode">▥</span><span><b>SKU-8312</b><small>Storage bin C-04</small></span><i>+08</i></div><div className="scan-line" /></div><div className="rfid-orb">RFID<span>SCAN READY</span></div></div>
  if (type === 'project') return <div className="project-visual visual-project"><div className="task-board"><div className="task-head"><span>SPRINT BOARD</span><span>•••</span></div><div className="task-column"><small>IN PROGRESS <b>02</b></small><div className="task-card"><i className="task-blue"/><b>Mobile UI refresh</b><span>Design system · 4 tasks</span></div><div className="task-card"><i className="task-purple"/><b>API integration</b><span>Employee module</span></div></div><div className="task-footer"><span>◉  Team workspace</span><span>↗</span></div></div></div>
  return <div className="project-visual visual-table"><div className="event-card"><span className="mono-label">UPCOMING EVENT</span><div className="event-art"><div className="event-ring ring-one"/><div className="event-ring ring-two"/><span>TV</span></div><div className="event-info"><div><b>Late Night Social</b><small>Table reservation confirmed</small></div><span className="confirm"><Check size={14}/></span></div></div></div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'], ['Projects', '#projects'], ['Contact', '#contact']]
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { window.location.href = `mailto:${profile.email}` }
  }

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <a className="brand" href="#home" aria-label="Ankit Patel home"><span className="brand-mark">a<span>.</span></span><span className="brand-name">ANKIT PATEL<small>DEVELOPER PORTFOLIO</small></span></a>
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}><span className="availability-dot"/> AVAILABLE FOR FREELANCE PROJECTS</motion.div>
          <motion.p className="hero-intro" initial="hidden" animate="visible" variants={reveal}>Hey, I’m <span>Ankit Patel.</span></motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { delay: .12, duration: .65 } } }}>I build apps<br/>that <span className="gradient-text">feel effortless.</span></motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35, duration: .6 }}>React Native & React developer crafting scalable mobile applications and thoughtful web experiences — from the first pixel to production.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45 }}><a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17}/></a><a className="button button-quiet" href={profile.resume} target="_blank" rel="noreferrer">View resume <ArrowUpRight size={16}/></a></motion.div>
          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .6 }}><span>FIND ME ON</span><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><span className="social-divider"/><span className="location"><MapPin size={13}/> {profile.location}</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: .2, duration: .7 }} aria-label="Abstract developer illustration">
          <div className="art-grid"/><div className="art-ring ring-large"/><div className="art-ring ring-small"/><div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          <div className="code-window"><div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>ankit.tsx</span><span className="window-status">● LIVE</span></div><div className="code-content"><div><span className="line-no">01</span><span className="code-muted">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="code-green">'Ankit Patel'</span>,</div><div><span className="line-no">03</span>&nbsp;&nbsp;focus: <span className="code-green">'Mobile + Web'</span>,</div><div><span className="line-no">04</span>&nbsp;&nbsp;craft: <span className="code-green">'Digital products'</span>,</div><div><span className="line-no">05</span>&nbsp;&nbsp;status: <span className="code-purple">'building'</span></div><div><span className="line-no">06</span>{'}'}<span className="code-muted">;</span></div><div className="code-spacer"/><div><span className="line-no">07</span><span className="code-muted">export default</span> <span className="code-blue">developer</span><span className="code-muted">;</span></div></div><div className="window-bottom"><span><Code2 size={12}/> TypeScript</span><span>UTF-8</span><span>Ln 7, Col 24</span></div></div>
          <div className="floating-chip chip-react"><span className="react-symbol">⚛</span><span>React Native<small>Cross-platform</small></span></div><div className="floating-chip chip-web"><Globe2 size={18}/><span>React.js<small>Modern web</small></span></div><div className="art-index">01 <span>/ 05</span></div>
        </motion.div>
        <div className="hero-bottomline"><span>SCROLL TO EXPLORE</span><span className="bottom-line"/><span>CRAFTED WITH CURIOSITY <span className="sparkle">✳</span></span></div>
      </section>

      <section className="stats-band"><div className="stat"><strong>4<span>+</span></strong><span>Years building<br/>digital experiences</span></div><div className="stat"><strong>05</strong><span>Projects across<br/>different industries</span></div><div className="stat"><strong>02</strong><span>Platforms: mobile<br/>and web</span></div><div className="stat stat-last"><strong>∞</strong><span>Curiosity for<br/>better solutions</span></div></section>

      <section className="section-wrap section-block about-section" id="about"><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Developer by craft.\nProblem-solver by nature." note="I care about the details users notice — and the engineering they don't."/><motion.div className="about-content" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}><div className="about-main"><p className="about-lead">I’m a developer who enjoys turning complex requirements into <span>simple, reliable digital experiences.</span></p><p>My work spans cross-platform mobile apps and modern web development. I enjoy shaping clean interfaces, integrating real-world services, and building products that are dependable beyond the demo.</p><p>From live location tracking and warehouse scanning to payments and e-commerce, I bring a practical, product-minded approach to every build.</p><a className="text-link" href="#contact">Let’s build something useful <ArrowRight size={16}/></a></div><div className="about-side"><div className="about-note"><span className="note-icon"><Code2 size={18}/></span><div><b>Thoughtful engineering</b><p>Maintainable code, reusable components, and purposeful architecture.</p></div></div><div className="about-note"><span className="note-icon"><Zap size={18}/></span><div><b>Product-first mindset</b><p>Prioritising clarity, performance, and the end-user experience.</p></div></div><div className="about-note"><span className="note-icon"><Layers3 size={18}/></span><div><b>Mobile + web</b><p>One developer mindset across multiple screens and platforms.</p></div></div></div></motion.div></section>

      <section className="section-wrap section-block skills-section" id="skills"><SectionHeading eyebrow="MY TOOLKIT" title="The tools behind the work." note="A practical stack for building, connecting, and shipping digital products."/><div className="skills-grid">{skills.map((group, i) => <motion.div className="skill-card" key={group.title} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} transition={{ delay: i * .07 }}><div className="skill-card-top"><span className="skill-icon"><group.icon size={19}/></span><span className="skill-index">0{i + 1}</span></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.div>)}</div><div className="skills-footer"><span className="pulse-dot"/> Always learning, always refining <span className="skills-footer-line"/><span className="mono-label">JAVASCRIPT · TYPESCRIPT · PRODUCT THINKING</span></div></section>

      <section className="section-wrap section-block experience-section" id="experience"><SectionHeading eyebrow="THE JOURNEY" title="Experience that ships." note="A mix of product development, integrations, and real-world problem solving."/><div className="timeline">{experiences.map((item, i) => <motion.div className="timeline-item" key={item.role} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }}><div className="timeline-marker">0{i + 1}</div><div className="timeline-content"><div className="timeline-meta"><span>{item.period}</span><span className="timeline-dot"/></div><h3>{item.role}</h3><h4>{item.company}</h4><p>{item.detail}</p></div></motion.div>)}</div><div className="experience-callout"><span className="callout-mark"><Zap size={19}/></span><p><b>My approach:</b> ship thoughtfully, keep the experience intuitive, and make the implementation solid enough to grow.</p></div></section>

      <section className="section-wrap section-block projects-section" id="projects"><SectionHeading eyebrow="SELECTED WORK" title="A few things I’ve helped build." note="Real product work across mobility, operations, productivity, events, and commerce."/><div className="project-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .12 }} transition={{ delay: (i % 2) * .08 }}><div className="project-card-visual"><ProjectVisual type={project.visual}/></div><div className="project-card-body"><div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div><div className="project-title-row"><h3>{project.name}</h3><span className="project-number">{project.number}</span></div><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-card-bottom">{project.href ? <a className="project-link" href={project.href} target="_blank" rel="noreferrer">View project <ExternalLink size={14}/></a> : <span className="project-private">Enterprise project <span>·</span> Details available on request</span>}<span className="project-arrow"><ArrowUpRight size={18}/></span></div></div></motion.article>)}</div><div className="projects-note"><span className="note-line"/><p>Have a project in mind? I’m always happy to discuss a good challenge.</p><a href="#contact">Let’s talk <ArrowRight size={15}/></a></div></section>

      <section className="contact-section" id="contact"><div className="contact-glow"/><div className="section-wrap contact-inner"><motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} className="contact-copy"><span className="eyebrow"><span className="eyebrow-dot"/> WHAT’S NEXT?</span><h2>Let’s make<br/>something <span className="gradient-text">matter.</span></h2><p>Have an idea, a product to build, or a tricky problem to solve? Tell me a little about it — let’s see what we can create together.</p><div className="contact-availability"><span className="availability-dot"/> Currently available for freelance work</div></motion.div><motion.div className="contact-panel" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }}><span className="mono-label">GET IN TOUCH</span><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={19}/></a><button className="copy-email" onClick={copyEmail}>{copied ? <Check size={14}/> : <Mail size={14}/>} {copied ? 'Email copied' : 'Copy email address'}</button><div className="contact-separator"/><div className="contact-link-row"><span>CONNECT</span><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a></div><div className="contact-separator"/><div className="contact-detail"><MapPin size={15}/><span>{profile.location}</span></div><div className="contact-detail"><Smartphone size={15}/><a href={`tel:${profile.phone}`}>{profile.phone}</a></div></motion.div></div></section>
    </main>

    <footer className="footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">a<span>.</span></span><span className="brand-name">ANKIT PATEL<small>BUILDING WITH INTENTION</small></span></a><span className="footer-copy">© {new Date().getFullYear()} Ankit Patel. Designed & built with care.</span><a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={13}/></a></footer>
  </div>
}
