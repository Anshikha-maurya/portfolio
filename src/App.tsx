import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Hand,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { contactEmail, education, journey, projects, services, skillGroups, socialLinks, techStack, type Project, type Service } from './data';

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Services', path: '/services' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' },
];

function App() {
  const [path, setPath] = useState(window.location.pathname || '/');

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextPath: string) => {
    if (nextPath === '#') return;
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const project = path.startsWith('/projects/') ? projects.find((item) => item.id === path.split('/')[2]) : undefined;
  const page = project ? <ProjectDetailPage project={project} navigate={navigate} /> : renderPage(path, navigate);

  return (
    <div className="app-shell">
      <SiteHeader path={path} navigate={navigate} />
      <main key={path} className="page-transition">{page}</main>
      <Footer navigate={navigate} />
    </div>
  );
}

function renderPage(path: string, navigate: (path: string) => void) {
  if (path === '/about') return <AboutPage navigate={navigate} />;
  if (path === '/projects') return <ProjectsPage navigate={navigate} />;
  if (path === '/skills') return <SkillsPage navigate={navigate} />;
  if (path === '/services') return <ServicesPage navigate={navigate} />;
  if (path === '/resume') return <ResumePage navigate={navigate} />;
  if (path === '/contact') return <ContactPage />;
  return <HomePage navigate={navigate} />;
}

function SiteHeader({ path, navigate }: { path: string; navigate: (path: string) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (itemPath: string) => itemPath === '/' ? path === '/' : path.startsWith(itemPath);

  const goTo = (nextPath: string) => {
    setMenuOpen(false);
    navigate(nextPath);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand" onClick={() => goTo('/')} aria-label="Go to Anshikha Maurya home page">
          <span className="brand-mark"><Code2 size={19} strokeWidth={2.7} /></span>
          <span>Anshikha Maurya</span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.path} className={isActive(item.path) ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item.path)}>{item.label}</button>
          ))}
        </nav>
        <div className="header-actions">
          <a className="social-pill" href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={15} /></a>
          <a className="social-pill" href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={15} /></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
  );
}

function HomePage({ navigate }: { navigate: (path: string) => void }) {
  return (
    <>
      <section className="hero-section section-padding">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow-chip"><Hand size={15} /> Hello, I'm</div>
            <h1>Anshikha <span>Maurya</span></h1>
            <p className="hero-role">Junior Backend Developer <b>/</b> MERN Stack Developer <b>/</b> Freelancer</p>
            <p className="hero-description">I’m a passionate MERN Stack Developer focused on building responsive web applications, RESTful APIs and practical backend solutions. I enjoy learning new technologies and transforming ideas into functional digital products.</p>
            <div className="button-row">
              <ActionButton label="View my projects" icon={ArrowRight} onClick={() => navigate('/projects')} variant="primary" />
              <ActionButton label="Hire me" icon={Mail} onClick={() => navigate('/contact')} variant="secondary" />
              <a className="text-link resume-link" href="/anshikha-maurya-resume.pdf" download><Download size={16} /> Download resume</a>
            </div>
            <div className="hero-proof"><span><span className="proof-dot" />Available for freelance projects</span><span className="proof-divider" /><span>Surat + Remote</span></div>
          </div>
          <HeroArt />
        </div>
      </section>
      <TechRibbon />
      <section className="section-padding section-tight home-about">
        <div className="container two-column-section">
          <div><SectionKicker label="A little about me" /><h2>Building with curiosity,<br /><span>shipping with care.</span></h2><p className="section-lead">I like the space between a good idea and a useful product. My work blends backend thinking, practical interfaces and a constant desire to understand how things work.</p><ActionButton label="More about me" icon={ArrowUpRight} onClick={() => navigate('/about')} variant="outline" /></div>
          <div className="about-note-card"><div className="note-icon"><Sparkles size={22} /></div><p>“Every project is a chance to make something a little clearer, a little kinder and a lot more useful.”</p><div className="note-footer"><span>Anshikha Maurya</span><span>Developer & learner</span></div></div>
        </div>
      </section>
      <section className="section-padding section-tight">
        <div className="container"><SectionHeading kicker="What I work with" title="Skills that turn ideas into products." linkLabel="Explore all skills" onLink={() => navigate('/skills')} /><div className="skill-preview-grid">{skillGroups.slice(0, 4).map((group) => <SkillGroupCard key={group.label} group={group} compact />)}</div></div>
      </section>
      <section className="section-padding section-tight projects-preview-section">
        <div className="container"><SectionHeading kicker="Selected work" title="A few things I’ve been building." linkLabel="View all projects" onLink={() => navigate('/projects')} /><div className="project-grid">{projects.slice(0, 3).map((project) => <ProjectCard key={project.id} project={project} navigate={navigate} />)}</div></div>
      </section>
      <WorkBanner navigate={navigate} />
    </>
  );
}

