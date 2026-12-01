/* 컨설팅 → 트러스트맵 값 약속 검사 (배포 전에 자동 실행)
   - Vercel 이 배포하기 전에 이 검사를 돌려요. 하나라도 틀리면 배포를 하지 않아요 (vercel.json ignoreCommand).
   - 실행: node tests/tm-contract.js  (설치할 것 없음) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let fails = 0, checks = 0;
function ok(c, msg) { checks++; if (!c) { fails++; if (fails <= 40) console.error('  ✗ ' + msg); } }
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sortObj = (o) => Object.keys(o).sort().reduce((t, k) => ((t[k] = o[k]), t), {});

/* 1. 트러스트맵과 맞춘 기준 키 (이 목록은 트러스트맵 쪽과 같이 바꿔야만 해요) */
const FROZEN = ['joinType', 'carrier', 'model', 'modelBase', 'capacity', 'color', 'plan', 'price', 'commonSubsidy', 'extraSubsidy', 'discountType', 'contract', 'months', 'installment', 'monthlyInstallment', 'planFee', 'cash', 'addons', 'bundle', 'welfare', 'usim'];

/* 2. 화면 코드 불러오기 (data.js · core.js · tm.js) */
const store = {};
const win = { localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } }, document: { createElement: () => ({}) }, location: { protocol: 'https:' }, console };
win.window = win; win.globalThis = win;
const ctx = vm.createContext(win);
['js/data.js', 'js/core.js', 'js/tm.js'].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }));
const T = win.GMS_TM, G = win.GC, DB = G.DB;
DB.init && DB.init();
ok(same(T.KEYS, FROZEN), '기준 키 이름이 바뀜: ' + JSON.stringify(T.KEYS));
FROZEN.forEach((k) => ok(T.NUM.includes(k) || T.STR.includes(k), '기준 키 ' + k + ' 가 보내는 칸에 없음'));

/* 3. 서버(middleware.js) 거르기와 화면 거르기가 같은지 */
const mw = fs.readFileSync(path.join(ROOT, 'middleware.js'), 'utf8');
const a = mw.indexOf('/* TM-CLEAN-START'), b = mw.indexOf('/* TM-CLEAN-END */');
ok(a >= 0 && b > a, 'middleware.js 에 TM-CLEAN 구역이 없음');
const srv = new Function(mw.slice(a, b) + '\nreturn { tmClean, TM_NUM, TM_STR, TM_USIM };')();
ok(same(srv.TM_NUM, T.NUM), '서버 숫자 칸 목록이 화면과 다름');
ok(same(srv.TM_STR, T.STR), '서버 글자 칸 목록이 화면과 다름');
ok(same(srv.TM_USIM, T.USIM), '서버 유심 값 목록이 화면과 다름');
ok(/o\.detail = tmClean\(b\.detail\)/.test(mw), '서버가 tmClean 으로 detail 을 거르지 않음');
const weird = [null, {}, { price: '1,000' }, { price: 'abc', months: 24.6, addons: 'x'.repeat(400), usim: '후납' }, { usim: '아무거나', model: 5, addonsList: [{ name: '', fee: '3,300', months: 0 }, null, 'x'] }, { addonsList: new Array(30).fill({ name: 'a', fee: 1, months: 3 }) }, { commonSubsidy: 0, extraSubsidy: '', cardOff: undefined }];
weird.forEach((w, i) => ok(same(srv.tmClean(w), T.clean(w)), '이상한 값 ' + i + ' 을 서버와 화면이 다르게 거름'));

