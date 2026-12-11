import { skillGroups } from "@/data/profile";
import { SectionHeading } from "./section-heading";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Skills"
          title="쓰는 기술"
          description="실제로 만들고 운영한 것들입니다. TypeScript와 Next.js는 최근 미니프로젝트에서 쓰고 있습니다."
        />

        <dl className="border-t border-line">
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-2.5 border-b border-line py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
            >
              <dt className="text-sm font-semibold text-ink">{group.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
