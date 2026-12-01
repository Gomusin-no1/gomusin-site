/* =========================================================
   컨설팅 → 트러스트맵 개통접수로 넘기는 값 (정해진 약속)
   - 아래 KEYS 이름은 트러스트맵이 그대로 씁니다. 이름을 바꾸면 배포가 막혀요.
   - 모르는 값은 null. 0으로 채우지 않아요.
   - 고객 이름 · 전화번호 · 메모는 넣지 않아요.
   - 보내기 전에 check() 로 화면 계산값과 한 칸씩 맞춰 보고, 하나라도 다르면 보내지 않아요.
   - 같은 파일을 tests/tm-contract.js 가 배포 전에 검사해요.
   ========================================================= */
(function (root) {
  'use strict';
  /* 트러스트맵과 맞춘 기준 키 (절대 이름 바꾸지 않기) */
  var KEYS = ['joinType', 'carrier', 'model', 'modelBase', 'capacity', 'color', 'plan', 'price', 'commonSubsidy', 'extraSubsidy', 'discountType', 'contract', 'months', 'installment', 'monthlyInstallment', 'planFee', 'cash', 'addons', 'bundle', 'welfare', 'usim'];
  /* 보내는 칸 전체: 숫자 칸 · 글자 칸 · 목록 칸 */
  var NUM = ['price', 'commonSubsidy', 'extraSubsidy', 'months', 'installment', 'monthlyInstallment', 'planFee', 'planMonthly', 'addonFee', 'cash', 'usedDiscount', 'etc', 'bundleOff', 'welfareOff', 'cardOff',
    /* 2026-12-01 추가: 화면 계산에 쓰는 할인을 하나도 빠짐없이 보내요 (트러스트맵이 다시 계산해서 맞춰 봐요) */
    'passOff', 'lightOff', 'lightMonthly', 'selectOff', 'militaryOff', 'familyOff', 'promoOff', 'dualFee', 'usimFee', 'beforeCash', 'monthlyTotal'];
  var STR = ['joinType', 'carrier', 'model', 'modelBase', 'capacity', 'color', 'plan', 'discountType', 'contract', 'addons', 'source', 'checkedAt', 'bundle', 'welfare', 'cardName', 'usim',
    'passName', 'lightCard', 'familyName', 'usimName'];
  var LIST = ['addonsList'];
  var USIM = ['후납', '선납', '기존'];
  var JOIN = [['new', '신규'], ['mnp', '번호이동'], ['change', '기기변경']];

  function n0(v) { var n = Number(String(v == null ? '' : v).replace(/[^0-9.-]/g, '')); return isFinite(n) ? n : 0; }
  function strMax(k) { return k === 'addons' ? 300 : (k === 'model' || k === 'modelBase' || k === 'plan' || k === 'bundle' || k === 'welfare' || k === 'cardName' || k === 'passName' || k === 'lightCard' || k === 'familyName' || k === 'usimName') ? 120 : 40; }

  /* 서버(middleware.js)와 똑같이 걸러요. 테스트가 두 쪽 결과가 같은지 확인해요. */
  function clean(src) {
    var d = {}; src = src && typeof src === 'object' ? src : {};
    NUM.forEach(function (k) { var v = src[k]; d[k] = v == null || v === '' || !isFinite(Number(v)) ? null : Math.round(Number(v)); });
    STR.forEach(function (k) { var v = src[k]; d[k] = v == null || v === '' ? null : String(v).slice(0, strMax(k)); });
    if (d.usim != null && USIM.indexOf(d.usim) < 0) d.usim = null;
    var L = src.addonsList;
    d.addonsList = Array.isArray(L) ? L.slice(0, 20).map(function (a) {
      a = a && typeof a === 'object' ? a : {};
      var f = a.fee, m = a.months;
      return { name: a.name == null || a.name === '' ? null : String(a.name).slice(0, 60), fee: f == null || f === '' || !isFinite(Number(f)) ? null : Math.round(Number(f)), months: m == null || m === '' || !isFinite(Number(m)) ? null : Math.round(Number(m)) };
    }) : null;
    return d;
  }

  /* 보낸 칸끼리 덧셈 · 뺄셈이 맞는지 봐요. 트러스트맵(consult_intake.py arith_errors)도 똑같이 다시 계산해요.
     ① 할부원금 = 출고가 − 공통지원금 − 추가지원금 − 패스 − 중고보상 − 기타 − 라이트카드 − 현금 (0 밑으로는 안 내려감)
     ② 요금(카드 할인 빼기 전) = 월정액 − 선택약정 − 결합 − 복지 − 군인 − 가족 − 프로모션 (0 밑 안 됨) + 듀얼
     ③ 한 달 합계 = 할부금 − 라이트카드 월할인 + 요금 + 부가서비스 */
  function arith(d) {
    var e = [];
    if (!d || typeof d !== 'object') return e;
    function v(k) { return d[k] == null ? 0 : d[k]; }
    if (d.price != null && d.beforeCash != null) {
      var bc = Math.max(0, v('price') - v('commonSubsidy') - v('extraSubsidy') - v('passOff') - v('usedDiscount') - v('etc') - v('lightOff'));
      if (bc !== d.beforeCash) e.push('계산: 현금 전 금액 ' + bc + ' ≠ ' + d.beforeCash);
    }
    if (d.beforeCash != null && d.installment != null && d.beforeCash - v('cash') !== d.installment) e.push('계산: 할부원금 ' + (d.beforeCash - v('cash')) + ' ≠ ' + d.installment);
    if (d.planFee != null && d.planMonthly != null) {
      var pm = Math.max(0, v('planFee') - v('selectOff') - v('bundleOff') - v('welfareOff') - v('militaryOff') - v('familyOff') - v('promoOff')) + v('dualFee') - v('cardOff');
      if (pm !== d.planMonthly) e.push('계산: 요금 ' + pm + ' ≠ ' + d.planMonthly);
    }
    if (d.monthlyTotal != null) {
      var mt = v('monthlyInstallment') - v('lightMonthly') + v('planMonthly') + v('addonFee');
      if (mt !== d.monthlyTotal) e.push('계산: 한 달 합계 ' + mt + ' ≠ ' + d.monthlyTotal);
    }
    return e;
  }

  function bind(DB) {
    var def = function () { return root.DEFAULT_DATA || {}; };
    /* 공통지원금을 확인 못 한 경우 이유를 돌려줘요 (확인됐으면 '') */
    function subUnk(did, cid, tier, pid) {
      var D0 = def(), pl = pid && DB.plan(pid);
      if (pl && ((D0.planSub || {})[cid])) {
        var ps = DB.planSub(did, cid, pl);
        if (ps === null && ((D0.planSubNote || {})[cid] || {})[did]) return D0.planSubNote[cid][did];
        if (ps === null) return (D0.planSubSrc || {})[cid] ? '이 요금제로는 공식몰 목록에 없음 (' + D0.planSubSrc[cid] + ')' : '확인 못 함';
        if (ps !== undefined) return '';
        var a0 = (DB.data.subsidy[did] || {})[cid], dv0 = ((D0.subsidy || {})[did] || {})[cid];
        if (!(a0 && dv0 && JSON.stringify(a0) !== JSON.stringify(dv0))) return '이 요금제는 공식몰 지원금 조회에서 확인 못 함 (' + ((D0.planSubSrc || {})[cid] || '') + ')';
        return '';
      }
      var u = ((D0.subUnknown || {})[did] || {})[cid]; if (!u) return '';
      if (tier && u.tiers && u.tiers.indexOf(n0(tier)) < 0) return '';
      var a = (DB.data.subsidy[did] || {})[cid] || [];
      if (tier ? n0(a[tier - 1]) > 0 : a.some(function (v) { return n0(v) > 0; }) && !u.tiers) return '';
      return u.why || '확인 못 함';
    }
    function nameOf(L, id) { var x = (L || []).find(function (a) { return a.id === id; }); return x ? x.name || null : null; }
    function addonsOf(r) { return (r.addons || []).concat(r.swap ? [r.swap] : []); }
    function capOf(dev) { return dev && dev.cap ? String(dev.cap) : null; }
    function baseOf(dev) {
      if (!dev) return null;
      var cap = capOf(dev), nm = String(dev.name || '');
      return cap && nm.slice(-(cap.length + 1)) === ' ' + cap ? nm.slice(0, -(cap.length + 1)) : nm;
    }
    function bundleOf(s) { return (DB.data.bundles || []).find(function (x) { return x.id === s.bundle; }) || null; }
    function welfareOf(s) { return (DB.data.welfare || []).find(function (x) { return x.id === s.welfare; }) || null; }

    /* 상담 화면 값(s)과 계산 결과(r)로 보낼 칸을 만들어요 */
    function build(s, r) {
      var D0 = def(), cid = s.carrier, did = s.device, pl = r.plan, dev = r.dev;
      var unk = !!(dev && r.subMode === 'common' && subUnk(did, cid, pl && pl.tier, s.plan));
      var src = null, at = null;
      if (dev && r.subMode === 'common' && !unk) {
        var ex = (D0.planSubExtra || []).find(function (x) { return x.c === cid && x.did === did && pl && x.plan === pl.name; });
        var ps = pl ? DB.planSub(did, cid, pl) : undefined;
        if (ex) { src = '몽키'; at = ex.at || null; }
        else if (ps === undefined && ((DB.data.subsidy[did] || {})[cid])) { var dv = ((D0.subsidy || {})[did] || {})[cid]; src = JSON.stringify(DB.data.subsidy[did][cid]) !== JSON.stringify(dv) ? '직접' : '공식'; }
        else src = '공식';
        if (src === '공식') { var m = /(\d{4}-\d{2}-\d{2}) (\d+)시 (\d+)분/.exec(((D0.planSubSrc || {})[cid]) || ''); at = m ? m[1] + ' ' + ('0' + m[2]).slice(-2) + ':' + m[3] : (D0.officialAt || null); }
      }
      var B = bundleOf(s), W = welfareOf(s), C = r.card || null, list = addonsOf(r);
      return {
        joinType: (JOIN.find(function (j) { return j[0] === s.join; }) || [0, null])[1],
        carrier: r.car ? r.car.name || null : null,
        model: dev ? dev.name || null : null,
        modelBase: baseOf(dev),
        capacity: capOf(dev),
        color: s.mode !== 'used' && s.color ? String(s.color) : null,
        plan: pl ? pl.name || null : null,
        price: dev ? n0(r.price) : null,
        commonSubsidy: r.subMode === 'common' ? (unk ? null : n0(r.common)) : null,
        extraSubsidy: n0(r.extra),
        discountType: r.subMode === 'common' ? '공통지원금' : r.subMode === 'select' ? '선택약정' : null,
        contract: r.subMode === 'common' || r.subMode === 'select' ? '24개월' : null,
        months: n0(r.months), installment: n0(r.principal), monthlyInstallment: n0(r.instMonthly),
        planFee: pl ? n0(r.fee) : null, planMonthly: pl ? n0(r.planMonthly - r.cardOff) : null,
        addons: list.length ? list.map(function (a) { return a.name; }).join(', ') : null,
        addonsList: list.map(function (a) { return { name: a.name || null, fee: n0(a.fee), months: n0(a.months) > 0 ? n0(a.months) : null }; }),
        addonFee: n0(r.addonFee),
        bundle: B ? B.name || null : null,
        bundleOff: B ? (r.bAuto || n0(s.bundleAmt) > 0 ? n0(r.bundleOff) : null) : null,
        welfare: W ? W.name || null : null,
        welfareOff: W ? n0(r.welOff) : null,
        cardName: C ? C.name || null : null,
        cardOff: C ? ((r.cardTiers || []).length ? n0(r.cardOff) : null) : null,
        usim: null, /* 후납 · 선납 · 기존 고르는 칸이 아직 화면에 없어서 확인 못 함 = null */
        cash: n0(r.cash), usedDiscount: n0(r.usedOff), etc: n0(r.etc), source: src, checkedAt: at,
        passOff: n0(r.passOff), passName: r.passOff > 0 ? nameOf(DB.data.passes, s.pass) : null,
        lightOff: n0(r.lightOff), lightMonthly: n0(r.lightMon), lightCard: r.light ? r.light.name || null : null,
        selectOff: pl ? n0(r.selectOff) : null,
        militaryOff: n0(r.milOff), familyOff: n0(r.famOff), familyName: r.famD ? r.famD.name || null : null,
        promoOff: n0(r.promo), dualFee: n0(r.dual),
        usimFee: n0(r.usim), usimName: r.usimItem ? r.usimItem.name || null : null,
        beforeCash: dev ? n0(r.beforeCash) : null,
        monthlyTotal: n0(r.monthly)
      };
    }

    /* 보내기 전에 한 칸씩 맞춰 봐요. 틀린 칸 이름 목록을 돌려줘요 (빈 목록 = 모두 일치) */
    function check(d, s, r, top) {
      var e = [];
      function eq(k, want) { if (d[k] !== want) e.push(k + ': ' + JSON.stringify(d[k]) + ' ≠ ' + JSON.stringify(want)); }
      if (!d || typeof d !== 'object') return ['detail 없음'];
      KEYS.forEach(function (k) { if (!(k in d)) e.push(k + ': 칸 없음'); });
      NUM.forEach(function (k) { var v = d[k]; if (!(k in d)) e.push(k + ': 칸 없음'); else if (v !== null && !(typeof v === 'number' && isFinite(v) && Math.round(v) === v)) e.push(k + ': 숫자 아님'); });
      STR.forEach(function (k) { var v = d[k]; if (!(k in d)) e.push(k + ': 칸 없음'); else if (v !== null && typeof v !== 'string') e.push(k + ': 글자 아님'); else if (v != null && v.length > strMax(k)) e.push(k + ': 너무 김'); });
      Object.keys(d).forEach(function (k) { if (NUM.indexOf(k) < 0 && STR.indexOf(k) < 0 && LIST.indexOf(k) < 0) e.push(k + ': 약속에 없는 칸'); });
      /* 화면 계산값과 같은지 */
      var dev = r.dev, pl = r.plan, list = addonsOf(r);
      eq('carrier', r.car ? r.car.name || null : null);
      eq('model', dev ? dev.name || null : null);
      eq('plan', pl ? pl.name || null : null);
      eq('capacity', capOf(dev));
      if (d.model != null) { var mm = d.capacity ? d.modelBase + ' ' + d.capacity : d.modelBase; if (mm !== d.model) e.push('modelBase+capacity ≠ model: ' + mm + ' / ' + d.model); }
      if (d.modelBase != null && d.capacity && d.modelBase.indexOf(d.capacity) >= 0) e.push('modelBase 에 용량이 들어 있음');
      if (d.modelBase != null && d.color && d.modelBase.slice(-(d.color.length + 1)) === ' ' + d.color) e.push('modelBase 에 색상이 들어 있음');
      eq('price', dev ? n0(r.price) : null);
      eq('planFee', pl ? n0(r.fee) : null);
      eq('months', n0(r.months)); eq('installment', n0(r.principal)); eq('monthlyInstallment', n0(r.instMonthly));
      eq('extraSubsidy', n0(r.extra)); eq('cash', n0(r.cash)); eq('addonFee', n0(r.addonFee));
      if (r.subMode === 'common') { if (d.commonSubsidy !== null && d.commonSubsidy !== n0(r.common)) e.push('commonSubsidy ≠ 화면'); }
      else if (d.commonSubsidy !== null) e.push('공통지원금이 아닌데 commonSubsidy 있음');
      /* 부가서비스 목록 · 글자 · 합계가 서로 같은지 */
      var L = d.addonsList;
      if (!Array.isArray(L)) e.push('addonsList: 목록 아님');
      else {
        if (L.length !== list.length) e.push('addonsList 개수 ≠ 화면');
        if ((L.length ? L.map(function (a) { return a.name; }).join(', ') : null) !== d.addons) e.push('addons 글자 ≠ addonsList');
        var sum = L.reduce(function (t, a) { return t + n0(a.fee); }, 0); if (sum !== d.addonFee) e.push('addonsList 합계 ' + sum + ' ≠ addonFee ' + d.addonFee);
        L.forEach(function (a, i) { if (a.months === 0) e.push('addonsList[' + i + '].months 가 0 (기간 없음은 null)'); if (a.fee == null || a.name == null) e.push('addonsList[' + i + '] 빈 칸'); });
      }
      /* 2026-12-01 추가: 보낸 칸만으로 다시 계산해도 같은 숫자가 나와야 해요 (덧셈 · 뺄셈 검사) */
      eq('passOff', n0(r.passOff)); eq('lightOff', n0(r.lightOff)); eq('lightMonthly', n0(r.lightMon));
      eq('militaryOff', n0(r.milOff)); eq('familyOff', n0(r.famOff)); eq('promoOff', n0(r.promo)); eq('dualFee', n0(r.dual));
      eq('usimFee', n0(r.usim)); eq('monthlyTotal', n0(r.monthly));
      e = e.concat(arith(d));
      /* 이름이 없으면 할인액도 없어야 해요 */
      [['bundle', 'bundleOff'], ['welfare', 'welfareOff'], ['cardName', 'cardOff']].forEach(function (p) { if (d[p[0]] == null && d[p[1]] != null) e.push(p[1] + ' 있는데 ' + p[0] + ' 없음'); });
      if (d.usim != null && USIM.indexOf(d.usim) < 0) e.push('usim 값이 후납 · 선납 · 기존 이 아님');
      /* 서버가 거른 뒤에도 그대로인지 (빠지거나 잘리는 칸 없음) */
      var c = clean(d); Object.keys(c).forEach(function (k) { if (JSON.stringify(c[k]) !== JSON.stringify(d[k] === undefined ? null : d[k])) e.push(k + ': 서버에서 바뀜'); });
      /* 맨 위 칸(트러스트맵 목록에 보이는 값)과 같은지 */
      if (top) {
        if ((top.carrier || '') !== (d.carrier || '')) e.push('carrier ≠ 목록 값');
        if ((top.model || '') !== (d.model || '')) e.push('model ≠ 목록 값');
        if ((top.color || '') !== (d.color || '')) e.push('color ≠ 목록 값');
        if ((top.plan || '') !== (d.plan || '')) e.push('plan ≠ 목록 값');
      }
      return e;
    }
    return { subUnk: subUnk, build: build, check: check };
  }

  root.GMS_TM = { KEYS: KEYS, NUM: NUM, STR: STR, LIST: LIST, JOIN: JOIN, USIM: USIM, clean: clean, arith: arith, bind: bind };
})(typeof window !== 'undefined' ? window : globalThis);