function HeroArt() {
  return (
    <div className="hero-art-wrap" aria-label="Illustration of a developer working at a laptop">
      <div className="art-blob blob-one" /><div className="art-blob blob-two" /><div className="art-grid-lines" />
      <div className="floating-tech tech-js">JS</div><div className="floating-tech tech-react"><Atom size={25} /></div><div className="floating-tech tech-node">JS<span className="node-hex" /></div><div className="floating-tech tech-code"><Code2 size={17} /></div>
      <svg className="developer-illustration" viewBox="0 0 560 500" role="img" aria-label="Friendly developer working at a laptop">
        <ellipse cx="282" cy="451" rx="186" ry="21" fill="#dcd5f2" opacity=".7" />
        <path d="M121 421c45-24 108-29 157-14 44 13 85 12 144-7 34-11 68-9 94 6v20H121v-5Z" fill="#ffffff" stroke="#dfd8f2" strokeWidth="3" />
        <path d="M154 418h271l-21 24H174l-20-24Z" fill="#8c75c9" /><path d="M182 420h215" stroke="#b8a7e3" strokeWidth="3" strokeLinecap="round" />
        <path d="M245 214c-2-46 22-90 71-101 44-10 78 15 88 55 11 44-2 85-37 104-31 25-90 8-106-29-7-17-14-14-16-29Z" fill="#f6c8ae" stroke="#382b55" strokeWidth="4" />
        <path d="M245 219c-14-32-4-93 27-115 33-24 93-21 119 17 15 22 14 55 5 80-5-21-13-40-26-57-20 24-52 32-83 30-11 19-20 36-15 59-13 0-23-5-27-14Z" fill="#302646" />
        <path d="M332 210c22-11 49-18 69-13-8 14-15 22-31 28" fill="#f6c8ae" stroke="#382b55" strokeWidth="3" />
        <circle cx="301" cy="205" r="4" fill="#382b55" /><circle cx="365" cy="201" r="4" fill="#382b55" /><path d="M325 230c10 6 18 6 27-1" fill="none" stroke="#b9686e" strokeWidth="3" strokeLinecap="round" />
        <path d="M249 271c22 18 74 26 111 0 39 22 61 51 70 112H198c4-53 16-88 51-112Z" fill="#8668cf" stroke="#382b55" strokeWidth="4" /><path d="M266 283c8 39 10 67 10 100" stroke="#b39be5" strokeWidth="3" /><path d="M344 285c-9 37-10 66-10 98" stroke="#b39be5" strokeWidth="3" />
        <path d="M251 285c-29 20-40 53-42 84l50 7 16-59" fill="#9d7fe0" stroke="#382b55" strokeWidth="4" /><path d="M357 288c30 12 44 42 47 76l-45 10-22-55" fill="#9d7fe0" stroke="#382b55" strokeWidth="4" />
        <path d="M199 355c14 2 29 8 45 17l-3 20-55-11c-8-2-11-11-5-17 5-6 11-9 18-9Z" fill="#f6c8ae" stroke="#382b55" strokeWidth="4" /><path d="M388 354c-17 4-31 12-44 23l6 17 52-18c8-3 9-13 3-18-5-5-10-6-17-4Z" fill="#f6c8ae" stroke="#382b55" strokeWidth="4" />
        <path d="M216 363c11 4 20 10 28 17" fill="none" stroke="#d69c86" strokeWidth="3" /><path d="M358 367c-8 4-14 9-20 16" fill="none" stroke="#d69c86" strokeWidth="3" />
        <path d="M226 385c-24 11-36 20-50 34l-12 18h43l59-38" fill="#6d54b6" stroke="#382b55" strokeWidth="4" /><path d="M369 386c25 8 40 17 55 31l13 20h-42l-60-35" fill="#6d54b6" stroke="#382b55" strokeWidth="4" />
        <path d="M147 411c18-3 42-3 64 0v8h-65c-6 0-6-7 1-8Z" fill="#f6c8ae" stroke="#382b55" strokeWidth="3" /><path d="M406 411c-17-3-40-1-61 4v7h64c6 0 5-9-3-11Z" fill="#f6c8ae" stroke="#382b55" strokeWidth="3" />
        <rect x="208" y="327" width="145" height="80" rx="5" fill="#25233c" stroke="#382b55" strokeWidth="4" transform="rotate(-8 208 327)" /><path d="M229 375c20-14 42-17 67-20" stroke="#a992e2" strokeWidth="3" strokeLinecap="round" /><path d="M247 386c22-7 40-9 60-9" stroke="#6ac4bb" strokeWidth="3" strokeLinecap="round" /><circle cx="232" cy="343" r="4" fill="#f8cf67" />
        <path d="M99 406c-22-31-30-69-13-105" fill="none" stroke="#467c5f" strokeWidth="7" strokeLinecap="round" /><path d="M84 339c-26 2-35-18-36-38 23-2 38 11 36 38Z" fill="#72a77a" stroke="#467c5f" strokeWidth="3" /><path d="M89 366c20-1 32-15 35-36-22-3-36 13-35 36Z" fill="#80b887" stroke="#467c5f" strokeWidth="3" /><path d="M85 314c-19-8-22-27-17-43 20 6 27 20 17 43Z" fill="#93c591" stroke="#467c5f" strokeWidth="3" />
        <rect x="68" y="405" width="55" height="41" rx="5" fill="#d9b08b" stroke="#467c5f" strokeWidth="3" /><path d="M77 412h37v27H77z" fill="#e9c19b" />
      </svg>
      <div className="art-caption"><span className="caption-line" /><span>curious by nature<br /><strong>careful by craft</strong></span></div>
    </div>
  );
}

