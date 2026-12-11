import Link from "next/link";
import { profile } from "@/data/profile";
import { GithubIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";

const projectsLink = { href: "/#projects", label: "프로젝트" } as const;
const contactLink = { href: "/#contact", label: "연락" } as const;

const navigation = [
  projectsLink,
  { href: "/#career", label: "경력" },
  { href: "/#skills", label: "기술" },
  contactLink,
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg py-1"
          aria-label={`${profile.name} 홈으로`}
        >
          <span className="grid size-8 place-items-center rounded-lg bg-ink text-[13px] font-bold text-bg">
            임
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            {profile.name}
            <span className="ml-1.5 font-normal text-muted">
              {profile.englishName}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <nav aria-label="주요 섹션" className="flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hidden rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-bg-soft hover:text-ink sm:block"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={projectsLink.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-bg-soft hover:text-ink sm:hidden"
            >
              {projectsLink.label}
            </Link>
            <Link
              href={contactLink.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-bg-soft hover:text-ink sm:hidden"
            >
              {contactLink.label}
            </Link>
          </nav>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 프로필 열기"
            title="GitHub"
            className="hidden size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:bg-bg-soft hover:text-ink sm:grid"
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
