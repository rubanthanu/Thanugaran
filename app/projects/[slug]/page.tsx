import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Monogram } from "../../identity";
import { Navigation } from "../../navigation";
import { projects } from "../../profile";
import { ProjectGallery, ProjectLinks } from "../../projects";
import { pageMetadata } from "../../seo";
import { studies } from "../studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.id }));
}

function getProject(slug: string) {
  return projects.find(project => project.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return pageMetadata({
    title: `${project.title} — ${project.type} case study | Thanaruban Thanugaran`,
    description: studies[project.id].intro,
    path: `/projects/${project.id}`,
    image: project.id,
    alt: `${project.title} by Thanaruban Thanugaran — ${project.alt}`,
  });
}

export default async function StudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  const study = studies[project.id];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <a className="skip" href="#overview">Skip to case study</a>
      <Navigation caseStudy><Monogram href="/" /></Navigation>
      <main className={`study ${project.id}`}>
        <article>
          <div className="study-intro" id="overview">
            <div className="wrap study-hero">
              <div>
                <Link className="text-link study-back" href="/#projects"><ArrowLeft size={18} /> All projects</Link>
                <h1 className="ts-title">{project.title}<span className="accent">.</span></h1>
                <p>{study.intro}</p>
                <ProjectLinks project={project} />
              </div>
              <ProjectGallery project={project} />
            </div>
          </div>
          <dl className="wrap study-facts">
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Built with</dt><dd>{project.stack.join(" · ")}</dd></div>
          </dl>
          <div className="wrap">
            <section className="split-section">
              <h2 className="subheading">The challenge</h2>
              <p className="study-lead">{study.problem}</p>
            </section>
            <section className="split-section">
              <h2 className="subheading">{study.walkthrough}</h2>
              <ol className="workflow">
                {study.steps.map(step => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section className="split-section">
              <h2 className="subheading">How I built it</h2>
              <div className="decisions">
                {study.decisions.map(item => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </section>
            <section className="split-section">
              <h2 className="subheading">The result</h2>
              <div>
                <p className="study-lead">{study.outcome}</p>
                <ProjectLinks project={project} />
              </div>
            </section>
          </div>
        </article>
        <div className="contact-area">
          <Link className="wrap next-study" href={`/projects/${next.id}`}>
            <span>Next case study</span>
            <span className="heading">{next.title}<span className="accent">.</span></span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </main>
    </>
  );
}
