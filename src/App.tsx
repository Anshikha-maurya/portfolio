import { ReactNode, useEffect, useState } from 'react';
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
  Sparkles,
  X,
} from 'lucide-react';
import { contactEmail, education, journey, projects, services, skillGroups, socialLinks, techStack, type Project, type Service } from './data';

const emailLink = 'mailto:anshikha19.dev@gmail.com?subject=Portfolio%20Inquiry';
const heroImage = 'https://images.pexels.com/photos/12662876/pexels-photo-12662876.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=900&h=1100';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Skills', path: '/skills' },
  { label: 'Services', path: '/services' },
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
              <a className="text-link email-link" href={emailLink}><Mail size={16} /> Send Me an Email</a>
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
      <img className="developer-illustration" src={heroImage} alt="3D illustration of a female developer working on a laptop" loading="eager" />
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

function ContactPage() {
  return <PageFrame><PageTitle kicker="Contact" title={<>Have a project<br /><span>in mind?</span></>} description="The quickest way to reach me is by email. I usually reply within a day or two." /><div className="container page-content contact-layout"><div className="contact-sidebar"><div className="contact-card"><div className="contact-card-icon"><Mail size={21} /></div><span className="card-label">Prefer email?</span><h3>Say hello directly.</h3><a href={emailLink}>{contactEmail}</a><p>Click the address to open your email app with my address already filled in.</p></div><div className="contact-links"><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /><span>LinkedIn<small>Let’s connect professionally</small></span><ArrowUpRight size={16} /></a><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={18} /><span>GitHub<small>See what I’m building</small></span><ArrowUpRight size={16} /></a><div className="location-note"><MapPin size={18} /><span>Based in Surat<br /><small>Available remotely</small></span></div></div></div><div className="contact-cta-card"><span className="card-label">Get in touch</span><h3>Let’s talk about your project.</h3><p>Have a project in mind or want to discuss an opportunity? I’d love to hear from you. Feel free to reach out directly through email!</p><a className="action-button primary contact-email-button" href={emailLink}><Mail size={17} /> Send Me an Email</a><span className="contact-cta-note">Opens your email app with my address filled in.</span></div></div></PageFrame>;
}

function ProjectDetailPage({ project, navigate }: { project: Project; navigate: (path: string) => void }) {
  return <PageFrame><div className="container detail-back"><button className="back-link" onClick={() => navigate('/projects')}><ArrowLeft size={16} /> Back to projects</button></div><section className="container project-detail-hero"><div><SectionKicker label={project.category} /><h1>{project.name}<span>.</span></h1><p>{project.description}</p><div className="button-row"><a className="action-button primary" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16} /> Live demo</a><a className="action-button outline" href={project.repo} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a></div></div><ProjectVisual project={project} detail /></section><ProjectGallery project={project} /><section className="container detail-content"><div className="detail-main"><DetailBlock title="Overview"><p>{project.outcome}</p></DetailBlock><DetailBlock title="Main features"><div className="feature-list">{project.features.map((feature) => <span key={feature}><Check size={15} />{feature}</span>)}</div></DetailBlock><DetailBlock title="Challenges & implementation"><p>{project.challenge}</p></DetailBlock></div><aside className="detail-aside"><div className="detail-tech-card"><SectionKicker label="Built with" /><div className="detail-tech-list">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div></div><div className="next-project"><span>Keep exploring</span><button onClick={() => navigate('/projects')}><strong>View all projects</strong><ArrowRight size={17} /></button></div></aside></section></PageFrame>;
}

function PageFrame({ children }: { children: ReactNode }) { return <div>{children}</div>; }

function PageIntro({ kicker, title, description, action, children }: { kicker: string; title: ReactNode; description: string; action: ReactNode; children: ReactNode }) {
  return <PageFrame><PageTitle kicker={kicker} title={title} description={description} action={action} /><div className="container page-content">{children}<div className="about-content-grid"><div><SectionKicker label="A little context" /><h2>Making the complex<br /><span>feel approachable.</span></h2><p className="section-lead">During my internship, I worked on real-world backend functionality, REST APIs, authentication, database operations and API integrations. I enjoy building useful applications and continuously improving my technical skills.</p><div className="about-details"><span><MapPin size={16} /> Surat + Remote</span><span><CalendarDays size={16} /> Available for new work</span></div></div><div className="goals-card"><span className="card-label">What I’m working toward</span><h3>Becoming the kind of developer people can rely on.</h3><div className="goal-list"><span><Check size={15} /> Deeper backend architecture</span><span><Check size={15} /> Better product decisions</span><span><Check size={15} /> Useful, human experiences</span></div></div></div><div className="journey-section"><SectionKicker label="The journey so far" /><div className="journey-line">{journey.map((item, index) => <div className="journey-item" key={item.year}><div className="journey-marker">0{index + 1}</div><span>{item.year}</span><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div></div><div className="education-section"><SectionKicker label="Education" /><div className="education-grid">{education.map((item, index) => <div className="education-card" key={item.qualification}><div className={`education-icon education-${index}`} >{index === 0 ? <GraduationCap size={23} /> : <BookOpen size={23} />}</div><span>{item.qualification}</span><h3>{item.school}</h3><p>Academic foundation for a career in software development.</p></div>)}</div></div></div></PageFrame>;
}

function PageTitle({ kicker, title, description, action }: { kicker: string; title: ReactNode; description: string; action?: ReactNode }) {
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

function DetailBlock({ title, children }: { title: string; children: ReactNode }) { return <section className="detail-block"><SectionKicker label={title} />{children}</section>; }

function ActionButton({ label, icon: Icon, onClick, variant }: { label: string; icon: LucideIcon; onClick: () => void; variant: 'primary' | 'secondary' | 'outline' }) { return <button className={`action-button ${variant}`} onClick={onClick}>{label}<Icon size={16} /></button>; }

function Footer({ navigate }: { navigate: (path: string) => void }) { return <footer className="site-footer"><div className="container footer-top"><div><button className="brand footer-brand" onClick={() => navigate('/')}><span className="brand-mark"><Code2 size={19} /></span><span>Anshikha Maurya</span></button><p>Developer & freelancer<br />building with curiosity.</p></div><div className="footer-nav"><span className="card-label">Explore</span>{navItems.slice(1, 5).map((item) => <button key={item.path} onClick={() => navigate(item.path)}>{item.label}</button>)}</div><div className="footer-contact"><span className="card-label">Say hello</span><a href={socialLinks.email}>{contactEmail}</a><div className="footer-socials"><a href={socialLinks.github} target="_blank" rel="noreferrer"><Github size={17} /></a><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /></a><a href={socialLinks.email}><Mail size={17} /></a></div></div></div><div className="container footer-bottom"><span>© 2026 Anshikha Maurya. All rights reserved.</span><span>Made with intention<span className="footer-dot">·</span>Surat, India</span></div></footer>; }

export default App;
