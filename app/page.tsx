import { ArrowUpRight, ArrowDown, Download } from 'lucide-react';
import ProjectShowcase from '@/components/project-showcase';
const experience = [
  {
    company: 'Permalution',
    role: 'UX/UI Website Redesign',
    context: 'Figma · Design systems',
    dates: 'Oct — Dec 2026',
    description: 'I redesigned Permalution’s eight-page desktop website in Figma to help prospective customers decide whether fog collection could supply water at their site. I connected a three-step explanation of the technology to five industry use cases and a simpler way to request a site assessment.',
  },
  {
    company: 'Elite Road Supplies Co.',
    role: 'Mechanical Engineering Intern',
    context: 'Abu Dhabi, UAE',
    dates: 'Apr — Sep 2026',
    description: 'I revised 3D models of parts and assemblies after engineering reviews and checked each change against project requirements. I also tracked design revisions and joined engineers on site to identify installation constraints.',
  },
  {
    company: 'Independent Tutoring',
    role: 'Independent STEM Tutor',
    context: 'Oakville, ON',
    dates: 'Sep 2025 — Sep 2026',
    description: 'I tutored students one-on-one in mathematics, physics and chemistry. I tracked their progress and designed practice sets around the problems each student found most difficult.',
  },
  {
    company: 'Al Fursan Corner Co.',
    role: 'HVAC Engineering Intern',
    context: 'Abu Dhabi, UAE',
    dates: 'Jun — Sep 2025',
    description: 'I calculated cooling loads and compared equipment for residential and commercial HVAC systems. On site, I checked duct installations against mechanical drawings and documented discrepancies for engineering review.',
  },
]

export default function Home() {
 return <><header className="site-header"><a className="wordmark" href="/">Hamad Araim<span className="wordmark-dot">.</span></a><nav aria-label="Main navigation"><a href="#work">Projects</a><a href="#experience">Experience</a><a href="#about">About</a><a href="#contact">Contact <ArrowUpRight size={14}/></a></nav><a className="resume-link" href="/hamad-araim-resume.pdf" target="_blank" rel="noreferrer">Résumé <Download size={15}/></a></header>
 <main id="main"><section className="hero wrap"><div className="hero-copy"><h1>Hamad Araim</h1><p className="hero-intro">Mechanical Engineering & Management<br/>McMaster University</p><div className="hero-actions"><a className="button primary" href="#work">Projects <ArrowDown size={18}/></a><a className="text-link" href="https://www.linkedin.com/in/hamad-araim" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17}/></a></div></div></section>

 <section className="wrap section" id="work"><div className="section-heading"><h2>Projects</h2></div><ProjectShowcase/></section>
 <section className="wrap section about-section" id="about"><h2>About</h2><div><p>I study Mechanical Engineering and Management at McMaster University. My work spans mechanical assemblies, HVAC installations and digital design, including an eight-page website redesign in Figma for Permalution.</p><p>I’m available for a full-time co-op starting May 2027.</p><div className="education-line"><div><strong>McMaster University</strong><p>Mechanical Engineering and Management · Co-op</p><p>Dean’s Honour List · GPA 9.92/12</p></div><small>Sep 2025 — Apr 2031 (expected)</small></div></div></section>
 <section className="wrap section experience-grid" id="experience">
   <h2>Experience</h2>
   <div>{experience.map(job => (
     <article className="experience-item" key={job.company}>
       <div className="exp-meta"><span>{job.context}</span><span>{job.dates}</span></div>
       <h3>{job.role}</h3>
       <p className="company">{job.company}</p>
       <p>{job.description}</p>
       {job.company === 'Permalution' && (
         <details className="redesign-notes">
           <summary>Explore the redesign</summary>
           <h4>From seven pages to eight</h4>
           <p>I explored three visual directions in Figma. The selected concept, Atmosphere, paired large headlines with photography of fog and collection equipment. I carried it from the homepage through About Us, Solutions, How It Works, Impact, FAQ and Work With Us, then added Careers in the second version.</p>
           <h4>A consistent design system</h4>
           <p>I used reusable navigation, buttons, section headings, cards and FAQ rows to keep the pages consistent. On the homepage, three illustrated steps explain how Permalution identifies suitable sites, measures fog and collects water.</p>
           <h4>From a use case to an inquiry</h4>
           <p>A municipal buyer can go directly from the homepage to water supply options for cities, then choose “Discuss your site.” The form asks only for a name and email up front, so visitors can start a conversation before they know how much water they need.</p>
           <h4>Review and handoff</h4>
           <p>I documented 22 findings and presented the redesign at a UX review. I flagged overlapping text behind headings and unnecessary form fields. I also built a register that Permalution used to check technical claims before publication.</p>
         </details>
       )}
     </article>
   ))}</div>
 </section>
 <section className="wrap section">
   <h2>Skills</h2>
   <p className="certification">Certified SOLIDWORKS Associate (CSWA) — Mechanical Design</p>
   <div className="skills-grid">
     <div><h3>Design & fabrication</h3><p>SOLIDWORKS<br/>Autodesk Inventor<br/>AutoCAD<br/>3D printing & assembly</p></div>
     <div><h3>Analysis & testing</h3><p>ANSYS Granta EduPack<br/>PASCO Capstone<br/>Cooling-load calculations<br/>Prototype testing</p></div>
     <div><h3>Programming & data</h3><p>Python<br/>MATLAB<br/>Arduino<br/>Microsoft Excel</p></div>
     <div><h3>Design & documentation</h3><p>Technical drawings<br/>Design revisions<br/>Figma · UX/UI<br/>Technical writing</p></div>
   </div>
 </section>
 <section className="wrap section contact-section" id="contact"><h2>Contact</h2><a className="contact-email" href="mailto:hamadpd10@gmail.com">hamadpd10@gmail.com <ArrowUpRight/></a></section></main><footer className="wrap"><span>Hamad Araim</span><span>Mechanical Engineering & Management</span><a href="#main">Back to top ↑</a></footer></>;
}
