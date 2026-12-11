/**
 * 포트폴리오 카탈로그.
 *
 * 새 프로젝트를 올릴 때는 이 배열에 객체 하나를 추가하면 된다.
 * 목록 카드, 상세 페이지(/projects/[slug]), 이전·다음 이동이 함께 생성된다.
 * 스크린샷은 `shots[].src` 경로에 파일을 넣기만 하면 그 자리에 렌더링되고,
 * 파일이 없으면 안내용 슬롯이 대신 표시된다. 자세한 방법은 README 참고.
 */

export type ProjectKind = "work" | "mini";

export type Screenshot = {
  /** public/ 기준 경로. 예: "/images/stage-player/feed.png" */
  src: string;
  alt: string;
  caption: string;
  /** 캡처 원본 비율(모르면 생략). next/image 레이아웃 계산에 쓰인다. */
  width?: number;
  height?: number;
};

export type Highlight = {
  label: string;
  body: string;
};

export type Note = {
  title: string;
  body: string;
  bullets?: string[];
};

export type ProjectLink = {
  label: string;
  href: string;
  icon?: "github" | "link";
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  period: string;
  role: string;
  kind: ProjectKind;
  /** 목록 상단에 크게 노출할 프로젝트인지 */
  featured?: boolean;
  summary: string;
  stack: string[];
  highlights: Highlight[];
  notes: Note[];
  shots: Screenshot[];
  links: ProjectLink[];
  /** 익명화·블러 처리처럼 화면에 남겨야 하는 단서 */
  footnote?: string;
};

