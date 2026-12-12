# 스크린샷 넣는 곳

프로젝트 화면 캡처를 이 폴더 아래에 두면 사이트 카드와 상세 페이지에 그대로 나타납니다.
파일이 없는 자리는 안내용 슬롯으로 표시됩니다.

| 폴더 | 프로젝트 | 파일 |
| --- | --- | --- |
| `webtoon-viewer/` | TOONPANE 웹툰 뷰어 (Next.js) | `catalog.png`, `viewer.png`, `charge.png` |
| `stage-player/` | Stage Player (Expo HLS 앱) | `feed.png`, `detail.png`, `settings.png` |
| `panel-platform/` | 패널 플랫폼 React·Node 개편 | `main.png`, `mypage.png`, `mileage.png` |
| `media-dashboard/` | S사(社)·F사(社) 대시보드 | `summary.png`, `table.png`, `trend.png` |
| `syndicate-report/` | 구독형 신디케이트 리포트 | `landing.png`, `dashboard.png`, `my-measure.png`, `lifestyle.png`, `media-planner.png` |
| `sara-portfolio/` | 이 사이트 (Next.js 포트폴리오) | `home.png`, `projects.png`, `dark-detail.png` |

- 경로를 바꾸려면 `src/data/projects.ts`의 `shots[].src`도 함께 고칩니다.
- 파일을 넣은 뒤 `npm run build`로 다시 빌드해야 반영됩니다.
- 고객사 수치·매체명·개인정보는 블러 처리합니다.