function TechRibbon() {
  return <div className="tech-ribbon"><div className="container tech-ribbon-inner"><span className="ribbon-label">Currently exploring</span>{techStack.slice(0, 7).map((tech) => <span className="tech-ribbon-item" key={tech.name}><tech.icon size={17} />{tech.name}</span>)}</div></div>;
}

function AboutPage({ navigate }: { navigate: (path: string) => void }) {
  return <PageIntro kicker="About me" title={<>A developer who stays<br /><span>curious.</span></>} description="I’m a dedicated developer with practical experience in backend development and a genuine interest in building products that feel useful from the first click." action={<ActionButton label="Let’s work together" icon={ArrowRight} onClick={() => navigate('/contact')} variant="primary" />}><div className="intro-stats"><Stat value="6 mo" label="Internship experience" /><Stat value="MCA" label="Postgraduate study" /><Stat value="∞" label="Things left to learn" /></div></PageIntro>;
}

function SkillsPage({ navigate }: { navigate: (path: string) => void }) {
  return <PageFrame><PageTitle kicker="Skills & toolkit" title={<>The tools behind<br /><span>the work.</span></>} description="A growing, hands-on toolkit built around full-stack JavaScript, reliable APIs and the details that make a product feel considered." action={<ActionButton label="Start a project" icon={ArrowRight} onClick={() => navigate('/contact')} variant="primary" />} /><div className="container page-content"><div className="skills-detailed-grid">{skillGroups.map((group) => <SkillGroupCard key={group.label} group={group} />)}</div><div className="learning-card"><div><SectionKicker label="Always learning" /><h3>Good work starts with a beginner’s mind.</h3></div><p>I’m especially interested in deeper backend architecture, thoughtful product decisions and building systems that stay easy to understand.</p><div className="learning-chips"><span><FileText size={15} /> API design</span><span><MessageCircle size={15} /> Product thinking</span><span><Code2 size={15} /> Clean code</span></div></div></div></PageFrame>;
}

