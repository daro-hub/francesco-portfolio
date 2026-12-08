import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { content } from "@/resources/content";
import { dictionary } from "@/i18n";
import { ArrowLeftIcon, ArrowUpRightIcon } from "@/components/icons";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AiraChat } from "@/components/home/AiraChat";
import "./project.css";

const projects = [...content.projects].sort((a, b) => a.order - b.order);

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

// "Second Brain — Aira, a Personal AI Assistant" → nome + sottotitolo,
// lo stesso schema a due voci dei titoli della home.
function splitTitle(title: string) {
  const [name, ...rest] = title.split(" — ");
  return { name, subtitle: rest.join(" — ") };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  // il layout aggiunge già " — Nome Cognome" con il suo template
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const { name, subtitle } = splitTitle(project.title);
  const nextTitle = splitTitle(next.title);
  const pad = (n: number) => String(n).padStart(2, "0");
  const year = new Date().getFullYear(); // anno della build statica

  return (
    <main className="project">
      <section className="h-sec h-ink p-hero">
        <div className="h-wrap p-hero-inner">
          <Link href="/#projects" className="back-link">
            <ArrowLeftIcon />
            {dictionary.projects.backToProjects}
          </Link>

          <h1 className="p-title">
            <span>{name}</span>
            {subtitle && <em>{subtitle}</em>}
          </h1>

          <div className={`p-hero-row${project.slug === "second-brain" ? " has-demo" : ""}`}>
            <div className="p-hero-copy">
              <p className="p-lead">{project.description}</p>
              {(project.link || project.repos.length > 0) && (
                <div className="p-actions">
                  {project.link && (
                    <a className="pill pill-primary" href={project.link} target="_blank" rel="noreferrer">
                      {dictionary.projects.liveDemo}
                      <ArrowUpRightIcon />
                    </a>
                  )}
                  {project.repos.map((repo) => (
                    <a
                      key={repo.url}
                      className={`pill ${project.link ? "pill-ghost" : "pill-primary"}`}
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {dictionary.projects.source}
                      {project.repos.length > 1 ? ` (${repo.label})` : ""}
                      <ArrowUpRightIcon />
                    </a>
                  ))}
                </div>
              )}
            </div>
            {project.slug === "second-brain" && <AiraChat />}
          </div>

          <div className="h-bar">
            <span>
              {dictionary.projects.title} {pad(index + 1)} / {pad(projects.length)}
            </span>
            {project.status && <span className="p-status">{project.status}</span>}
            <span className="p-tags">{project.tags.join(" · ")}</span>
          </div>
        </div>
      </section>

      <section className="h-sec h-paper">
        <div className="h-wrap p-story">
          {project.concept && (
            <div className="p-concept">
              <p className="h-sign">{dictionary.projects.concept}</p>
              <p className="p-concept-text">{project.concept}</p>
            </div>
          )}

          <div className="p-body">
            {project.longDescription.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {project.role && (
            <div className="p-role">
              <p className="h-sign">{dictionary.projects.role}</p>
              <p>{project.role}</p>
            </div>
          )}
        </div>
      </section>

      {project.highlights && project.highlights.length > 0 && (
        <section className="h-sec h-ink">
          <div className="h-wrap">
            <SectionHeading text={dictionary.projects.highlightsHeading} />
            <div className="p-groups">
              {project.highlights.map((group, g) => (
                <section key={group.title} className="p-group">
                  <h3 className="p-group-title">
                    <span className="p-group-idx">{pad(g + 1)}</span>
                    {group.title}
                  </h3>
                  <ul className="p-items">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        <strong>{item.name}</strong>
                        <span>{item.description}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="h-sec h-blue p-next">
        <div className="h-wrap">
          <p className="h-sign">{dictionary.projects.nextProject}</p>
          <Link href={`/projects/${next.slug}/`} className="p-next-link">
            <span className="p-next-name">{nextTitle.name}</span>
            {nextTitle.subtitle && <em>{nextTitle.subtitle}</em>}
            <span className="p-next-arrow" aria-hidden="true">
              <ArrowUpRightIcon />
            </span>
          </Link>

          <footer className="h-foot">
            <span>
              © {year} {content.personal.fullName}
            </span>
            <span>{content.personal.contact.location}</span>
            <Link href="/#projects">
              <span aria-hidden="true">←</span> {dictionary.projects.backToProjects}
            </Link>
          </footer>
        </div>
      </section>
    </main>
  );
}
