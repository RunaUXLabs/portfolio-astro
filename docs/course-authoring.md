# 교안 편집

## 작업·검토 방식

교안과 시연 화면은 Astro로 제작하고 챕터별 폴더·주소 아래에 둡니다. 압축파일이나 별도 배포용 HTML 교안 묶음을 만들지 않습니다. 로컬에서 확인·수정한 뒤 사용자가 요청할 때 커밋·푸시합니다.

Part 3-3은 `src/content/courses/oz-ai-bx-3-ai-benchmark-brand/`, Part 4-1은 `src/content/courses/oz-ai-bx-3-web-foundations/`로 분리합니다. 이미지도 `public/courses/` 아래 같은 챕터 이름으로 구분합니다.

Part 3-3의 기존 `/courses/oz-ai-bx-3/` 및 날짜별 주소는 호환 페이지를 통해 새 주소로 이동합니다. 장표 번호(`#…`)도 유지합니다. 실제 원고와 이미지는 새 폴더에서만 편집합니다.

Part 4-1의 주소는 `/portfolio-astro/courses/oz-ai-bx-3-web-foundations/`입니다. 현재 Day 42·43(각 18장), Day 44·45·46(각 20장)의 본 교안과 시연 화면을 제공합니다. 날짜별 교안은 각각 4개 파트입니다. Day 42는 구조·디자인 참고, Day 43은 CSS 조절·코드 복사 시연입니다. Day 44는 반응형·접근성 실험실을 제공하며, Day 45는 목표·범위·IA·사용자 흐름과 후보 저장을 비교하는 서비스 기획 시연을 제공합니다. Day 46은 화면 초안·상태별 동작·확인 기준을 연결하는 명세 시연과 Part 4-1 제출 안내를 제공합니다. 시연의 HTML 코드는 `src/data/courses/oz-ai-bx-3-web-foundations/day42-demo.json`, 시연 화면은 해당 챕터의 `.astro` 페이지에서 관리합니다. HTML은 학습용 코드 데이터이며 독립 교안 원고가 아닙니다.

화면은 Astro가 만들고, 날짜별 원고는 JSON으로 관리합니다. 배포 결과가 HTML인 것은 정상입니다.

### Day 43 고급 시연

`day/43/advanced/`는 토스 첫 화면을 참고한 수업용 재구현입니다. 기초 시연의 난이도 선택과 Day 43의 예시·연습에서 접근합니다. `day/43/landing/`은 학습 도구 UI 없이 화면만 확인하는 주소입니다.

실제 미리보기와 HTML·CSS·JS 코드 패널은 `src/data/courses/oz-ai-bx-3-web-foundations/day43-landing.ts`를 함께 사용합니다. 코드 조각과 완성 화면을 별도 원고로 유지하지 않습니다. 시연 도구의 영역 선택·축소 표시 로직은 학생용 소스와 분리합니다. 전체 파일 복사는 ‘전체 페이지’를 선택하며, CSS에는 현재 조절한 변수값을 덧붙입니다.

토스의 실제 배포 소스가 아니며, 영상·이미지·로고는 공식 공개 주소를 외부 참조합니다. 폰트도 외부에서 로드하므로 수업 전 네트워크를 확인합니다. 출처 표시와 영상 정지 버튼을 유지하세요.

## 파일 위치

- `각 챕터/chapter.json`: 챕터 제목, 날짜 목록, 이미지 경로
- `각 챕터/day숫자.json`: 하루의 제목, 4개 파트, 장표와 예시·연습
- `src/components/courses/`: 강의 선택, 장표, 내용 블록, 예시·연습
- `src/layouts/CourseLesson.astro`: 공통 화면
- `src/scripts/courses/`: 장표 이동, 모바일 스크롤, 날짜 선택
- `src/styles/courses/`: 공통 스타일

## 날짜·챕터 추가