function ProjectsPage({ navigate }: { navigate: (path: string) => void }) {
  return <PageFrame><PageTitle kicker="Selected projects" title={<>Small products,<br /><span>real lessons.</span></>} description="Two full-stack builds that show how I approach useful interfaces, practical backend systems and rules-driven interactions." action={<ActionButton label="Tell me about your idea" icon={ArrowRight} onClick={() => navigate('/contact')} variant="primary" />} /><div className="container page-content"><div className="project-grid projects-page-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} navigate={navigate} large />)}</div></div></PageFrame>;
}

function ServicesPage({ navigate }: { navigate: (path: string) => void }) {
  return <PageFrame><PageTitle kicker="Freelance services" title={<>Let’s make your<br /><span>next idea useful.</span></>} description="From a focused frontend build to a practical backend foundation, I can help turn a clear brief into a thoughtful digital product." action={<ActionButton label="Start a conversation" icon={ArrowRight} onClick={() => navigate('/contact')} variant="primary" />} /><div className="container page-content"><div className="services-grid">{services.map((service) => <ServiceCard key={service.title} service={service} navigate={navigate} />)}</div><div className="service-note"><div className="service-note-icon"><BriefcaseBusiness size={23} /></div><div><h3>Not sure where to start?</h3><p>Share what you’re trying to build and I’ll help you find a practical first step.</p></div><ActionButton label="Contact me" icon={ArrowUpRight} onClick={() => navigate('/contact')} variant="outline" /></div></div></PageFrame>;
}

function ResumePage({ navigate }: { navigate: (path: string) => void }) {
  return <PageFrame><PageTitle kicker="Resume" title={<>A snapshot of<br /><span>my journey.</span></>} description="A concise look at my experience, education and the kind of work I’m excited to do next." action={<a className="action-button primary" href="/anshikha-maurya-resume.pdf" download><Download size={17} /> Download PDF</a>} /><div className="container page-content resume-layout"><div className="resume-main"><ResumeBlock title="Profile summary" icon={Sparkles}><p>I’m a passionate MERN Stack Developer focused on building responsive web applications, RESTful APIs and practical backend solutions. I enjoy learning new technologies and transforming ideas into functional digital products.</p></ResumeBlock><ResumeBlock title="Experience" icon={BriefcaseBusiness}><div className="resume-entry"><div className="resume-entry-top"><div><h3>Backend Developer Intern</h3><p>Longsys / Longswitch Software Solutions</p></div><span>Jul 2025 — Jan 2026</span></div><p>Worked on real-world backend functionality, REST APIs, authentication, database operations and API integrations.</p></div></ResumeBlock><ResumeBlock title="Education" icon={GraduationCap}><div className="resume-education-grid">{education.map((item) => <div className="resume-education-item" key={item.qualification}><span className="education-badge">{item.qualification}</span><div><h3>{item.school}</h3><p>Academic foundation in application development and technology.</p></div></div>)}</div></ResumeBlock><ResumeBlock title="Project experience" icon={Code2}><div className="resume-project-list">{projects.map((project) => <button key={project.id} onClick={() => navigate(`/projects/${project.id}`)}><span><strong>{project.name}</strong><small>{project.category}</small></span><ArrowUpRight size={17} /></button>)}</div></ResumeBlock></div><aside className="resume-sidebar"><div className="availability-card"><span className="status-dot" />Open to opportunities<h3>Let’s build something<br />meaningful.</h3><p>Available for junior developer roles and select freelance work in Surat or remotely.</p><ActionButton label="Get in touch" icon={ArrowRight} onClick={() => navigate('/contact')} variant="secondary" /></div><div className="resume-side-block"><SectionKicker label="Technical focus" /><div className="resume-focus-list">{['MERN stack development', 'RESTful API architecture', 'Authentication & access', 'Responsive product UI'].map((item) => <span key={item}><Check size={14} />{item}</span>)}</div></div></aside></div></PageFrame>;
}

