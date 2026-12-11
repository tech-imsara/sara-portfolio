import { featuredProject, listedProjects } from "@/data/projects";
import { PlusIcon } from "./icons";
import { FeaturedProjectCard, ProjectCard } from "./project-card";
import { SectionHeading } from "./section-heading";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Projects"
          title="만들어 온 것"
          description="실무에서 끝까지 맡았던 프로젝트와, 직접 기획해 구현한 미니 프로젝트입니다. 카드를 누르면 화면·기술 스택·설계 노트를 볼 수 있습니다."
        />

        <FeaturedProjectCard project={featuredProject} />

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {listedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-4 flex flex-col items-start gap-4 rounded-2xl border border-dashed border-slot-line bg-slot px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-slot-line text-slot-ink">
              <PlusIcon className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">
                다음 미니 프로젝트 자리
              </p>
              <p className="mt-1 max-w-xl text-[13px] leading-6 text-muted">
                TypeScript · Next.js로 만드는 미니 프로젝트를 계속 올립니다.
                완성되는 대로 화면 캡처와 함께 이 자리에 정리합니다.
              </p>
            </div>
          </div>
          <span className="chip shrink-0">준비 중</span>
        </div>
      </div>
    </section>
  );
}
