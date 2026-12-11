import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScreenshotFrame } from "@/components/screenshot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ArrowLeft,
  ArrowRight,
  ExternalIcon,
  GithubIcon,
} from "@/components/icons";
import {
  getAdjacentProjects,
  getProject,
  projects,
  type Project,
} from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return { title: "프로젝트를 찾을 수 없습니다" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
  };
}

function LinkButton({ project }: { project: Project }) {
  return (
    <>
      {project.links.map((link) => {
        const Icon = link.icon === "github" ? GithubIcon : ExternalIcon;
        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-bg-soft"
          >
            <Icon className="size-4" />
            {link.label}
          </a>
        );
      })}
    </>
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(slug);

  return (
    <>
      <SiteHeader />
      <main id="main" className="mx-auto w-full max-w-5xl px-5 pb-20 pt-10 sm:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          전체 프로젝트
        </Link>

        <header className="mt-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            {project.kicker}
          </p>
          <h1 className="mt-3 text-[1.75rem] font-bold leading-tight sm:text-[2.25rem]">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-[0.95rem] leading-7 text-body">
            {project.summary}
          </p>

          <dl className="mt-8 grid gap-5 border-y border-line py-5 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                기간
              </dt>
              <dd className="mt-1.5 text-sm text-ink">{project.period}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                역할
              </dt>
              <dd className="mt-1.5 text-sm text-ink">{project.role}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-1.5">
            {project.stack.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>

          {project.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2.5">
              <LinkButton project={project} />
            </div>
          )}
        </header>

        {project.shots.length > 0 && (
          <section aria-labelledby="screens" className="mt-14">
            <h2
              id="screens"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              화면
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.shots.map((shot, index) => (
                <div
                  key={shot.src}
                  className={
                    index === 0 && project.shots.length > 2
                      ? "sm:col-span-2"
                      : undefined
                  }
                >
                  <ScreenshotFrame shot={shot} priority={index === 0} />
                </div>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="highlights" className="mt-14">
          <h2
            id="highlights"
            className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
          >
            핵심
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {project.highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <p className="text-[13px] font-semibold text-accent">
                  {highlight.label}
                </p>
                <p className="mt-2 text-[13px] leading-6 text-body">
                  {highlight.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {project.notes.length > 0 && (
          <section aria-labelledby="notes" className="mt-14">
            <h2
              id="notes"
              className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              설계 노트
            </h2>
            <div className="mt-4 divide-y divide-line border-t border-line">
              {project.notes.map((note, index) => (
                <div key={note.title} className="grid gap-2 py-6 sm:grid-cols-[3rem_1fr]">
                  <span className="font-mono text-xs text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{note.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-body">
                      {note.body}
                    </p>
                    {note.bullets && (
                      <ul className="mt-3 space-y-1.5">
                        {note.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-sm leading-6 text-body"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1 shrink-0 rounded-full bg-muted"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.footnote && (
          <p className="mt-10 border-l-2 border-line-strong pl-4 text-xs leading-6 text-muted">
            {project.footnote}
          </p>
        )}

        <nav
          aria-label="다른 프로젝트"
          className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="group rounded-xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-bg-soft"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                <ArrowLeft className="size-3.5" />
                이전 프로젝트
              </span>
              <span className="mt-2 block text-sm font-semibold text-ink">
                {previous.title}
              </span>
            </Link>
          ) : (
            <span aria-hidden="true" className="hidden sm:block" />
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group rounded-xl border border-line p-4 transition-colors hover:border-line-strong hover:bg-bg-soft sm:text-right"
            >
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted sm:justify-end">
                다음 프로젝트
                <ArrowRight className="size-3.5" />
              </span>
              <span className="mt-2 block text-sm font-semibold text-ink">
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}
