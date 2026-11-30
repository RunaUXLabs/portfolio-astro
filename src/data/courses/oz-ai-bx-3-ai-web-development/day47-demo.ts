// Authored comparison examples, not live AI output. The preview and copied file share this source.
export const menus = [
  { name: '구운 채소 한 그릇', time: 20, detail: '채소·곡물', description: '채소를 굽고 곡물과 함께 담는다.' },
  { name: '따뜻한 두부 한 그릇', time: 15, detail: '두부·채소', description: '두부와 채소를 데워 담는다.' },
  { name: '천천히 끓인 채소 수프', time: 30, detail: '채소·육수', description: '손질한 채소를 육수에 끓인다.' },
];
export const stages = [
  { id: 'first', label: '① 첫 결과 · 비교용', count: 2, responsive: false,
    observation: '수프가 빠져 두 항목만 있습니다. 좁은 폭에서도 두 열입니다. 명세와 다른 곳을 먼저 찾아보세요.',
    request: 'S01 목록에 명세의 수프 항목이 빠졌습니다. 제공한 가상 데이터의 이름·30분·채소와 육수 설명을 그대로 추가해 주세요. 기존 두 메뉴는 유지하세요.',
    check: '전체 메뉴 3개가 보이는지 확인합니다. 화면 배치는 다음 요청에서 따로 고칩니다.' },
  { id: 'content', label: '② 누락 내용 보완', count: 3, responsive: false,
    observation: '메뉴는 세 개가 됐습니다. 390px에서도 두 열인 배치는 아직 명세와 다릅니다.',
    request: 'S01을 390px로 보면 카드가 두 열입니다. 600px 이하 한 열, 초과 두 열로 바꿔 주세요. 메뉴 문구와 데이터는 유지하고 변경한 파일을 알려 주세요.',
    check: '599·600px 한 열, 601px 이상 두 열인지 확인합니다. 넓은 폭에서 내용도 다시 읽습니다.' },
  { id: 'layout', label: '③ 배치 규칙 적용', count: 3, responsive: true,
    observation: '메뉴 세 개와 폭에 따른 배치가 적용됐습니다. 필터·상세·후보 저장은 아직 구현하지 않은 구조 예시입니다.',
    request: '현재 구조를 복구 지점으로 남겨 주세요. 실제 확인한 항목과 아직 구현하지 않은 필터·상세·저장 동작을 구분해서 정리해 주세요.',
    check: '같은 파일을 다시 열고 두 폭에서 확인합니다. 다음 시간에는 동작 명세를 연결합니다.' },
];
export function sampleHtml(id = 'first') {
  const stage = stages.find(s => s.id === id) ?? stages[0];
  return `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>맛길 · 메뉴 목록 구조 예시</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f4f7fc;color:#18283f;font:16px/1.7 system-ui,sans-serif}header,main,footer{max-width:1000px;margin:auto;padding:24px}header{display:flex;justify-content:space-between;gap:16px;border-bottom:1px solid #cbd5e1}a{color:#184db0}h1{font-size:30px;line-height:1.35;margin:12px 0}h2{font-size:20px;line-height:1.5;margin:8px 0}p{margin:8px 0}.notice{border-left:3px solid #2563eb;padding:12px;background:#e6efff}.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;list-style:none;padding:0}.cards li{padding:20px;background:white;border:1px solid #cbd5e1;border-radius:8px;overflow-wrap:anywhere}.time{color:#184db0;font-weight:700}.planned{color:#526172;font-size:14px}select{font:inherit;max-width:100%;margin-left:8px;padding:8px}footer{font-size:14px;border-top:1px solid #cbd5e1}:focus-visible{outline:3px solid #2563eb;outline-offset:4px}
${stage.responsive ? '@media(max-width:600px){.cards{grid-template-columns:1fr}}' : '/* 비교용: 좁은 폭의 규칙이 아직 없습니다 */'}
</style></head><body>
<header><strong>맛길</strong><a href="#menus">메뉴 목록으로</a></header>
<main><p>수업용 가상 브랜드 · S01</p><h1>오늘 저녁, 메뉴를 살펴보세요.</h1>
<p class="notice">화면 구조 예시입니다. 조건 선택·상세·저장은 다음 단계에서 구현합니다.</p>
<section id="menus" aria-labelledby="list-title"><h2 id="list-title">전체 메뉴 ${stage.count}개</h2>
<label for="time">조리 시간</label><select id="time" disabled aria-describedby="planned"><option>전체 메뉴</option></select><p id="planned" class="planned">조건 선택 기능 미구현 · 현재는 전체 목록만 표시합니다.</p>
<ul class="cards">${menus.slice(0, stage.count).map(m => `<li><p class="time">${m.time}분</p><h2>${m.name}</h2><p>${m.detail}</p><p>${m.description}</p><p class="planned">상세 보기·후보 저장은 다음 단계</p></li>`).join('\n')}</ul></section></main>
<footer>학습용 고정 가상 데이터입니다. 실제 조리 시간이나 영양 정보를 검증한 자료가 아닙니다.</footer></body></html>`;
}
export const starter = {
  goal: '퇴근 후 시간이 부족한 사용자가 메뉴를 살펴보고 후보를 고르는 서비스',
  screen: 'S01 메뉴 목록 구조부터. 초기 화면은 전체 메뉴 3개. 필터·상세·저장은 다음 단계.',
  materials: '가상 데이터: 구운 채소 한 그릇 / 20분 / 채소·곡물 / 채소를 굽고 곡물과 함께 담는다.\n따뜻한 두부 한 그릇 / 15분 / 두부·채소 / 두부와 채소를 데워 담는다.\n천천히 끓인 채소 수프 / 30분 / 채소·육수 / 손질한 채소를 육수에 끓인다.\nDay 46 화면 초안과 명세는 별도로 첨부한다.',
  rules: '600px 이하 한 열, 초과 두 열. 데이터와 문구는 제공 자료만 사용. 로그인·결제·서버 연결 제외. 아직 동작하지 않는 기능은 미구현이라고 표시.',
  environment: '새 프로젝트. 빌드 없는 HTML·CSS·JavaScript. index.html을 브라우저로 직접 열 수 있게 구성.',
  checks: '전체 메뉴 3개. 599·600px 한 열, 601px 이상 두 열. 화면을 닫고 같은 파일을 다시 열어 확인.',
};
export function buildPrompt(values: typeof starter) {
  return `## 목적과 사용자\n${values.goal}\n\n## 이번 구현 범위\n${values.screen}\n\n## 제공 자료\n${values.materials}\n\n## 규칙과 제외 범위\n${values.rules}\n\n## 작업 환경\n${values.environment}\n\n## 확인 기준\n${values.checks}\n\n먼저 자료를 읽고 이해한 범위, 만들거나 바꿀 파일, 실행 방법을 계획으로 알려 주세요. 읽지 못한 자료와 불명확한 조건을 구분하세요. 계획을 확인한 뒤 구현을 진행하겠습니다. 구현 후에는 변경 내용과 실제 확인한 결과·미확인 항목을 나눠 알려 주세요.`;
}
