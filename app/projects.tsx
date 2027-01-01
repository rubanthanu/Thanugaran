"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Monitor, Plus, Smartphone, X } from "lucide-react";
import type { Project } from "./profile";

function Preview({ project, phone = false, eager = false }: { project: Project; phone?: boolean; eager?: boolean }) {
  return (
    <span className={phone ? "phone-frame" : "browser-frame"}>
      {!phone && <span className="browser-bar" aria-hidden="true"><i /><i /><i /></span>}
      <Image
        loading={eager ? "eager" : "lazy"}
        width={phone ? 780 : 1800}
        height={phone ? 1688 : 1200}
        src={`/projects/${project.id}${phone ? "-phone" : ""}.png`}
        alt={phone ? `${project.title} mobile homepage` : project.alt}
        sizes={phone ? "280px" : "(max-width: 767px) 83vw, 660px"}
      />
    </span>
  );
}

export function ProjectLinks({ project, showStudy = false }: { project: Project; showStudy?: boolean }) {
  return (
    <div className="project-links flex flex-wrap items-center gap-x-6 gap-y-1">
      {showStudy && (
        <Link className="text-link read-study" href={`/projects/${project.id}`}
          aria-label={`Read case study for ${project.title}`}>
          Read case study <ArrowRight size={17} />
        </Link>
      )}
      <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
        Live demo <ArrowUpRight size={17} />
      </a>
      <a className="text-link" href={project.source} target="_blank" rel="noreferrer">
        Source code <ArrowUpRight size={17} />
      </a>
    </div>
  );
}

export function ProjectGallery({ project }: { project: Project }) {
  const [phone, setPhone] = useState(false);
  return (
    <div className="case-gallery">
      <div className="case-image"><Preview project={project} phone={phone} eager /></div>
      <div className="switch-view" role="group" aria-label={`${project.title} screenshot size`}>
        <button aria-pressed={!phone} onClick={() => setPhone(false)}><Monitor size={16} />Desktop</button>
        <button aria-pressed={phone} onClick={() => setPhone(true)}><Smartphone size={16} />Mobile</button>
      </div>
    </div>
  );
}

export function ProjectFeature({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  function openDetails() {
    setLoaded(true);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <section aria-labelledby={project.id} className={`project ${project.id}`}>
      <button type="button" className="project-open" aria-haspopup="dialog"
        aria-label={`View ${project.title} project details`} onClick={openDetails}>
        <span className="project-visual"><Preview project={project} /></span>
        <span className="mt-5 flex items-center justify-between gap-3">
          <span id={project.id} className="project-title">{project.title}</span>
          <span className="round-plus"><Plus size={22} /></span>
        </span>
      </button>
      <p className="project-summary">{project.summary}</p>
      <ProjectLinks project={project} showStudy />

      <dialog className="case-study" ref={dialog} aria-labelledby={project.id + "-title"} onClose={() => setLoaded(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="case-inner">
          <div className="case-bar flex items-center justify-between">
            <h3 id={project.id + "-title"} className="project-title">{project.title}</h3>
            <button type="button" className="icon-button" aria-label="Close project" onClick={() => dialog.current?.close()}>
              <X size={24} />
            </button>
          </div>
          <div className="case-body">
            {loaded && <ProjectGallery project={project} />}
            <div className="case-copy">
              <h4>{project.type}</h4>
              <p className="case-role">{project.role}</p>
              {project.contribution.map(text => <p key={text}>{text}</p>)}
              <p className="project-tools">{project.stack.join(" · ")}</p>
              <ProjectLinks project={project} showStudy />
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
