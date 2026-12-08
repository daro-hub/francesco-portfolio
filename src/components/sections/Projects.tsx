import Link from "next/link";
import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AiraChat } from "@/components/home/AiraChat";

export function Projects() {
  const projects = [...content.projects].sort((a, b) => a.order - b.order);
  const flagship = projects.find((project) => project.spotlight);
  const others = projects.filter((project) => project !== flagship);

  return (
    <section id="projects" className="h-sec h-paper">
      <div className="h-wrap">
        <SectionHeading text={dictionary.projects.heading} />

        {flagship && (
          <article className="flagship">
            <div className="flagship-copy">
              <p className="h-sign">{dictionary.projects.spotlight}</p>
              <h3>{flagship.title}</h3>
              <p className="flagship-desc">{flagship.description}</p>
              <p className="flagship-stack">{flagship.tags.join(" · ")}</p>
              <Link href={`/projects/${flagship.slug}/`} className="pill pill-dark">
                {dictionary.projects.caseStudy}
                <ArrowUpRightIcon />
              </Link>
            </div>
            <AiraChat />
          </article>
        )}

        <ul className="prows">
          {others.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}/`} className="prow">
                <div className="prow-head">
                  <h3>{project.title}</h3>
                  {project.status && <span className="prow-status">{project.status}</span>}
                </div>
                <p className="prow-desc">{project.description}</p>
                <p className="prow-stack">{project.tags.join(" · ")}</p>
                <span className="prow-arrow" aria-hidden="true">
                  <ArrowUpRightIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
