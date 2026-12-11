"use client";

import { MoonIcon, SunIcon } from "./icons";

/**
 * 라이트/다크 전환. 아이콘은 CSS(dark:)로 바꾸고 상태는 <html class="dark">와
 * localStorage에만 두어, 서버/클라이언트 첫 렌더가 어긋나지 않게 한다.
 */
export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소를 못 쓰는 환경(사생활 보호 모드 등)에서는 이번 세션만 적용한다.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="라이트/다크 테마 전환"
      title="라이트/다크 테마 전환"
      className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:bg-bg-soft hover:text-ink"
    >
      <SunIcon className="hidden size-[18px] dark:block" />
      <MoonIcon className="size-[18px] dark:hidden" />
    </button>
  );
}