function ContactPage() {
  const contactFormRef = useRef<HTMLFormElement>(null);
  const sendingRef = useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current || !contactFormRef.current || !contactFormRef.current.reportValidity()) return;
    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setSendError('The contact form is not configured yet. Please add the EmailJS settings before sending.');
      return;
    }

    sendingRef.current = true;
    setIsSending(true);
    setSendError('');

    try {
      await emailjs.sendForm(emailJsConfig.serviceId, emailJsConfig.templateId, contactFormRef.current, { publicKey: emailJsConfig.publicKey });
      contactFormRef.current.reset();
      setSubmitted(true);
    } catch {
      setSendError('Your message could not be sent. Please try again or email me directly.');
    } finally {
      sendingRef.current = false;
      setIsSending(false);
    }
  };
  return <PageFrame><PageTitle kicker="Contact" title={<>Have a project<br /><span>in mind?</span></>} description="Tell me a little about what you’re making, what you need help with and where you’d like to go next." action={<a className="text-link" href={socialLinks.email}><Mail size={17} /> {contactEmail}</a>} /><div className="container page-content contact-layout"><div className="contact-sidebar"><div className="contact-card"><div className="contact-card-icon"><Mail size={21} /></div><span className="card-label">Prefer email?</span><h3>Say hello directly.</h3><a href={socialLinks.email}>{contactEmail}</a><p>This address is a replaceable placeholder for your preferred contact email.</p></div><div className="contact-links"><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn<small>Let’s connect professionally</small></span><ArrowUpRight size={16} /></a><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub<small>See what I’m building</small></span><ArrowUpRight size={16} /></a><div className="location-note"><MapPin size={18} /><span>Based in Surat<br /><small>Available remotely</small></span></div></div></div><form className="contact-form" onSubmit={handleSubmit}>{submitted ? <div className="form-success"><div className="success-icon"><Check size={27} /></div><h3>Thanks for reaching out.</h3><p>Your message is ready to be connected to a form service. For now, I’ve captured the submission on this page.</p><button className="text-link" type="button" onClick={() => setSubmitted(false)}>Send another message <ArrowRight size={16} /></button></div> : <><div className="form-heading"><span className="card-label">Start a conversation</span><h3>What are you working on?</h3></div><div className="form-row"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label></div><label>Project type<select name="projectType" defaultValue=""><option value="" disabled>Select one</option><option>MERN stack web development</option><option>Frontend development</option><option>Backend or API development</option><option>Bug fixing or improvements</option><option>Something else</option></select></label><label>Message<textarea required name="message" rows={6} placeholder="Tell me a little about your idea..." /></label><button className="action-button primary form-submit" type="submit" disabled={isSending}><Send size={17} /> {isSending ? 'Sending...' : 'Send message'}</button>{sendError && <p className="form-error">{sendError}</p>}<p className="form-note">This form is ready to connect to your preferred form service.</p></>}</form></div></PageFrame>;
}

function ProjectDetailPage({ project, navigate }: { project: Project; navigate: (path: string) => void }) {
  return <PageFrame><div className="container detail-back"><button className="back-link" onClick={() => navigate('/projects')}><ArrowLeft size={16} /> Back to projects</button></div><section className="container project-detail-hero"><div><SectionKicker label={project.category} /><h1>{project.name}<span>.</span></h1><p>{project.description}</p><div className="button-row"><a className="action-button primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a><a className="action-button outline" href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a></div></div><ProjectVisual project={project} detail /></section><ProjectGallery project={project} /><section className="container detail-content"><div className="detail-main"><DetailBlock title="Overview"><p>{project.outcome}</p></DetailBlock><DetailBlock title="Main features"><div className="feature-list">{project.features.map((feature) => <span key={feature}><Check size={15} />{feature}</span>)}</div></DetailBlock><DetailBlock title="Challenges & implementation"><p>{project.challenge}</p></DetailBlock></div><aside className="detail-aside"><div className="detail-tech-card"><SectionKicker label="Built with" /><div className="detail-tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div><div className="next-project"><span>Keep exploring</span><button onClick={() => navigate('/projects')}><strong>View all projects</strong><ArrowRight size={17} /></button></div></aside></section></PageFrame>;
}

