// Public Toss media is referenced remotely; this is newly authored teaching code,
// not Toss production source. Keep the attribution in the teaching interface.
export const reference = {
  url: 'https://toss.im/',
  checkedAt: '2026-11-20',
  video: 'https://static.toss.im/assets/toss-im/asset/intro-main.mp4',
  poster: 'https://static.toss.im/assets/toss-im/asset/intro-main-poster.webp',
};

export const navigation = `<header class="site-header" data-part="navigation">
  <a class="brand" href="https://toss.im/" target="_blank" rel="noopener" aria-label="토스 원본 사이트 열기">
    <img src="https://static.toss.im/assets/toss-im/asset/navigation/logo-toss-blue@2x.png" alt="toss" width="84" height="28">
  </a>
  <nav class="site-nav" aria-label="토스 관련 페이지">
    <a href="https://toss.im/" target="_blank" rel="noopener">서비스</a>
    <a href="https://toss.im/company" target="_blank" rel="noopener">회사소개</a>
    <a href="https://toss.im/newsroom" target="_blank" rel="noopener">뉴스룸</a>
    <a href="https://toss.im/career/jobs" target="_blank" rel="noopener">채용</a>
  </nav>
  <a class="visit-link" href="https://toss.im/" target="_blank" rel="noopener">원본 사이트 ↗</a>
</header>`;

export const media = `<video class="hero-video" data-part="media"
  autoplay muted loop playsinline preload="metadata"
  poster="${reference.poster}" aria-hidden="true">
  <source src="${reference.video}" type="video/mp4">
</video>
<div class="hero-shade" aria-hidden="true"></div>`;

export const headline = `<h1 class="hero-title" data-part="headline">
  <span>금융부터 일상까지</span>
  <span>마침내</span>
  <span>토스 하나로</span>
</h1>`;

export const frame = `<section class="hero" data-part="frame" aria-label="토스 랜딩 구조 학습 예제">
  ${media.replaceAll('\n', '\n  ')}
  ${headline.replaceAll('\n', '\n  ')}
  <button class="video-control" type="button" aria-label="배경 영상 정지">영상 정지 Ⅱ</button>
  <p class="media-status" role="status" hidden>영상을 불러오지 못했습니다. 대체 이미지를 표시합니다.</p>
</section>`;

export const markup = `${navigation}
<main id="main">
  ${frame.replaceAll('\n', '\n  ')}
</main>
<footer class="source-credit">
  수업용 재구현 · 토스 공식 소스가 아닙니다.
  <a href="https://toss.im/" target="_blank" rel="noopener">화면·영상·상표 출처: 토스 ↗</a>
</footer>`;

export const foundationCSS = `/* 공통 기준: 크기와 공간을 변수로 관리합니다. */
:root {
  --page-inset: 20px;
  --hero-radius: 40px;
  --type-scale: 4.5vw;
  --shade: .64;
  --ink: #191f28;
}
* { box-sizing: border-box; }
body { margin: 0; color: var(--ink); background: white;
  font-family: "Noto Sans KR", sans-serif; }
a { color: inherit; text-decoration: none; }
button { font: inherit; cursor: pointer; }
a:focus-visible, button:focus-visible {
  outline: 3px solid #3182f6; outline-offset: 5px;
}
.skip-link { position: absolute; top: -80px; left: 20px; z-index: 10; }
.skip-link:focus { top: 8px; padding: 12px; background: white; }
`;

export const navigationCSS = `/* 01 — 같은 기준선 안에 로고·메뉴·행동을 배치합니다. */
.site-header {
  width: min(1180px, calc(100% - 96px));
  height: 76px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.brand { display: flex; align-items: center; min-height: 44px; }
.brand img { width: 84px; height: auto; }
.site-nav { display: flex; align-items: center; gap: 32px; }
.site-nav a { display: flex; align-items: center; min-height: 44px;
  font-size: 15px; font-weight: 500; transition: color .18s; }
.site-nav a:hover { color: #1769d2; }
.visit-link { padding: 12px 18px; border-radius: 12px;
  background: #f2f4f6; font-size: 14px; font-weight: 600;
  transition: background .18s, transform .18s; }
.visit-link:hover { background: #e5e8eb; transform: translateY(-2px); }
.visit-link:active { transform: translateY(0); }
`;

export const frameCSS = `/* 02 — 화면 높이에서 헤더와 아래 여백을 뺀 프레임. */
.hero {
  position: relative;
  isolation: isolate;
  height: calc(100svh - 96px);
  min-height: 480px;
  margin-inline: var(--page-inset);
  border-radius: var(--hero-radius);
  overflow: hidden;
  background: #263340;
}
`;

export const mediaCSS = `/* 03 — absolute로 영상 자리만큼의 문서 흐름 공간을 만들지 않고 프레임 위에 겹칩니다. */
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  z-index: -2;
}
.hero-shade {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg,
    transparent 35%, rgb(0 0 0 / var(--shade)) 100%);
  pointer-events: none;
}
`;

export const headlineCSS = `/* 04 — 제목 전체는 한 h1, 세 구절의 배치는 flex로. */
.hero-title {
  position: absolute;
  inset: auto 4.5% 6%;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin: 0;
  color: white;
  font-size: clamp(32px, var(--type-scale), 80px);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: -.055em;
  word-break: keep-all;
}
.hero-title span { display: block; }
`;