1. 날짜 원고 파일을 만들고 `day`, 제목, 시간, 파트, 장표를 작성합니다.
2. `chapter.json`의 `days`에 날짜를 추가합니다. 선택 메뉴와 주소가 자동 생성됩니다.
3. 새 챕터는 새 폴더에 `chapter.json`과 날짜 파일을 만듭니다. 전체 과정 탐색 메뉴는 별도 필요에 따라 추가합니다.
4. `npm run build`와 `node --test tests/*.test.mjs`로 확인합니다.

파트의 `start`는 0부터 시작하는 장표 위치입니다. 장표 `id`는 전체 챕터에서 중복되지 않아야 합니다. `role`은 `core`, `reference`, `task` 중 하나이며 다음 핵심 이동에 사용됩니다. `notes`는 학생에게 공개되는 예시와 연습입니다. 강사 시간표·제작 메모는 `local-work/`에서 관리합니다.

## 내용 블록

41일차는 `steps`(순서), `panel`(설명), `table`(비교표), `columns`(열), `placeholder`(이미지 자리)를 조합합니다. 세부 형식은 `day41.json`을 참고하세요. `titleHtml`과 본문 필드에서는 줄바꿈·강조 등 HTML을 사용할 수 있습니다. 작성자가 관리하는 원고만 넣으며 학생 입력을 주입하지 않습니다.

38~40일차의 복잡한 기존 구성은 `html` 블록으로 보존했습니다. 공통 화면은 이미 Astro로 분리되어 있으므로 날짜별 HTML 파일을 따로 고칠 필요가 없습니다. 앞으로 반복되는 구성이 생기면 `LessonBlocks.astro`의 블록으로 분리합니다.

이미지는 `public/courses/챕터/assets/`에 둡니다. 원고의 `assets/...` 경로는 페이지가 생성될 때 챕터의 전체 경로로 변환됩니다. 새 챕터의 `assetPath`도 맞춰 주세요.

## 주소와 로컬 확인

새 주소는 `/portfolio-astro/courses/oz-ai-bx-3-ai-benchmark-brand/day/41/` 형식입니다. 기존 `index.html`, `day39.html`, `day40.html` 주소도 열 수 있도록 유지했습니다. 날짜별 `.html` 주소는 새 주소로 이동하며 장표 번호도 이어집니다.

`npm run dev -- --host 127.0.0.1`로 로컬 확인합니다. 생성된 `dist/`나 예전 로컬 HTML 생성 스크립트를 원고처럼 편집하지 마세요. 예전 스크립트는 이관 기록으로만 보관합니다.

사용자 요청 전에는 배포하지 않습니다. 기본 브랜치로 푸시하면 자동 배포될 수 있으므로 로컬 작업만 요청된 경우 푸시하지 않습니다.

## 일자별 시연 이동

장표의 선택 필드 `demoLinks`에 `{ "label": "버튼 이름", "path": "day/44/demo/" }`를 추가하면 해당 장표 안에 시연 링크가 표시됩니다. 경로는 챕터 기준이며 헤더에는 시연 메뉴를 두지 않습니다.

42일차는 HTML 구조, 43일차는 기초 CSS와 고급 랜딩, 44일차는 반응형·접근성 시연입니다. 모든 시연 도구는 `DemoHeader.astro`와 `demo-lab.css`의 공통 작업 화면을 사용합니다. 결과 왼쪽·코드 오른쪽 배치를 기본으로 하고 좁은 화면은 세로로 배치합니다. iframe 안의 학생용 예제는 학습 대상이므로 공통 도구 스타일과 분리합니다.

별도로 연 실제 시안에는 `DemoReturnNav`로 교안·시연 복귀 링크를 제공합니다. iframe 안에서는 숨깁니다. 44일차에서 43일차 랜딩을 재사용할 때는 `?lesson=44`로 복귀할 교안을 유지합니다.

## 본문 가독성

