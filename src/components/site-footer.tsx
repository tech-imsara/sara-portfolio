import { profile } from "@/data/profile";
import {
  ArrowRight,
  GithubIcon,
  LinkedInIcon,
  MailIcon,
} from "./icons";
import { SectionHeading } from "./section-heading";

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    Icon: MailIcon,
    external: false,
  },
  {
    label: "GitHub",
    value: profile.githubLabel,
    href: profile.github,
    Icon: GithubIcon,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sara-im",
    href: profile.linkedin,
    Icon: LinkedInIcon,
    external: true,
  },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-bg-soft">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <SectionHeading
          eyebrow="Contact"
          title="함께 일할 이야기가 있다면"
          description="새로운 기회나 협업 제안은 메일로 주시면 편한 시간에 답장 드립니다."
        />

        <ul className="grid gap-3 sm:grid-cols-3">
          {channels.map(({ label, value, href, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                className="group flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors hover:border-line-strong"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:text-ink">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {label}
                  </span>
                  <span className="block truncate text-sm text-ink">
                    {value}
                  </span>
                </span>
                <ArrowRight className="ml-auto size-4 shrink-0 text-muted transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 text-xs text-muted">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
          {profile.availability}
        </p>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.englishName}
          </p>
          <p>
            이 사이트는 Next.js 16 · TypeScript · Tailwind CSS 4로 만들었습니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
