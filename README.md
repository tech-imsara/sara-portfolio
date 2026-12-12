# sara-portfolio

임사라(Sara Im) — 프론트엔드 중심 풀스택 개발자 포트폴리오 사이트.
Next.js(App Router) · TypeScript · Tailwind CSS 4로 만들었고, Vercel에 그대로 올릴 수 있습니다.

- 홈: 히어로 → 프로젝트 → 경력 → 기술 → 연락
- 프로젝트 상세: `/projects/[slug]` — 화면 갤러리, 핵심, 설계 노트, 이전/다음 이동
- 라이트/다크 모드: OS 설정을 따르되 토글로 바꾸고 `localStorage`에 기억
- 반응형: 모바일 1열 / 데스크톱 2열 카드, 상단 내비게이션은 좁은 화면에서 축약

## 실행

Node 22 이상을 권장합니다.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 프로덕션 빌드(next build)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

## 구조

```
src/
├── app/
│   ├── layout.tsx              # 공통 메타데이터, 테마 초기화 스크립트
│   ├── page.tsx                # 홈(히어로·프로젝트·경력·기술·연락)
│   ├── globals.css             # 디자인 토큰(라이트/다크) + Tailwind 설정
│   └── projects/[slug]/page.tsx # 프로젝트 상세(정적 생성)
├── components/                 # 헤더, 히어로, 카드, 스크린샷 슬롯, 푸터 …
├── data/
│   ├── projects.ts             # ★ 프로젝트 카탈로그(여기만 고치면 사이트가 바뀝니다)
│   └── profile.ts              # 이름·소개·경력·기술·연락처
└── lib/images.ts               # public/ 이미지 존재 여부 확인(빌드 시점)
public/
├── icon.svg
└── images/                     # 프로젝트 스크린샷을 넣는 곳
```

## 프로젝트 추가하기

`src/data/projects.ts`의 `projects` 배열에 객체 하나를 넣으면
홈 목록 카드, `/projects/<slug>` 상세 페이지, 이전/다음 이동이 함께 만들어집니다.

```ts
{
  slug: "my-next-project",              // URL: /projects/my-next-project
  title: "프로젝트 제목",
  kicker: "미니 프로젝트 · Next.js",     // 카드 상단의 작은 분류
  period: "2026.12",
  role: "설계 · 구현",
  kind: "mini",                         // "work" | "mini"
  featured: false,                      // true면 목록 맨 위 큰 카드
  summary: "카드에 보이는 두세 줄 요약.",
  stack: ["TypeScript", "Next.js", "Tailwind CSS"],
  highlights: [{ label: "핵심", body: "무엇을 어떻게 했는지." }],
  notes: [
    { title: "설계 노트 제목", body: "판단과 이유.", bullets: ["확인한 것"] },
  ],
  shots: [
    {
      src: "/images/my-next-project/home.png",
      alt: "홈 화면",
      caption: "홈 — 첫 화면 설명",
    },
  ],
  links: [{ label: "GitHub", href: "https://github.com/tech-imsara/...", icon: "github" }],
}
```

- `featured: true`는 한 곳에만 쓰는 것을 권장합니다(대표 카드가 한 장만 그려집니다).
- `kind: "work"`는 실무 프로젝트, `"mini"`는 직접 만든 미니 프로젝트입니다.
- 익명화가 필요한 실무 프로젝트는 `footnote`에 단서를 적어 상세 페이지 하단에 노출합니다.

## 스크린샷 추가하기

1. 캡처 파일을 아래 경로에 넣습니다. (지금은 파일이 없어서 안내용 슬롯이 보입니다.)

   | 프로젝트 | 넣을 위치 |
   | --- | --- |
   | TOONPANE 웹툰 뷰어 | `public/images/webtoon-viewer/catalog.png` · `viewer.png` · `charge.png` |
   | Stage Player | `public/images/stage-player/feed.png` · `detail.png` · `settings.png` |
   | 패널 플랫폼 개편 | `public/images/panel-platform/main.png` · `join.png` · `mileage.png` |
   | S사·F사 대시보드 | `public/images/media-dashboard/summary.png` · `table.png` · `trend.png` |
   | 신디케이트 리포트 | `public/images/syndicate-report/landing.png` · `dashboard.png` |

2. `src/data/projects.ts`의 해당 프로젝트 `shots[].src` 경로와 파일 이름을 맞춥니다.
3. `npm run build`(또는 배포)하면 카드 썸네일과 상세 페이지 갤러리에 바로 나타납니다.

동작 방식: `src/lib/images.ts`가 빌드 시점에 `public/` 아래 파일 존재를 확인합니다.
파일이 있으면 `next/image` 최적화 이미지를, 없으면 `public/...` 경로와 안내 문구가 적힌 슬롯을 그립니다.
**이미지를 추가·교체한 뒤에는 다시 빌드해야 반영됩니다.**

권장 사항

- 데스크톱 화면 캡처는 가로 1600px 내외 PNG, 세로로 긴 화면은 위쪽만 잘라 16:10 비율로 맞추면 카드에서 깔끔합니다.
- 고객사 수치·매체명·개인정보는 블러 처리하고, 캡션에 그 사실을 적습니다.
- 파일 이름은 소문자·하이픈(`stage-detail.png`)으로 유지합니다.

## 배포 (Vercel)

1. GitHub `tech-imsara/sara-portfolio`에 푸시합니다.
2. Vercel → **Add New… → Project** → 저장소를 선택합니다.
3. Framework Preset은 **Next.js**로 자동 인식되고, 환경 변수는 필요 없습니다.
4. Deploy. 이후 `main` 브랜치에 푸시할 때마다 자동 배포됩니다.

## 커밋 규칙

논리 단위로 나눠 커밋합니다. 예: `chore:` 초기 설정 → `feat:` 데이터 모델 → `feat:` 레이아웃/히어로 →
`feat:` 카드/상세 → `feat:` 경력/연락 → `docs:` README.

## 콘텐츠 원칙

- 실제로 한 일만 적습니다. 수치·성과는 확인된 것만 씁니다.
- 고객사·사내 정보는 익명화(`S사(社)`, `F사(社)`)하고 수치는 블러 처리합니다.
- 작은 커밋 수치처럼 경력을 작아 보이게 하는 숫자는 넣지 않습니다.