export const projects: Project[] = [
  {
    slug: "stage-player",
    title: "Stage Player — HLS 공연 스트리밍 앱",
    kicker: "미니 프로젝트 · Expo (React Native)",
    period: "2026.12",
    role: "기획 · 설계 · 구현 · 검증 단독",
    kind: "mini",
    featured: true,
    summary:
      "공연 목록 → 상세 재생 → 언어 전환까지 한 줄기로 동작하는 모바일 앱. expo-video로 HLS(.m3u8)를 재생하고, 한·영·일 문구를 컴파일 단계에서 검증한다.",
    stack: [
      "TypeScript",
      "Expo SDK 58",
      "React Native 0.88",
      "expo-video",
      "expo-router",
      "expo-localization",
    ],
    highlights: [
      {
        label: "단방향 상태 전이",
        body: "player 이벤트 → React 상태 → 컨트롤 UI로만 흐르게 두고 로딩·버퍼링·에러·재시도를 한 경로로 모았다. 같은 플레이어 인스턴스를 유지한 채 소스만 replace()해 화면을 옮겨도 구독이 끊기지 않는다.",
      },
      {
        label: "컴파일 타임 i18n",
        body: "한국어 사전(as const)에서 키 경로와 {보간} 파라미터를 타입으로 뽑아낸다. 없는 키, 빠진 파라미터, 남는 파라미터가 모두 컴파일 에러가 되고, 그 계약을 @ts-expect-error 테스트로 고정했다.",
      },
      {
        label: "기본 구성만으로",
        body: "화면 3개(피드·상세·설정). 외부 UI 라이브러리 없이 네이티브 컨트롤을 끄고 진행바·재생·음소거를 직접 그려 iOS·Android·Web에서 같은 UX를 유지했다.",
      },
    ],
    notes: [
      {
        title: "왜 JSON이 아니라 as const TS 모듈인가",
        body: "resolveJsonModule로 JSON을 읽으면 문자열이 string으로 넓어져(widening) 보간 파라미터를 추론할 수 없다. 리터럴 타입을 지키려면 as const 선언이 필요하고, 번역가에게 JSON을 넘길 단계가 오면 locales/*.ts에서 JSON을 생성하는 코드젠을 붙이는 편이 안전하다.",
      },
      {
        title: "HLS는 플랫폼에, 앱은 상태에",
        body: "적응형 비트레이트 전환은 iOS AVPlayer, Android ExoPlayer, Web <video>가 처리한다. 앱은 statusChange·playingChange·timeUpdate만 구독해 화면을 맞추고, 진행바는 onLayout으로 잰 폭과 터치 좌표로 비율을 구해 seekBy()로 이동한다.",
      },
      {
        title: "검증한 것",
        body: "타입과 번들이 함께 통과해야 배포할 수 있는 상태로 두었다.",
        bullets: [
          "npx tsc --noEmit — strict + noUncheckedIndexedAccess에서 에러 0",
          "npx expo export --platform web — 라우트 3개 + _layout 번들 생성",
          "i18n 부정 케이스 4종이 모두 컴파일 에러로 잡히는 것을 테스트로 고정",
        ],
      },
    ],
    shots: [
      {
        src: "/images/stage-player/feed.png",
        alt: "공연 피드 화면",
        caption: "공연 피드 — LIVE/다시보기 배지와 현재 언어 칩",
        width: 1920,
        height: 945,
      },
      {
        src: "/images/stage-player/detail.png",
        alt: "공연 상세와 HLS 플레이어",
        caption: "공연 상세 — expo-video 플레이어와 직접 그린 컨트롤",
        width: 1920,
        height: 945,
      },
      {
        src: "/images/stage-player/settings.png",
        alt: "언어 설정 화면",
        caption: "설정 — 기기 설정 따르기 / 한국어 / English / 日本語",
        width: 1920,
        height: 945,
      },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tech-imsara/rn-hls-stage-player",
        icon: "github",
      },
      {
        label: "Live Demo",
        href: "https://rn-hls-stage-player-l7vt.vercel.app",
        icon: "link",
      },
    ],
  },
  {
    slug: "panel-platform",
    title: "패널 플랫폼 React · Node.js 전면 개편",
    kicker: "실무 프로젝트 · 패널 플랫폼",
    period: "2025 ~ 2026",
    role: "기획·디자인 조율 · 설계 주도 · 주 개발 · 검수 총괄 · 배포",
    kind: "work",
    summary:
      "10년 넘게 운영된 PHP 패널 사이트를 React 18 SPA + Express 5 API로 옮겼다. 레거시 Oracle 스키마와 개인정보 암호화·비밀번호 해시 호환을 유지하며 가입·본인인증·마일리지까지 전 기능을 이관했다.",
    stack: [
      "React 18",
      "Vite",
      "Express 5",
      "Oracle · OCI8",
      "JWT",
      "PM2",
      "Apache",
      "Docker",
    ],
    highlights: [
      {
        label: "문제",
        body: "PHP 7·jQuery로 만든 페이지 단위 렌더링. 화면과 업무 로직이 한 파일에 섞여 기능을 더할수록 유지보수 비용이 커지고 확장이 막혔다. 쓰던 Oracle 스키마, 개인정보 암호화, 비밀번호 해시는 그대로 지켜야 했다.",
      },
      {
        label: "설계",
        body: "화면과 업무 로직을 분리해 React SPA / Express 5 API로 나누고 JWT 인증 미들웨어와 라우트 레이지 로딩으로 초기 로딩을 줄였다. 가입은 여러 테이블을 한 트랜잭션으로 묶어 중간 실패 시 전체 롤백, 마일리지는 서버 측 이중 검증으로 막았다.",
      },
      {
        label: "마무리",
        body: "기획팀·디자인팀과 범위·일정을 직접 조율하고 웹 아키텍처·DB 설계를 직접 작성해 최종 리뷰·컨펌 후 진행했다. 6개 환경 검수 총괄, HTTPS·Apache 운영 배포, 인수인계 문서와 URL 맵까지 남겼다.",
      },
    ],
    notes: [
      {
        title: "Before / After",
        body: "BEFORE는 PHP 7 · jQuery · Apache에 페이지 단위 렌더링, AFTER는 React 18 SPA · Express 5 API로 화면과 업무 로직을 분리한 구조다.",
      },
      {
        title: "운영 배포까지 직접",
        body: "HTTPS(SSL/TLS) 적용과 Apache 설정·관리, PM2 프로세스 관리, Docker amd64/arm64 멀티 아키텍처로 개발 환경을 표준화했다.",
      },
    ],
    shots: [
      {
        src: "/images/panel-platform/main.png",
        alt: "패널 플랫폼 로그인 후 메인",
        caption: "로그인 후 메인 — TODAY 패널 활동 상태, 마일리지 요약",
        width: 1920,
        height: 993,
      },
      {
        src: "/images/panel-platform/mypage.png",
        alt: "패널 마이페이지",
        caption: "마이페이지 — 마일리지 현황 · TODAY 패널 활동 상태 · 설문 내역",
        width: 1920,
        height: 993,
      },
      {
        src: "/images/panel-platform/mileage.png",
        alt: "마일리지 화면",
        caption: "마일리지 — 서버 측 이중 검증이 걸린 적립·사용 흐름",
        width: 1920,
        height: 993,
      },
    ],
    links: [],
    footnote:
      "사내 서비스라 저장소 대신 화면으로 대신합니다. 계정 이메일은 블러 처리했습니다.",
  },
  {
    slug: "media-dashboard",
    title: "S사(社)·F사(社) B2B 데이터 시각화 대시보드",
    kicker: "실무 프로젝트 · 데이터 시각화",
    period: "2020.06 ~ 2024.04",
    role: "기획 참여 · 데이터 쿼리 · 검수 총괄 · 빌드/배포",
    kind: "work",
    summary:
      "광고대행사가 매체 지수와 자사 앱 이용 행태를 직접 탐색하는 대시보드 2건. 버블 포지셔닝 맵·다중 그룹 헤더 테이블·시계열 차트를 만들고, 기획서 단계부터 고객사와 지표와 화면을 정의했다.",
    stack: ["React 16", "Redux", "Redux-Thunk", "Highcharts", "PHP", "Oracle"],
    highlights: [
      {
        label: "시각화",
        body: "온라인언론사지수(X) × 기업지수(Y) 버블 포지셔닝 맵, 기간·지표·프로파일을 바꾸면 시리즈만 교체되는 시계열 차트, 2단 그룹 헤더 테이블과 Chart/Excel 뷰 토글을 구현했다.",
      },
      {
        label: "데이터",
        body: "기간·매체 조건을 쿼리 파라미터로 넘겨 GO 액션으로 재조회 → Oracle 집계 쿼리 → 지수 산출 → 화면. 조회 조건과 결과를 Redux에 두어 탭을 오가도 유지된다.",
      },
      {
        label: "범위",
        body: "기획서 단계부터 고객사와 지표·화면을 정의하고 차수별 일정을 기획·디자인과 직접 조율했다. 데이터 쿼리 작성과 검수, 빌드·배포까지 담당하고 개발은 팀원과 분담했다.",
      },
    ],
    notes: [
      {
        title: "읽으면 안 되는 수치는 읽히지 않게",
        body: "표본이 적은 구간을 회색으로 처리하는 데이터 신뢰도 규칙을 화면에 구현해, 수치를 그대로 해석하지 않도록 했다.",
      },
      {
        title: "지표가 늘어도 화면 코드는 그대로",
        body: "범례 토글·툴팁·축 포맷을 공통 차트 옵션으로 묶어 같은 컴포넌트가 시리즈만 갈아 끼우게 했다.",
      },
    ],
    shots: [
      {
        src: "/images/media-dashboard/summary.png",
        alt: "Summary 탭 버블 포지셔닝 맵",
        caption: "Summary 탭 — 버블 포지셔닝 맵",
        width: 2954,
        height: 1238,
      },
      {
        src: "/images/media-dashboard/table.png",
        alt: "기업지수 탭 다중 그룹 헤더 테이블",
        caption: "기업지수 탭 — 2단 그룹 헤더 테이블과 Chart/Excel 토글",
        width: 2954,
        height: 1238,
      },
      {
        src: "/images/media-dashboard/trend.png",
        alt: "온라인언론사지수 시계열 차트",
        caption: "온라인언론사지수 탭 — 기간 필터가 걸린 시계열",
        width: 2954,
        height: 1238,
      },
    ],
    links: [],
    footnote:
      "S사(社)·F사(社)는 고객사 요청에 따라 익명화했고, 표의 지표 수치는 블러 처리했습니다. 매체명은 공개된 언론사명이라 그대로 두었습니다.",
  },
  {
    slug: "syndicate-report",
    title: "구독형 신디케이트 리포트 UI 개편",
    kicker: "실무 프로젝트 · B2B 리포트",
    period: "2012 ~ 2025",
    role: "기획 참여 · 핵심 개발 · 검수 총괄 · 장기 운영",
    kind: "work",
    summary:
      "포털·광고대행사·이커머스 고객사가 매일 쓰는 B2B 리포트. 계속 늘어나는 리포트와 지표를 감당하도록 검색 조건·차트·그리드를 모듈로 다시 세우고, 마이메저·라이프스타일·미디어플래너·서치트렌드 리포트를 신설했다.",
    stack: ["PHP(클래스 구조)", "jQuery", "Highcharts", "Oracle", "Apache"],
    highlights: [
      {
        label: "구조",
        body: "검색 조건을 Report·SearchCriteria 클래스로 조립하고 검색·차트·그리드를 jQuery 모듈로 나눠, 신규 리포트를 같은 구조 위에서 확장했다. 같은 결과를 표·차트·Excel로 전환한다.",
      },
      {
        label: "운영",
        body: "저표본 회색 처리·캐시 제어·크로스브라우징 대응. 다수 B2B 고객사 서비스를 2012년부터 장기간 무중단으로 운영했다.",
      },
      {
        label: "신설",
        body: "마이메저·라이프스타일·미디어플래너·서치트렌드 리포트와 그룹 복사·공유, 모바일 신규 지표, iOS 리포트를 라인업에 더했다.",
      },
    ],
    notes: [
      {
        title: "화면은 모듈로",
        body: "검색 조건·차트·그리드를 나눠 두면 지표가 늘어도 새 화면을 처음부터 만들지 않는다. 조건은 Report·SearchCriteria 클래스가 조립한다.",
      },
      {
        title: "데이터 기준을 문서로",
        body: "기획·개발·검수가 같은 데이터 기준 문서를 보고 움직이도록 정리해, 지표 문의와 오류 추적을 같은 자리에서 처리했다.",
      },
    ],
    shots: [
      {
        src: "/images/syndicate-report/landing.png",
        alt: "신디케이트 리포트 랜딩 화면",
        caption: "랜딩 — 좌측 GNB로 리포트를 오가는 첫 화면",
        width: 1256,
        height: 1668,
      },
      {
        src: "/images/syndicate-report/dashboard.png",
        alt: "신디케이트 분석 대시보드",
        caption: "분석 대시보드 — Scoreboard·Demo·Trend·Loyalty·Retention",
        width: 1256,
        height: 1822,
      },
      {
        src: "/images/syndicate-report/my-measure.png",
        alt: "My Measure 도메인 프로파일 화면",
        caption: "My Measure — 도메인 프로파일의 성·연령 구성과 경쟁 관계",
        width: 1256,
        height: 1047,
      },
      {
        src: "/images/syndicate-report/lifestyle.png",
        alt: "라이프스타일 분석 화면",
        caption: "라이프스타일 — 성향 세그먼트로 추린 앱·매체 이용 리스트",
        width: 1256,
        height: 2150,
      },
      {
        src: "/images/syndicate-report/media-planner.png",
        alt: "미디어플래너 화면",
        caption: "미디어플래너 — 타깃 조건을 걸어 추린 매체 리스트",
        width: 1256,
        height: 2246,
      },
    ],
    links: [],
    footnote:
      "고객사 데이터 보호를 위해 이용자 수·도달률·체류시간 등 지표 수치는 블러 처리했습니다.",
  },
  {
    slug: "sara-portfolio",
    title: "이 사이트 — Next.js + TypeScript 포트폴리오",
    kicker: "미니 프로젝트 · Next.js",
    period: "2026.12",
    role: "설계 · 구현",
    kind: "mini",
    summary:
      "지금 보고 있는 사이트. App Router 서버 컴포넌트와 Tailwind CSS 4로 만들었고, 프로젝트는 데이터 파일 하나에서 카드와 상세 페이지가 함께 생성된다. 스크린샷은 public/images에 파일을 넣으면 그 자리에 나타난다.",
    stack: ["Next.js 16 (App Router)", "TypeScript (strict)", "Tailwind CSS 4"],
    highlights: [
      {
        label: "데이터 하나로 페이지까지",
        body: "projects.ts에 객체 하나를 추가하면 목록 카드, 상세 페이지(/projects/[slug]), 이전·다음 이동이 함께 만들어진다. generateStaticParams로 정적 생성한다.",
      },
      {
        label: "스크린샷 슬롯",
        body: "이미지 경로만 데이터에 적어 두고, 파일이 없으면 안내용 슬롯을, 있으면 next/image 최적화 이미지를 렌더링한다.",
      },
      {
        label: "테마 전환",
        body: "첫 페인트 전에 인라인 스크립트로 테마를 적용해 번쩍임 없이 전환하고, 선택은 localStorage에 남긴다.",
      },
    ],
    notes: [
      {
        title: "왜 서버 컴포넌트인가",
        body: "목록과 상세 모두 정적이고 상태가 없다. 상호작용이 필요한 것은 테마 토글 하나뿐이라 클라이언트 경계를 그 한 곳으로 좁혔다.",
      },
    ],
    shots: [
      {
        src: "/images/sara-portfolio/home.png",
        alt: "포트폴리오 메인 히어로",
        caption: "메인 — 경력·커밋 수·현재 스택 요약 (라이트 모드)",
        width: 1920,
        height: 945,
      },
      {
        src: "/images/sara-portfolio/projects.png",
        alt: "프로젝트 카탈로그 화면",
        caption: "프로젝트 목록 — 대표 카드와 실무 프로젝트 그리드",
        width: 1920,
        height: 945,
      },
      {
        src: "/images/sara-portfolio/dark-detail.png",
        alt: "다크 모드 상세 페이지",
        caption: "상세 페이지(다크 모드) — 핵심·설계 노트·이전/다음 이동",
        width: 1920,
        height: 945,
      },
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tech-imsara/sara-portfolio",
        icon: "github",
      },
    ],
  },
];

// featured 표시가 없으면 첫 항목을 대표로 쓴다(배열은 항상 1개 이상).
export const featuredProject: Project =
  projects.find((project) => project.featured) ?? (projects[0] as Project);

export const listedProjects = projects.filter((project) => !project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous?: Project;
  next?: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return {};
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  };
}
