/** 히어로·연락처에서 쓰는 기본 정보. 경력과 기술 스택은 아래에 이어서 정의한다. */

export type Stat = {
  label: string;
  value: string;
  detail: string;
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
