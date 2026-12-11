import { career, education, strengths } from "@/data/profile";
import { SectionHeading } from "./section-heading";

export function CareerSection() {
  return (
    <section id="career" className="border-b border-line">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Career"
          title="일해 온 방식"
          description="맡으면 범위를 정하는 일부터 배포 뒤 정리까지 함께 합니다. 아래 세 가지가 지난 15년의 중심입니다."
        />

        <div className="grid gap-3 sm:grid-cols-3">
          {strengths.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <p className="text-sm font-semibold text-accent">{item.label}</p>
              <p className="mt-2.5 text-[13px] leading-6 text-body">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <ol className="mt-12 border-t border-line">
          {career.map((entry) => (
            <li
              key={entry.company}
              className="grid gap-1.5 border-b border-line py-6 sm:grid-cols-[10.5rem_1fr] sm:gap-6"
            >
              <p className="font-mono text-xs leading-6 text-muted">
                {entry.period}
              </p>
              <div>
                <h3 className="text-base font-semibold">
                  {entry.company}
                  <span className="ml-2 text-xs font-normal text-muted">
                    {entry.role}
                  </span>
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-body">
                  {entry.summary}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-5 text-xs text-muted">
          {education.school} {education.degree} · {education.period}
        </p>
      </div>
    </section>
  );
}
