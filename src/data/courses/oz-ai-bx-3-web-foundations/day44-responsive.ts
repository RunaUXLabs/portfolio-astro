import stages from './day42-demo.json';

export const markup = stages[3].source
  .replace('<ul>', '<ul class="cards">').replaceAll('<li>', '<li class="card">');

export const baseCSS = `/* Day 43의 두 카드에 같은 배치 규칙을 적용합니다. */
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; padding: 32px; color: #202b3a;
  background: #f5f7fb; font-family: system-ui, sans-serif; line-height: 1.7; }
header, main, footer { max-width: 1040px; margin-inline: auto; }
header { display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 16px; border-bottom: 1px solid #bac0c8; padding-bottom: 20px; }
header > a { font-size: 24px; font-weight: 700; }
nav { display: flex; flex-wrap: wrap; gap: 16px; }
a { color: #21395b; text-underline-offset: 5px; }
nav a, footer a { display: inline-flex; align-items: center; min-height: 44px; }
section { margin-block: 48px; }
h1 { max-width: 720px; font-size: 48px; line-height: 1.3;
  letter-spacing: -.04em; word-break: keep-all; }
h2 { font-size: 28px; letter-spacing: -.03em; }
h3 { font-size: 22px; line-height: 1.4; margin: 0; }
p { overflow-wrap: anywhere; }
.cards { display: flex; flex-direction: row; gap: 24px;
  padding: 0; margin: 0; list-style: none; }
.card { flex: 1; min-width: 0; padding: 28px;
  border: 1px solid #bac0c8; border-radius: 20px; background: white; }
.card p { margin: 16px 0 0; }
footer { border-top: 1px solid #bac0c8; padding-top: 24px; }
a:focus-visible { outline: 3px solid #21395b; outline-offset: 5px; }
`;

export const responsiveCSS = `/* 600px는 이 예시의 배치 전환 기준이며 기기의 표준 너비가 아닙니다. */
@media (max-width: 600px) {
  body { padding: 20px; }
  h1 { font-size: 36px; }
  .cards { flex-direction: column; gap: 16px; }
  .card { padding: 24px; }
}
`;

export const documentSource = markup.replace('</head>', '  <link rel="stylesheet" href="style.css">\n</head>');

export function contrastRatio(foreground: string, background: string) {
  const luminance = (hex: string) => {
    const channels = hex.replace('#', '').match(/.{2}/g)!.map(part => {
      const value = parseInt(part, 16) / 255;
      return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
    });
    return .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
  };
  const a = luminance(foreground), b = luminance(background);
  return (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
}