function PageFrame({ children }: { children: ReactNode }) { return <div>{children}</div>; }

function PageIntro({ kicker, title, description, action, children }: { kicker: string; title: ReactNode; description: string; action: ReactNode; children: ReactNode }) {
  return <PageFrame><PageTitle kicker={kicker} title={title} description={description} action={action} /><div className="container page-content">{children}<div className="about-content-grid"><div><SectionKicker label="A little context" /><h2>Making the complex<br /><span>feel approachable.</span></h2><p className="section-lead">During my internship, I worked on real-world backend functionality, REST APIs, authentication, database operations and API integrations. I enjoy building useful applications and continuously improving my technical skills.</p><div className="about-details"><span><MapPin size={16} /> Surat + Remote</span><span><CalendarDays size={16} /> Available for new work</span></div></div><div className="goals-card"><span className="card-label">What I’m working toward</span><h3>Becoming the kind of developer people can rely on.</h3><div className="goal-list"><span><Check size={15} /> Deeper backend architecture</span><span><Check size={15} /> Better product decisions</span><span><Check size={15} /> Useful, human experiences</span></div></div></div><div className="journey-section"><SectionKicker label="The journey so far" /><div className="journey-line">{journey.map((item, index) => <div className="journey-item" key={item.year}><div className="journey-marker">0{index + 1}</div><span>{item.year}</span><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div></div><div className="education-section"><SectionKicker label="Education" /><div className="education-grid">{education.map((item, index) => <div className="education-card" key={item.qualification}><div className={`education-icon education-${index}`} >{index === 0 ? <GraduationCap size={23} /> : <BookOpen size={23} />}</div><span>{item.qualification}</span><h3>{item.school}</h3><p>Academic foundation for a career in software development.</p></div>)}</div></div></div></PageFrame>;
}

function PageTitle({ kicker, title, description, action }: { kicker: string; title: ReactNode; description: string; action: ReactNode }) {
  return <section className="page-title-section"><div className="container page-title-grid"><div><SectionKicker label={kicker} /><h1>{title}</h1></div><div className="page-title-side"><p>{description}</p>{action}</div></div></section>;
}

function SectionHeading({ kicker, title, linkLabel, onLink }: { kicker: string; title: string; linkLabel: string; onLink: () => void }) { return <div className="section-heading"><div><SectionKicker label={kicker} /><h2>{title}</h2></div><button className="text-link heading-link" onClick={onLink}>{linkLabel}<ArrowUpRight size={16} /></button></div>; }
function SectionKicker({ label }: { label: string }) { return <span className="section-kicker"><span />{label}</span>; }
function Stat({ value, label }: { value: string; label: string }) { return <div className="stat"><strong>{value}</strong><span>{label}</span></div>; }

function SkillGroupCard({ group, compact = false }: { group: { label: string; icon: LucideIcon; skills: string[] }; compact?: boolean }) {
  const Icon = group.icon;
  return <div className={`skill-group-card ${compact ? 'compact' : ''}`}><div className="skill-group-header"><span className="skill-icon"><Icon size={20} /></span><div><span className="card-label">{group.label}</span><h3>{compact ? group.skills.slice(0, 3).join(' · ') : `${group.skills.length} skills`}</h3></div></div>{!compact && <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}</div>;
}

function ProjectCard({ project, navigate, large = false }: { project: Project; navigate: (path: string) => void; large?: boolean }) {
  return <article className={`project-card ${large ? 'large' : ''}`}><button className="project-visual-button" onClick={() => navigate(`/projects/${project.id}`)} aria-label={`View ${project.name} project details`}><ProjectVisual project={project} /></button><div className="project-card-body"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><div className="project-tech-row">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="project-actions"><a className="action-button primary project-card-live" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15} /> Live project</a><a className="action-button outline project-card-repo" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><button className="text-link project-card-details" onClick={() => navigate(`/projects/${project.id}`)}>View details <ArrowRight size={15} /></button></div></div></article>;
}

function ProjectVisual({ project, detail = false }: { project: Project; detail?: boolean }) {
  const screenshot = project.screenshots[0];
  return <div className={`project-visual ${project.tone} ${detail ? 'detail-visual' : ''} ${screenshot ? 'has-screenshot' : 'no-screenshot'}`}>{screenshot ? <img className="project-screenshot" src={screenshot.src} alt={screenshot.alt} /> : <div className="project-screenshot-missing"><Code2 size={30} /><strong>Chess Game screenshots pending</strong><span>The real board captures will appear here.</span></div>}<div className="visual-label"><span className="visual-label-mark"><Code2 size={13} /></span>{screenshot ? screenshot.label : 'Screenshot gallery pending'}</div></div>;
}

function ProjectGallery({ project }: { project: Project }) {
  return <section className="container project-gallery-section"><SectionKicker label="Project gallery" /><h2>{project.screenshots.length > 0 ? 'See it in action.' : 'Project screenshots.'}</h2>{project.screenshots.length > 0 ? <div className="project-gallery-grid">{project.screenshots.map((screenshot) => <figure className="project-gallery-item" key={screenshot.src}><img src={screenshot.src} alt={screenshot.alt} /><figcaption>{screenshot.label}</figcaption></figure>)}</div> : <div className="project-gallery-empty"><Code2 size={25} /><strong>Chess screenshots are still missing.</strong><p>No chess board or gameplay screenshots are available in the project yet, so no unrelated or invented image has been used.</p></div>}</section>;
}

function ServiceCard({ service, navigate }: { service: Service; navigate: (path: string) => void }) { const Icon = service.icon; return <article className="service-card"><span className="service-icon"><Icon size={22} /></span><span className="card-label">Service {String(services.indexOf(service) + 1).padStart(2, '0')}</span><h3>{service.title}</h3><p>{service.description}</p><button className="text-link" onClick={() => navigate('/contact')}>Contact me <ArrowUpRight size={16} /></button></article>; }

function WorkBanner({ navigate }: { navigate: (path: string) => void }) { return <section className="container work-banner"><div className="banner-sparkle"><Sparkles size={22} /></div><div><SectionKicker label="Have something in mind?" /><h2>Let’s work together.</h2><p>Bring your idea, question or curious thought. I’d love to hear it.</p></div><ActionButton label="Get in touch" icon={ArrowRight} onClick={() => navigate('/contact')} variant="secondary" /></section>; }

function ResumeBlock({ title, icon: Icon, children }: { title: string; icon: LucideIcon; children: ReactNode }) { return <section className="resume-block"><div className="resume-block-title"><Icon size={19} /><h2>{title}</h2></div>{children}</section>; }
function DetailBlock({ title, children }: { title: string; children: ReactNode }) { return <section className="detail-block"><SectionKicker label={title} />{children}</section>; }

function ActionButton({ label, icon: Icon, onClick, variant }: { label: string; icon: LucideIcon; onClick: () => void; variant: 'primary' | 'secondary' | 'outline' }) { return <button className={`action-button ${variant}`} onClick={onClick}>{label}<Icon size={16} /></button>; }

function Footer({ navigate }: { navigate: (path: string) => void }) { return <footer className="site-footer"><div className="container footer-top"><div><button className="brand footer-brand" onClick={() => navigate('/')}><span className="brand-mark"><Code2 size={19} /></span><span>Anshikha Maurya</span></button><p>Developer & freelancer<br />building with curiosity.</p></div><div className="footer-nav"><span className="card-label">Explore</span>{navItems.slice(1, 5).map((item) => <button key={item.path} onClick={() => navigate(item.path)}>{item.label}</button>)}</div><div className="footer-contact"><span className="card-label">Say hello</span><a href={socialLinks.email}>{contactEmail}</a><div className="footer-socials"><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={17} /></a><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /></a><a href={socialLinks.email}><Mail size={17} /></a></div></div></div><div className="container footer-bottom"><span>© 2026 Anshikha Maurya. All rights reserved.</span><span>Made with intention<span className="footer-dot">·</span>Surat, India</span></div></footer>; }

export default App;