readability.css에서 중앙 장표의 작은 설명·표·코드는 원본 장표 기준 32px, 모바일 읽기 본문은 16px 기준으로 보정합니다. 데스크톱은 1920×1080 장표를 축소하므로 실제 표시 크기는 창 크기에 따라 달라집니다. 밀도가 높은 장표는 내부 스크롤을 허용하며, 본문 이미지는 클릭 또는 키보드로 확대하고 Esc로 닫을 수 있습니다. 헤더·하단 탐색·푸터 글씨는 이 보정에서 제외합니다.

## 교안 버튼 일관성

교안과 확대 보기의 버튼은 기존 디자인 시스템의 `btn`을 공통으로 사용합니다. 자료 이동은 `btn-primary`, 보조 동작은 `btn-secondary`, 아이콘 전용 동작은 `btn-icon`을 조합합니다. 별도 배경색·테두리색·모서리 규칙을 중복 정의하지 않습니다. 확대 보기 닫기는 × 아이콘으로 표시하고 접근 가능한 이름과 Esc 안내를 제공합니다. 장표 내부 버튼은 축소 표시를 고려한 32px, 모바일은 16px이며 팝업 닫기 조작 영역은 44px입니다.

교안의 강조색은 보라, 시연 작업 화면과 폼·예제의 강조색은 블루로 유지합니다. 교안 안의 시연 링크는 새 탭으로 열어 현재 장표를 보존하며, 시연의 교안 복귀 링크도 마지막으로 열었던 장표 번호를 사용합니다.

시연 페이지의 본문 제목(h1)은 해당 일자의 커리큘럼 강의명을 교안 JSON에서 가져옵니다. 상단 보조 표기와 브라우저 탭 제목은 `DAY N · 학습 주제 시연` 형식이며 기초·고급을 구분합니다. 45일차는 HTML·CSS·JavaScript의 역할과 행동 → 상태 변화 → 화면 반영을 설명하되 JavaScript 문법 숙련을 필수 제출 범위로 추가하지 않습니다.

## 다른 PC에서 실행하기

챕터별 폴더 분리는 편집·주소 구분을 위한 구조입니다. 챕터 폴더 하나만 복사해 실행하는 독립 앱 구조는 아닙니다.

Part 4-1 전용 파일은 아래 네 위치에 나뉩니다.
- 원고: `src/content/courses/oz-ai-bx-3-web-foundations/`
- 시연 페이지: `src/pages/courses/oz-ai-bx-3-web-foundations/`
- 시연 데이터: `src/data/courses/oz-ai-bx-3-web-foundations/`
- 이미지: `public/courses/oz-ai-bx-3-web-foundations/`

공통 컴포넌트·레이아웃·스크립트·스타일, `src/lib/`, 공통 강의 라우트, `public/uploads/deck-problem-definition/`의 장표 실행기·디자인 시스템, Astro 설정과 의존성도 필요합니다. 따라서 다른 PC에서는 저장소 전체를 복제하는 방식을 권장합니다.

Node.js와 pnpm이 설치된 환경에서:

```sh
git clone https://github.com/RunaUXLabs/portfolio-astro.git
cd portfolio-astro
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 4396
```

터미널에 표시된 서버 주소 뒤에 `/portfolio-astro/courses/oz-ai-bx-3-web-foundations/day/42/`를 붙여 접속합니다. 포트가 4396이면 `http://127.0.0.1:4396/portfolio-astro/courses/oz-ai-bx-3-web-foundations/day/42/`입니다. HTML 파일을 더블클릭하는 방식이 아닙니다.

`node_modules`와 `dist`는 복제하지 않고 새 환경에서 설치·생성합니다. 강사 개인 메모와 검증 기록인 `local-work/`는 Git에 포함되지 않으므로 필요하면 별도로 옮깁니다. 토스 고급 시연의 영상·이미지와 외부 폰트는 인터넷 연결이 필요합니다.
