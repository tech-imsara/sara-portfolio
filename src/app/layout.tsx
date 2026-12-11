import type { Metadata, Viewport } from "next";
import "./globals.css";

const site = {
  name: "임사라 (Sara Im)",
  title: "임사라 · Sara Im — Frontend-Focused Full-Stack Developer",
  description:
    "15년 차 프론트엔드 중심 풀스택 개발자 임사라의 포트폴리오. 10년 넘게 운영된 PHP 사이트의 React·Node.js 전환, B2B 데이터 시각화 대시보드, 구독형 신디케이트 리포트.",
};

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: "임사라", url: "https://github.com/tech-imsara" }],
  keywords: [
    "임사라",
    "Sara Im",
    "프론트엔드 개발자",
    "풀스택 개발자",
    "React",
    "Node.js",
    "Next.js",
    "TypeScript",
    "데이터 시각화",
    "포트폴리오",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: site.title,
    description: site.description,
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0f" },
  ],
};

/**
 * 저장된 테마(없으면 OS 설정)를 첫 페인트 전에 <html>에 적용해
 * 다크 모드에서 흰 화면이 번쩍이지 않게 한다.
 */
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className="min-h-dvh bg-bg text-body">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