/* 4. 모든 통신사 × 단말기 × 요금제 × 가입유형 × 할인방식 + 부가 · 결합 · 복지 · 카드 조합으로 실제 값 만들어 검사 */
const M = T.bind(DB), D = DB.data;
let n = 0, unkN = 0;
function run(s) {
  const r = G.calc(s), d = M.build(s, r);
  const top = { carrier: r.car.name, model: r.dev ? r.dev.name : '', color: s.mode !== 'used' ? s.color || '' : '', plan: r.plan ? r.plan.name : '' };
  const e = M.check(d, s, r, top); n++;
  ok(!e.length, (s.carrier + ' ' + s.device + ' ' + s.plan + ' ' + s.join + ' ' + s.subMode) + ' → ' + e.join(' / '));
  ok(same(sortObj(srv.tmClean(d)), sortObj(Object.assign({}, d))), '서버에서 값이 바뀜: ' + s.device + ' ' + s.plan);
  const why = r.dev && r.subMode === 'common' && M.subUnk(s.device, s.carrier, r.plan && r.plan.tier, s.plan);
  if (why) { unkN++; ok(d.commonSubsidy === null, '확인 못 한 공통지원금이 0 으로 감: ' + s.device + ' ' + s.plan); }
  FROZEN.forEach((k) => ok(d[k] !== undefined, k + ' 가 undefined'));
  return d;
}
function base(cid) { return { mode: 'wireless', carrier: cid, join: 'mnp', subMode: 'common', device: '', color: '', plan: '', extra: 0, pass: '', passAmt: 0, usedOff: 0, etc: 0, light: '', lightAmt: 0, lightTier: 0, swap: '', cashMode: 'none', cash: 0, months: 24, bundle: '', bundleAmt: 0, bundleN: 0, bundleNet: '', bundleTotal: 0, bundleOne: false, bundleTeen: false, bundleBase: false, bundleLong: 0, bundleOpt: '', bundleAdds: [], welfare: '', military: false, promo: 0, dual: false, card: '', cardTier: 0, addons: [], usim: true, changePlan: '', customer: '', phone: '', memo: '' }; }
const cars = D.carriers.filter((c) => !c.mvno);
cars.forEach((c) => {
  const plans = DB.plansOf(c.id), devs = D.devices;
  devs.forEach((dv) => plans.forEach((p) => ['new', 'mnp', 'change'].forEach((j) => ['common', 'select'].forEach((sm) => {
    const s = base(c.id); s.device = dv.id; s.plan = p.id; s.join = j; s.subMode = sm;
    const md = DB.model(dv.model); s.color = md && md.colors && md.colors[0] ? (md.colors[0].name || md.colors[0]) : '';
    run(s);
  }))));
  /* 부가 · 폰교체 · 결합 · 복지 · 카드 · 할부 · 현금 조합 */
  const ad = D.addons.filter((x) => (!x.carrier || x.carrier === c.id) && x.kind !== '폰교체');
  const sw = D.addons.filter((x) => x.kind === '폰교체' && (!x.carrier || x.carrier === c.id));
  const bu = D.bundles.filter((x) => !x.carrier || x.carrier === c.id), cd = D.cards.filter((x) => !x.carrier || x.carrier === c.id);
  devs.slice(0, 12).forEach((dv, i) => plans.slice(0, 6).forEach((p, k) => {
    const s = base(c.id); s.device = dv.id; s.plan = p.id; s.color = '';
    s.addons = ad.slice((i + k) % Math.max(1, ad.length), ((i + k) % Math.max(1, ad.length)) + 1 + (k % 3)).map((x) => x.id);
    s.swap = sw.length && k % 2 ? sw[k % sw.length].id : '';
    s.bundle = bu.length && k % 3 !== 2 ? bu[(i + k) % bu.length].id : ''; s.bundleAmt = k % 2 ? 5500 : 0; s.bundleN = 2;
    s.welfare = D.welfare.length && k % 2 ? D.welfare[(i + k) % D.welfare.length].id : '';
    s.card = cd.length && k % 3 === 1 ? cd[(i + k) % cd.length].id : ''; s.cardTier = k % 2;
    s.months = [0, 12, 24, 36][k % 4]; s.extra = (k % 3) * 50000; s.cashMode = k % 2 ? 'pay' : 'none'; s.cash = k % 2 ? 30000 : 0;
    s.usedOff = (i % 2) * 100000; s.etc = (k % 2) * 10000; s.subMode = k % 2 ? 'select' : 'common';
    run(s);
  }));
  /* 2026-12-01: 패스 · 라이트카드 · 군인 · 가족 · 프로모션 · 듀얼 · 유심까지 섞어서 덧셈 · 뺄셈 검사 */
  const ps = D.passes || [], lc = (D.lightCards || []).filter((x) => !x.carrier || x.carrier === c.id);
  const fm = ((D.famDisc || {})[c.id]) || [], us = (D.usims || []).filter((u) => u.carrier === c.id);
  devs.slice(0, 10).forEach((dv, i) => plans.slice(0, 8).forEach((p, k) => {
    const s = base(c.id); s.device = dv.id; s.plan = p.id; s.subMode = k % 2 ? 'select' : 'common';
    s.pass = ps.length && k % 2 ? ps[(i + k) % ps.length].id : ''; s.passAmt = s.pass ? 70000 + k * 1000 : 0;
    s.light = lc.length && k % 3 !== 0 ? lc[(i + k) % lc.length].id : ''; s.lightAmt = 33000; s.lightTier = k % 3;
    s.military = k % 4 === 1; s.fam = fm.length && k % 3 === 2 ? fm[(i + k) % fm.length].id : '';
    s.promo = (k % 2) * 3300; s.dual = k % 5 === 0;
    s.usim = us.length ? us[(i + k) % us.length].id : true;
    s.bundle = bu.length && k % 2 ? bu[(i + k) % bu.length].id : ''; s.bundleAmt = 5500; s.bundleN = 2;
    s.welfare = D.welfare.length && k % 3 === 1 ? D.welfare[(i + k) % D.welfare.length].id : '';
    s.card = cd.length && k % 2 ? cd[(i + k) % cd.length].id : ''; s.cardTier = k % 3;
    s.addons = ad.slice(0, k % 3).map((x) => x.id);
    s.months = [24, 36, 12, 0][k % 4]; s.extra = (i % 3) * 70000; s.usedOff = (k % 2) * 50000; s.etc = (i % 2) * 20000;
    s.cashMode = ['none', 'part', 'full'][k % 3]; s.cash = 100000;
    const d = run(s);
    ok(T.arith(d).length === 0, '덧셈 · 뺄셈 안 맞음: ' + s.device + ' ' + s.plan + ' → ' + T.arith(d).join(' / '));
    ok(d.monthlyTotal === G.calc(s).monthly, '한 달 합계가 화면과 다름: ' + s.device + ' ' + s.plan);
  }));
});

