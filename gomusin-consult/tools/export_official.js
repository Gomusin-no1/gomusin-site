/* 상담 자료(3사 공식몰 요금제별 공통지원금) → 트러스트맵이 읽는 공개 파일 data/official-subsidy.json
   - 실행: node gomusin-consult/tools/export_official.js   (설치할 것 없음)
   - 매일 낮 12시 업데이트로 js/data.js 의 planSub 를 바꾼 뒤 이 스크립트를 돌리고 같이 커밋해요.
   - 내보내는 값: DEFAULT_DATA.planSub (3사 공식몰에서 직접 받은 값)만.
       planSubExtra(몽키 캡처 값)는 몽키 자료(monkey-subsidy.json)가 따로 있으니 빼요.
       subUnknown 에 있는 단말기 · 통신사 칸은 내보내지 않아요(확인 못 한 값 금지).
       planSubSrc 에서 확인 시각을 못 읽은 통신사는 통째로 내보내지 않아요(시각 없는 값 금지).
   - 가입유형: 3사 공식몰 목록이 모두 '기기변경' 기준이라 joinType = '기기변경' 만 적어요(번호이동 · 신규 값은 확인 안 함). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'data', 'official-subsidy.json');
const CARRIER = { skt: 'SKT', kt: 'KT', lgu: 'LGU' };

/* data.js 불러오기 — DEFAULT_DATA 가 만들어지는 순간 planSub 를 복사해 둬요
   (data.js 끝부분이 planSubExtra(몽키 값)를 planSub 에 섞어 넣기 전 원래 공식몰 값) */
function load() {
  let data = null, pure = null;
  const win = { localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, document: { createElement: () => ({}) }, location: { protocol: 'https:' }, console };
  win.window = win;
  Object.defineProperty(win, 'DEFAULT_DATA', {
    configurable: true,
    get: () => data,
    set: (v) => { data = v; pure = JSON.parse(JSON.stringify((v && v.planSub) || {})); }
  });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'data.js'), 'utf8'), vm.createContext(win), { filename: 'js/data.js' });
  if (!data || !pure) throw new Error('data.js 에서 DEFAULT_DATA 를 못 읽음');
  return { D: data, planSub: pure };
}

/* '2026-12-03 12시 8분' → '2026-12-03 12:08', '2026-12-03 12시 9분~17분' → 끝난 시각 '2026-12-03 12:17' */
function checkedAt(src) {
  const m = /(\d{4}-\d{2}-\d{2})\s*(\d{1,2})\s*시\s*(\d{1,2})\s*분(?:\s*~\s*(?:(\d{1,2})\s*시\s*)?(\d{1,2})\s*분)?/.exec(String(src || ''));
  if (!m) return '';
  const h = m[4] || m[2], mi = m[5] || m[3], two = (x) => String(x).padStart(2, '0');
  return m[1] + ' ' + two(h) + ':' + two(mi);
}

function build() {
  const { D, planSub } = load();
  const devs = {}, models = {};
  (D.models || []).forEach((m) => { models[m.id] = m; });
  (D.devices || []).forEach((d) => { devs[d.id] = d; });
  const unknown = D.subUnknown || {};
  const rows = [], skipped = { unknown: 0, noDevice: 0, badValue: 0 }, carriers = {};
  Object.keys(CARRIER).forEach((cid) => {
    const table = planSub[cid];
    if (!table) return;
    const src = String((D.planSubSrc || {})[cid] || ''), at = checkedAt(src);
    if (!at) { carriers[CARRIER[cid]] = { source: src, checkedAt: '', rows: 0, note: '확인 시각을 못 읽어 내보내지 않음' }; return; }
    let n = 0;
    Object.keys(table).forEach((plan) => {
      Object.keys(table[plan]).forEach((did) => {
        const v = table[plan][did];
        if (unknown[did] && unknown[did][cid]) { skipped.unknown++; return; }
        const d = devs[did], m = d && models[d.model];
        if (!d || !m || d.special || !d.cap) { skipped.noDevice++; return; }
        if (!Number.isInteger(v) || v <= 0 || v >= 10000000) { skipped.badValue++; return; }
        const code = String(m.code || '');
        const isNew = /_NEW$/i.test(code) || /\(NEW\)/i.test(m.name || '');
        rows.push({
          carrier: CARRIER[cid], deviceId: did,
          device: String(m.name || '').replace(/\s*\(NEW\)\s*$/i, '').trim(),
          model: code, capacity: d.cap, isNew: isNew,
          joinType: '기기변경', plan: plan, commonSubsidy: v,
          source: src, checkedAt: at
        });
        n++;
      });
    });
    carriers[CARRIER[cid]] = { source: src, checkedAt: at, rows: n };
  });
  rows.sort((a, b) => (a.carrier + a.deviceId + a.plan).localeCompare(b.carrier + b.deviceId + b.plan));
  return { rows, skipped, carriers };
}

function write() {
  const { rows, skipped, carriers } = build();
  const head = {
    _설명: '트러스트맵 2순위 출처: 우리 상담 사이트(js/data.js planSub)가 3사 공식몰에서 받은 요금제별 공통지원금. 기기변경 기준. subUnknown(확인 못 함) 칸은 뺌. tools/export_official.js 로 만듦 — 손으로 고치지 마세요.',
    generatedFrom: 'gomusin-consult/js/data.js DEFAULT_DATA.planSub',
    carriers: carriers,
    skipped: skipped
  };
  /* 한 줄에 한 값 → git 에서 바뀐 값이 잘 보여요 */
  const body = '{\n' + Object.keys(head).map((k) => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(head[k]) + ',\n').join('') +
    '  "rows": [\n' + rows.map((r) => '    ' + JSON.stringify(r)).join(',\n') + '\n  ]\n}\n';
  JSON.parse(body);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, body);
  console.log('official-subsidy.json: ' + rows.length + '줄 · ' + Object.keys(carriers).map((c) => c + ' ' + carriers[c].rows + '줄(' + (carriers[c].checkedAt || '시각 없음') + ')').join(' · ') +
    ' · 뺀 칸: 확인 못 함 ' + skipped.unknown + ', 단말기 없음 ' + skipped.noDevice + ', 이상한 값 ' + skipped.badValue + ' · ' + Buffer.byteLength(body) + ' bytes');
}

if (require.main === module) write();
module.exports = { build, checkedAt };
