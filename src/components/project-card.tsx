import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { publicImageExists } from "@/lib/images";
import { ArrowRight } from "./icons";
import { ImageSlot } from "./screenshot";

function firstSentence(text: string) {
  const [head] = text.split(". ");
  if (!head) return text;
  return head.endsWith(".") ? head : `${head}.`;
}

function Cover({ project }: { project: Project }) {
  const shot = project.shots[0];
  const hasImage = shot ? publicImageExists(shot.src) : false;

  if (shot && hasImage) {
    return (
      <Image
        src={shot.src}
        alt={shot.alt}
        width={shot.width ?? 1600}
        height={shot.height ?? 1000}
        sizes="(min-width: 640px) 50vw, 100vw"
        className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <ImageSlot
      src={shot?.src ?? "/images/프로젝트-폴더/화면.png"}
      label={`${project.title} 스크린샷`}
      compact
    />
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const stack = project.stack.slice(0, 3);
  const rest = project.stack.length - stack.length;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg-soft">
        <Cover project={project} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
          {project.kicker}
        </p>
        <h3 className="mt-2.5 text-[1.0625rem] font-semibold leading-snug decoration-1 underline-offset-4 group-hover:underline">
          {project.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-sm leading-6 text-body">
          {project.summary}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {stack.map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
          {rest > 0 && (
            <span className="text-xs text-muted">+{rest}</span>
          )}
        </div>
        <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-medium text-ink">
          자세히 보기
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </p>
      </div>
    </Link>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong md:grid-cols-2"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg-soft md:aspect-auto md:min-h-[19rem] md:border-b-0 md:border-r">
        <Cover project={project} />
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-ink">
            대표 미니 프로젝트
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            {project.period}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-body">{project.summary}</p>
        <ul className="mt-5 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight.label}
              className="flex items-start gap-2 text-[13px] leading-6 text-body"
            >
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
              />
              <span>
                <span className="font-semibold text-ink">
                  {highlight.label}
                </span>{" "}
                — {firstSentence(highlight.body)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((item) => (
            <span key={item} className="chip">
              {item}
            </span>
          ))}
        </div>
        <p className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-medium text-ink">
          자세히 보기
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </p>
      </div>
    </Link>
  );
}