/* 5. 일부러 틀린 값을 넣으면 검사가 잡는지 (검사가 빈 검사가 아닌지 확인) */
const c0 = cars[0], s0 = base(c0.id); s0.device = D.devices[0].id; s0.plan = DB.plansOf(c0.id)[0].id;
const ad0 = D.addons.filter((x) => x.carrier === c0.id && x.kind !== '폰교체'); s0.addons = ad0.slice(0, 2).map((x) => x.id);
const r0 = G.calc(s0), d0 = M.build(s0, r0), top0 = { carrier: r0.car.name, model: r0.dev.name, color: '', plan: r0.plan.name };
ok(M.check(d0, s0, r0, top0).length === 0, '정상 값인데 검사가 틀렸다고 함');
const bad = [
  (d) => (d.price += 1000), (d) => delete d.modelBase, (d) => (d.capacity = null), (d) => (d.modelBase = d.model),
  (d) => (d.addons = 'x'), (d) => (d.addonsList = d.addonsList.slice(1)), (d) => (d.addonFee += 1), (d) => (d.planFee = 0),
  (d) => (d.usim = '모름'), (d) => (d.bundleOff = 1000), (d) => (d.carrier = d.carrier + 'X'), (d) => (d.newKey = 1), (d) => (d.months = '24'),
  (d) => (d.installment = null), (d) => d.addonsList.length && (d.addonsList[0].months = 0), (d) => (d.model = d.model + ' '),
  (d) => (d.commonSubsidy = (d.commonSubsidy || 0) + 1), (d) => delete d.joinType,
  /* 2026-12-01: 새 칸 하나만 틀려도 잡아야 해요 */
  (d) => (d.passOff += 1000), (d) => (d.lightOff += 1000), (d) => (d.lightMonthly += 100), (d) => (d.selectOff = (d.selectOff || 0) + 100),
  (d) => (d.militaryOff += 100), (d) => (d.familyOff += 100), (d) => (d.promoOff += 100), (d) => (d.dualFee += 100),
  (d) => (d.beforeCash += 1), (d) => (d.monthlyTotal += 1), (d) => (d.planMonthly += 10), (d) => (d.usimFee += 1), (d) => delete d.monthlyTotal
];
/* 덧셈 · 뺄셈 검사 자체가 틀린 숫자를 잡는지 (트러스트맵도 같은 규칙) */
[['beforeCash', 1], ['installment', 1], ['planMonthly', 10], ['monthlyTotal', 1], ['selectOff', 100], ['passOff', 100]].forEach(([k, add]) => {
  const d = JSON.parse(JSON.stringify(d0)); d[k] = (d[k] || 0) + add; ok(T.arith(d).length > 0, '덧셈 · 뺄셈 검사가 ' + k + ' 틀림을 못 잡음');
});
ok(T.arith(d0).length === 0, '정상 값인데 덧셈 · 뺄셈 검사가 틀렸다고 함');
bad.forEach((f, i) => { const d = JSON.parse(JSON.stringify(d0)); f(d); ok(M.check(d, s0, r0, top0).length > 0, '틀린 값 ' + i + ' 을 검사가 못 잡음'); });
ok(M.check(d0, s0, r0, Object.assign({}, top0, { plan: '다른 요금제' })).length > 0, '목록 값과 다른 요금제를 못 잡음');

/* 6. 화면 코드가 이 검사를 실제로 쓰는지 */
const app = fs.readFileSync(path.join(ROOT, 'js/app.js'), 'utf8'), html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
ok(/TM\.check\(det, s, r,/.test(app), 'app.js 가 보내기 전에 TM.check 를 하지 않음');
ok(/if \(bad && bad\.length\)[\s\S]{0,400}else tmSend\(/.test(app), 'app.js 가 불일치일 때도 보냄');
ok(/js\/tm\.js/.test(html) && html.indexOf('js/tm.js') < html.indexOf('js/app.js') && html.indexOf('js/core.js') < html.indexOf('js/tm.js'), 'index.html 에서 tm.js 순서가 틀림');
ok(!/customer|phone|memo/.test(JSON.stringify(Object.keys(d0))), '개인정보 칸이 detail 에 있음');

console.log((fails ? '실패' : '통과') + ' · 조합 ' + n.toLocaleString() + '개 (공통지원금 확인 못 함 ' + unkN.toLocaleString() + '개) · 검사 ' + checks.toLocaleString() + '개 · 틀림 ' + fails + '개');
process.exit(fails ? 1 : 0);