export const detailCSS = `/* 영상 재생은 아래 JavaScript에서 제어합니다. */
.video-control {
  position: absolute; top: 24px; right: 24px;
  min-height: 44px; padding: 10px 18px;
  color: white; background: rgb(0 0 0 / .65);
  border: 1px solid rgb(255 255 255 / .4); border-radius: 24px;
  font-size: 13px; transition: background .18s;
}
.video-control:hover { background: rgb(0 0 0 / .85); }
.media-status { position: absolute; top: 72px; right: 24px; left: 24px;
  padding: 12px; background: white; color: #333; font-size: 14px; }
.source-credit { padding: 24px; font-size: 12px; line-height: 1.8;
  color: #596574; text-align: center; }
.source-credit a { text-decoration: underline; margin-left: 12px; }
`;

export const responsiveCSS = `/* 05 — 프레임과 제목에 서로 다른 변화 규칙을 줍니다. */
@media (max-width: 900px) {
  .site-header { width: calc(100% - 48px); gap: 20px; }
  .site-nav { gap: 20px; }
  .hero-title { font-size: clamp(32px, var(--type-scale), 56px); }
}
@media (max-width: 600px) {
  .site-header { width: calc(100% - 40px); height: 68px; }
  .site-nav { display: none; }
  .visit-link { padding: 12px; font-size: 13px; }
  .hero { height: calc(100svh - 84px); min-height: 480px;
    margin-inline: 12px; border-radius: 28px; }
  .hero-video { object-position: 60% center; }
  .hero-title { inset: auto 28px 36px; flex-direction: column;
    align-items: flex-start; gap: 8px; font-size: 38px; }
  .video-control { top: 16px; right: 16px; }
}
@media (prefers-reduced-motion: no-preference) {
  .hero-title { animation: title-enter .8s cubic-bezier(.2,.7,.2,1) both; }
  @keyframes title-enter { from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); } }
}
`;

export const stylesheet = [foundationCSS, navigationCSS, frameCSS, mediaCSS, headlineCSS, detailCSS, responsiveCSS].join('\n');
export const behavior = `// 영상은 장식 요소입니다. 읽을 정보는 HTML 제목으로 제공합니다.
const video = document.querySelector('.hero-video');
const control = document.querySelector('.video-control');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function updateVideoControl() {
  control.textContent = video.paused ? '영상 재생 ▶' : '영상 정지 Ⅱ';
  control.setAttribute('aria-label', video.paused ? '배경 영상 재생' : '배경 영상 정지');
}
if (reducedMotion.matches) { video.autoplay = false; video.pause(); }
reducedMotion.addEventListener('change', event => {
  if (event.matches) { video.autoplay = false; video.pause(); }
});
control.addEventListener('click', async () => {
  if (!video.paused) video.pause();
  else { try { await video.play(); } catch { updateVideoControl(); } }
});
video.addEventListener('play', updateVideoControl);
video.addEventListener('pause', updateVideoControl);
video.addEventListener('error', () => {
  document.querySelector('.media-status').hidden = false;
});
video.querySelector('source').addEventListener('error', () => {
  document.querySelector('.media-status').hidden = false;
});
updateVideoControl();`;

export const documentSource = `<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>토스 첫 화면 · 수업용 재구현</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap">
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">본문으로 이동</a>
${markup}
</body>
</html>`;

export const sections = [
  { id: 'all', number: '00', title: '전체 페이지', concept: '완성 화면에서 코드까지', description: '같은 데이터로 미리보기와 코드 패널을 만듭니다. HTML·CSS와 영상 제어용 JS를 각각 저장하면 직접 실행할 수 있습니다.', html: documentSource, css: stylesheet },
  { id: 'navigation', number: '01', title: '상단 내비게이션', concept: '최대 폭 제한 + flex 배치', description: '콘텐츠 최대 폭을 정하고 로고·메뉴·링크를 같은 중심선에 놓습니다. 화면 끝의 여백과 내부 요소 간격은 서로 다른 규칙입니다.', html: navigation, css: navigationCSS },
  { id: 'frame', number: '02', title: '히어로 프레임', concept: 'relative + overflow', description: '히어로는 첫 화면의 대표 영역을 뜻합니다. 이 예시에서는 position: relative인 section이 absolute로 배치한 영상·제목의 위치 기준이 됩니다. overflow: hidden은 둥근 경계 밖으로 넘치는 부분을 숨깁니다.', html: frame, css: frameCSS },
  { id: 'media', number: '03', title: '영상과 명암', concept: 'cover + z-index', description: 'object-fit: cover는 영상의 비율을 유지해 영역을 채우며, 영상과 영역의 비율이 다르면 일부가 잘립니다. 명암 레이어는 영상 위에 겹친 어두운 그라데이션입니다. 제목을 읽기 쉽게 돕지만 모든 장면의 명도 대비를 보장하지는 않습니다.', html: media, css: mediaCSS },
  { id: 'headline', number: '04', title: '대형 타이포그래피', concept: 'clamp + space-between', description: '세 구절을 하나의 h1 안에 넣었습니다. clamp는 글자 크기의 최소값·유동값·최대값을 정합니다. space-between은 첫 항목과 마지막 항목을 양끝에 놓고 남는 공간을 사이에 나눕니다.', html: headline, css: headlineCSS },
  { id: 'responsive', number: '05', title: '모바일 전환', concept: 'media query + column', description: '이 예시에서는 CSS로 보는 화면 폭이 600px 이하일 때 제목을 세로로 바꾸고 영상의 중심 위치를 조정합니다. 600px는 수업 예제의 전환 기준이며 모든 휴대폰의 표준 너비가 아닙니다. 같은 요소·속성에 작성한 뒤쪽 규칙이 적용됩니다.', html: '<!-- 같은 HTML을 유지합니다. 화면 폭에 따라 CSS만 바뀝니다. -->', css: responsiveCSS },
];
