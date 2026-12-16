import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Lenis from '@studio-freight/lenis';
import { ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Asterisk, FileText, Github, Linkedin, Mail, Menu, Moon, MoveUpRight, Phone, Sun, X } from 'lucide-react';
import { profile, projects, skillGroups, education } from './data/content';
import ProjectVisual from './components/ProjectVisual';
import Reveal from './components/Reveal';

function Nav({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const links = [['Work','#work'],['About','#about'],['Capabilities','#capabilities'],['Contact','#contact']];
  return <header className="site-header"><a className="wordmark" href="#top" aria-label="Krushnadas Patil home"><span className="wordmark-mark">K<span>.</span></span><span className="wordmark-name">KRUSHNADAS<br/>PATIL</span></a>
    <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="nav-contact" href={`mailto:${profile.email}`}>LET'S TALK <ArrowUpRight size={14}/></a></nav>
    <div className="header-actions">
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={theme==='dark'?'Switch to light mode':'Switch to dark mode'} title={theme==='dark'?'Switch to light mode':'Switch to dark mode'}>{theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}</button>
      <button className="menu-toggle" type="button" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'}>{open?<X/>:<Menu/>}</button>
    </div>
  </header>;
}

function ProjectCard({ project, index, onOpen }) {
  return <Reveal className={`project-card project-card-${index+1}`} delay={index*.08}>
    <button className="project-hit" onClick={()=>onOpen(project)} aria-label={`Read about ${project.shortTitle}`}>
      <div className="project-card-visual">
        <ProjectVisual type={project.visual} image={project.image} title={project.shortTitle} compact/>
        <div className="project-hover-scrim" aria-hidden="true"><span>VIEW CASE STUDY</span><span className="project-open"><ArrowUpRight size={18}/></span></div>
      </div>
      <div className="project-card-meta"><span>{project.number} / {project.category}</span><span>{project.year}</span></div>
      <div className="project-card-title"><h3>{project.title.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h3><span className="project-arrow"><ArrowUpRight/></span></div>
      <p>{project.description}</p>
    </button>
    <div className="project-card-foot">
      <div className="tag-row">{project.tools.slice(0,4).map(t=><span key={t}>{t}</span>)}</div>
      {project.repoUrl&&<a className="repo-link" href={project.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.shortTitle} on GitHub`}><Github size={13}/><span>GitHub</span><ArrowUpRight size={12}/></a>}
    </div>
  </Reveal>;
}

function ProjectModal({ project, onClose }) {
  useEffect(()=>{ if(!project)return; const fn=e=>{if(e.key==='Escape')onClose()}; window.addEventListener('keydown',fn); document.body.style.overflow='hidden'; return ()=>{window.removeEventListener('keydown',fn);document.body.style.overflow=''}; },[project,onClose]);
  return <AnimatePresence>{project&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
    <motion.article className="project-modal" initial={{y:50,opacity:0}} animate={{y:0,opacity:1}} exit={{y:35,opacity:0}} transition={{duration:.4,ease:[.22,1,.36,1]}}>
      <div className="modal-top"><span>PROJECT NOTE / {project.number}</span><button onClick={onClose} aria-label="Close project"><X/></button></div>
      <div className="modal-visual"><ProjectVisual type={project.visual} image={project.image} title={project.shortTitle}/></div>
      <div className="modal-content"><p className="eyebrow">{project.category} · {project.year}</p><h2>{project.shortTitle}</h2><p className="modal-lead">{project.description}</p>
        <div className="modal-columns"><div><h4>The context</h4><p>{project.challenge}</p></div><div><h4>The approach</h4><p>{project.approach}</p></div><div><h4>What it enables</h4><p>{project.outcome}</p></div></div>
        <div className="modal-facts">{project.facts.map(f=><div key={f.label}><strong>{f.value}</strong><span>{f.label}</span></div>)}</div>
        <div className="modal-actions">
          <div className="tag-row">{project.tools.map(t=><span key={t}>{t}</span>)}</div>
          {project.repoUrl&&<a className="modal-repo-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer"><Github size={15}/><span>View GitHub Repo</span><ArrowUpRight size={15}/></a>}
        </div>
        <p className="modal-note">Dashboard preview captured from the project implementation.</p>
      </div>
    </motion.article>
  </motion.div>}</AnimatePresence>;
}

function Hero() {
  const reduce = useReducedMotion();
  return <section className="hero section-wrap" id="top">
    <div className="hero-topline"><span>PORTFOLIO / 2026</span><span className="hero-location"><i/> DATA ANALYST · {profile.location.toUpperCase()}</span></div>
    <div className="hero-grid">
      <div className="hero-copy"><motion.p className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.15}}>Curiosity, clarity & a little bit of code.</motion.p>
        <h1 aria-label="Making data speak clearly."><span className="hero-line"><motion.span initial={{y:'110%'}} animate={{y:0}} transition={{duration:.85,delay:.2,ease:[.22,1,.36,1]}}>Making data</motion.span></span><span className="hero-line hero-line-second"><motion.span initial={{y:'110%'}} animate={{y:0}} transition={{duration:.85,delay:.34,ease:[.22,1,.36,1]}}>speak <em>clearly.</em></motion.span></span></h1>
        <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.85}}><p>{profile.summary}</p><div className="hero-actions"><a className="resume-link" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer"><FileText size={14}/><span>CHECK RESUME</span><ArrowUpRight size={13}/></a><a href="#work" className="round-link" aria-label="Explore selected work"><ArrowDown size={19}/></a></div></motion.div>
      </div>
      <motion.div className="hero-art" initial={{opacity:0,scale:.96,rotate:1.5}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:1,delay:.4,ease:[.22,1,.36,1]}}>
        <div className="art-paper"><span className="art-index">FIG. 01 — THE PRACTICE</span><div className="art-graphic"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-ring ring-three"/><div className="art-axis axis-x"/><div className="art-axis axis-y"/><span className="art-point point-one"/><span className="art-point point-two"/><span className="art-point point-three"/><span className="art-number">DATA<br/>→<br/>INSIGHT</span></div><div className="art-caption"><span>OBSERVE</span><span>QUESTION</span><span>UNDERSTAND</span></div></div>
        <span className="art-side-note">ANALYSIS IS A WAY OF SEEING.</span>
      </motion.div>
    </div>
    <div className="hero-foot"><span>SCROLL TO EXPLORE <ArrowDownRight size={14}/></span><span>PYTHON / SQL / POWER BI / TABLEAU</span><span>01 — 04</span></div>
  </section>;
}

function SelectedWork({onOpen}) {
  return <section className="work-section section-wrap" id="work"><div className="section-heading"><Reveal><p className="eyebrow">A selection of investigations</p><h2>Work that makes<br/><em>the numbers matter.</em></h2></Reveal><Reveal delay={.12}><p className="section-aside">Three projects. Three different contexts. One common thread: finding a clearer way to read the information.</p></Reveal></div>
    <div className="project-grid">{projects.map((p,i)=><ProjectCard key={p.slug} project={p} index={i} onOpen={onOpen}/>)}</div>
    <div className="work-endnote"><Asterisk size={19}/><span>Each project is presented as a case study of the problem, method and analytical output.</span></div>
  </section>;
}

function About() {
  return <section className="about-section" id="about"><div className="section-wrap about-inner"><Reveal><p className="eyebrow">A little about the analyst</p></Reveal><div className="about-grid"><div className="about-main"><Reveal><h2>Good analysis<br/>starts with a<br/><em>better question.</em></h2></Reveal><Reveal delay={.1} className="about-copy"><p className="about-lead">I’m {profile.name}, a data analyst with a computer science background and a practical interest in turning raw information into something people can use.</p><p>My work moves between data preparation, querying, modelling and visualisation. I enjoy making complex information easier to understand — whether that means shaping a dataset in Python, writing SQL or building a focused Power BI report.</p><div className="about-signoff"><span>KRUSHNADAS PATIL</span><span>DATA ANALYST</span></div></Reveal></div><Reveal delay={.14} className="about-portrait"><span className="about-portrait-index">FIG. 02 — THE ANALYST</span><div className="about-portrait-frame"><img src={profile.image} alt={`${profile.name} — ${profile.role}`} loading="lazy"/></div><div className="about-portrait-caption"><span>KRUSHNADAS PATIL</span><span>DATA ANALYST</span></div></Reveal></div>
    <div className="experience-strip"><div className="experience-label"><span>EXPERIENCE</span><span>01 RECORD</span></div><div className="experience-main"><h3>Data Analyst Intern</h3><p>Cravita Technologies India Private Limited</p><span>MAR 2026 — AUG 2026</span></div><div className="experience-detail"><p>Built a Power BI dashboard on hospital operations data to track patients, beds, admissions, refusals and staffing.</p><p>Cleaned and modelled patient, staff, schedule and weekly service tables; wrote DAX measures for KPIs and attendance.</p><p>Designed 8 KPI cards, 11 charts and 5 slicers to spot capacity gaps and service bottlenecks by service and week.</p></div></div>
  </div></section>;
}

function Capabilities() {
  return <section className="capabilities-section section-wrap" id="capabilities"><div className="cap-heading"><Reveal><p className="eyebrow">Tools are only useful when they answer something</p><h2>Ways of<br/><em>working.</em></h2></Reveal><Reveal delay={.12}><p className="section-aside">A toolkit for moving from raw records to reliable, readable reporting.</p></Reveal></div><div className="skill-groups">{skillGroups.map((g,i)=><Reveal className="skill-group" key={g.title} delay={i*.06}><div className="skill-number">0{i+1}</div><div className="skill-content"><h3>{g.title}</h3><div className="skill-list">{g.items.map(item=><span key={item}>{item}</span>)}</div></div><ArrowUpRight className="skill-arrow" size={19}/></Reveal>)}</div></section>;
}

function Education() {
  return <section className="education-section section-wrap"><div className="education-head"><Reveal><p className="eyebrow">The foundations</p><h2>Learning is<br/><em>part of the work.</em></h2></Reveal><Reveal delay={.1}><div className="cert-card"><span className="cert-label">CERTIFICATION / 2025</span><Asterisk size={26}/><h3>NPTEL Certification</h3><p>Internet of Things</p><span>JUL — OCT 2025</span></div></Reveal></div><div className="education-list">{education.map((e,i)=><Reveal key={e.degree} className="education-row" delay={i*.05}><span className="education-index">0{i+1}</span><div><h3>{e.degree}</h3><p>{e.institute}</p></div><span className="education-period">{e.period}</span><strong>{e.result}</strong></Reveal>)}</div></section>;
}

function Contact() {
  return <footer className="contact-section" id="contact"><div className="section-wrap contact-inner"><Reveal><p className="eyebrow">Have a question worth exploring?</p><h2>Let's make<br/><em>something clear.</em></h2></Reveal><Reveal delay={.12} className="contact-bottom"><div><span className="contact-label">FOR OPPORTUNITIES & CONVERSATIONS</span><a className="email-link" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={22}/></a></div><div className="contact-meta"><a href={`tel:${profile.phone.replaceAll(' ','')}`}><Phone size={15}/>{profile.phone}</a>{profile.github&&<a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={15}/>GitHub</a>}{profile.resumeUrl&&<a className="contact-resume" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer"><FileText size={15}/><span>Check Resume</span><ArrowUpRight size={13}/></a>}<span><Mail size={15}/> Based in India</span></div></Reveal><div className="footer-line"><a className="footer-mark" href="#top">K<span>.</span></a><span>DESIGNED WITH INTENTION · BUILT WITH CURIOSITY</span><a href="#top">BACK TO TOP ↑</a><span>© 2026 KRUSHNADAS PATIL</span></div></div></footer>;
}

export default function App() {
  const [activeProject,setActiveProject] = useState(null);
  const [theme,setTheme] = useState(()=>document.documentElement.dataset.theme||'light');
  useEffect(()=>{
    document.documentElement.dataset.theme=theme;
    try{localStorage.setItem('theme',theme)}catch(e){}
    const meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute('content',theme==='dark'?'#161512':'#f3f0e8');
  },[theme]);
  useEffect(()=>{const lenis=new Lenis({duration:1.05,smoothWheel:true,orientation:'vertical',gestureOrientation:'vertical'});let raf;const tick=t=>{lenis.raf(t);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);lenis.destroy()};},[]);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('is-visible')}),{threshold:.12});document.querySelectorAll('.draw-line').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
  return <><div className="grain" aria-hidden="true"/><Nav theme={theme} onToggleTheme={()=>setTheme(t=>t==='dark'?'light':'dark')}/><main><Hero/><SelectedWork onOpen={setActiveProject}/><About/><Capabilities/><Education/><Contact/></main><ProjectModal project={activeProject} onClose={()=>setActiveProject(null)}/></>;
}
