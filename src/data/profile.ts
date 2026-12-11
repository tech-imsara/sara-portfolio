/** 히어로·경력·기술·연락처에서 쓰는 정적 데이터. */

export type Stat = {
  label: string;
  value: string;
  detail: string;
};

export type Strength = {
  label: string;
  body: string;
};

export type CareerEntry = {
  period: string;
  company: string;
  role: string;
  summary: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export const profile = {
  name: "임사라",
  englishName: "Sara Im",
  headline: "Frontend-Focused Full-Stack Developer",
  role: "프론트엔드 중심 풀스택 개발자",
  lead: "10년 넘게 운영된 PHP 사이트를 React·Node.js로 다시 세우고, 대용량 데이터를 화면에서 읽히게 만드는 일을 주로 해 왔습니다.",
  lead2:
    "기획·디자인과 범위와 일정을 직접 조율하고, 아키텍처와 DB 설계를 직접 작성해 검수·배포까지 끝까지 맡습니다.",
  email: "yksisr@naver.com",
  github: "https://github.com/tech-imsara",
  githubLabel: "github.com/tech-imsara",
  linkedin: "https://www.linkedin.com/in/sara-im-9285aa450/",
  availability: "정식 합류는 2027년 2월 11일부터 가능합니다.",
  stats: [
    { label: "경력", value: "15년", detail: "2012.01 ~ 현재" },
    { label: "직접 커밋", value: "2,265", detail: "운영 저장소 11개 합계" },
    {
      label: "지금 하는 것",
      value: "TypeScript · Next.js",
      detail: "미니 프로젝트로 넓히는 중",
    },
  ] satisfies Stat[],
};

export const strengths: Strength[] = [
  {
    label: "레거시 현대화",
    body: "PHP 7·jQuery로 10년 넘게 운영된 패널 사이트를 React 18 SPA + Express 5 API로 전면 이관했습니다. Oracle 스키마·개인정보 암호화·비밀번호 해시 호환을 지키며 가입·본인인증·마일리지까지 전 기능을 옮겼습니다.",
  },
  {
    label: "데이터 시각화",
    body: "광고대행사용 B2B 대시보드 2건. Highcharts 버블 포지셔닝 맵·2단 그룹 헤더 테이블·시계열 차트를 만들고, 기획서 단계부터 고객사와 지표와 화면을 정의했습니다.",
  },
  {
    label: "E2E 리딩",
    body: "기획·디자인과 범위·일정 조율, 웹 아키텍처·DB 설계, 검수 총괄, HTTPS·Apache 배포, 인수인계 문서까지. 직책은 과장이지만 실무 파트장 역할로 독립 리딩했습니다.",
  },
];

export const career: CareerEntry[] = [
  {
    period: "2020.07 ~ 현재",
    company: "닐슨미디어코리아",
    role: "미디어 온라인 기술운영 · 프론트엔드·풀스택",
    summary:
      "패널 플랫폼 React·Node.js 개편 리드, S사(社)·F사(社) 대시보드, 메일 발송 API 통합.",
  },
  {
    period: "2017.12 ~ 2020.07",
    company: "닐슨아이큐서비스코리아",
    role: "미디어 온라인 기술운영 · 프론트엔드·데이터",
    summary:
      "B2B 신디케이트 리포트 UI 개편과 데이터 API 분리, 이커머스 수집기·리포트 신설.",
  },
  {
    period: "2012.01 ~ 2017.12",
    company: "(주)코리안클릭",
    role: "기술운영 · 웹 서비스·DB 개발",
    summary: "3screen 통합 패널 어드민·리포트, 시청률 차트 리포트, 서베이 엔진.",
  },
];

export const education = {
  school: "전북대학교 컴퓨터공학과",
  degree: "학사",
  period: "2008.03 ~ 2012.03",
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Frontend",
    items: [
      "JavaScript (ES6+)",
      "React",
      "Redux",
      "Vite",
      "jQuery",
      "HTML5 / CSS3",
      "Bootstrap",
      "Highcharts",
      "TypeScript · Next.js (미니프로젝트)",
    ],
  },
  {
    label: "Backend",
    items: ["Node.js (Express 5)", "PHP", "Java", "Python", "REST API", "JWT"],
  },
  {
    label: "Database",
    items: ["Oracle (SQL·PL/SQL, 실행계획·인덱스 튜닝, 모델링)", "PostgreSQL"],
  },
  {
    label: "Infra · DevOps",
    items: [
      "Linux",
      "Apache (설정·관리)",
      "HTTPS (SSL/TLS)",
      "Docker (amd64/arm64)",
      "PM2",
      "crontab",
      "Shell",
      "Git / GitHub",
    ],
  },
  {
    label: "보안 · 연동",
    items: [
      "PASS(Siren24) 본인인증",
      "SMS·메일 API",
      "개인정보 암호화",
      "SPF · DKIM",
    ],
  },
  {
    label: "AI · 협업",
    items: ["Kiro", "Notion", "Slack", "Trello"],
  },
];
