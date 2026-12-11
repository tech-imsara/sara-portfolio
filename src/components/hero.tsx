import Link from "next/link";
import { profile } from "@/data/profile";
import { ArrowDown, ArrowRight, GithubIcon, MailIcon } from "./icons";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-48 -z-10 size-[34rem] rounded-full bg-accent-soft blur-3xl"
      />
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {profile.headline}
        </p>

        <h1 className="mt-6 text-[2.6rem] font-bold leading-[1.04] sm:text-6xl">
          {profile.name}
          <span className="ml-2 align-middle text-lg font-medium tracking-normal text-muted sm:ml-3 sm:text-2xl">
            {profile.englishName}
          </span>
        </h1>

        <p className="mt-4 text-base font-medium text-ink">
          {profile.role} <span className="text-muted">· 15년</span>
        </p>

        <p className="mt-7 max-w-2xl text-[1.0625rem] leading-8 text-body">
          {profile.lead}
        </p>
        <p className="mt-3 max-w-2xl text-[1.0625rem] leading-8 text-body">
          {profile.lead2}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
          >
            프로젝트 보기
            <ArrowDown className="size-4" />
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-bg-soft"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:bg-bg-soft hover:text-ink"
          >
            <MailIcon className="size-4" />
            {profile.email}
            <ArrowRight className="size-3.5" />
          </a>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-bg px-5 py-5">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </dt>
              <dd className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                {stat.value}
              </dd>
              <p className="mt-1.5 text-xs text-muted">{stat.detail}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
