import { ArrowDown, ArrowUp, ArrowUpRight, Database, Download, Mail } from "lucide-react";
import {
  siReact, siNextdotjs, siJavascript, siTailwindcss, siExpress, siNodedotjs, siPhp, siPython, siDjango,
  siPostgresql, siMysql, siPrisma, siDocker, siGit, siGithubactions, siOpenjdk, siHtml5, siCss, siBootstrap,
} from "simple-icons";
import { email, github, linkedin, projects, resume } from "./profile";
import { GitHubIcon, LinkedInIcon, Monogram } from "./identity";
import { CopyEmail, TimeInSriLanka } from "./contact";
import { Navigation } from "./navigation";
import { Portrait } from "./portrait";
import { ProjectFeature } from "./projects";
import { author, homeDescription, site } from "./seo";

const skills = [
  { name: "Languages", tools: [siJavascript, siPhp, siPython, siOpenjdk, { title: "SQL", slug: "sql" }] },
  { name: "Frontend", tools: [siReact, siNextdotjs, siHtml5, siCss, siTailwindcss, siBootstrap] },
  { name: "Backend", tools: [siNodedotjs, siExpress, siDjango] },
  { name: "Databases & ORM", tools: [siMysql, siPostgresql, siPrisma] },
  { name: "Tools & CI/CD", tools: [siGit, siGithubactions, siDocker] },
];

function Intro() {
  return (
    <section className="intro" aria-label="Introduction" id="home">
      <div className="wrap ts-feature">
        <div className="intro-content">
          <div className="role flex items-center gap-3">Full-Stack Developer</div>
          <h1 className="ts-title">Thanaruban<br />Thanugaran<span className="accent">.</span></h1>
          <p className="intro-text">
            I’m a computer science undergraduate in Sri Lanka building web applications with React, Next.js, and PHP.
          </p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="ts-button primary" href="#projects">View projects <ArrowDown size={19} /></a>
            <a className="ts-button secondary" href={resume} download>Download CV <Download size={18} /></a>
          </div>
          <div className="socials flex items-center">
            <a href={github} target="_blank" rel="noreferrer" className="text-link"><GitHubIcon />GitHub</a>
            <span className="divider" />
            <a href={linkedin} target="_blank" rel="noreferrer" className="text-link"><LinkedInIcon />LinkedIn</a>
            <span className="divider" />
            <a href={`mailto:${email}`} className="text-link">
              <Mail size={20} />
              <span className="hidden xl:inline">{email}</span>
              <span className="xl:hidden">Email</span>
            </a>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="wrap work-section" id="projects" aria-labelledby="project-heading">
      <div className="section-head flex flex-wrap items-center justify-between gap-4">
        <h2 className="heading" id="project-heading">Selected projects<span className="accent">.</span></h2>
        <a href={github} target="_blank" rel="noreferrer" className="text-link">
          More on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="grid grid-cols-1 gap-x-[3vw] gap-y-14 md:grid-cols-2">
        {projects.map(project => <ProjectFeature key={project.id} project={project} />)}
      </div>
    </section>
  );
}

function About() {
  return (
    <div className="about-area">
      <div className="wrap">
        <section id="about" className="split-section" aria-labelledby="about-heading">
          <h2 className="heading" id="about-heading">About me<span className="accent">.</span></h2>
          <div className="bio">
            <p>I’m Thanugaran, a third-year student at Uva Wellassa University in Sri Lanka.</p>
            <p>When my team built MedSync, we had to think about the same clinic visit from three perspectives. A student wants to know when it’s their turn, a receptionist needs to manage bookings, and a doctor needs to record the consultation.</p>
            <p>I worked on the PHP APIs and database behind those views. For TaskFlow, I took on the interface too, building a Next.js board and list that share the same tasks.</p>
            <a className="text-link" href={resume} target="_blank" rel="noreferrer">Read my CV <ArrowUpRight size={18} /></a>
          </div>
        </section>
        <section className="split-section education" aria-labelledby="education-heading">
          <h2 id="education-heading" className="subheading">Education</h2>
          <div className="grid gap-7">
            <div>
              <div className="row-title"><h3>Uva Wellassa University</h3><span>Third year</span></div>
              <p>BSc (Hons) in Computer Science and Technology</p>
            </div>
            <div>
              <div className="row-title"><h3>Jaffna Hindu College</h3><span>2022 – 2023</span></div>
              <p>G.C.E. Advanced Level in Physical Science</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="wrap split-section skill-section" aria-labelledby="skills-heading">
      <h2 className="heading" id="skills-heading">Skills<span className="accent">.</span></h2>
      <div>
        {skills.map(({name, tools}) => (
          <div className="skill-row" key={name}>
            <h3>{name}</h3>
            <ul className="flex flex-wrap gap-x-6 gap-y-4">
              {tools.map(tool => (
                <li key={tool.slug} className="inline-flex items-center gap-2.5">
                  {"path" in tool ? (
                    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
                      <path d={tool.path} />
                    </svg>
                  ) : <Database size={21} aria-hidden="true" />}
                  {tool === siOpenjdk ? "Java" : tool === siPrisma ? "Prisma ORM" : tool.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const availability = process.env.PORTFOLIO_AVAILABILITY?.trim();
  return (
    <div className="contact-area">
      <section id="contact" className="wrap contact-section" aria-labelledby="contact-heading">
        {availability && (
          <p className="mb-5 flex items-center gap-3">
            <span className="size-2 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
            {availability}
          </p>
        )}
        <h2 id="contact-heading" className="ts-title">Get in touch<span className="accent">.</span></h2>
        <div className="contact-actions flex flex-wrap items-center justify-between gap-8">
          <div className="inline-flex items-center gap-3 sm:gap-5">
            <a id="email" href={`mailto:${email}`}>{email}</a>
            <CopyEmail />
          </div>
          <div className="contact-links flex flex-wrap items-center gap-x-7 gap-y-2">
            <a className="text-link" href={github} target="_blank" rel="noreferrer">
              <GitHubIcon />GitHub <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href={linkedin} target="_blank" rel="noreferrer">
              <LinkedInIcon />LinkedIn <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href={resume} download aria-label="Download CV">
              <span><span className="max-[390px]:hidden">Download </span>CV</span> <Download size={17} />
            </a>
          </div>
        </div>
      </section>
      <footer className="wrap flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4"><Monogram /><span>© {new Date().getFullYear()} Thanaruban Thanugaran</span></div>
        <TimeInSriLanka />
        <a href="#home" className="text-link">Back to top <ArrowUp size={17} /></a>
      </footer>
    </div>
  );
}

export default function Home() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: site.href,
    mainEntity: {
      "@type": "Person",
      name: author,
      url: site.href,
      jobTitle: "Full-Stack Developer",
      description: homeDescription,
      image: new URL("/thanugaran.jpg", site).href,
      sameAs: [github, linkedin],
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#projects">Skip to projects</a>
      <Navigation><Monogram /></Navigation>
      <main>
        <Intro />
        <Work />
        <About />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
