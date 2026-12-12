/* =========================================================
   컨설팅 · 기본 데이터 (2026년 11월 26일 기준)
   - 출고가 · 공시지원금: LG U+ 공식 휴대폰 지원금 페이지 (2026-11-26 조회)
   - 요금제: SKT T world · KT 상품 페이지 · LG U+ 통합요금제 (2026-11-26 조회)
   - 인터넷 · TV: 통신사 요금 비교 자료 (2026-08 ~ 2026-11)
   - "확인 필요" 표시는 공식 자료로 확인하지 못한 값이에요. [관리]에서 고쳐 주세요.
   ========================================================= */
(function () {
  var BASE = '2026-11-26';

  /* ---------- 단말기 모델 ----------
     form: bar(일반폰) / fold(폴드) / flip(플립) · only: 그 통신사 전용
     colors: "색상이름:#색코드" 를 쉼표로 이어 써요 (관리 화면에서 고칠 수 있어요)
     skus: [용량, 출고가, LG U+ 지원금 [85↑, 68↑, 55↑, 47↑, 47 미만]] */
  var LG_S26 = [600000, 402000, 326000, 280000, 222000];
  var LG_S25 = [500000, 402000, 326000, 280000, 222000];
  var LG_EDGE = [600000, 480000, 388000, 332000, 262000];
  var LG_IP17 = [550000, 444000, 364000, 314000, 252000];
  var LG_IP17O = [550000, 365000, 299000, 314000, 208000];
  var LG_IP18 = [450000, 244000, 202000, 175000, 142000];
  var LG_IP16 = [450000, 365000, 299000, 259000, 208000];

  var models = [
    /* ----- 삼성 ----- */
    { id: 's26u', code: 'SM-S948', maker: '삼성', form: 'bar', cam: 'u', name: '갤럭시 S26 울트라', release: '2026-03', colors: '코발트 바이올렛:#7B5EA7, 스카이 블루:#8EC5E8, 블랙:#1C1C1E, 화이트:#F4F4F2, 실버 쉐도우:#B9BCC2, 핑크 골드:#E8C4B0',
      colorNote: '실버 쉐도우 · 핑크 골드는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 1797400, LG_S26], ['512GB', 2050400, LG_S26], ['1TB', 2545400, LG_S26]],
      specs: { display: '6.9인치 QHD+ 1~120Hz · 프라이버시 디스플레이', cpu: '스냅드래곤 8 Elite Gen 5 for Galaxy', ram: '12GB (1TB 16GB)', camera: '200MP + 50MP 초광각 + 50MP 5배 + 10MP 3배', front: '12MP', battery: '5,000mAh', charge: '유선 60W · 무선 25W', weight: '214g', water: 'IP68', pen: 'S펜 내장', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 8.5)' } },
    { id: 's26p', code: 'SM-S947', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S26+', release: '2026-03', colors: '코발트 바이올렛:#7B5EA7, 스카이 블루:#8EC5E8, 블랙:#1C1C1E, 화이트:#F4F4F2, 실버 쉐도우:#B9BCC2, 핑크 골드:#E8C4B0',
      colorNote: '실버 쉐도우 · 핑크 골드는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 1452000, LG_S26], ['512GB', 1705000, LG_S26]],
      specs: { display: '6.7인치 QHD+ 1~120Hz', cpu: '엑시노스 2600', ram: '12GB', camera: '50MP + 12MP 초광각 + 10MP 3배', front: '12MP', battery: '4,900mAh', charge: '유선 45W · 무선 20W', weight: '190g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 8.5)' } },
    { id: 's26', code: 'SM-S942', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S26', release: '2026-03', colors: '코발트 바이올렛:#7B5EA7, 스카이 블루:#8EC5E8, 블랙:#1C1C1E, 화이트:#F4F4F2, 실버 쉐도우:#B9BCC2, 핑크 골드:#E8C4B0',
      colorNote: '실버 쉐도우 · 핑크 골드는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 1254000, LG_S26], ['512GB', 1507000, LG_S26]],
      specs: { display: '6.3인치 FHD+ 1~120Hz', cpu: '엑시노스 2600', ram: '12GB', camera: '50MP + 12MP 초광각 + 10MP 3배', front: '12MP', battery: '4,300mAh', charge: '유선 25W · 무선 15W', weight: '167g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 8.5)' } },
    { id: 's26fe', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S26 FE', release: '2026-09', colors: '피스타치오:#B5C99A, 그라파이트:#4A4D52, 블루베리:#4F5B8C',
      skus: [['256GB', 1045000, LG_S25]],
      specs: { display: '6.7인치 FHD+ 120Hz', cpu: '엑시노스 2500', ram: '8GB', camera: '50MP + 12MP 초광각 + 8MP 3배', front: '12MP', battery: '4,900mAh', charge: '유선 45W', weight: '193g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 'fold8u', code: 'SM-F976', maker: '삼성', form: 'fold', cam: 'u', name: '갤럭시 Z 폴드8 울트라', release: '2026-08', colors: '바이올렛 쉐도우:#8E7CB5, 그라파이트:#4A4D52, 크림:#EFE8D8, 그린 쉐도우:#5E7F6A',
      colorNote: '그린 쉐도우는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 2577300, LG_S25], ['512GB', 2830300, LG_S25], ['1TB', 3451800, LG_S25]],
      specs: { display: '메인 8.0인치 · 커버 6.5인치', cpu: '스냅드래곤 8 Elite Gen 5 for Galaxy', ram: '12GB (1TB 16GB)', camera: '200MP + 50MP 초광각 + 10MP 3배', front: '10MP', battery: '5,000mAh', charge: '유선 45W', weight: '215g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 9)' } },
    { id: 'fold8', code: 'SM-F971', maker: '삼성', form: 'fold', cam: 's', name: '갤럭시 Z 폴드8', release: '2026-10', colors: '라벤더:#C5B9E0, 그라파이트:#4A4D52, 크림:#EFE8D8, 피스타치오:#B5C99A',
      colorNote: '피스타치오는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 2278100, LG_S26], ['512GB', 2531100, LG_S26], ['1TB', 3152600, LG_S26]],
      specs: { display: '메인 7.6인치 (4:3 여권형) · 커버 5.5인치', cpu: '스냅드래곤 8 Elite Gen 5 for Galaxy', ram: '12GB', camera: '50MP + 12MP 초광각 + 10MP 3배', front: '10MP', battery: '4,800mAh', charge: '유선 45W', weight: '201g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 9)' } },
    { id: 'flip8', code: 'SM-F776', maker: '삼성', form: 'flip', cam: 's', name: '갤럭시 Z 플립8', release: '2026-08', colors: '핑크:#F2B8C6, 그라파이트:#4A4D52, 크림:#EFE8D8, 민트:#A8E0CF',
      colorNote: '민트는 삼성닷컴 전용 색상이에요.',
      skus: [['256GB', 1683000, LG_S25], ['512GB', 1936000, LG_S25]],
      specs: { display: '메인 6.9인치 · 커버 4.1인치', cpu: '엑시노스 2600', ram: '12GB', camera: '50MP + 12MP 초광각', front: '10MP', battery: '4,300mAh', charge: '유선 25W', weight: '180g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16 (One UI 9)' } },
    { id: 's25edge', code: 'SM-S937', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S25 엣지', release: '2025-05', colors: '티타늄 실버:#C9CBCD, 티타늄 제트블랙:#1E1E1E, 티타늄 아이스블루:#BFD6E4',
      skus: [['256GB', 1254000, LG_EDGE], ['512GB', 1496000, LG_EDGE]],
      specs: { display: '6.7인치 QHD+ 120Hz', cpu: '스냅드래곤 8 Elite for Galaxy', ram: '12GB', camera: '200MP + 12MP 초광각', front: '12MP', battery: '3,900mAh', charge: '유선 25W', weight: '163g · 두께 5.8mm', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 'flip7fe', code: 'SM-F761', maker: '삼성', form: 'flip', cam: 's', name: '갤럭시 Z 플립7 FE', release: '2025-08', colors: '블랙:#1C1C1E, 화이트:#F4F4F2',
      skus: [['256GB', 1199000, LG_S25]],
      specs: { display: '메인 6.7인치 · 커버 3.4인치', cpu: '엑시노스 2400', ram: '8GB', camera: '50MP + 12MP 초광각', front: '10MP', battery: '4,000mAh', charge: '유선 25W', weight: '187g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 'flip7', code: 'SM-F766', maker: '삼성', form: 'flip', cam: 's', name: '갤럭시 Z 플립7', release: '2025-08', colors: '블루 쉐도우:#3E5A8A, 제트블랙:#1A1A1A, 코랄레드:#E2584D, 민트:#A8E0CF',
      skus: [['256GB', 1485000, LG_S25], ['512GB', 1643400, LG_S25]],
      specs: { display: '메인 6.9인치 · 커버 4.1인치', cpu: '엑시노스 2500', ram: '12GB', camera: '50MP + 12MP 초광각', front: '10MP', battery: '4,300mAh', charge: '유선 25W', weight: '188g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 'fold7', code: 'SM-F966', maker: '삼성', form: 'fold', cam: 'u', name: '갤럭시 Z 폴드7', release: '2025-08', colors: '블루 쉐도우:#3E5A8A, 실버 쉐도우:#B9BCC2, 제트블랙:#1A1A1A, 민트:#A8E0CF',
      skus: [['256GB', 2379300, LG_S25], ['512GB', 2537700, LG_S25], ['1TB', 2933700, LG_S25]],
      specs: { display: '메인 8.0인치 · 커버 6.5인치', cpu: '스냅드래곤 8 Elite for Galaxy', ram: '12GB (1TB 16GB)', camera: '200MP + 12MP 초광각 + 10MP 3배', front: '10MP', battery: '4,400mAh', charge: '유선 25W', weight: '215g', water: 'IP48', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 's25u', code: 'SM-S938', maker: '삼성', form: 'bar', cam: 'u', name: '갤럭시 S25 울트라', release: '2025-02', colors: '티타늄 실버블루:#A8B8C8, 티타늄 블랙:#2A2A2C, 티타늄 화이트실버:#E4E4E2, 티타늄 그레이:#8A8A88',
      skus: [['256GB', 1698400, LG_S25], ['512GB', 1841400, LG_S25], ['1TB', 2127400, LG_S25]],
      specs: { display: '6.9인치 QHD+ 120Hz', cpu: '스냅드래곤 8 Elite for Galaxy', ram: '12GB', camera: '200MP + 50MP 초광각 + 50MP 5배 + 10MP 3배', front: '12MP', battery: '5,000mAh', charge: '유선 45W', weight: '218g', water: 'IP68', pen: 'S펜 내장', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 's25p', code: 'SM-S936', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S25+', release: '2025-02', colors: '아이시블루:#BFD6E4, 네이비:#2C3550, 민트:#A8E0CF, 실버 쉐도우:#B9BCC2',
      skus: [['256GB', 1353000, LG_S25], ['512GB', 1496000, LG_S25]],
      specs: { display: '6.7인치 QHD+ 120Hz', cpu: '스냅드래곤 8 Elite for Galaxy', ram: '12GB', camera: '50MP + 12MP 초광각 + 10MP 3배', front: '12MP', battery: '4,900mAh', charge: '유선 45W', weight: '190g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 's25', code: 'SM-S931', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S25', release: '2025-02', colors: '아이시블루:#BFD6E4, 네이비:#2C3550, 민트:#A8E0CF, 실버 쉐도우:#B9BCC2',
      skus: [['256GB', 1155000, LG_S25], ['512GB', 1298000, LG_S25]],
      specs: { display: '6.2인치 FHD+ 120Hz', cpu: '스냅드래곤 8 Elite for Galaxy', ram: '12GB', camera: '50MP + 12MP 초광각 + 10MP 3배', front: '12MP', battery: '4,000mAh', charge: '유선 25W', weight: '162g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 's25fe', code: 'SM-S731', maker: '삼성', form: 'bar', cam: 's', name: '갤럭시 S25 FE', release: '2025-09', colors: '네이비:#2C3550, 아이시블루:#BFD6E4, 화이트:#F4F4F2, 제트블랙:#1A1A1A',
      skus: [['256GB', 946000, LG_S25]],
      specs: { display: '6.7인치 FHD+ 120Hz', cpu: '엑시노스 2400', ram: '8GB', camera: '50MP + 12MP 초광각 + 8MP 3배', front: '12MP', battery: '4,900mAh', charge: '유선 45W', weight: '190g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'Android 16' } },
    { id: 'a37', code: 'SM-A376', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 A37 5G', release: '2026-06', colors: '그라파이트:#4A4D52, 라이트 그린:#C8DCC0, 라벤더:#C5B9E0', colorNote: '색상 이름은 확인 필요예요.',
      skus: [['128GB', 598400, [400000, 358000, 300000, 257000, 202000]]],
      specs: { display: '6.7인치 FHD+ 120Hz', cpu: '엑시노스 1580 (확인 필요)', ram: '8GB', camera: '50MP + 8MP 초광각 + 5MP', front: '12MP', battery: '5,000mAh', charge: '유선 45W', water: 'IP67', net: '5G', os: 'Android 16' } },
    { id: 'a18', code: 'SM-A185N', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 A18', release: '', isNew: true, colors: '실버:#C9CBCF, 라이트 블루:#BCD3EA, 블랙:#1C1C1E', colorNote: '출고가 · 모델코드: LG U+ · KT 공식 (2026-11-29). 공통지원금은 3사 공식몰에서 요금제별로 확인한 값이에요 (2026-11-29).',
      sub: { kt: [150000, 0, 0, 0, 0], lgu: [151000, 0, 0, 0, 0], skt: [293400, 0, 0, 0, 0] },
      skus: [['128GB', 425700, [0, 0, 0, 0, 0]]],
      specs: { display: '6.7인치', ram: '4GB', battery: '5,000mAh', net: 'LTE', os: 'Android 16' } },
    { id: 'a17', code: 'SM-A176', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 A17', release: '2026-06', colors: '블랙:#1C1C1E, 블루:#7D97C6, 라이트 그레이:#D9DADC', colorNote: '색상 이름은 확인 필요예요.',
      skus: [['128GB', 319000, [0, 0, 0, 319000, 0]]],
      specs: { display: '6.7인치 90Hz', cpu: '미디어텍 Helio G99', ram: '4GB', camera: '50MP + 5MP + 2MP', front: '13MP', battery: '5,000mAh', charge: '유선 25W', weight: '190g', net: 'LTE', os: 'Android 16' } },
    { id: 'quantum7', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 퀀텀7', only: 'skt', release: '2026-08', colors: '어썸 그레이:#6E7076, 어썸 아이스블루:#C3D9E8, 어썸 라일락:#C8B6DC',
      skus: [['128GB', 717200, null]], sub: { skt: [300000, 248000, 210000, 180000, 150000] },
      specs: { display: '6.7인치 FHD+ 120Hz', camera: '50MP 트리플', battery: '5,000mAh', security: '양자보안 칩 (금융 · 인증 보호)', net: '5G', os: 'Android 16' } },
    { id: 'wide9', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 와이드9', only: 'skt', release: '2026', colors: '블랙:#1C1C1E, 화이트:#F4F4F2', colorNote: '색상은 확인 필요예요.',
      skus: [['128GB', 469700, null]], sub: { skt: [400000, 380000, 370000, 365000, 365000] },
      specs: { display: '6.7인치', battery: '5,000mAh', net: '5G' } },
    { id: 'buddy5', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 버디5', only: 'lgu', release: '2026-05', colors: '블랙:#1C1C1E, 화이트:#F4F4F2', colorNote: '색상은 확인 필요예요.',
      skus: [['128GB', 528000, [400000, 400000, 400000, 354000, 215000]]],
      specs: { display: '6.7인치', battery: '5,000mAh', net: '5G' } },
    { id: 'jump5', maker: '삼성', form: 'bar', cam: 'a', name: '갤럭시 점프5', only: 'kt', release: '2026', colors: '블랙:#1C1C1E, 화이트:#F4F4F2', colorNote: '색상은 확인 필요예요.',
      skus: [['128GB', 545600, null]], sub: { kt: [400000, 400000, 400000, 354000, 215000] },
      specs: { display: '6.7인치', battery: '5,000mAh', net: '5G' } },

    /* ----- 애플 ----- */
    { id: 'ip18pm', maker: '애플', form: 'bar', cam: 'p', name: '아이폰 18 프로 맥스', release: '2026-09', colors: '블랙:#2B2B2D, 실버:#E3E4E6, 글레이셔:#B7C9D6, 버건디:#6B1E2E',
      skus: [['256GB', 2200000, LG_IP18], ['512GB', 2497000, LG_IP18], ['1TB', 3091000, LG_IP18], ['2TB', 3993000, LG_IP18]], priceNote: '출고가: LG U+ 공식 지원금 목록 (2026-11-29 13시 31분).',
      specs: { display: '6.9인치 120Hz ProMotion', cpu: 'A20 Pro', camera: '48MP + 48MP 초광각 + 48MP 4배', front: '18MP', battery: '동영상 최대 43시간', charge: 'MagSafe 25W', water: 'IP68', net: '5G', sim: 'eSIM', os: 'iOS 27' } },
    { id: 'ip18p', maker: '애플', form: 'bar', cam: 'p', name: '아이폰 18 프로', release: '2026-09', colors: '블랙:#2B2B2D, 실버:#E3E4E6, 글레이셔:#B7C9D6, 버건디:#6B1E2E',
      skus: [['256GB', 1991000, LG_IP18], ['512GB', 2299000, LG_IP18], ['1TB', 2893000, LG_IP18], ['2TB', 3795000, LG_IP18]],
      specs: { display: '6.3인치 120Hz ProMotion', cpu: 'A20 Pro', camera: '48MP + 48MP 초광각 + 48MP 4배', front: '18MP', battery: '동영상 최대 34시간', charge: 'MagSafe 25W', weight: '211g', water: 'IP68', net: '5G', sim: 'eSIM', os: 'iOS 27' } },
    { id: 'ipduo', maker: '애플', form: 'fold', cam: 'd', name: '아이폰 듀오', release: '2026-10', colors: '스타 화이트:#F2F0EA, 다크 그레이:#3A3B3E', colorNote: '다크 그레이 색상 이름은 확인 필요예요.',
      skus: [['256GB', 3300000, LG_IP18], ['512GB', 3597000, LG_IP18], ['1TB', 4191000, LG_IP18], ['2TB', 5093000, LG_IP18]],
      specs: { display: '안쪽 7.6인치 · 바깥 5.4~5.6인치', cpu: 'A20 Pro', ram: '12GB', camera: '48MP + 48MP 초광각', front: '12MP', battery: '약 4,883mAh', weight: '254g', water: 'IP68', net: '5G', sim: 'eSIM 전용', os: 'iOS 27' } },
    { id: 'ip17', maker: '애플', form: 'bar', cam: 'b', name: '아이폰 17', release: '2025-09', colors: '블랙:#232325, 화이트:#F4F4F2, 미스트 블루:#9DB4C8, 세이지:#A9B89A, 라벤더:#C9B8DC',
      skus: [['256GB', 1452000, LG_IP17], ['512GB', 1760000, LG_IP17]], priceNote: '출고가: LG U+ 공식 (2026-09-24 새 출고가). KT 공식 목록은 256GB 1,287,000원 · 512GB 1,584,000원으로 달라요 (2026-11-29 확인).',
      specs: { display: '6.3인치 120Hz ProMotion', cpu: 'A19', ram: '8GB', camera: '48MP + 48MP 초광각', front: '18MP', charge: 'MagSafe 25W', weight: '177g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'iOS 26' } },
    { id: 'ipair', maker: '애플', form: 'bar', cam: 'one', name: '아이폰 에어', release: '2025-09', colors: '스페이스 블랙:#1F1F21, 클라우드 화이트:#F3F3F1, 라이트 골드:#E6D5B4, 스카이 블루:#B9D4E8',
      skus: [['256GB', 1584000, LG_IP17O], ['512GB', 1881000, LG_IP17O], ['1TB', 2189000, LG_IP17O]], priceNote: '일부 통신사는 출고가를 올렸다는 보도가 있어요 (확인 필요).',
      specs: { display: '6.5인치 120Hz ProMotion', cpu: 'A19 Pro', ram: '12GB', camera: '48MP', front: '18MP', weight: '165g · 두께 5.6mm', water: 'IP68', net: '5G', sim: 'eSIM 전용', os: 'iOS 26' } },
    { id: 'ip17p', maker: '애플', form: 'bar', cam: 'p', name: '아이폰 17 프로', release: '2025-09', colors: '실버:#E3E4E6, 코스믹 오렌지:#E06A2C, 딥 블루:#2D3A5A', colorNote: '18 프로 출시 후 재고 위주로 팔아요.',
      skus: [['256GB', 1782000, LG_IP17O], ['512GB', 2090000, LG_IP17O], ['1TB', 2387000, LG_IP17O]],
      specs: { display: '6.3인치 120Hz ProMotion', cpu: 'A19 Pro', ram: '12GB', camera: '48MP + 48MP 초광각 + 48MP 4배', front: '18MP', charge: 'MagSafe 25W', weight: '204g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'iOS 26' } },
    { id: 'ip17e', maker: '애플', form: 'bar', cam: 'one', name: '아이폰 17e', release: '2026-03', colors: '화이트:#F4F4F2, 블랙:#232325, 소프트 핑크:#F4C7CB',
      skus: [['256GB', 990000, LG_IP16], ['512GB', 1287000, LG_IP16]], priceNote: '출고가: SK · KT 공식 지원금 목록 (2026-11-29). LG U+ 목록에는 없어요.',
      specs: { display: '6.1인치', cpu: 'A19', camera: '48MP', charge: 'MagSafe 15W', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'iOS 26' } },
    { id: 'ip16', maker: '애플', form: 'bar', cam: 'b', name: '아이폰 16', release: '2024-09', colors: '블랙:#232325, 화이트:#F4F4F2, 핑크:#F2C6CF, 틸:#7FB8B2, 울트라마린:#5A6BD8',
      skus: [['128GB', 1243000, LG_IP16], ['256GB', 1397000, LG_IP16], ['512GB', 1694000, LG_IP16]],
      specs: { display: '6.1인치 60Hz', cpu: 'A18', ram: '8GB', camera: '48MP + 12MP 초광각', front: '12MP', charge: 'MagSafe 25W', weight: '170g', water: 'IP68', net: '5G', sim: '유심 + eSIM', os: 'iOS 26' } },

    /* ----- 기타 ----- */
    { id: 'g57', maker: '기타', form: 'bar', cam: 'a', name: '모토로라 g57 파워', release: '2026-09', colors: '그레이:#7A7C80', colorNote: '색상은 확인 필요예요.',
      skus: [['128GB', 352000, [330000, 330000, 330000, 282000, 171000]]],
      specs: { display: '6.7인치 120Hz', battery: '7,000mAh (확인 필요)', net: '5G', os: 'Android 16' } },

    /* ----- 폰 없이 가입 ----- */
    { id: 'usim', maker: '유심', form: 'sim', name: '유심만 개통', special: true, colors: '', skus: [['', 0, null]], specs: { note: '쓰던 폰 그대로 유심만 바꿔요.' } },
    { id: 'esim', maker: '유심', form: 'sim', name: 'eSIM 개통', special: true, colors: '', skus: [['', 0, null]], specs: { note: '유심 카드 없이 폰 안에 개통해요.' } },
    { id: 'selfbuy', maker: '유심', form: 'sim', name: '자급제폰 가입', special: true, colors: '', skus: [['', 0, null]], specs: { note: '고객님이 산 자급제폰으로 개통해요. 선택약정 25%만 가능해요.' } },
    { id: 'usedjoin', maker: '유심', form: 'sim', name: '중고폰으로 가입', special: true, colors: '', skus: [['', 0, null]], specs: { note: '고객님 중고폰으로 개통해요. 선택약정 25%만 가능해요.' } }
  ];

  /* 갤럭시 S26 시리즈 NEW: 모델코드 · 출고가는 사장님이 보내주신 화면 (2026-11-29) 기준.
     3사 공식몰 지원금 목록(2026-11-29 KT 75건 · LG 177건 · SK 5G 190건 · 4G 10건)에 아직 없어서 공통지원금은 "확인 못 함" (subUnknown) */
  [['s26', 's26n', [['256GB', 1403600], ['512GB', 1656600]]], ['s26p', 's26pn', [['256GB', 1601600], ['512GB', 1854600]]], ['s26u', 's26un', [['256GB', 1947000], ['512GB', 2200000], ['1TB', 2821500]]]].forEach(function (x) {
    var i = models.findIndex(function (m) { return m.id === x[0]; }); if (i < 0) return;
    var o = models[i], n = {};
    Object.keys(o).forEach(function (k) { if (k !== 'skus' && k !== 'sub') n[k] = o[k]; });
    n.id = x[1]; n.name = o.name + ' (NEW)'; n.code = (o.code || '') + '_NEW'; n.release = ''; n.isNew = true;
    n.colorNote = '모델코드 · 출고가는 사장님 화면 (2026-11-29) 기준. 3사 공식몰 지원금 목록에는 아직 없어요 (2026-11-29 13시 확인). 공통지원금 · 출시일은 확인 못 함.';
    n.skus = x[2].map(function (k) { return [k[0], k[1], [0, 0, 0, 0, 0]]; });
    models.splice(i, 0, n);
  });

  /* 모델 → 용량별 단말기 목록 + 공시지원금 */
  var devices = [], subsidy = {};
  models.forEach(function (m) {
    m.skus.forEach(function (k) {
      var id = m.id + (k[0] ? '-' + k[0].toLowerCase() : '');
      devices.push({ id: id, model: m.id, maker: m.maker, name: m.name + (k[0] ? ' ' + k[0] : ''), cap: k[0], price: k[1], special: !!m.special, only: m.only || '' });
      if (m.special) return;
      var lg = k[2], s = {};
      ['skt', 'kt', 'lgu'].forEach(function (c) {
        if (m.only && m.only !== c) return;
        var v = (m.sub && m.sub[c]) || lg;
        if (v) s[c] = v.slice();
      });
      subsidy[id] = s;
    });
    delete m.skus; delete m.sub;
  });

  /* ---------- 요금제 ---------- */
  function tierOf(fee) { return fee >= 85000 ? 1 : fee >= 68000 ? 2 : fee >= 55000 ? 3 : fee >= 47000 ? 4 : 5; }
  var plans = [];
  function P(carrier, name, fee, data, speed, extra) {
    var unl = data === '무제한';
    var desc = ['음성 · 문자 기본 제공', unl ? '데이터 완전 무제한 (테더링 · 쉐어링 포함)' : '데이터 ' + data + (speed ? ' · 다 쓰면 ' + speed + ' 속도로 계속' : '')];
    if (extra) desc.push(extra);
    plans.push({ id: carrier + '-' + plans.length, carrier: carrier, name: name, fee: fee, data: unl ? '무제한' : data + (speed ? ' + ' + speed : ''), tier: tierOf(fee), desc: desc.join('\n') });
  }
  /* SKT (T world 2026-11-26) */
  P('skt', '베스트 Max', 129000, '무제한', '', 'OTT · 구독 혜택 선택 (넷플릭스, 유튜브 프리미엄 등)');
  P('skt', '베스트 Pro', 119000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('skt', '베스트 109', 109000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('skt', '베스트 99', 99000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('skt', '베스트 89', 89000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('skt', '라이트 79', 79000, '250GB', '5Mbps');
  P('skt', '라이트 69', 69000, '110GB', '5Mbps');
  P('skt', '라이트 59 75GB업', 68000, '99GB', '1Mbps');
  P('skt', '라이트 59 50GB업', 66000, '74GB', '1Mbps');
  P('skt', '라이트 59 30GB업', 64000, '54GB', '1Mbps');
  P('skt', '라이트 59 13GB업', 62000, '37GB', '1Mbps');
  P('skt', '라이트 59', 59000, '24GB', '1Mbps');
  P('skt', '라이트 55', 55000, '15GB', '1Mbps');
  P('skt', '라이트 49', 49000, '11GB', '400kbps');
  P('skt', '라이트 45', 45000, '8GB', '400kbps');
  P('skt', '라이트 39', 39000, '6GB', '400kbps');
  P('skt', 'ZEM플랜 퍼펙트 (어린이)', 36000, '6GB', '400kbps');
  P('skt', 'T플랜 세이브', 33000, '1.5GB', '400kbps');
  P('skt', '뉴 T끼리 맞춤형 (100분 + 250MB)', 27830, '250MB', '', '음성 100분');
  P('skt', 'ZEM플랜 베스트 (어린이)', 26000, '3GB', '400kbps');
  P('skt', 'ZEM플랜 스마트 (어린이)', 19800, '1.5GB', '400kbps');
  /* KT (product.kt.com 2026-11-26) */
  P('kt', '초이스 130', 130000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('kt', '초이스 더블', 120000, '무제한', '', 'OTT 혜택 2개 선택');
  P('kt', '초이스 110', 110000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('kt', '베이직 100', 100000, '무제한');
  P('kt', '초이스 90', 90000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('kt', '베이직 80', 80000, '무제한');
  P('kt', '베이직 110GB', 69000, '110GB', '5Mbps');
  P('kt', '베이직 90GB', 67000, '90GB', '1Mbps');
  P('kt', '베이직 70GB', 65000, '70GB', '1Mbps');
  P('kt', '베이직 50GB', 63000, '50GB', '1Mbps');
  P('kt', '베이직 30GB', 61000, '30GB', '1Mbps');
  P('kt', '베이직 21GB', 58000, '21GB', '1Mbps');
  P('kt', '베이직 14GB', 55000, '14GB', '1Mbps');
  P('kt', '베이직 10GB', 50000, '10GB', '400kbps');
  P('kt', '베이직 7GB', 45000, '7GB', '400kbps');
  P('kt', '베이직 4GB', 37000, '4GB', '400kbps');
  P('kt', '베이직 1.4GB', 33000, '1.4GB', '400kbps');
  P('kt', '베이직 600MB', 28900, '600MB', '', '음성 180분 · 문자 180건');
  /* LG U+ (통합요금제 18종, 2026-06-01 출시) */
  P('lgu', '플러스플랜 130', 130000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('lgu', '플러스플랜 115', 115000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('lgu', '플러스플랜 105', 105000, '무제한', '', 'OTT · 구독 혜택 선택');
  P('lgu', '플러스플랜 95', 95000, '무제한', '', '인터넷 500M 무료 (올인원 조건 확인)');
  P('lgu', '데이터플랜 MAX', 85000, '무제한');
  P('lgu', '데이터플랜 150GB', 75000, '150GB', '5Mbps');
  P('lgu', '데이터플랜 125GB', 70000, '125GB', '5Mbps');
  P('lgu', '데이터플랜 95GB', 68000, '95GB', '3Mbps');
  P('lgu', '데이터플랜 80GB', 66000, '80GB', '1Mbps');
  P('lgu', '데이터플랜 50GB', 63000, '50GB', '1Mbps');
  P('lgu', '데이터플랜 31GB', 61000, '31GB', '1Mbps');
  P('lgu', '데이터플랜 24GB', 59000, '24GB', '1Mbps');
  P('lgu', '데이터플랜 14GB', 55000, '14GB', '1Mbps');
  P('lgu', '데이터플랜 9GB', 47000, '9GB', '400kbps');
  P('lgu', '데이터플랜 5GB', 37000, '5GB', '400kbps');
  P('lgu', '데이터플랜 1.5GB', 33000, '1.5GB', '400kbps');
  P('lgu', '데이터플랜 750MB', 29000, '750MB', '400kbps');
  P('lgu', '데이터플랜 300MB', 28000, '300MB', '400kbps');
  /* 알뜰폰 (요금 비교 자료 2026-05 기준, 확인 필요) */
  P('ktm', 'M모바일 5G 7GB', 27500, '7GB', '1Mbps');
  P('ktm', 'M모바일 다이렉트 11GB+', 19800, '11GB + 매일 2GB', '3Mbps');
  P('sk7', '세븐모바일 5G 11GB+', 35000, '11GB + 매일 2GB', '3Mbps');
  P('sk7', '세븐모바일 데이터 11GB+', 22000, '11GB + 매일 2GB', '3Mbps');
  P('hello', '헬로모바일 무제한 11GB+', 19900, '11GB + 매일 2GB', '3Mbps');
  P('hello', '헬로모바일 2.5GB', 5500, '2.5GB', '');
  P('umobi', 'U+알뜰모바일 5GB+', 14300, '5GB', '1Mbps');
  P('easy', '이지모바일 11GB+', 14900, '11GB + 매일 2GB', '3Mbps');
  P('easy', '이지모바일 7GB', 9900, '7GB', '1Mbps');
  P('pretty', '프리티 11GB+', 17900, '11GB + 매일 2GB', '3Mbps');
  P('liiv', '리브엠 LTE 라이트 2GB', 4950, '2GB', '');
  P('smartel', '스마텔 1.5GB', 3300, '1.5GB', '');
  P('smartel', '스마텔 300MB', 1100, '300MB', '');

  /* ---------- 대상별 요금제 (청년 · 청소년 · 키즈 · 시니어 · LTE) · 2026-11-27 추가 ----------
     기존 요금제 번호가 바뀌지 않게 맨 뒤에 붙여요 */
  function Q(carrier, name, fee, data, speed, call, sms, extra) {
    P(carrier, name, fee, data, speed, extra); var p = plans[plans.length - 1]; p.call = call; p.sms = sms;
  }
  Q('skt', '라이트 39 (청년)', 39000, '6GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 45 (청년)', 45000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 49 (청년)', 49000, '11GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 55 (청년)', 55000, '15GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '청년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 59 (청년)', 59000, '24GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '청년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 39 (청소년)', 39000, '6GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 45 (청소년)', 45000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 49 (청소년)', 49000, '11GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 55 (청소년)', 55000, '15GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 59 (청소년)', 59000, '24GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용 · 추가 데이터 혜택은 T world 확인');
  Q('skt', '라이트 39 (시니어)', 39000, '6GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 65세 이상 · 추가 혜택은 T world 확인');
  Q('skt', '라이트 45 (시니어)', 45000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 65세 이상 · 추가 혜택은 T world 확인');
  Q('skt', 'LTE 복지 150+', 16500, '0MB', '', '0분', '50건', '복지 대상 전용');
  Q('skt', 'LTE 복지 210+', 23100, '0MB', '', '0분', '50건', '복지 대상 전용');
  Q('skt', '손누리 1.5G', 29700, '1.5GB', '', '130분', '무제한', '장애인 전용');
  Q('lgu', '데이터플랜300MB (시니어+0.7GB)', 28000, '1GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '시니어 (만 65세 이상) 전용');
  Q('lgu', '데이터플랜750MB (시니어+0.5GB)', 29000, '1.25GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '시니어 (만 65세 이상) 전용');
  Q('lgu', '데이터플랜1.5GB (시니어+1GB)', 33000, '2.5GB', '400kbps', '무제한 (영상/부가 110분)', '무제한', '시니어 (만 65세 이상) 전용');
  Q('lgu', '데이터플랜5GB (시니어+3GB)', 37000, '8GB', '400kbps', '무제한 (영상/부가 400분)', '무제한', '시니어 (만 65세 이상) 전용');
  Q('lgu', '데이터플랜9GB (시니어+3GB)', 47000, '12GB', '400kbps', '무제한', '무제한', '시니어 (만 65세 이상) 전용');
  Q('lgu', '데이터플랜300MB (키즈+0.7GB)', 28000, '1GB', '400kbps', '125분', '무제한', '키즈 전용');
  Q('lgu', '데이터플랜750MB (키즈+2.5GB)', 29000, '3.25GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '키즈 전용');
  Q('lgu', '데이터플랜1.5GB (키즈+3.5GB)', 33000, '5GB', '400kbps', '무제한 (영상/부가 110분)', '무제한', '키즈 전용');
  Q('lgu', '데이터플랜5GB (키즈+1GB)', 37000, '6GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '키즈 전용');
  Q('lgu', '데이터플랜9GB (키즈+1GB)', 47000, '10GB', '400kbps', '무제한', '무제한', '키즈 전용');
  Q('lgu', '데이터플랜300MB (청소년+0.7GB)', 28000, '1GB', '400kbps', '125분', '무제한', '청소년 전용');
  Q('lgu', '데이터플랜750MB (청소년+0.5GB)', 29000, '1.25GB', '400kbps', '125분', '무제한', '청소년 전용');
  Q('lgu', '데이터플랜1.5GB (청소년+1GB)', 33000, '2.5GB', '400kbps', '무제한 (영상/부가 110분)', '무제한', '청소년 전용');
  Q('lgu', '데이터플랜5GB (청소년+2GB)', 37000, '7GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '청소년 전용');
  Q('lgu', '데이터플랜9GB (청소년+2GB)', 47000, '11GB', '400kbps', '무제한', '무제한', '청소년 전용');
  Q('lgu', '데이터플랜1.5GB (유쓰+0.5GB)', 33000, '2GB', '400kbps', '무제한 (영상/부가 110분)', '무제한', '유쓰 (만 34세 이하) 전용');
  Q('lgu', '데이터플랜5GB (유쓰+4GB)', 37000, '9GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '유쓰 (만 34세 이하) 전용');
  Q('lgu', '데이터플랜9GB (유쓰+6GB)', 47000, '15GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '유쓰 (만 34세 이하) 전용');
  Q('lgu', '데이터플랜14GB (유쓰+12GB)', 55000, '26GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '유쓰 (만 34세 이하) 전용');
  Q('lgu', '데이터플랜24GB (유쓰+12GB)', 59000, '36GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '유쓰 (만 34세 이하) 전용');
  Q('lgu', 'LTE 키즈 22', 22000, '700MB', '400kbps', '60분 + 지정 2회선 (망내) 무제한', '무제한', '만 12세 이하');
  Q('lgu', 'LTE 시니어 16.5', 16500, '300MB', '400kbps', '100분', '150건', '만 65세 이상');
  Q('lgu', 'LTE 현역병사 데이터 33', 33000, '월 2GB + 매일 2GB', '3Mbps', '무제한 (영상/부가 110분)', '무제한', '현역병사 전용');
  /* KT 대상별 · 기타 요금제 (KT닷컴 2026-11-27) · 맨 뒤에 붙여요 */
  function QS(seg, carrier, name, fee, data, speed, call, sms, extra) { Q(carrier, name, fee, data, speed, call, sms, extra); plans[plans.length - 1].seg = seg; }
  QS('young', 'kt', '베이직 110GB (Y덤)', 69000, '220GB', '5Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 110GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 90GB (Y덤)', 67000, '180GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 90GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 70GB (Y덤)', 65000, '140GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 70GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 50GB (Y덤)', 63000, '100GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 50GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 30GB (Y덤)', 61000, '60GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 30GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 21GB (Y덤)', 58000, '42GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 21GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 14GB (Y덤)', 55000, '28GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 14GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 10GB (Y덤)', 50000, '20GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 10GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 7GB (Y덤)', 45000, '14GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 7GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 4GB (Y덤)', 37000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 기본 4GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 1.4GB (Y덤)', 33000, '2.8GB', '400kbps', '무제한 (영상/부가 50분)', '무제한', '만 34세 이하 전용 · 기본 1.4GB에 Y덤 데이터 덤 포함');
  QS('young', 'kt', '베이직 100 (Y덤)', 100000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 공유데이터 140GB (덤 포함)');
  QS('young', 'kt', '베이직 80 (Y덤)', 80000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 34세 이하 전용 · 공유데이터 100GB (덤 포함)');
  QS('teen', 'kt', '베이직 110GB (스쿨덤)', 69000, '220GB', '5Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 110GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 90GB (스쿨덤)', 67000, '180GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 90GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 70GB (스쿨덤)', 65000, '140GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 70GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 50GB (스쿨덤)', 63000, '100GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 50GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 30GB (스쿨덤)', 61000, '60GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 30GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 21GB (스쿨덤)', 58000, '42GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 21GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 14GB (스쿨덤)', 55000, '28GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 14GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 10GB (스쿨덤)', 50000, '20GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 10GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 7GB (스쿨덤)', 45000, '14GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 7GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 4GB (스쿨덤)', 37000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 기본 4GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 1.4GB (스쿨덤)', 33000, '2.8GB', '400kbps', '무제한 (영상/부가 50분)', '무제한', '만 18세 이하 전용 · 기본 1.4GB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 600MB (스쿨덤)', 28900, '1GB', '400kbps', '180분', '180건', '만 18세 이하 전용 · 기본 600MB에 스쿨덤 데이터 덤 포함');
  QS('teen', 'kt', '베이직 100 (스쿨덤)', 100000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 공유데이터 140GB (덤 포함)');
  QS('teen', 'kt', '베이직 80 (스쿨덤)', 80000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 18세 이하 전용 · 공유데이터 100GB (덤 포함)');
  QS('senior', 'kt', '베이직 110GB (65+덤)', 69000, '165GB', '5Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 110GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 90GB (65+덤)', 67000, '135GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 90GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 70GB (65+덤)', 65000, '105GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 70GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 50GB (65+덤)', 63000, '75GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 50GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 30GB (65+덤)', 61000, '45GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 30GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 21GB (65+덤)', 58000, '32GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 21GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 14GB (65+덤)', 55000, '21GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 14GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 10GB (65+덤)', 50000, '15GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 10GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 7GB (65+덤)', 45000, '11GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 7GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 4GB (65+덤)', 37000, '6GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 기본 4GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 1.4GB (65+덤)', 33000, '2.1GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '만 65~74세 전용 · 기본 1.4GB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 600MB (65+덤)', 28900, '800MB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '만 65~74세 전용 · 기본 600MB에 65+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 100 (65+덤)', 100000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 공유데이터 105GB (덤 포함)');
  QS('senior', 'kt', '베이직 80 (65+덤)', 80000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 65~74세 전용 · 공유데이터 75GB (덤 포함)');
  QS('senior', 'kt', '베이직 110GB (75+덤)', 69000, '220GB', '5Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 110GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 90GB (75+덤)', 67000, '180GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 90GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 70GB (75+덤)', 65000, '140GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 70GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 50GB (75+덤)', 63000, '100GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 50GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 30GB (75+덤)', 61000, '60GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 30GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 21GB (75+덤)', 58000, '42GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 21GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 14GB (75+덤)', 55000, '28GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 14GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 10GB (75+덤)', 50000, '20GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 10GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 7GB (75+덤)', 45000, '14GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 7GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 4GB (75+덤)', 37000, '8GB', '400kbps', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 기본 4GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 1.4GB (75+덤)', 33000, '2.8GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '만 75세 이상 전용 · 기본 1.4GB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 600MB (75+덤)', 28900, '1GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', '만 75세 이상 전용 · 기본 600MB에 75+덤 데이터 덤 포함');
  QS('senior', 'kt', '베이직 100 (75+덤)', 100000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 공유데이터 140GB (덤 포함)');
  QS('senior', 'kt', '베이직 80 (75+덤)', 80000, '무제한', '', '무제한 (영상/부가 300분)', '무제한', '만 75세 이상 전용 · 공유데이터 100GB (덤 포함)');
  QS('kids', 'kt', '키즈38', 38000, '5GB', '1Mbps', '무제한 (영상/부가 300분)', '무제한', 'KT 안심박스 무료');
  QS('kids', 'kt', '키즈28', 28000, '3GB', '400kbps', '무제한 (영상/부가 100분)', '무제한', 'KT 안심박스 무료');
  QS('kids', 'kt', '키즈24', 24000, '1.5GB', '400kbps', '무제한 (영상/부가 50분)', '무제한', 'KT 안심박스 무료');
  QS('kids', 'kt', '키즈20', 20000, '800MB', '400kbps', '무제한 (영상/부가 50분)', '무제한', 'KT 안심박스 무료');
  QS('kids', 'kt', '키즈13', 13000, '0MB', '', '100분', '100건', 'KT 안심박스 무료 · 데이터 없음');
  QS('voice', 'kt', '음성 18.7', 18700, '0MB', '', '100분', '100건', '데이터 없는 안심차단형');
  QS('voice', 'kt', '음성 12.1', 12100, '0MB', '', '0분', '50건', '데이터 없는 안심차단형');
  QS('teen', 'kt', '음성 18.7 (스쿨덤)', 18700, '600MB', '', '100분', '100건', '만 18세 이하 · 스쿨덤 데이터 포함 (KT닷컴 확인)');
  QS('senior', 'kt', '음성 18.7 (65+덤)', 18700, '300MB', '', '130분', '150건', '만 65~74세 · 덤 포함 (KT닷컴 확인)');
  QS('senior', 'kt', '음성 18.7 (75+덤)', 18700, '300MB', '', '130분', '150건', '만 75세 이상 · 덤 포함 (KT닷컴 확인)');
  QS('foreign', 'kt', '웰컴 5', 59000, '5GB', '', '200분', '200건', '외국인 전용 · 001 국제전화 혜택');
  QS('foreign', 'kt', '웰컴 3', 49000, '3GB', '', '200분', '200건', '외국인 전용 · 001 국제전화 혜택');
  QS('foreign', 'kt', '웰컴 1', 39000, '1GB', '', '200분', '200건', '외국인 전용 · 001 국제전화 혜택');
  QS('device', 'kt', '스마트기기 30GB', 30000, '30GB', '', '-', '-', '패드 · 노트북 · 에그 전용');
  QS('device', 'kt', '스마트기기 20GB', 25000, '20GB', '', '-', '-', '패드 · 노트북 · 에그 전용');
  QS('device', 'kt', '스마트기기 15GB', 20000, '15GB', '', '-', '-', '패드 · 노트북 · 에그 전용');
  QS('device', 'kt', '스마트기기 10GB', 16500, '10GB', '', '-', '-', '패드 · 노트북 · 에그 전용');
  QS('device', 'kt', '데이터투게더 3GB', 19800, '3GB', '', '-', '-', '스마트폰 데이터 함께 쓰기 · 패드 · 워치');
  QS('device', 'kt', '데이터투게더 1GB', 11000, '1GB', '', '-', '-', '스마트폰 데이터 함께 쓰기 · 패드 · 워치');
  QS('device', 'kt', '데이터투게더 Watch', 11000, '워치 전용', '', '-', '-', '스마트워치 · 키즈워치');
  QS('device', 'kt', '데이터 쉐어링', 5000, '본회선 공유', '', '-', '-', '본회선 데이터 나눠 쓰기');
  QS('device', 'kt', '듀얼번호', 8800, '1GB', '', '본회선 제공량', '본회선 제공량', '듀얼심 기기 전용');
  /* SKT · LG U+ 공식 사이트에서 더 찾은 요금제 (2026-11-27) */
  QS('voice', 'skt', '표준요금제', 12100, '0MB', '', '사용한 만큼 (초당 과금)', '50건', '기본 음성 요금제');
  QS('welfare', 'skt', '손누리 3.0G', 34650, '3GB', '400kbps', '210분', '무제한', '장애인 전용');
  QS('welfare', 'skt', '소리누리 1.2G', 29700, '1.2GB', '400kbps', '영상통화 중심 (T world 확인)', '50건', '청각장애인 전용');
  QS('welfare', 'skt', '소리누리 2.4G', 34650, '2.4GB', '400kbps', '영상통화 중심 (T world 확인)', '50건', '청각장애인 전용');
  QS('adult', 'skt', 'Easy XL', 69000, '110GB', '5Mbps', '200분', '200건', '공유 30GB');
  QS('adult', 'skt', 'Easy L', 59000, '10GB', '3Mbps', '200분', '200건', '');
  QS('adult', 'skt', 'Easy M', 49000, '3GB', '3Mbps', '200분', '200건', '');
  QS('adult', 'skt', 'Easy S', 39000, '1GB', '1Mbps', '200분', '200건', '');
  QS('device', 'skt', 'LTE Watch (공유)', 12100, '250MB', '', '50분', '기본 제공', '스마트워치');
  QS('device', 'skt', 'LTE Watch (공유II)', 12100, '250MB', '', '50분', '기본 제공', '스마트워치');
  QS('device', 'skt', 'LTE Watch (단독)', 12100, '250MB', '', '50분', '기본 제공', '스마트워치');
  QS('device', 'skt', 'T Tab 9', 9900, '500MB', '', '-', '-', '태블릿');
  QS('device', 'skt', 'T Tab 18 (공유)', 19800, '1GB', '', '-', '-', '태블릿');
  QS('device', 'skt', 'T Tab 18', 19800, '1GB', '', '-', '-', '태블릿');
  QS('device', 'skt', '5G Tab 4GB (공유)', 26000, '4GB', '1Mbps', '-', '-', '태블릿');
  QS('device', 'skt', '5G Tab 4GB (단독)', 26000, '4GB', '1Mbps', '-', '-', '태블릿');
  QS('device', 'skt', '스마트폰 함께쓰기', 5000, '본회선 공유', '400kbps', '-', '-', '본회선 데이터 함께 쓰기');
  QS('device', 'skt', '태블릿 함께쓰기', 5000, '본회선 공유', '400kbps', '-', '-', '본회선 데이터 함께 쓰기');
  QS('device', 'skt', '마이투넘버', 8800, '250MB', '', '본회선 제공량', '기본 제공', '번호 하나 더');
  QS('voice', 'lgu', 'LTE 표준 요금제', 11990, '0MB', '', '초당 1.98원', '50건', '기본 음성 요금제');
  QS('foreign', 'lgu', '데이터플랜MAX (Global)', 85000, '무제한', '', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료 · 테더링/쉐어링 70GB');
  QS('foreign', 'lgu', '데이터플랜150GB (Global)', 75000, '150GB', '5Mbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료 · 테더링/쉐어링 60GB');
  QS('foreign', 'lgu', '데이터플랜80GB (Global)', 66000, '80GB', '1Mbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료 · 테더링/쉐어링 45GB');
  QS('foreign', 'lgu', '데이터플랜31GB (Global)', 61000, '31GB', '1Mbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료');
  QS('foreign', 'lgu', '데이터플랜14GB (Global)', 55000, '14GB', '1Mbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료');
  QS('foreign', 'lgu', '데이터플랜9GB (Global)', 47000, '9GB', '400kbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료');
  QS('foreign', 'lgu', '데이터플랜5GB (Global)', 37000, '5GB', '400kbps', '250분', '250건', '외국인 전용 · 국제전화 최대 90분 무료');
  QS('foreign', 'lgu', '데이터플랜150GB (Uth+60GB)', 75000, '210GB', '5Mbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('foreign', 'lgu', '데이터플랜80GB (Uth+30GB)', 66000, '110GB', '1Mbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('foreign', 'lgu', '데이터플랜31GB (Uth+10GB)', 61000, '41GB', '1Mbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('foreign', 'lgu', '데이터플랜14GB (Uth+12GB)', 55000, '26GB', '1Mbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('foreign', 'lgu', '데이터플랜9GB (Uth+6GB)', 47000, '15GB', '400kbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('foreign', 'lgu', '데이터플랜5GB (Uth+4GB)', 37000, '9GB', '400kbps', '250분', '250건', '만 19~34세 외국인 전용 · 국제전화 · 데이터 추가');
  QS('welfare', 'lgu', '데이터플랜150GB (복지)', 75000, '150GB', '5Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜125GB (복지)', 70000, '125GB', '5Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜95GB (복지)', 68000, '95GB', '3Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜80GB (복지)', 66000, '80GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜50GB (복지)', 63000, '50GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜31GB (복지)', 61000, '31GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜24GB (복지)', 59000, '24GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜14GB (복지)', 55000, '14GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜9GB (복지+1GB)', 47000, '10GB', '1Mbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('welfare', 'lgu', '데이터플랜5GB (복지+1GB)', 37000, '6GB', '400kbps', '무제한 (영상/부가 600분)', '무제한', '복지카드 소지 고객');
  QS('device', 'lgu', '5G 태블릿 4GB + 나눠쓰기', 22000, '4GB', '', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', '5G 태블릿 6GB + 나눠쓰기', 33000, '6GB', '1Mbps', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', 'LTE Wearable', 11000, '250MB', '', '50분', '250건', '태블릿 · 스마트워치');
  QS('device', 'lgu', 'LTE Wearable KIDS', 8800, '200MB', '', '50분', '기본 제공', '태블릿 · 스마트워치');
  QS('device', 'lgu', '태블릿/스마트기기 500MB + 나눠쓰기', 11000, '500MB', '', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', '태블릿/스마트기기 3GB + 나눠쓰기', 16500, '3GB', '', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', '태블릿/스마트기기 10GB', 16500, '10GB', '', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', '태블릿/스마트기기 20GB', 24750, '20GB', '', '-', '-', '태블릿 · 스마트워치');
  QS('device', 'lgu', '태블릿/스마트기기 걱정없는 25GB', 65890, '25GB + 매일 2GB', '3Mbps', '-', '-', '태블릿 · 스마트워치');
  /* 통화 · 문자 (화면 표시용) */
  plans.forEach(function (p) {
    if (p.call) return;
    if (/^라이트|^베스트|^베이직|^초이스|플러스플랜|데이터플랜/.test(p.name)) { p.call = '무제한 (영상/부가 300분)'; p.sms = '무제한'; }
    if (/ZEM플랜 퍼펙트/.test(p.name)) { p.call = '무제한 (영상/부가 300분)'; p.sms = '무제한'; }
    if (/ZEM플랜 베스트|T플랜 세이브/.test(p.name)) { p.call = '무제한 (영상/부가 100분)'; p.sms = '무제한'; }
    if (/ZEM플랜 스마트/.test(p.name)) { p.call = '망내 2회선 무제한 (외 60분)'; p.sms = '무제한'; }
  });

  /* ---------- 알뜰폰 모빙 (주식회사 유니컴즈 · SKT · KT · LG U+망) ----------
     출처: 모빙 공식 사이트 요금제 목록 (www.mobing.co.kr/product/plan, 2026-11-27 12:00 기준 178종)
     한 줄 = 망|요금제|정상가|지금 월요금|할인 끝난 뒤 월요금|할인 개월|평생(1200)|기본데이터|매일데이터|다 쓰면 속도|음성|부가통화|문자
     매일 업데이트는 이 MOBING_RAW 를 공식 사이트 값으로 통째로 바꾸고 mobingVer 를 1 올려요 */
  var MOBING_RAW = `
SKT|모빙 200분7GB|24200|10|17600|7|1200|7GB|||200분|0|200건|2
LGT|[L] 5G 300분15GB|49500|10|24200|6|1200|15GB|||300분|0|300건|2
SKT|[S] 데이터 10GB|46200|10|26400|7|1200|10GB|||기본제공|60|200건|2
SKT|[S] 데이터 5GB|37400|3900|3900||1200|5GB|||기본제공|60|200건|2
SKT|모빙 300분20GB|63800|9900|9900||1200|20GB|||300분|0|300건|2
LGT|실속 100분4.5GB|22000|10|14300|6|1200|4.5GB|||100분|0|100건|2
KT|5G 쏙쏙 300분15GB|42900|110|31900|5|1200|15GB|||300분|0|100건|2
SKT|[S] 데이터 100GB+|61600|18000|53900|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 200분5GB|27500|10|16500|24|1200|5GB|||200분|0|100건|2
SKT|모빙 300분15GB|50600|10|28600|7|1200|15GB|||300분|0|300건|2
LGT|[L] 5G 100분5GB|23100|100|3800|24|1200|5GB|||100분|0|100건|2
LGT|실속 100분10GB+|32000|10|22000|6|1200|10GB||1Mbps|100분|0|100건|2
SKT|[S] 100분1GB|11000|2800|2800||1200|1GB|||100분|0|100건|2
LGT|[L] 5G 데이터 5GB+|44000|10|20000|6|1200|5GB||1Mbps|기본제공|0|100건|2
LGT|[L] 데이터 15GB+_2y_plus|33000|13500|33000|24||15GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 밀리의 서재 100GB+|61600|17930|50600|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 11GB+|49500|13000|46200|7|1200|11GB|2GB|3Mbps|기본제공|300|기본제공|2
SKT|[S] 500분10GB|50600|10|28600|7|1200|10GB|||500분|0|500건|2
LGT|5G 실속 200분3GB|18700|2900|2900||1200|3GB|||200분|0|200건|2
KT|[K] 500분5GB|40700|110|29700|7|1200|5GB|||500분|0|500건|2
LGT|실속 200분6GB+|29000|10|16000|6|1200|6GB||1Mbps|200분|0|100건|2
LGT|[L] 5G 데이터 4.5GB+|41800|10|18000|6|1200|4.5GB||1Mbps|기본제공|0|100건|2
KT|쏙쏙 300분7GB|29700|110|9900|5|1200|7GB|||300분|0|100건|2
LGT|[L] 5G 300분10GB|42900|6900|6900||1200|10GB|||300분|0|100건|2
SKT|[S] 100분15GB+|36300|6000|36300|7||15GB||3Mbps|100분|0|100건|2
SKT|모빙 500분 7GB|30800|4900|4900||1200|7GB|||500분|0|500건|2
LGT|실속 300분7GB|29700|4400|4400||1200|7GB|||300분|0|300건|2
KT|쏙쏙 250분(5GB)|25000|4100|4100||1200|5GB|||250분|0|250건|2
SKT|[S] 200분3GB|23100|3500|3500||1200|3GB|||200분|0|200건|2
SKT|[S] 300분1GB|20900|3000|3000||1200|1GB|||300분|0|300건|2
LGT|[L] 5G 데이터 125GB+|64900|17000|53900|7|1200|125GB||5Mbps|기본제공|300|기본제공|2
LGT|실속 500분10GB|37400|10|22000|6|1200|10GB|||500분|0|100건|2
LGT|실속 100분3GB|15000|2800|2800||1200|3GB|||100분|0|100건|2
SKT|[S] 300분15GB+|44000|9000|40700|7|1200|15GB||3Mbps|300분|0|300건|2
LGT|[L] 5G 데이터 150GB+_2y_plus|69300|28000|60500|24|1200|150GB||5Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 데이터 1GB+|31900|6600|6600||1200|1GB||1Mbps|기본제공|0|100건|2
SKT|[S] 5G 모빙 300분20GB|58300|15000|15000||1200|20GB|||300분|0|100건|2
SKT|5G U모빙 200GB+|70000|47700|60100|24|1200|200GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 7GB|40700|6000|6000||1200|7GB|||기본제공|60|200건|2
LGT|[L] 5G 데이터 125GB+_2y_plus|64900|27500|53900|24|1200|125GB||5Mbps|기본제공|300|기본제공|2
LGT|실속 250분10GB|34100|6600|6600||1200|10GB|||250분|0|100건|2
KT|쏙쏙 시니어 4GB+|13200|9900|11000|24|1200|4GB||1Mbps|기본제공|30|기본제공|2
LGT|[L] 데이터 15GB+|33000|12000|33000|7||15GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] 5G 데이터 20GB|73700|17000|17000||1200|20GB|||기본제공|0|100건|2
LGT|[L] 100분1GB+|15400|4400|4400||1200|1GB||1Mbps|100분|0|100건|2
KT|[K] 데이터 15GB+|33000|15400|33000|24||15GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 밀리의 서재 7GB+|26400|8800|26400|7||7GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 100분15GB+_2y_plus|39000|19000|39000|24||15GB||3Mbps|100분|0|100건|2
SKT|[S] 데이터 7GB+|26400|3000|26400|7||7GB||1Mbps|기본제공|300|기본제공|2
KT|쏙쏙 300분5GB|25300|4400|4400||1200|5GB|||300분|0|100건|2
LGT|[L] 데이터 10GB+|30800|9900|30800|7||10GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] 5G 모빙 500분15GB|57200|12000|12000||1200|15GB|||500분|0|100건|2
SKT|[S] 5G 데이터 110GB+|61600|42400|53900|24|1200|110GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 데이터 일5GB+|61600|19800|51700|7|1200|0GB|5GB|5Mbps|기본제공|300|기본제공|2
KT|[K] 웨이브베이직 100GB+|61600|20900|56100|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 5G 데이터 200GB+|70400|40700|70400|12||200GB||10Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 300분15GB+|52800|3300|33000|6|1200|15GB||1Mbps|300분|0|300건|2
LGT|[L] 200분2GB|19800|2800|2800||1200|2GB|||200분|0|200건|2
KT|[K] 250분2.5GB|24200|110|13200|5|1200|2.5GB|||250분|0|250건|2
LGT|[L] 데이터 100GB+|66000|16000|53900|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 3GB|31900|3800|3800||1200|3GB|||기본제공|60|100건|2
SKT|[S] 200분10GB|37400|1990|21000|12|1200|10GB|||200분|0|200건|2
SKT|모빙 데이터 1.5GB|23000|15000|15000||1200|1.5GB||400Kbps|기본제공|100|기본제공|2
KT|[K] CU편의점 15GB+|36300|13200|36300|7||15GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 데이터11GB+_2y_plus|46000|24500|46000|24||11GB|2GB|3Mbps|기본제공|300|기본제공|2
LGT|[L] 400분4GB|34100|3500|3500||1200|4GB|||400분|0|100건|2
LGT|[L] 5G 300분5GB|33000|2200|22000|24|1200|5GB|||300분|0|100건|2
KT|5G 쏙쏙 500분15GB|45100|6600|34100|7|1200|15GB|||500분|0|500건|2
LGT|[L] 데이터 7GB+|26400|7700|26400|7||7GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] 300분5GB|33000|990|20000|12|1200|5GB|||300분|0|300건|2
SKT|[S] 5G 모빙 300분15GB|49500|11000|11000||1200|15GB|||300분|0|100건|2
SKT|[S] 5G 데이터 15GB|64900|13000|13000||1200|15GB|||기본제공|0|100건|2
SKT|[S] 데이터 10GB+|41800|5000|33000|7|1200|10GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 5G 지니뮤직 110GB+|66000|37400|66000|12||110GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 5G 300분6GB|35200|5000|5000||1200|6GB|||300분|0|300건|2
KT|쏙쏙 500분10GB|38500|110|27500|5|1200|10GB|||500분|0|500건|2
KT|쏙쏙 200분10GB|31900|110|20900|5|1200|10GB|||200분|0|200건|2
SKT|[S] 컬쳐랜드 10GB+|47300|7700|47300|7||10GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 데이터 매일5GB+_24개월|66000|28000|53900|24|1200|0GB|5GB|5Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 100분10GB|33000|10|22000|6|1200|10GB|||100분|0|100건|2
LGT|[L] 5G 데이터 95GB+|62700|15000|51700|7|1200|95GB||3Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 1GB|25300|3300|13000|24|1200|1GB|||기본제공|60|100건|2
KT|[K] 지니뮤직 7GB+|28600|8800|28600|7||7GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] 컬쳐랜드 11GB+|55000|15000|55000|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
SKT|[S] CU편의점 100GB+|67100|21000|67100|7||100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 11GB+_Y|49500|25900|49500|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 데이터 180GB+_2y_plus|70000|29000|61200|24|1200|180GB||10Mbps|기본제공|300|기본제공|2
LGT|[L] 300분9GB|40700|6300|6300||1200|9GB|||300분|0|100건|2
LGT|실속 200분5GB|24000|3800|3800||1200|5GB|||200분|0|100건|2
LGT|[L] 5G 데이터 3GB+|38500|7700|7700||1200|3GB||1Mbps|기본제공|0|100건|2
LGT|[L] 라운지프리 100GB+|66000|35000|54000|24|1200|100GB||5Mbps|기본제공|300|기본제공|2
LGT|5G 홈결합 150GB+|66000|38000|60500|12|1200|150GB||5Mbps|기본제공|300|기본제공|2
KT|5G 쏙쏙 300분20GB|52800|8800|41800|7|1200|20GB|||300분|0|100건|2
KT|쏙쏙 매일30분5GB|36300|5500|5500||1200|5GB|||900분|0|100건|2
KT|쏙쏙 매일30분3GB|31900|5500|5500||1200|3GB|||900분|0|100건|2
KT|[K] 5G 200분3GB|23100|4400|4400||1200|3GB|||200분|0|200건|2
LGT|[L] 5G 데이터 180GB+|70000|19000|63400|7|1200|180GB||10Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 데이터 150GB+|74800|18000|63800|7|1200|150GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 모아진 11GB+|57200|15950|52800|7|1200|11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|5G 200GB+ 지니뮤직|73700|44000|73700|12||200GB||10Mbps|기본제공|300|기본제공|2
KT|[K] 페이포인트 100GB+|61600|31460|57200|24|1200|100GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 5G 데이터 110GB+|66000|34100|66000|12||110GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 300분15GB+|44000|22000|44000|24||15GB||3Mbps|300분|0|300건|2
KT|[K] 지니뮤직 11GB+|53900|19800|53900|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|쏙쏙 청소년 300분 1GB+|35200|18700|18700||1200|1GB||1Mbps|300분|0|300건|2
KT|[K] 페이포인트 7GB+|53900|8800|40700|7|1200|7GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 밀리의서재 10GB+|28600|11000|28600|7||10GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 데이터 10GB+|30800|13200|30800|24||10GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 밀리의서재 15GB+|31900|13200|31900|7||15GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 요기요 11GB+|52800|28600|52800|24||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|[K] 웨이브베이직 11GB+|53900|19800|53900|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|모두다 막힘없이 11GB+ 왓챠|49500|25080|49500|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|[K] CU편의점 300분15GB+|45100|17600|45100|7||15GB||3Mbps|300분|0|300건|2
KT|[K] 페이포인트 100분15GB+|41800|17710|41800|7||15GB||3Mbps|100분|0|100건|2
KT|[K] 5G 데이터 90GB+|60500|34100|60500|12||90GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 5G 밀리의서재 200GB+|70400|40700|70400|12||200GB||10Mbps|기본제공|300|기본제공|2
KT|[K] 데이터 100GB+|61600|19800|50600|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 페이포인트 11GB+|52800|28490|52800|24||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|모두다 막힘없이 일5GB+ 왓챠|68200|27500|58300|7|1200|0GB|5GB|5Mbps|기본제공|300|기본제공|2
KT|[K] 후후 안심 11GB+|49500|17270|48400|7|1200|11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|[K] CU편의점 10GB+|29700|11000|29700|7||10GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 다이소 15GB+|34100|13200|34100|7||15GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 다이소 7GB+|27500|9900|27500|7||7GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 다이소 10GB+|30800|11000|30800|7||10GB||1Mbps|기본제공|300|기본제공|2
KT|[K] 다이소 100분15GB+|41800|17710|41800|7||15GB||3Mbps|100분|0|100건|2
KT|[K] 다이소 11GB+|52800|19800|52800|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
KT|[K] 다이소 100GB+|60500|31460|60500|24||100GB||5Mbps|기본제공|300|기본제공|2
KT|[K] 모아진 100분15GB+|46200|14960|37400|7|1200|15GB||3Mbps|100분|0|100건|2
KT|[K] 모아진 100GB+|64900|19800|57200|7|1200|100GB||5Mbps|기본제공|300|기본제공|2
SKT|5G 모빙 데이터 24GB+|55000|36600|49500|24|1200|24GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] 5G 모빙 500분20GB|66000|16000|16000||1200|20GB|||500분|0|100건|2
LGT|실속 300분15GB+|42200|15000|40000|7|1200|15GB||3Mbps|300분|0|300건|2
LGT|[L] 100분15GB+|36300|13000|36300|7||15GB||3Mbps|100분|0|100건|2
LGT|실속 100분5GB+|22000|5000|14000|24|1200|5GB||1Mbps|100분|0|100건|2
LGT|[L] 데이터 11GB+|49500|14000|48400|7|1200|11GB|2GB|3Mbps|기본제공|300|기본제공|2
LGT|실속 데이터 매일5GB+|66000|16000|51700|7|1200|0GB|5GB|5Mbps|기본제공|300|기본제공|2
KT|[K] 100분3GB|17600|110|16500|5|1200|3GB|||100분|0|100건|2
KT|[K] 5G 300분6GB|35200|5500|5500||1200|6GB|||300분|0|300건|2
KT|쏙쏙 100분(6GB)|24000|6400|6400||1200|6GB|||100분|0|100건|2
KT|쏙쏙 시니어 8GB+|25300|16500|22000|24|1200|8GB||1Mbps|기본제공|30|기본제공|2
KT|쏙쏙 100분(10GB)|30000|8000|8000||1200|10GB|||100분|0|100건|2
KT|5G 쏙쏙 500분20GB|56100|9900|45100|7|1200|20GB|||500분|0|500건|2
KT|[K] 300분3GB|27500|5500|5500||1200|3GB|||300분|0|300건|2
KT|[K] 5G 200분15GB|45100|5610|34100|7|1200|15GB|||200분|0|100건|2
KT|[K] 5G 200분20GB|52800|8800|41800|7|1200|20GB|||200분|0|100건|2
LGT|홈결합 스페셜A|46000|24900|46000|12||11GB|2GB|3Mbps|기본제공|300|기본제공|2
LGT|5G 홈결합 12GB+|52000|27000|46500|12|1200|12GB||1Mbps|기본제공|300|기본제공|2
LGT|홈결합 100분15GB+|39000|22000|39000|12||15GB||3Mbps|100분|0|100건|2
LGT|[L] 라운지프리 7GB+|42000|17000|28000|24|1200|7GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 라운지프리 100분15GB+|39000|24000|39000|24||15GB||3Mbps|100분|0|100건|2
LGT|[L] 라운지프리 300분15GB+|42200|26000|41000|24|1200|15GB||3Mbps|300분|0|300건|2
LGT|[L] 라운지프리 11GB+|46000|31000|46000|24||11GB|2GB|3Mbps|기본제공|300|기본제공|2
LGT|[L] 5G 데이터 95GB+_2y_plus|63000|26900|55300|24|1200|95GB||3Mbps|기본제공|300|기본제공|2
SKT|[S] 데이터 100GB+_Y|61600|29600|61600|7||100GB||5Mbps|기본제공|300|기본제공|2
LGT|[L] 데이터7GB+_2y_plus|42000|12000|42000|24||7GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 데이터 10GB+_2y_plus|30800|13000|30800|24||10GB||1Mbps|기본제공|300|기본제공|2
LGT|[L] 데이터 100GB+_24개월|66000|28000|53900|24|1200|100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 컬쳐랜드 7GB+|31900|5500|31900|7||7GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] CU편의점 7GB+|31900|5500|31900|7||7GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] CU편의점 10GB+|47300|7700|47300|7||10GB||1Mbps|기본제공|300|기본제공|2
SKT|[S] CU편의점 100분15GB+|41800|9900|41800|7||15GB||3Mbps|100분|0|100건|2
SKT|[S] CU편의점 300분15GB+|47300|13200|47300|7||15GB||3Mbps|300분|0|300건|2
SKT|[S] CU편의점 11GB+|55000|15000|55000|7||11GB|2GB|3Mbps|기본제공|300|기본제공|2
SKT|[S] 컬쳐랜드 100GB+|67100|21000|67100|7||100GB||5Mbps|기본제공|300|기본제공|2
SKT|[S] 컬쳐랜드 100분15GB+|41800|9900|41800|7||15GB||3Mbps|100분|0|100건|2
SKT|모빙 복지 250분3GB|9900|9900|9900|||3GB|||250분|0|250건|2
SKT|복지 우리끼리|25025|25025|25025|||550MB|||80분|0|기본제공|2
SKT|청소년알뜰LTE 34|37400|37400|37400|||1GB|||0분|0|기본제공|2
SKT|모빙 복지 100분1GB|3300|3300|3300|||1GB|||100분|0|100건|2
SKT|청소년알뜰LTE 24|26400|26400|26400|||650MB|||0분|0|기본제공|2
SKT|알뜰살뜰|3190|3190|3190|||0GB|||0분|0|0건|2
SKT|주니어알뜰 표준|11000|11000|11000|||0MB|||0분|0|50건|2
KT|쏙쏙 복지 100분1GB|3300|3300|3300|||1GB|||100분|0|100건|2
SKT|[S] 5G 알뜰표준|3300|3300|3300|||0GB|||0분|0|0건|2
KT|쏙쏙 복지 250분3GB|9900|9900|9900|||3GB|||250분|0|250건|2
SKT|복지 우리끼리 LTE|25025|25025|25025|||550MB|||80분|0|기본제공|2
SKT|청소년알뜰LTE 42|46200|46200|46200|||2GB|||0분|0|기본제공|2
KT|쏙쏙 청소년 모두다 막힘없이1GB+|40150|40150|40150|||1GB||1Mbps|기본제공|300|기본제공|2
`;
  var MOBING_NET = { SKT: 'mobing-s', KT: 'mobing-k', LGT: 'mobing-l' };
  MOBING_RAW.trim().split('\n').forEach(function (line) {
    var f = line.split('|'); if (f.length < 13 || !MOBING_NET[f[0]]) return;
    var name = f[1], orig = +f[2], now = +f[3], after = +f[4], mo = +f[5] || 0, life = f[6] === '1200';
    var dm = f[7], dd = f[8], qos = f[9], voice = f[10], extraCall = +f[11] || 0, sms = f[12];
    var data = (dm && !/^0(GB|MB)$/.test(dm) ? '월 ' + dm : '') + (dd ? (dm && !/^0(GB|MB)$/.test(dm) ? ' + ' : '') + '매일 ' + dd : '') || '없음';
    var price = mo ? '처음 ' + mo + '개월 월 ' + num0(now) + '원 → ' + (mo + 1) + '개월차부터 ' + num0(after) + '원' : life && now < orig ? '평생 월 ' + num0(now) + '원 (정상가 ' + num0(orig) + '원)' : '월 ' + num0(now) + '원';
    var desc = ['음성 ' + voice + (extraCall ? ' (영상/부가 ' + extraCall + '분)' : '') + ' · 문자 ' + sms, '데이터 ' + data + (qos ? ' · 다 쓰면 ' + qos + ' 속도로 계속' : ''), price, '약정 없음 · 유심/eSIM'];
    plans.push({ id: 'mb-' + f[0] + '-' + name.replace(/\s+/g, ''), carrier: MOBING_NET[f[0]], name: name, fee: now, feeAfter: after, feeOrig: orig, promoMonths: mo, data: data + (qos ? ' + ' + qos : ''), call: voice, sms: sms, tier: tierOf(now), desc: desc.join('\n') });
  });
  function num0(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  window.DEFAULT_DATA = {
    version: 2,
    /* 매일 낮 12시 업데이트 내용 · 메인 화면 아래에 보여요. 새 날짜를 맨 앞에 넣고 최근 7일만 남겨요.
       changed: 바뀐 것 · same: 확인했는데 그대로 · todo: 확인 못 한 것 */
    updateLog: [
      { date: '2026-12-12', time: '11:00',
        popup: [],
        changed: [],
        same: [],
        todo: ['오늘 11시: 3사 공식몰 · 몽키를 확인하지 못했어요 (확인용 컴퓨터 연결이 끊겨 있었음). 공시 값은 12-11 밤 10시에 확인한 그대로예요 (KT는 일부만 확인됨). 상담 전에 통신사 공시를 한 번 더 봐 주세요', '몽키 캡처: 오늘 받은 자료 없음']
      },
      { date: '2026-12-11', time: '22:00',
        popup: [],
        changed: [],
        same: ['LG U+ 요금제 114종 (21시 55분): 공시 모두 같음 (플립8 · 폴드8 울트라 700,000원 그대로), 새 휴대폰 없음', 'SK 요금제 16종 5G · 4G 32목록 2,737줄 (21시 57분): 우리 값 929칸 모두 같음, 새 휴대폰 없음', 'KT 초이스 130 · 더블 · 110 · 90 4종 (21시 58분~22시): 75건 끝까지, 공시 · 출고가 모두 같음'],
        todo: ['낮 12시에는 확인용 컴퓨터가 꺼져 있어 밤 10시에 확인했어요', '몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'KT 나머지 15종 (베이직 · 음성): 22시 베이직 80 5쪽에서 KT가 조회를 막아 (A0029) 확인 못 함. 값은 그대로예요', 'SK 목록에 아이폰 18 Pro Max 2T · 아이폰 17e 512G가 오늘 없어요. 값은 그대로 두었어요', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-11', time: '11:00',
        popup: [],
        changed: [],
        same: [],
        todo: ['오늘 11시: 3사 공식몰 · 몽키를 확인하지 못했어요 (확인용 컴퓨터 연결이 끊겨 있었음). 공시 값은 12-09 오전에 확인한 그대로예요. 상담 전에 통신사 공시를 한 번 더 봐 주세요', '몽키 캡처: 오늘 받은 자료 없음']
      },
      { date: '2026-12-10', time: '11:00',
        popup: [],
        changed: [],
        same: [],
        todo: ['오늘 11시: 3사 공식몰 · 몽키를 확인하지 못했어요 (확인용 컴퓨터 연결이 끊겨 있었음). 공시 값은 12-09 오전에 확인한 그대로예요. 상담 전에 통신사 공시를 한 번 더 봐 주세요', '몽키 캡처: 오늘 받은 자료 없음']
      },
      { date: '2026-12-09', time: '12:15',
        popup: [],
        changed: [],
        same: ['LG U+ 요금제 114종 (12시 7분): 오전 11시에 바뀐 플립8 · 폴드8 울트라 700,000원 (플러스플랜 95~130 · 데이터플랜 MAX 36종) 다시 확인, 나머지 공시 같음, 새 휴대폰 없음', 'SK 요금제 16종 5G · 4G 32목록 1,521줄 (12시 8분): 우리 값 945칸 모두 같음'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'KT 요금제 19종: 12시 9분 KT가 첫 요금제(초이스 130) 5쪽에서 조회를 막아 (A0029) 다시 확인 못 함. 오전 11시 초이스 90 확인 값과 12-08 값 그대로', 'SK 목록에 아이폰 17e 512G가 오늘 없어요. 값은 그대로 두었어요', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-09', time: '11:00',
        popup: [
          ['LG U+', '갤럭시 Z 플립8 256G (SM-F776N256)', '지원금 변경 50만 → 70만 (LG 공식몰 12/9 공시)', 1683000, '플러스플랜 95 · 105 · 115 · 130, 데이터플랜 MAX · 기기변경', '700,000원'],
          ['LG U+', '갤럭시 Z 플립8 512G (SM-F776N512)', '지원금 변경 50만 → 70만 (LG 공식몰 12/9 공시)', 1936000, '플러스플랜 95 · 105 · 115 · 130, 데이터플랜 MAX · 기기변경', '700,000원'],
          ['LG U+', '갤럭시 Z 폴드8 울트라 256G (SM-F976N256)', '지원금 변경 50만 → 70만 (LG 공식몰 12/9 공시)', 2577300, '플러스플랜 95 · 105 · 115 · 130, 데이터플랜 MAX · 기기변경', '700,000원'],
          ['LG U+', '갤럭시 Z 폴드8 울트라 512G (SM-F976N512)', '지원금 변경 50만 → 70만 (LG 공식몰 12/9 공시)', 2830300, '플러스플랜 95 · 105 · 115 · 130, 데이터플랜 MAX · 기기변경', '700,000원'],
          ['LG U+', '갤럭시 Z 폴드8 울트라 1TB (SM-F976N1TB)', '지원금 변경 50만 → 70만 (LG 공식몰 12/9 공시)', 3451800, '플러스플랜 95 · 105 · 115 · 130, 데이터플랜 MAX · 기기변경', '700,000원']
        ],
        changed: ['LG U+ 갤럭시 Z 플립8 256G · 512G, Z 폴드8 울트라 256G · 512G · 1TB: 플러스플랜 95 · 105 · 115 · 130 · 데이터플랜 MAX 공통지원금 500,000 → 700,000원 (공시일 12-09, 10시 50분경 LG 공식몰)'],
        same: ['LG U+ 나머지 요금제 109종 · 다른 휴대폰: 공시 같음', 'SK 5G 179줄 · 4G 10줄: 값 모두 같음 (아이폰 17e 이름 표기만 바뀜)', 'KT 75건 7쪽 끝까지: 모두 같음'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음', 'SK 아이폰 17e 출고가 256G 1,155,000 · 512G 1,452,000 (우리 990,000 · 1,287,000) 차이는 그대로예요 [확인 필요]', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-08', time: '13:25',
        popup: [],
        changed: [],
        same: ['LG U+ 요금제 114종: 휴대폰 공시 모두 같음, 새 휴대폰 없음 (13시 8분)', 'SK 요금제 16종 5G · 4G 32목록 1,473줄: 우리 값 913칸 모두 같음, 갤럭시 S26 NEW 256G 값도 같음 (13시 10분)', 'KT 요금제 19종 모두 (75건 7쪽씩): 공시 · 출고가 모두 같음, 새 단말기 없음 (13시 11분~21분)'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'SK 목록에서 아이폰 17e 256G · 512G가 오늘 빠졌어요. SK 값은 그대로 두었어요', 'SK 15시 44분 다시 보니 아이폰 17e가 새 상품으로 다시 올라왔어요: 256G 출고가 1,155,000 · 512G 1,452,000 (우리 990,000 · 1,287,000), 공통지원금 128,000원은 같아요. 출고가는 아직 안 바꿨어요 [확인 필요]', '12-06 낮 · 12-07은 확인하지 못했어요 (컴퓨터 연결 끊김)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-08', time: '11:00',
        popup: [],
        changed: [],
        same: [],
        todo: ['오늘 11시: 3사 공식몰 · 몽키를 확인하지 못했어요 (확인용 컴퓨터 연결이 끊겨 있었음). 공시 값은 12-06 오전에 확인한 그대로예요. 상담 전에 통신사 공시를 한 번 더 봐 주세요', '12-07에도 확인하지 못했어요', '몽키 캡처: 오늘 받은 자료 없음']
      },
      { date: '2026-12-06', time: '11:00',
        popup: [],
        changed: [],
        same: ['3사 단말기 목록을 끝까지 봤어요 (10시 42분~46분): SK 5G 10쪽 187줄 · 4G 10줄, KT 초이스 90 75건 7쪽, LG 플러스플랜 95 휴대폰 85줄. 어제와 새로 생기거나 빠지거나 바뀐 줄 없음, 오늘 공시일 줄 없음'],
        todo: ['몽키 캡처: 오늘 받은 자료 없음 (확인 못 함)', '요금제별 공시(모든 요금제)는 오늘 다시 받지 못했어요. 어제 값 그대로예요', 'LG 갤럭시 S26 (NEW)는 온라인 주문 안 되는 줄(-NP, 750,000원)만 있어요', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-05', time: '12:15',
        popup: [],
        changed: [],
        same: ['LG U+ 요금제 114종: 휴대폰 공시 어제와 같음 (12시 8분)', 'SK 요금제 16종 5G · 4G 32목록 1,553줄: 공통지원금 어제와 같음, 갤럭시 S26 NEW 256G 값도 어제와 같음 (12시 10분)'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'KT 요금제 19종: 12시 11분 KT가 첫 요금제(초이스 130) 4쪽에서 조회를 막아 (A0029) 다시 확인 못 함. 오전 11시 초이스 90 확인 값과 기존 값 그대로', 'SK 목록에 리퍼 아이폰 3종(RE iPhone 15 128G · 15 Plus 256G · 15 Pro 512G)이 보여요. 우리 상담 목록 밖이라 넣지 않았어요', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-05', time: '11:00',
        popup: [],
        changed: [],
        same: ['3사 단말기 목록을 끝까지 봤어요 (10시 42분~47분): SK 5G 10쪽 187줄 · 4G 10줄, KT 초이스 90 75건 7쪽, LG 플러스플랜 95 휴대폰 85줄. 오늘(12-05) 새로 바뀐 공시 없음', '대표 요금제 공통지원금이 우리 값과 모두 같음 (KT 57칸 · LG 48칸 · SK 59칸)'],
        todo: ['몽키 캡처: 오늘 받은 자료 없음 (확인 못 함)', '요금제별 공시(모든 요금제)는 오늘 다시 받지 못했어요. 어제 값 그대로예요', 'LG 갤럭시 S26 (NEW)는 온라인 주문 안 되는 줄(-NP, 750,000원)만 있어요. 우리 LG 칸은 몽키 값(플러스플랜 115 750,000원) 말고 비어 있어요', 'SK 목록에서 갤럭시 S26 256G · 512G, LG 목록에서 아이폰 17 Pro 256GB가 빠져 있어요. 값은 그대로 두었어요', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-04', time: '12:30',
        popup: [
          ['SKT', '갤럭시 S26 256G (NEW) (SM-S942_256G_NEW)', 'SK 공식몰에 공시 새로 올라옴 (몽키 값 750,000원과 같음)', 1403600, '베스트 109 · 기기변경', '750,000원']
        ],
        changed: ['SK 공식몰(T다이렉트샵)에 갤럭시 S26 NEW 256G가 새로 올라왔어요 (2026-12-04 12시 9분, 출고가 1,403,600원, SK 공시일 11월 10일). 16개 요금제 공시를 모두 넣었어요: 베스트 Max · Pro · 109 750,000 / 베스트 99 740,000 / 베스트 89 730,000 / 라이트 79 703,000 / 69 · 59 75GB업 · 59 50GB업 670,000 / 59 30GB업 660,000 / 59 13GB업 655,000 / 59 645,000 / 55 620,000 / 49 583,000 / 45 560,000 / 39 515,000원. 몽키 캡처(11-29) 베스트 109 750,000원과 같아요'],
        same: ['LG U+ 요금제 114종: 값 바뀐 것 없음 (12시 7분)', 'SK 요금제 16종 5G 91~92건 · 4G 6건: 나머지 공통지원금 어제와 같음 (12시 9분)', 'KT 요금제 4종 (초이스 130 · 더블 · 110 · 90): 75개 단말기 값 · 출고가 어제와 같음, 새 단말기 없음 (12시 10분~11분)'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'KT 요금제 15종 (베이직 80 ~ 600MB · 음성 2종): 12시 11분 KT가 조회를 막아 (A0029) 오늘 다시 확인 못 함 (어제 값 유지)', 'SK 목록에서 기존 갤럭시 S26 256G · 512G (출고가 1,254,000 · 1,507,000)가 오늘 빠졌어요. SK 공시는 어제 값 그대로 두었어요', 'LG 목록에서 아이폰 17 Pro 256GB가 오늘 빠졌어요. LG 공시는 어제 값 그대로 두었어요', '갤럭시 S26 256G (NEW): KT · LG 공식몰에는 아직 없음 (몽키 값만 있음). S26 512G (NEW) · S26+ (NEW) · S26 울트라 (NEW): 3사 공식몰에 아직 없음 (확인 못 함)', 'SK에 리퍼 아이폰 15 Pro 512G (1,144,000원)가 새로 보여요. 우리 상담 목록 밖이라 넣지 않았어요', 'KT Y덤 · 스쿨덤 · 65+덤 · 75+덤 요금제는 공식몰 조회에 따로 없어 확인 못 함', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-04', time: '11:30',
        popup: [],
        changed: [],
        same: ['SK · KT · LG 3사 공식몰을 공시일 최신순으로 봤어요 (2026-12-04 11시 7분). 어제 12시 이후 우리 상담 목록 단말기의 공시는 바뀐 게 없어요', 'KT 갤럭시 S25 시리즈 7종 600,000원 (초이스 90): 어제 넣은 값과 같음'],
        todo: ['몽키 캡처: 오늘 받은 자료 없음 (확인 못 함)', 'LG U+ 키즈폰 2종 (무너에디션2 SM-A175N-M2 274,000원 · 무너에디션 SM-A165N-UM 269,000원, 플러스플랜95, 12-04 공시)은 우리 상담 목록에 없는 단말기라 넣지 않았어요', 'LG LTE폰 목록 · SK 4G (온라인 주문 안 되는 상품)은 오늘 확인 못 함', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-03', time: '12:30',
        popup: [
          ['LG U+', '갤럭시 S26 256G (NEW) (SM-S942_256G_NEW)', '공시 등록 (몽키컨설팅 캡처 12/3 18시)', 1403600, '플러스플랜115 · 기기변경', '750,000원'],
          ['KT', '갤럭시 S25 울트라 1TB (SM-S938NK1T)', '지원금 변경 50만 → 60만 (KT 공식몰)', 2127400, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25 울트라 512GB (SM-S938NK512)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1841400, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25 울트라 256GB (SM-S938NK)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1698400, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25+ 512GB (SM-S936NK512)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1496000, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25+ 256GB (SM-S936NK)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1353000, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25 512GB (SM-S931NK512)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1298000, '초이스 90 · 기기변경', '600,000원'],
          ['KT', '갤럭시 S25 256GB (SM-S931NK)', '지원금 변경 50만 → 60만 (KT 공식몰)', 1155000, '초이스 90 · 기기변경', '600,000원']
        ],
        changed: ['LG U+ 갤럭시 S26 256G (NEW): 플러스플랜115 · 기기변경 공시 750,000원 등록 (몽키컨설팅 캡처, 사장님 2026-12-03 18시 9분, 화면 26/12/01 기준, 출고가 1,403,600). 다른 요금제 · 가입유형은 확인 못 함', 'KT 갤럭시 S25 · S25+ · S25 울트라 7종 공시가 바뀌었어요 (KT 다이렉트샵, 2026-12-03 12시 9분~17분, 요금제 19종 모두 75건씩 받음). 초이스 130 · 더블 · 110 · 90: 500,000 → 600,000원, 베이직 80: 450,000 → 530,000원, 베이직 110GB 377,000 → 445,000, 90GB 364,000 → 425,000, 70GB 355,000 → 411,000, 50GB 346,000 → 398,000, 30GB 332,000 → 377,000, 21GB 319,000 → 357,000, 14GB 300,000 → 330,000, 10GB 273,000 → 290,000, 7GB 255,000 → 263,000원', '같은 KT 7종의 작은 요금제는 내려갔어요: 베이직 4GB 210,000 → 196,000, 1.4GB 183,000 → 156,000, 600MB 160,000 → 122,000원. 음성 18.7 · 12.1은 55,000원 그대로'],
        same: ['LG U+ 요금제 114종 · 단말기 출고가: 어제와 같음 (12시 7분, 새 휴대폰 없음)', 'SK 요금제 16종 5G 91~92건 · 4G 6건: 공통지원금 어제와 같음 (12시 8분). 아이폰 18 Pro Max 2TB가 SK 목록에 다시 보임 (값 그대로)', 'KT 75개 단말기 출고가 · 나머지 68개 단말기 공시: 어제와 같음 (새 단말기 없음)', '3사 공식몰에 갤럭시 S26 · S26+ · S26 울트라 (NEW) 아직 없음'],
        todo: ['몽키 캡처: 18시 9분 LG 1장 받음 (S26 256G NEW 플러스플랜115 · 기기변경만). 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'SK 목록에 리퍼 아이폰 2종(RE iPhone 15 128G 770,000원 · RE iPhone 15 Plus 256G 891,000원)이 다시 보여요. 우리 상담 목록에 없는 단말기라 넣지 않았어요', 'KT Y덤 · 스쿨덤 · 65+덤 · 75+덤 요금제는 공식몰 조회에 따로 없어 확인 못 함', '갤럭시 S26 256G (NEW): 몽키 값(SK 베스트 109 · KT 초이스 110 750,000원) 말고는 확인 못 함', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-02', time: '12:25',
        popup: [],
        changed: ['KT 요금제 3종 공시를 새로 넣었어요: 베이직 600MB · 음성 18.7 · 음성 12.1 (KT 다이렉트샵, 75건씩, 2026-12-02 12시 10분). 어제까지는 확인 못 함이었어요. 갤럭시 S26 256GB 예: 베이직 600MB 122,000원 · 음성 18.7 55,000원 · 음성 12.1 55,000원', 'KT 요금제 19종 모두 오늘 다시 받았어요 (12시 10분~17분). 나머지 16종 값은 어제와 같아요'],
        same: ['LG U+ 요금제 114종 · 단말기 출고가: 어제와 같음 (12시 7분)', 'SK 요금제 16종 5G 89~90건 · 4G 6건: 공통지원금 · 출고가 어제와 같음 (12시 9분)', 'KT 75개 단말기 출고가: 어제와 같음 (새 단말기 없음)', '3사 공식몰에 갤럭시 S26 · S26+ · S26 울트라 (NEW) 아직 없음'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함)', 'SK 목록에서 아이폰 18 Pro Max 2TB가 오늘 빠졌어요 (이유 확인 못 함). SK 공시는 어제 값 그대로 두었어요', 'KT Y덤 · 스쿨덤 · 65+덤 · 75+덤 요금제는 공식몰 조회에 따로 없어 확인 못 함', '갤럭시 S26 256G (NEW): 몽키 값(SK 베스트 109 · KT 초이스 110 750,000원) 말고는 확인 못 함', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-12-01', time: '12:25',
        popup: [],
        changed: ['KT 요금제 2종 공시를 새로 넣었어요: 베이직 4GB · 베이직 1.4GB (KT 다이렉트샵, 75건씩, 2026-12-01 12시 12분). 어제까지는 확인 못 함이었어요. 갤럭시 S26 256GB 예: 베이직 4GB 196,000원 · 베이직 1.4GB 156,000원'],
        same: ['LG U+ 요금제 114종 · 단말기 출고가: 어제와 같음 (12시 7분)', 'SK 요금제 16종 5G 89~90건 · 4G 6건: 공통지원금 · 출고가 어제와 같음 (12시 10분쯤). 옛 단말기 4종(RE 아이폰 15 128G · RE 아이폰 15 Plus 256G · 갤럭시 S24 울트라 256G · Z 플립6 256G)은 SK 목록에서 빠짐 (우리 상담 목록에 없는 단말기)', 'KT 베이직 4GB · 1.4GB에서 본 75개 단말기 출고가: 어제와 같음 (새 단말기 없음)', '3사 공식몰에 갤럭시 S26 · S26+ · S26 울트라 (NEW) 아직 없음'],
        todo: ['몽키 캡처 · 엑셀 정책표: 오늘 받은 자료 없음 (확인 못 함). 오늘 올라온 엑셀 2개는 판매일보라 공시 자료가 아님', 'KT 요금제 3종 (베이직 600MB · 음성 18.7 · 12.1): 12시 13분 KT가 조회를 막아 (A0029) 확인 못 함', 'KT 초이스 · 베이직 80 · 110/90/70/50/30/21/14/10/7GB 14종: 오늘 다시 확인 못 함 (11-29 · 11-30 값 그대로)', 'KT Y덤 · 스쿨덤 · 65+덤 · 75+덤 요금제는 공식몰 조회에 따로 없어 확인 못 함', '갤럭시 S26 256G (NEW): 몽키 값(SK 베스트 109 · KT 초이스 110 750,000원) 말고는 확인 못 함', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)', '오늘 유선 · 알뜰폰 · 할인 자료 · 부가서비스는 확인 못 함']
      },
      { date: '2026-11-30', time: '12:20',
        popup: [],
        changed: ['KT 요금제 6종 공시를 새로 넣었어요: 베이직 50GB · 30GB · 21GB · 14GB · 10GB · 7GB (KT 다이렉트샵, 75건씩, 2026-11-30 12시 7분~10분). 어제까지는 확인 못 함이었어요'],
        same: ['LG U+ 요금제 114종 · 단말기 출고가: 어제와 같음 (12시 7분)', 'SK 요금제 16종 5G 189~190건 · 4G 10건: 어제와 같음 (12시 15분)', 'KT 베이직 50~7GB 6종에서 본 75개 단말기 · 출고가: 어제와 같음 (새 단말기 없음)', '3사 공식몰에 갤럭시 S26 · S26+ · S26 울트라 (NEW) 아직 없음'],
        todo: ['몽키 · 엑셀: 오늘 받은 자료 없음 (확인 못 함)', 'KT 요금제 5종 (베이직 4GB · 1.4GB · 600MB · 음성 18.7 · 12.1): 12시 10분부터 KT가 조회를 막아 확인 못 함', 'KT 초이스 · 베이직 80 · 110/90/70GB 8종: 오늘 다시 확인 못 함 (어제 13시 40분 값 그대로)', 'KT Y덤 · 스쿨덤 · 65+덤 · 75+덤 요금제는 공식몰 조회에 따로 없어 확인 못 함', '갤럭시 S26 256G (NEW): 몽키 값(SK 베스트 109 · KT 초이스 110 750,000원) 말고는 확인 못 함', '출고가가 통신사마다 다름: 아이폰 17 (LG · SK 1,452,000 / KT 1,287,000), 갤럭시 S25 엣지 512GB (LG · KT 1,496,000 / SK 1,507,000)']
      },
      { date: '2026-11-29', time: '14:55',
        popup: [
          ['SKT', '갤럭시 S26 256G (NEW) (SM-S942_256G_NEW)', '공시 등록 (몽키컨설팅 기준)', 1403600, '베스트 109 · 기기변경', '750,000원'],
          ['KT', '갤럭시 S26 256G (NEW) (SM-S942_256G_NEW)', '공시 등록 (몽키컨설팅 기준)', 1403600, '초이스 110 · 번호이동', '750,000원'],
          ['LG U+', '갤럭시 S26 256G (NEW) (SM-S942_256G_NEW)', '아직 공시 없음', 1403600, '-', '확인 못 함']
        ],
        changed: ['갤럭시 S26 256G (NEW) 공시: SK 베스트 109 기기변경 750,000원 · KT 초이스 110 번호이동 750,000원 (사장님이 보낸 몽키컨설팅 캡처, 2026-11-29 14시 50분)'],
        same: [],
        todo: ['갤럭시 S26 256G (NEW): 위 두 요금제 말고 다른 요금제 · 가입유형 값은 확인 못 함', '갤럭시 S26 256G (NEW): SK 공식몰 5G 목록 190건(14시 51분)에 아직 없음. KT 공식몰 확인 못 함', 'LG U+ 갤럭시 S26 (NEW) 공시 아직 없음 (사장님 확인)', 'S26 512G · S26+ · S26 울트라 (NEW) 공시는 아직 확인 못 함']
      },
      { date: '2026-11-29', time: '14:30',
        popup: [
          ['SKT', '갤럭시 S26 · S26+ · S26 울트라 · 폴드8', '공시 다시 적용 (요금제별)', '-', '베스트89', '580,000원'],
          ['SKT', '아이폰 18 프로 맥스 (256G~2TB)', '공시 다시 적용 (요금제별)', 2200000, '베스트89', '150,000원'],
          ['SKT', '갤럭시 A37 5G', '공시 다시 적용 (요금제별)', 598400, '베스트89', '150,000원'],
          ['KT', '갤럭시 S26 · S26+ · S26 울트라 · 폴드8', '공시 다시 적용 (요금제별)', '-', '초이스90', '600,000원'],
          ['KT', '아이폰 에어 (256G~1TB)', '공시 다시 적용 (요금제별)', 1584000, '초이스90', '700,000원'],
          ['KT', '아이폰 18 프로 맥스 (256G~2TB)', '공시 다시 적용 (요금제별)', 2200000, '초이스90', '150,000원'],
          ['LG U+', '아이폰 18 프로 맥스 (256G~2TB)', '공시 다시 적용 (요금제별)', 2200000, '플러스플랜95', '168,000원'],
          ['LG U+', '아이폰 18 프로 · 아이폰 듀오', '공시 다시 적용 (요금제별)', '-', '플러스플랜95', '400,000원'],
          ['3사', '아이폰 18 프로 맥스 출고가', '출고가 변경 (공식 목록 기준)', 2200000, '-', '-'],
          ['3사', '아이폰 18 프로 맥스 2TB · 아이폰 16 512G', '단말기 추가', 3993000, '-', '-'],
          ['SKT · KT', '아이폰 17e 출고가', '출고가 변경 (990,000 · 1,287,000원)', 990000, '-', '-']
        ],
        changed: ['공시지원금 다시 적용: 3사 공식몰에서 요금제마다 직접 본 값으로 바꿨어요. SK 요금제 16종 (13시 25분) · LG 요금제 114종 (13시 31분) · KT 요금제 8종 (13시 40분). 요금제를 고르면 그 요금제의 공식 금액이 나와요', '아이폰 18 프로 맥스 출고가 2,200,000 · 2,497,000 · 3,091,000원, 2TB 3,993,000원 추가 (LG · KT 공식 목록)', '아이폰 16 512GB 추가 (1,694,000원, LG 공식)', '아이폰 17e 출고가 990,000 · 1,287,000원 (SK · KT 공식)', '공식 목록에 없는 단말기 · 요금제는 짐작한 금액 대신 "확인 못 함"으로 보여요'],
        same: ['갤럭시 S26 (NEW) 7종: 3사 공식몰 목록에 아직 없음'],
        todo: ['KT 베이직 50GB 아래 요금제 (50GB · 30GB · 21GB · 14GB · 10GB · 7GB · 4GB · 1.4GB · 600MB · 음성): KT 사이트가 잠시 막아서 못 받음 → 확인 못 함', 'KT 요금제 Y덤 · 스쿨덤 · 65+ · 75+ · 키즈 · 웰컴, LG Global 요금제: 공식 조회 값 없음 → 확인 못 함', 'LG U+ 목록에 오늘 없는 단말기: 폴드7 · 플립7 512G · 플립7 FE · S25 FE · 아이폰 에어 512G/1TB · 17 프로 512G/1TB · 17e · A17', 'KT 목록에 없는 단말기: 플립7 FE · 아이폰 16 · 모토로라 g57', '아이폰 17 출고가: LG 1,452,000원 · KT 1,287,000원으로 통신사마다 달라요 (프로그램은 LG 값)'] },
      { date: '2026-11-29', time: '12:00',
        popup: [
          ['3사', '갤럭시 S26 256G (NEW) · SM-S942_256G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 1403600, '-', '확인 못 함'],
          ['3사', '갤럭시 S26 512G (NEW) · SM-S942_512G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 1656600, '-', '확인 못 함'],
          ['3사', '갤럭시 S26+ 256G (NEW) · SM-S947_256G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 1601600, '-', '확인 못 함'],
          ['3사', '갤럭시 S26+ 512G (NEW) · SM-S947_512G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 1854600, '-', '확인 못 함'],
          ['3사', '갤럭시 S26 울트라 256G (NEW) · SM-S948_256G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 1947000, '-', '확인 못 함'],
          ['3사', '갤럭시 S26 울트라 512G (NEW) · SM-S948_512G_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 2200000, '-', '확인 못 함'],
          ['3사', '갤럭시 S26 울트라 1TB (NEW) · SM-S948_1T_NEW', '신규 (3사 공식몰 목록에 아직 없음)', 2821500, '-', '확인 못 함'],
          ['KT', '갤럭시 A18 128G · SM-A185N', '신규 (공시 10.30)', 425700, '초이스90', '150,000원'],
          ['LG U+', '갤럭시 A18 128G · SM-A185N', '신규 (공시 10.30)', 425700, '플러스플랜95', '151,000원'],
          ['SKT', '갤럭시 A18 128G · SM-A185N', '신규 (공시 10.30)', 425700, '베스트89', '293,400원']
        ],
        changed: ['새 단말기: 갤럭시 S26 · S26+ · S26 울트라 (NEW) 7종 추가 (모델코드 · 출고가는 사장님 화면 기준). 3사 공식몰 지원금 목록에는 아직 없음 (KT 75건 · LG 177건 · SK 5G 190건 · 4G 10건 확인, 13시) → 공통지원금 확인 못 함', '인터넷 · TV: 결합 전 · 후 청구금액, 유선 · 모바일 할인 상세내역, 결합 창(구성원 5명 · 동일/기여도/지정 · 1년/3년 누적) 추가 · KT 인터넷+TV 함께 할인(인터넷 5,500 · TV 2,640)', '갤럭시 A18 (SM-A185N, 출고가 425,700원, 3사 공시 10.30): SK 베스트89 293,400원 · KT 초이스90 150,000원 · LG 플러스플랜95 151,000원 (3사 공식몰, 기기변경). 2~5구간은 확인 못 함', '인터넷 · TV: LG U+ 인터넷 + TV 함께 가입 할인(인터넷 5,500 · TV 2,200), SK 인터넷 + B tv 함께 3,300 할인 반영 · 휴대폰 할인 합계 · 사은품 칸 뺌', '복지 할인 계산: 선택약정을 골라도 공통지원금일 때와 같은 금액으로 할인 (장애 · 국가유공자 · 차상위 · 기초생활수급자 · 기초연금 모두)', '유선 3사 인터넷 상품 탭 · 와이파이 · TV · 전화 · 스마트홈 · 결합을 매장 화면 사진대로 정리', 'LG 대표 부가서비스 2종 · 폰교체패스 추가, KT 청구할인카드 15종'],
        same: ['알뜰폰 모빙 요금제 178개', 'LG U+ 공통지원금 (S26 시리즈 · 폴드8 · S25 엣지 · A37 등)'],
        todo: ['갤럭시 S26 (NEW) 7종 공통지원금 · 선택약정 · 출시일: 3사 공식몰 목록에 아직 없음 (13시 확인)', '갤럭시 A18 2~5구간 공통지원금', 'SKT · KT 공통지원금 전체 (오늘은 S26 NEW · A18만 확인)', 'SKT · KT 요금제 · 할인 자료'] },
      { date: '2026-11-28', time: '12:00',
        changed: ['LG U+ 공통지원금: 아이폰 18 프로 · 아이폰 듀오 · 아이폰 16 · 17e · 갤럭시 A37 · 모토로라 g57 낮은 요금제 지원금 생김'],
        same: ['알뜰폰 모빙 요금제 178개', '갤럭시 S26 · 폴드8 · 플립8 · 아이폰 17 등 나머지 LG U+ 공통지원금'],
        todo: ['SKT · KT 공통지원금 · 요금제', '인터넷 · TV · 할인 자료'] }
    ],
    updatedAt: BASE,
    sources: [
      ['출고가 · 공시지원금 (LG U+)', 'LG U+ 휴대폰 구매 지원금 페이지', 'https://www.lguplus.com/mobile/financing-model', '2026-11-26'],
      ['SKT 요금제', 'T world 요금제 목록', 'https://www.tworld.co.kr/web/product/plan/list', '2026-11-26'],
      ['SKT 지원금 참고', 'T다이렉트샵 (공통+추가 합계)', 'https://shop.tworld.co.kr', '2026-11-26'],
      ['KT 요금제', 'KT 모바일 요금제', 'https://product.kt.com/wDic/index.do?CateCode=6002', '2026-11-26'],
      ['LG U+ 요금제', 'LG U+ 통합요금제 보도자료', 'https://www.lguplus.com', '2026-05-28'],
      ['인터넷 · TV', '통신사 요금 비교 자료', '', '2026-08 ~ 2026-11'],
      ['알뜰폰', '알뜰폰 요금 비교 자료', '', '2026-05'],
      ['알뜰폰 모빙', '모빙 공식 요금제 · 각종 신청서식', 'https://www.mobing.co.kr/product/plan', '2026-11-27']
    ],

    stores: [
      { id: 'bupyeong', name: '부평본점', phone: '010-7667-0687' },
      { id: 'ganseok', name: '간석점', phone: '010-8500-0687' },
      { id: 'sungui', name: '숭의점', phone: '010-5965-0687' }
    ],
    mainPhone: '1588-2476',

    carriers: [
      { id: 'skt', name: 'SKT', rate: 5.9 },
      { id: 'kt', name: 'KT', rate: 5.9 },
      { id: 'lgu', name: 'LG U+', rate: 5.9 },
      { id: 'ktm', name: 'KT M모바일', rate: 5.9, mvno: true, net: 'KT망' },
      { id: 'sk7', name: 'SK세븐모바일', rate: 5.9, mvno: true, net: 'SKT망' },
      { id: 'hello', name: 'LG헬로모바일', rate: 5.9, mvno: true, net: 'LG U+망' },
      { id: 'umobi', name: 'U+알뜰모바일', rate: 5.9, mvno: true, net: 'LG U+망' },
      { id: 'easy', name: '이지모바일', rate: 5.9, mvno: true, net: 'KT망' },
      { id: 'pretty', name: '프리티', rate: 5.9, mvno: true, net: 'KT망' },
      { id: 'liiv', name: '리브엠', rate: 5.9, mvno: true, net: 'KT · LG U+망' },
      { id: 'smartel', name: '스마텔', rate: 5.9, mvno: true, net: 'KT · LG U+망' },
      { id: 'mobing-s', name: '모빙 (SKT망)', rate: 5.9, mvno: true, net: 'SKT망', brand: 'mobing' },
      { id: 'mobing-k', name: '모빙 (KT망)', rate: 5.9, mvno: true, net: 'KT망', brand: 'mobing' },
      { id: 'mobing-l', name: '모빙 (LG U+망)', rate: 5.9, mvno: true, net: 'LG U+망', brand: 'mobing' }
    ],

    models: models,
    devices: devices,
    planVer: 4,
    mobingVer: 1,
    /* 알뜰폰 회사 안내 · 공식 신청서식 (회사 공식 사이트 링크만) */
    mvnoInfo: {
      mobing: {
        name: '모빙', company: '주식회사 유니컴즈', site: 'https://www.mobing.co.kr', formsPage: 'https://www.mobing.co.kr/cs?type=3', checked: '2026-11-27',
        cs: [['SKT망', '1899-3666'], ['KT망', '1666-9980'], ['LG U+망', '1688-2964']],
        fax: [['SKT망', '1899-3452'], ['KT망', '1666-9919'], ['LG U+망', '1688-2935']],
        forms: [
          ['[통합] 후불 가입신청서 26.11', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202611/%EB%AA%A8%EB%B9%99%20%EC%8B%A0%EC%B2%AD%EC%84%9C%20(%ED%86%B5%ED%95%A9%20%ED%9B%84%EB%B6%88%EC%9A%A9)%202611ver.pdf'],
          ['[통합] 선불 가입신청서 26.11', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202611/%EB%AA%A8%EB%B9%99%20%EC%8B%A0%EC%B2%AD%EC%84%9C%20(%ED%86%B5%ED%95%A9%20%EC%84%A0%EB%B6%88%EC%9A%A9)%202611ver.pdf'],
          ['[통합] 청소년(미성년자) 법정대리인 이용동의서', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202603/%EA%B3%B5%ED%86%B5_%EC%B2%AD%EC%86%8C%EB%85%84%EB%AF%B8%EC%84%B1%EB%85%84%EC%9E%90_%EB%B2%95%EC%A0%95%EB%8C%80%EB%A6%AC%EC%9D%B8_%EC%9D%B4%EC%9A%A9%EB%8F%99%EC%9D%98%EC%84%9C_250910_outline.pdf'],
          ['[통합] 변경신청서', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202310/%EC%84%9C%EB%B9%84%EC%8A%A4%20%EB%B3%80%EA%B2%BD%20%EC%8B%A0%EC%B2%AD%EC%84%9C%20(9%EC%B0%A8).pdf'],
          ['[통합] 해지신청서', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202310/%EC%84%9C%EB%B9%84%EC%8A%A4%20%ED%95%B4%EC%A7%80%20%EC%8B%A0%EC%B2%AD%EC%84%9C%20(9%EC%B0%A8).pdf'],
          ['[통합] 체류기간연장신청서 (외국인)', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202501/%EA%B3%B5%ED%86%B5_%EC%B2%B4%EB%A5%98%EA%B8%B0%EA%B0%84%EC%97%B0%EC%9E%A5%EC%8B%A0%EC%B2%AD%EC%84%9C_250109_outline.pdf'],
          ['[통합] 통화내역조회신청서 (고객센터용)', 'https://s.mobing.co.kr/inc/down_euckr.php?dir=data&file_name=202607/2607_%ED%86%B5%ED%99%94%EB%82%B4%EC%97%AD%EC%A1%B0%ED%9A%8C%EC%8B%A0%EC%B2%AD%EC%84%9C_CS_outline.pdf']
        ]
      }
    },
    /* 매일 낮 12시 자동 업데이트가 이 값을 바꿔요. 더 새 값이면 매장 기기에도 공식 지원금 · 출고가 · 요금이 들어가요 */
    /* 요금제별 공통지원금 (통신사 공식몰에서 요금제마다 직접 본 값). 여기 있는 요금제는 구간 대신 이 값을 써요.
       skt: T다이렉트샵 휴대폰 지원금 (기기변경 · 24개월), 5G 휴대폰 · 4G 휴대폰 목록 끝까지, 요금제 16종, 2026-11-29 13시 25분까지 확인
       lgu: lguplus.com 휴대폰 구매 지원금 (기기변경), 요금제 114종 전부, 2026-11-29 13시 31분. '플러스플랜 130/115/105' = 디즈니+ · 구글원 등 8개 팩 값
            (넷플릭스 · 유튜브프리미엄 · 아이폰보상패스 팩은 아이폰 17 프로 · 에어 256GB가 450,000원으로 달라요)
       kt:  shop.kt.com 휴대폰 지원금 (기기변경 · 심플 · 24개월), 요금제 8종 (초이스 130 · 더블 · 110 · 90, 베이직 80 · 110GB · 90GB · 70GB), 2026-11-29 13시 40분.
            베이직 50GB 아래 요금제는 KT 사이트가 "일시적으로 요청을 처리할 수 없습니다"로 막아서 못 받음 → 화면에 "확인 못 함" */
    planSub: {
      skt: {"라이트 39":{"a18-128gb":285000,"a17-128gb":93000,"ipair-512gb":360000,"ipair-256gb":360000,"ipair-1tb":360000,"s25edge-256gb":365000,"s25edge-512gb":365000,"s26u-256gb":365000,"s26u-1tb":365000,"s26u-512gb":365000,"s26p-256gb":365000,"s26p-512gb":365000,"s26-256gb":365000,"s26-512gb":365000,"fold8-256gb":365000,"fold8-512gb":365000,"fold8-1tb":365000,"ipduo-1tb":236000,"ipduo-512gb":236000,"ipduo-2tb":236000,"ipduo-256gb":236000,"wide9-128gb":365000,"ip17-512gb":205000,"ip17-256gb":205000,"ip18pm-512gb":86000,"ip18pm-2tb":86000,"ip18pm-256gb":86000,"ip18pm-1tb":86000,"ip18p-2tb":236000,"ip18p-1tb":236000,"ip18p-256gb":236000,"ip18p-512gb":236000,"s26fe-256gb":265000,"quantum7-128gb":190000,"flip8-256gb":265000,"fold8u-256gb":265000,"flip8-512gb":265000,"fold8u-1tb":265000,"fold8u-512gb":265000,"s25u-256gb":265000,"s25u-1tb":265000,"s25u-512gb":265000,"s25p-256gb":265000,"s25p-512gb":265000,"s25-256gb":265000,"s25-512gb":265000,"a37-128gb":78000,"flip7-256gb":265000,"flip7-512gb":265000,"ip17e-256gb":45000,"ip17e-512gb":45000,"s25fe-256gb":265000,"flip7fe-256gb":265000,"ip16-512gb":86000,"ip16-256gb":86000,"ip17p-512gb":205000,"ip17p-256gb":205000,"ip17p-1tb":205000,"fold7-256gb":265000,"fold7-512gb":265000,"fold7-1tb":265000,"s26n-256gb":515000},"라이트 45":{"a18-128gb":293400,"a17-128gb":98000,"ipair-512gb":380000,"ipair-256gb":380000,"ipair-1tb":380000,"s25edge-256gb":410000,"s25edge-512gb":410000,"s26u-256gb":410000,"s26u-1tb":410000,"s26u-512gb":410000,"s26p-256gb":410000,"s26p-512gb":410000,"s26-256gb":410000,"s26-512gb":410000,"fold8-256gb":410000,"fold8-512gb":410000,"fold8-1tb":410000,"ipduo-1tb":245000,"ipduo-512gb":245000,"ipduo-2tb":245000,"ipduo-256gb":245000,"wide9-128gb":373400,"ip17-512gb":250000,"ip17-256gb":250000,"ip18pm-512gb":95000,"ip18pm-2tb":95000,"ip18pm-256gb":95000,"ip18pm-1tb":95000,"ip18p-2tb":245000,"ip18p-1tb":245000,"ip18p-256gb":245000,"ip18p-512gb":245000,"s26fe-256gb":310000,"quantum7-128gb":207000,"flip8-256gb":310000,"fold8u-256gb":310000,"flip8-512gb":310000,"fold8u-1tb":310000,"fold8u-512gb":310000,"s25u-256gb":310000,"s25u-1tb":310000,"s25u-512gb":310000,"s25p-256gb":310000,"s25p-512gb":310000,"s25-256gb":310000,"s25-512gb":310000,"a37-128gb":87000,"flip7-256gb":310000,"flip7-512gb":310000,"ip17e-256gb":53000,"ip17e-512gb":53000,"s25fe-256gb":310000,"flip7fe-256gb":310000,"ip16-512gb":95000,"ip16-256gb":95000,"ip17p-512gb":250000,"ip17p-256gb":250000,"ip17p-1tb":250000,"fold7-256gb":310000,"fold7-512gb":310000,"fold7-1tb":310000,"s26n-256gb":560000},"라이트 49":{"a18-128gb":293400,"a17-128gb":101500,"ipair-512gb":390000,"ipair-256gb":390000,"ipair-1tb":390000,"s25edge-256gb":433000,"s25edge-512gb":433000,"s26u-256gb":433000,"s26u-1tb":433000,"s26u-512gb":433000,"s26p-256gb":433000,"s26p-512gb":433000,"s26-256gb":433000,"s26-512gb":433000,"fold8-256gb":433000,"fold8-512gb":433000,"fold8-1tb":433000,"ipduo-1tb":250000,"ipduo-512gb":250000,"ipduo-2tb":250000,"ipduo-256gb":250000,"wide9-128gb":373400,"ip17-512gb":273000,"ip17-256gb":273000,"ip18pm-512gb":100000,"ip18pm-2tb":100000,"ip18pm-256gb":100000,"ip18pm-1tb":100000,"ip18p-2tb":250000,"ip18p-1tb":250000,"ip18p-256gb":250000,"ip18p-512gb":250000,"s26fe-256gb":333000,"quantum7-128gb":215000,"flip8-256gb":333000,"fold8u-256gb":333000,"flip8-512gb":333000,"fold8u-1tb":333000,"fold8u-512gb":333000,"s25u-256gb":333000,"s25u-1tb":333000,"s25u-512gb":333000,"s25p-256gb":333000,"s25p-512gb":333000,"s25-256gb":333000,"s25-512gb":333000,"a37-128gb":92000,"flip7-256gb":333000,"flip7-512gb":333000,"ip17e-256gb":57000,"ip17e-512gb":57000,"s25fe-256gb":333000,"flip7fe-256gb":333000,"ip16-512gb":100000,"ip16-256gb":100000,"ip17p-512gb":273000,"ip17p-256gb":273000,"ip17p-1tb":273000,"fold7-256gb":333000,"fold7-512gb":333000,"fold7-1tb":333000,"s26n-256gb":583000},"라이트 55":{"a18-128gb":293400,"a17-128gb":106000,"ipair-512gb":406000,"ipair-256gb":406000,"ipair-1tb":406000,"s25edge-256gb":470000,"s25edge-512gb":470000,"s26u-256gb":470000,"s26u-1tb":470000,"s26u-512gb":470000,"s26p-256gb":470000,"s26p-512gb":470000,"s26-256gb":470000,"s26-512gb":470000,"fold8-256gb":470000,"fold8-512gb":470000,"fold8-1tb":470000,"ipduo-1tb":257500,"ipduo-512gb":257500,"ipduo-2tb":257500,"ipduo-256gb":257500,"wide9-128gb":373400,"ip17-512gb":310000,"ip17-256gb":310000,"ip18pm-512gb":107500,"ip18pm-2tb":107500,"ip18pm-256gb":107500,"ip18pm-1tb":107500,"ip18p-2tb":257500,"ip18p-1tb":257500,"ip18p-256gb":257500,"ip18p-512gb":257500,"s26fe-256gb":370000,"quantum7-128gb":230000,"flip8-256gb":370000,"fold8u-256gb":370000,"flip8-512gb":370000,"fold8u-1tb":370000,"fold8u-512gb":370000,"s25u-256gb":370000,"s25u-1tb":370000,"s25u-512gb":370000,"s25p-256gb":370000,"s25p-512gb":370000,"s25-256gb":370000,"s25-512gb":370000,"a37-128gb":100000,"flip7-256gb":370000,"flip7-512gb":370000,"ip17e-256gb":65000,"ip17e-512gb":65000,"s25fe-256gb":370000,"flip7fe-256gb":370000,"ip16-512gb":107500,"ip16-256gb":107500,"ip17p-512gb":310000,"ip17p-256gb":310000,"ip17p-1tb":310000,"fold7-256gb":370000,"fold7-512gb":370000,"fold7-1tb":370000,"s26n-256gb":620000},"라이트 59":{"a18-128gb":293400,"a17-128gb":108000,"ipair-512gb":417000,"ipair-256gb":417000,"ipair-1tb":417000,"s25edge-256gb":495000,"s25edge-512gb":495000,"s26u-256gb":495000,"s26u-1tb":495000,"s26u-512gb":495000,"s26p-256gb":495000,"s26p-512gb":495000,"s26-256gb":495000,"s26-512gb":495000,"fold8-256gb":495000,"fold8-512gb":495000,"fold8-1tb":495000,"ipduo-1tb":262000,"ipduo-512gb":262000,"ipduo-2tb":262000,"ipduo-256gb":262000,"wide9-128gb":373400,"ip17-512gb":335000,"ip17-256gb":335000,"ip18pm-512gb":112000,"ip18pm-2tb":112000,"ip18pm-256gb":112000,"ip18pm-1tb":112000,"ip18p-2tb":262000,"ip18p-1tb":262000,"ip18p-256gb":262000,"ip18p-512gb":262000,"s26fe-256gb":395000,"quantum7-128gb":239000,"flip8-256gb":395000,"fold8u-256gb":395000,"flip8-512gb":395000,"fold8u-1tb":395000,"fold8u-512gb":395000,"s25u-256gb":395000,"s25u-1tb":395000,"s25u-512gb":395000,"s25p-256gb":395000,"s25p-512gb":395000,"s25-256gb":395000,"s25-512gb":395000,"a37-128gb":105000,"flip7-256gb":395000,"flip7-512gb":395000,"ip17e-256gb":69000,"ip17e-512gb":69000,"s25fe-256gb":395000,"flip7fe-256gb":395000,"ip16-512gb":112000,"ip16-256gb":112000,"ip17p-512gb":335000,"ip17p-256gb":335000,"ip17p-1tb":335000,"fold7-256gb":395000,"fold7-512gb":395000,"fold7-1tb":395000,"s26n-256gb":645000},"라이트 59 13GB업":{"a18-128gb":293400,"a17-128gb":109000,"ipair-512gb":424000,"ipair-256gb":424000,"ipair-1tb":424000,"s25edge-256gb":505000,"s25edge-512gb":505000,"s26u-256gb":505000,"s26u-1tb":505000,"s26u-512gb":505000,"s26p-256gb":505000,"s26p-512gb":505000,"s26-256gb":505000,"s26-512gb":505000,"fold8-256gb":505000,"fold8-512gb":505000,"fold8-1tb":505000,"ipduo-1tb":264000,"ipduo-512gb":264000,"ipduo-2tb":264000,"ipduo-256gb":264000,"wide9-128gb":373400,"ip17-512gb":345000,"ip17-256gb":345000,"ip18pm-512gb":114000,"ip18pm-2tb":114000,"ip18pm-256gb":114000,"ip18pm-1tb":114000,"ip18p-2tb":264000,"ip18p-1tb":264000,"ip18p-256gb":264000,"ip18p-512gb":264000,"s26fe-256gb":405000,"quantum7-128gb":243000,"flip8-256gb":405000,"fold8u-256gb":405000,"flip8-512gb":405000,"fold8u-1tb":405000,"fold8u-512gb":405000,"s25u-256gb":405000,"s25u-1tb":405000,"s25u-512gb":405000,"s25p-256gb":405000,"s25p-512gb":405000,"s25-256gb":405000,"s25-512gb":405000,"a37-128gb":107000,"flip7-256gb":405000,"flip7-512gb":405000,"ip17e-256gb":71000,"ip17e-512gb":71000,"s25fe-256gb":405000,"flip7fe-256gb":405000,"ip16-512gb":114000,"ip16-256gb":114000,"ip17p-512gb":345000,"ip17p-256gb":345000,"ip17p-1tb":345000,"fold7-256gb":405000,"fold7-512gb":405000,"fold7-1tb":405000,"s26n-256gb":655000},"라이트 59 30GB업":{"a18-128gb":293400,"a17-128gb":110000,"ipair-512gb":427000,"ipair-256gb":427000,"ipair-1tb":427000,"s25edge-256gb":510000,"s25edge-512gb":510000,"s26u-256gb":510000,"s26u-1tb":510000,"s26u-512gb":510000,"s26p-256gb":510000,"s26p-512gb":510000,"s26-256gb":510000,"s26-512gb":510000,"fold8-256gb":510000,"fold8-512gb":510000,"fold8-1tb":510000,"ipduo-1tb":265000,"ipduo-512gb":265000,"ipduo-2tb":265000,"ipduo-256gb":265000,"wide9-128gb":373400,"ip17-512gb":350000,"ip17-256gb":350000,"ip18pm-512gb":115000,"ip18pm-2tb":115000,"ip18pm-256gb":115000,"ip18pm-1tb":115000,"ip18p-2tb":265000,"ip18p-1tb":265000,"ip18p-256gb":265000,"ip18p-512gb":265000,"s26fe-256gb":410000,"quantum7-128gb":245000,"flip8-256gb":410000,"fold8u-256gb":410000,"flip8-512gb":410000,"fold8u-1tb":410000,"fold8u-512gb":410000,"s25u-256gb":410000,"s25u-1tb":410000,"s25u-512gb":410000,"s25p-256gb":410000,"s25p-512gb":410000,"s25-256gb":410000,"s25-512gb":410000,"a37-128gb":108000,"flip7-256gb":410000,"flip7-512gb":410000,"ip17e-256gb":72000,"ip17e-512gb":72000,"s25fe-256gb":410000,"flip7fe-256gb":410000,"ip16-512gb":115000,"ip16-256gb":115000,"ip17p-512gb":350000,"ip17p-256gb":350000,"ip17p-1tb":350000,"fold7-256gb":410000,"fold7-512gb":410000,"fold7-1tb":410000,"s26n-256gb":660000},"라이트 59 50GB업":{"a18-128gb":293400,"a17-128gb":111000,"ipair-512gb":434000,"ipair-256gb":434000,"ipair-1tb":434000,"s25edge-256gb":520000,"s25edge-512gb":520000,"s26u-256gb":520000,"s26u-1tb":520000,"s26u-512gb":520000,"s26p-256gb":520000,"s26p-512gb":520000,"s26-256gb":520000,"s26-512gb":520000,"fold8-256gb":520000,"fold8-512gb":520000,"fold8-1tb":520000,"ipduo-1tb":268000,"ipduo-512gb":268000,"ipduo-2tb":268000,"ipduo-256gb":268000,"wide9-128gb":373400,"ip17-512gb":360000,"ip17-256gb":360000,"ip18pm-512gb":118000,"ip18pm-2tb":118000,"ip18pm-256gb":118000,"ip18pm-1tb":118000,"ip18p-2tb":268000,"ip18p-1tb":268000,"ip18p-256gb":268000,"ip18p-512gb":268000,"s26fe-256gb":420000,"quantum7-128gb":248000,"flip8-256gb":420000,"fold8u-256gb":420000,"flip8-512gb":420000,"fold8u-1tb":420000,"fold8u-512gb":420000,"s25u-256gb":420000,"s25u-1tb":420000,"s25u-512gb":420000,"s25p-256gb":420000,"s25p-512gb":420000,"s25-256gb":420000,"s25-512gb":420000,"a37-128gb":110000,"flip7-256gb":420000,"flip7-512gb":420000,"ip17e-256gb":74000,"ip17e-512gb":74000,"s25fe-256gb":420000,"flip7fe-256gb":420000,"ip16-512gb":118000,"ip16-256gb":118000,"ip17p-512gb":360000,"ip17p-256gb":360000,"ip17p-1tb":360000,"fold7-256gb":420000,"fold7-512gb":420000,"fold7-1tb":420000,"s26n-256gb":670000},"라이트 59 75GB업":{"a18-128gb":293400,"a17-128gb":111000,"ipair-512gb":434000,"ipair-256gb":434000,"ipair-1tb":434000,"s25edge-256gb":520000,"s25edge-512gb":520000,"s26u-256gb":520000,"s26u-1tb":520000,"s26u-512gb":520000,"s26p-256gb":520000,"s26p-512gb":520000,"s26-256gb":520000,"s26-512gb":520000,"fold8-256gb":520000,"fold8-512gb":520000,"fold8-1tb":520000,"ipduo-1tb":268000,"ipduo-512gb":268000,"ipduo-2tb":268000,"ipduo-256gb":268000,"wide9-128gb":373400,"ip17-512gb":360000,"ip17-256gb":360000,"ip18pm-512gb":118000,"ip18pm-2tb":118000,"ip18pm-256gb":118000,"ip18pm-1tb":118000,"ip18p-2tb":268000,"ip18p-1tb":268000,"ip18p-256gb":268000,"ip18p-512gb":268000,"s26fe-256gb":420000,"quantum7-128gb":248000,"flip8-256gb":420000,"fold8u-256gb":420000,"flip8-512gb":420000,"fold8u-1tb":420000,"fold8u-512gb":420000,"s25u-256gb":420000,"s25u-1tb":420000,"s25u-512gb":420000,"s25p-256gb":420000,"s25p-512gb":420000,"s25-256gb":420000,"s25-512gb":420000,"a37-128gb":110000,"flip7-256gb":420000,"flip7-512gb":420000,"ip17e-256gb":74000,"ip17e-512gb":74000,"s25fe-256gb":420000,"flip7fe-256gb":420000,"ip16-512gb":118000,"ip16-256gb":118000,"ip17p-512gb":360000,"ip17p-256gb":360000,"ip17p-1tb":360000,"fold7-256gb":420000,"fold7-512gb":420000,"fold7-1tb":420000,"s26n-256gb":670000},"라이트 69":{"a18-128gb":293400,"a17-128gb":111000,"ipair-512gb":434000,"ipair-256gb":434000,"ipair-1tb":434000,"s25edge-256gb":520000,"s25edge-512gb":520000,"s26u-256gb":520000,"s26u-1tb":520000,"s26u-512gb":520000,"s26p-256gb":520000,"s26p-512gb":520000,"s26-256gb":520000,"s26-512gb":520000,"fold8-256gb":520000,"fold8-512gb":520000,"fold8-1tb":520000,"ipduo-1tb":268000,"ipduo-512gb":268000,"ipduo-2tb":268000,"ipduo-256gb":268000,"wide9-128gb":373400,"ip17-512gb":360000,"ip17-256gb":360000,"ip18pm-512gb":118000,"ip18pm-2tb":118000,"ip18pm-256gb":118000,"ip18pm-1tb":118000,"ip18p-2tb":268000,"ip18p-1tb":268000,"ip18p-256gb":268000,"ip18p-512gb":268000,"s26fe-256gb":420000,"quantum7-128gb":248000,"flip8-256gb":420000,"fold8u-256gb":420000,"flip8-512gb":420000,"fold8u-1tb":420000,"fold8u-512gb":420000,"s25u-256gb":420000,"s25u-1tb":420000,"s25u-512gb":420000,"s25p-256gb":420000,"s25p-512gb":420000,"s25-256gb":420000,"s25-512gb":420000,"a37-128gb":110000,"flip7-256gb":420000,"flip7-512gb":420000,"ip17e-256gb":74000,"ip17e-512gb":74000,"s25fe-256gb":420000,"flip7fe-256gb":420000,"ip16-512gb":118000,"ip16-256gb":118000,"ip17p-512gb":360000,"ip17p-256gb":360000,"ip17p-1tb":360000,"fold7-256gb":420000,"fold7-512gb":420000,"fold7-1tb":420000,"s26n-256gb":670000},"라이트 79":{"a18-128gb":293400,"a17-128gb":121000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":553000,"s25edge-512gb":553000,"s26u-256gb":553000,"s26u-1tb":553000,"s26u-512gb":553000,"s26p-256gb":553000,"s26p-512gb":553000,"s26-256gb":553000,"s26-512gb":553000,"fold8-256gb":553000,"fold8-512gb":553000,"fold8-1tb":553000,"ipduo-1tb":285000,"ipduo-512gb":285000,"ipduo-2tb":285000,"ipduo-256gb":285000,"wide9-128gb":373400,"ip17-512gb":393000,"ip17-256gb":393000,"ip18pm-512gb":135000,"ip18pm-2tb":135000,"ip18pm-256gb":135000,"ip18pm-1tb":135000,"ip18p-2tb":285000,"ip18p-1tb":285000,"ip18p-256gb":285000,"ip18p-512gb":285000,"s26fe-256gb":453000,"quantum7-128gb":283500,"flip8-256gb":453000,"fold8u-256gb":453000,"flip8-512gb":453000,"fold8u-1tb":453000,"fold8u-512gb":453000,"s25u-256gb":453000,"s25u-1tb":453000,"s25u-512gb":453000,"s25p-256gb":453000,"s25p-512gb":453000,"s25-256gb":453000,"s25-512gb":453000,"a37-128gb":129000,"flip7-256gb":453000,"flip7-512gb":453000,"ip17e-256gb":91000,"ip17e-512gb":91000,"s25fe-256gb":453000,"flip7fe-256gb":453000,"ip16-512gb":135000,"ip16-256gb":135000,"ip17p-512gb":393000,"ip17p-256gb":393000,"ip17p-1tb":393000,"fold7-256gb":453000,"fold7-512gb":453000,"fold7-1tb":453000,"s26n-256gb":703000},"베스트 89":{"a18-128gb":293400,"a17-128gb":130000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":580000,"s25edge-512gb":580000,"s26u-256gb":580000,"s26u-1tb":580000,"s26u-512gb":580000,"s26p-256gb":580000,"s26p-512gb":580000,"s26-256gb":580000,"s26-512gb":580000,"fold8-256gb":580000,"fold8-512gb":580000,"fold8-1tb":580000,"ipduo-1tb":300000,"ipduo-512gb":300000,"ipduo-2tb":300000,"ipduo-256gb":300000,"wide9-128gb":373400,"ip17-512gb":420000,"ip17-256gb":420000,"ip18pm-512gb":150000,"ip18pm-2tb":150000,"ip18pm-256gb":150000,"ip18pm-1tb":150000,"ip18p-2tb":300000,"ip18p-1tb":300000,"ip18p-256gb":300000,"ip18p-512gb":300000,"s26fe-256gb":480000,"quantum7-128gb":320000,"flip8-256gb":480000,"fold8u-256gb":480000,"flip8-512gb":480000,"fold8u-1tb":480000,"fold8u-512gb":480000,"s25u-256gb":480000,"s25u-1tb":480000,"s25u-512gb":480000,"s25p-256gb":480000,"s25p-512gb":480000,"s25-256gb":480000,"s25-512gb":480000,"a37-128gb":150000,"flip7-256gb":480000,"flip7-512gb":480000,"ip17e-256gb":110000,"ip17e-512gb":110000,"s25fe-256gb":480000,"flip7fe-256gb":480000,"ip16-512gb":150000,"ip16-256gb":150000,"ip17p-512gb":420000,"ip17p-256gb":420000,"ip17p-1tb":420000,"fold7-256gb":480000,"fold7-512gb":480000,"fold7-1tb":480000,"s26n-256gb":730000},"베스트 99":{"a18-128gb":293400,"a17-128gb":130000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":580000,"s25edge-512gb":580000,"s26u-256gb":590000,"s26u-1tb":590000,"s26u-512gb":590000,"s26p-256gb":590000,"s26p-512gb":590000,"s26-256gb":590000,"s26-512gb":590000,"fold8-256gb":590000,"fold8-512gb":590000,"fold8-1tb":590000,"ipduo-1tb":400000,"ipduo-512gb":400000,"ipduo-2tb":400000,"ipduo-256gb":400000,"wide9-128gb":373400,"ip17-512gb":430000,"ip17-256gb":430000,"ip18pm-512gb":180000,"ip18pm-2tb":180000,"ip18pm-256gb":180000,"ip18pm-1tb":180000,"ip18p-2tb":400000,"ip18p-1tb":400000,"ip18p-256gb":400000,"ip18p-512gb":400000,"s26fe-256gb":490000,"quantum7-128gb":340000,"flip8-256gb":490000,"fold8u-256gb":490000,"flip8-512gb":490000,"fold8u-1tb":490000,"fold8u-512gb":490000,"s25u-256gb":490000,"s25u-1tb":490000,"s25u-512gb":490000,"s25p-256gb":490000,"s25p-512gb":490000,"s25-256gb":490000,"s25-512gb":490000,"a37-128gb":154000,"flip7-256gb":490000,"flip7-512gb":490000,"ip17e-256gb":113000,"ip17e-512gb":113000,"s25fe-256gb":490000,"flip7fe-256gb":490000,"ip16-512gb":180000,"ip16-256gb":180000,"ip17p-512gb":430000,"ip17p-256gb":430000,"ip17p-1tb":430000,"fold7-256gb":490000,"fold7-512gb":490000,"fold7-1tb":490000,"s26n-256gb":740000},"베스트 109":{"a18-128gb":293400,"a17-128gb":130000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":580000,"s25edge-512gb":580000,"s26u-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26p-256gb":600000,"s26p-512gb":600000,"s26-256gb":600000,"s26-512gb":600000,"fold8-256gb":600000,"fold8-512gb":600000,"fold8-1tb":600000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"wide9-128gb":373400,"ip17-512gb":450000,"ip17-256gb":450000,"ip18pm-512gb":220000,"ip18pm-2tb":220000,"ip18pm-256gb":220000,"ip18pm-1tb":220000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-256gb":450000,"ip18p-512gb":450000,"s26fe-256gb":500000,"quantum7-128gb":357000,"flip8-256gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"fold8u-1tb":500000,"fold8u-512gb":500000,"s25u-256gb":500000,"s25u-1tb":500000,"s25u-512gb":500000,"s25p-256gb":500000,"s25p-512gb":500000,"s25-256gb":500000,"s25-512gb":500000,"a37-128gb":170000,"flip7-256gb":500000,"flip7-512gb":500000,"ip17e-256gb":128000,"ip17e-512gb":128000,"s25fe-256gb":500000,"flip7fe-256gb":500000,"ip16-512gb":220000,"ip16-256gb":220000,"ip17p-512gb":450000,"ip17p-256gb":450000,"ip17p-1tb":450000,"fold7-256gb":500000,"fold7-512gb":500000,"fold7-1tb":500000,"ip16-128gb":220000,"s26n-256gb":750000},"베스트 Pro":{"a18-128gb":293400,"a17-128gb":130000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":580000,"s25edge-512gb":580000,"s26u-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26p-256gb":600000,"s26p-512gb":600000,"s26-256gb":600000,"s26-512gb":600000,"fold8-256gb":600000,"fold8-512gb":600000,"fold8-1tb":600000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"wide9-128gb":373400,"ip17-512gb":450000,"ip17-256gb":450000,"ip18pm-512gb":244000,"ip18pm-2tb":244000,"ip18pm-256gb":244000,"ip18pm-1tb":244000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-256gb":450000,"ip18p-512gb":450000,"s26fe-256gb":500000,"quantum7-128gb":371000,"flip8-256gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"fold8u-1tb":500000,"fold8u-512gb":500000,"s25u-256gb":500000,"s25u-1tb":500000,"s25u-512gb":500000,"s25p-256gb":500000,"s25p-512gb":500000,"s25-256gb":500000,"s25-512gb":500000,"a37-128gb":170000,"flip7-256gb":500000,"flip7-512gb":500000,"ip17e-256gb":134000,"ip17e-512gb":134000,"s25fe-256gb":500000,"flip7fe-256gb":500000,"ip16-512gb":244000,"ip16-256gb":244000,"ip17p-512gb":450000,"ip17p-256gb":450000,"ip17p-1tb":450000,"fold7-256gb":500000,"fold7-512gb":500000,"fold7-1tb":500000,"s26n-256gb":750000},"베스트 Max":{"a18-128gb":293400,"a17-128gb":130000,"ipair-512gb":650000,"ipair-256gb":650000,"ipair-1tb":650000,"s25edge-256gb":580000,"s25edge-512gb":580000,"s26u-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26p-256gb":600000,"s26p-512gb":600000,"s26-256gb":600000,"s26-512gb":600000,"fold8-256gb":600000,"fold8-512gb":600000,"fold8-1tb":600000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"wide9-128gb":373400,"ip17-512gb":450000,"ip17-256gb":450000,"ip18pm-512gb":260000,"ip18pm-2tb":260000,"ip18pm-256gb":260000,"ip18pm-1tb":260000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-256gb":450000,"ip18p-512gb":450000,"s26fe-256gb":500000,"quantum7-128gb":380000,"flip8-256gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"fold8u-1tb":500000,"fold8u-512gb":500000,"s25u-256gb":500000,"s25u-1tb":500000,"s25u-512gb":500000,"s25p-256gb":500000,"s25p-512gb":500000,"s25-256gb":500000,"s25-512gb":500000,"a37-128gb":170000,"flip7-256gb":500000,"flip7-512gb":500000,"ip17e-256gb":138000,"ip17e-512gb":138000,"s25fe-256gb":500000,"flip7fe-256gb":500000,"ip16-512gb":260000,"ip16-256gb":260000,"ip17p-512gb":450000,"ip17p-256gb":450000,"ip17p-1tb":450000,"fold7-256gb":500000,"fold7-512gb":500000,"fold7-1tb":500000,"s26n-256gb":750000}},
      lgu: {"플러스플랜 130":{"a37-128gb":400000,"s25edge-256gb":600000,"s25edge-512gb":600000,"buddy5-128gb":400000,"ip17-256gb":550000,"ip17-512gb":550000,"s25u-512gb":500000,"s26u-512gb":600000,"s25-256gb":500000,"fold8u-1tb":700000,"flip8-512gb":700000,"fold8u-256gb":700000,"s26p-256gb":600000,"s25-512gb":500000,"s25p-512gb":500000,"fold8-256gb":600000,"s26-512gb":600000,"fold8-1tb":600000,"s26p-512gb":600000,"flip7-256gb":500000,"fold8-512gb":600000,"s25p-256gb":500000,"s26-256gb":600000,"s25u-1tb":500000,"s25u-256gb":500000,"s26fe-256gb":500000,"s26u-1tb":600000,"s26u-256gb":600000,"flip8-256gb":700000,"fold8u-512gb":700000,"ip17p-256gb":550000,"ipair-256gb":550000,"ip16-512gb":450000,"ip16-128gb":450000,"ip16-256gb":450000,"g57-128gb":330000,"ip18p-1tb":450000,"ipduo-1tb":450000,"ip18p-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"ipduo-512gb":450000,"ip18p-2tb":450000,"ip18p-256gb":450000,"a18-128gb":151000,"ip18pm-256gb":230000,"ip18pm-2tb":230000,"ip18pm-512gb":230000,"ip18pm-1tb":230000},"플러스플랜 115":{"a37-128gb":400000,"s25edge-256gb":600000,"s25edge-512gb":600000,"buddy5-128gb":400000,"ip17-256gb":550000,"ip17-512gb":550000,"s25u-512gb":500000,"s26u-512gb":600000,"s25-256gb":500000,"fold8u-1tb":700000,"flip8-512gb":700000,"fold8u-256gb":700000,"s26p-256gb":600000,"s25-512gb":500000,"s25p-512gb":500000,"fold8-256gb":600000,"s26-512gb":600000,"fold8-1tb":600000,"s26p-512gb":600000,"flip7-256gb":500000,"fold8-512gb":600000,"s25p-256gb":500000,"s26-256gb":600000,"s25u-1tb":500000,"s25u-256gb":500000,"s26fe-256gb":500000,"s26u-1tb":600000,"s26u-256gb":600000,"flip8-256gb":700000,"fold8u-512gb":700000,"ip17p-256gb":550000,"ipair-256gb":550000,"ip16-512gb":450000,"ip16-128gb":450000,"ip16-256gb":450000,"g57-128gb":330000,"ip18p-1tb":450000,"ipduo-1tb":450000,"ip18p-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"ipduo-512gb":450000,"ip18p-2tb":450000,"ip18p-256gb":450000,"a18-128gb":151000,"ip18pm-256gb":204000,"ip18pm-2tb":204000,"ip18pm-512gb":204000,"ip18pm-1tb":204000},"플러스플랜 105":{"a37-128gb":400000,"s25edge-256gb":600000,"s25edge-512gb":600000,"buddy5-128gb":400000,"ip17-256gb":550000,"ip17-512gb":550000,"s25u-512gb":500000,"s26u-512gb":600000,"s25-256gb":500000,"fold8u-1tb":700000,"flip8-512gb":700000,"fold8u-256gb":700000,"s26p-256gb":600000,"s25-512gb":500000,"s25p-512gb":500000,"fold8-256gb":600000,"s26-512gb":600000,"fold8-1tb":600000,"s26p-512gb":600000,"flip7-256gb":500000,"fold8-512gb":600000,"s25p-256gb":500000,"s26-256gb":600000,"s25u-1tb":500000,"s25u-256gb":500000,"s26fe-256gb":500000,"s26u-1tb":600000,"s26u-256gb":600000,"flip8-256gb":700000,"fold8u-512gb":700000,"ip17p-256gb":550000,"ipair-256gb":550000,"ip16-512gb":450000,"ip16-128gb":450000,"ip16-256gb":450000,"g57-128gb":330000,"ip18p-1tb":450000,"ipduo-1tb":450000,"ip18p-512gb":450000,"ipduo-2tb":450000,"ipduo-256gb":450000,"ipduo-512gb":450000,"ip18p-2tb":450000,"ip18p-256gb":450000,"a18-128gb":151000,"ip18pm-256gb":186000,"ip18pm-2tb":186000,"ip18pm-512gb":186000,"ip18pm-1tb":186000},"플러스플랜 95":{"a37-128gb":400000,"s25edge-256gb":600000,"s25edge-512gb":600000,"buddy5-128gb":400000,"ip17-256gb":550000,"ip17-512gb":550000,"s25u-512gb":500000,"s26u-512gb":600000,"s25-256gb":500000,"fold8u-1tb":700000,"flip8-512gb":700000,"fold8u-256gb":700000,"s26p-256gb":600000,"s25-512gb":500000,"s25p-512gb":500000,"fold8-256gb":600000,"s26-512gb":600000,"fold8-1tb":600000,"s26p-512gb":600000,"flip7-256gb":500000,"fold8-512gb":600000,"s25p-256gb":500000,"s26-256gb":600000,"s25u-1tb":500000,"s25u-256gb":500000,"s26fe-256gb":500000,"s26u-1tb":600000,"s26u-256gb":600000,"flip8-256gb":700000,"fold8u-512gb":700000,"ip17p-256gb":450000,"ipair-256gb":450000,"ip16-512gb":450000,"ip16-128gb":450000,"ip16-256gb":450000,"g57-128gb":330000,"ip18p-1tb":400000,"ipduo-1tb":400000,"ip18p-512gb":400000,"ipduo-2tb":400000,"ipduo-256gb":400000,"ipduo-512gb":400000,"ip18p-2tb":400000,"ip18p-256gb":400000,"a18-128gb":151000,"ip18pm-256gb":168000,"ip18pm-2tb":168000,"ip18pm-512gb":168000,"ip18pm-1tb":168000},"데이터플랜 MAX":{"a37-128gb":400000,"s25edge-256gb":600000,"s25edge-512gb":600000,"buddy5-128gb":400000,"ip17-256gb":550000,"ip17-512gb":550000,"s25u-512gb":500000,"s26u-512gb":600000,"s25-256gb":500000,"fold8u-1tb":700000,"flip8-512gb":700000,"fold8u-256gb":700000,"s26p-256gb":600000,"s25-512gb":500000,"s25p-512gb":500000,"fold8-256gb":600000,"s26-512gb":600000,"fold8-1tb":600000,"s26p-512gb":600000,"flip7-256gb":500000,"fold8-512gb":600000,"s25p-256gb":500000,"s26-256gb":600000,"s25u-1tb":500000,"s25u-256gb":500000,"s26fe-256gb":500000,"s26u-1tb":600000,"s26u-256gb":600000,"flip8-256gb":700000,"fold8u-512gb":700000,"ip17p-256gb":550000,"ipair-256gb":550000,"ip16-512gb":450000,"ip16-128gb":450000,"ip16-256gb":450000,"g57-128gb":330000,"ip18p-1tb":300000,"ipduo-1tb":300000,"ip18p-512gb":300000,"ipduo-2tb":300000,"ipduo-256gb":300000,"ipduo-512gb":300000,"ip18p-2tb":300000,"ip18p-256gb":300000,"a18-128gb":151000,"ip18pm-256gb":151000,"ip18pm-2tb":151000,"ip18pm-512gb":151000,"ip18pm-1tb":151000},"데이터플랜 150GB":{"a37-128gb":395000,"s25edge-256gb":529000,"s25edge-512gb":529000,"buddy5-128gb":400000,"ip17-256gb":488000,"ip17-512gb":488000,"s25u-512gb":442000,"s26u-512gb":442000,"s25-256gb":442000,"fold8u-1tb":442000,"flip8-512gb":442000,"fold8u-256gb":442000,"s26p-256gb":442000,"s25-512gb":442000,"s25p-512gb":442000,"fold8-256gb":442000,"s26-512gb":442000,"fold8-1tb":442000,"s26p-512gb":442000,"flip7-256gb":442000,"fold8-512gb":442000,"s25p-256gb":442000,"s26-256gb":442000,"s25u-1tb":442000,"s25u-256gb":442000,"s26fe-256gb":442000,"s26u-1tb":442000,"s26u-256gb":442000,"flip8-256gb":442000,"fold8u-512gb":442000,"ip17p-256gb":400000,"ipair-256gb":400000,"ip16-512gb":400000,"ip16-128gb":400000,"ip16-256gb":400000,"g57-128gb":330000,"ip18p-1tb":267000,"ipduo-1tb":267000,"ip18p-512gb":267000,"ipduo-2tb":267000,"ipduo-256gb":267000,"ipduo-512gb":267000,"ip18p-2tb":267000,"ip18p-256gb":267000,"a18-128gb":151000,"ip18pm-256gb":133000,"ip18pm-2tb":133000,"ip18pm-512gb":133000,"ip18pm-1tb":133000},"데이터플랜 125GB":{"a37-128gb":369000,"s25edge-256gb":494000,"s25edge-512gb":494000,"buddy5-128gb":400000,"ip17-256gb":457000,"ip17-512gb":457000,"s25u-512gb":414000,"s26u-512gb":414000,"s25-256gb":414000,"fold8u-1tb":414000,"flip8-512gb":414000,"fold8u-256gb":414000,"s26p-256gb":414000,"s25-512gb":414000,"s25p-512gb":414000,"fold8-256gb":414000,"s26-512gb":414000,"fold8-1tb":414000,"s26p-512gb":414000,"flip7-256gb":414000,"fold8-512gb":414000,"s25p-256gb":414000,"s26-256gb":414000,"s25u-1tb":414000,"s25u-256gb":414000,"s26fe-256gb":414000,"s26u-1tb":414000,"s26u-256gb":414000,"flip8-256gb":414000,"fold8u-512gb":414000,"ip17p-256gb":375000,"ipair-256gb":375000,"ip16-512gb":375000,"ip16-128gb":375000,"ip16-256gb":375000,"g57-128gb":330000,"ip18p-1tb":251000,"ipduo-1tb":251000,"ip18p-512gb":251000,"ipduo-2tb":251000,"ipduo-256gb":251000,"ipduo-512gb":251000,"ip18p-2tb":251000,"ip18p-256gb":251000,"a18-128gb":151000,"ip18pm-256gb":124000,"ip18pm-2tb":124000,"ip18pm-512gb":124000,"ip18pm-1tb":124000},"데이터플랜 95GB":{"a37-128gb":358000,"s25edge-256gb":480000,"s25edge-512gb":480000,"buddy5-128gb":400000,"ip17-256gb":444000,"ip17-512gb":444000,"s25u-512gb":402000,"s26u-512gb":402000,"s25-256gb":402000,"fold8u-1tb":402000,"flip8-512gb":402000,"fold8u-256gb":402000,"s26p-256gb":402000,"s25-512gb":402000,"s25p-512gb":402000,"fold8-256gb":402000,"s26-512gb":402000,"fold8-1tb":402000,"s26p-512gb":402000,"flip7-256gb":402000,"fold8-512gb":402000,"s25p-256gb":402000,"s26-256gb":402000,"s25u-1tb":402000,"s25u-256gb":402000,"s26fe-256gb":402000,"s26u-1tb":402000,"s26u-256gb":402000,"flip8-256gb":402000,"fold8u-512gb":402000,"ip17p-256gb":365000,"ipair-256gb":365000,"ip16-512gb":365000,"ip16-128gb":365000,"ip16-256gb":365000,"g57-128gb":330000,"ip18p-1tb":244000,"ipduo-1tb":244000,"ip18p-512gb":244000,"ipduo-2tb":244000,"ipduo-256gb":244000,"ipduo-512gb":244000,"ip18p-2tb":244000,"ip18p-256gb":244000,"a18-128gb":148000,"ip18pm-256gb":121000,"ip18pm-2tb":121000,"ip18pm-512gb":121000,"ip18pm-1tb":121000},"데이터플랜 80GB":{"a37-128gb":348000,"s25edge-256gb":466000,"s25edge-512gb":466000,"buddy5-128gb":400000,"ip17-256gb":432000,"ip17-512gb":432000,"s25u-512gb":390000,"s26u-512gb":390000,"s25-256gb":390000,"fold8u-1tb":390000,"flip8-512gb":390000,"fold8u-256gb":390000,"s26p-256gb":390000,"s25-512gb":390000,"s25p-512gb":390000,"fold8-256gb":390000,"s26-512gb":390000,"fold8-1tb":390000,"s26p-512gb":390000,"flip7-256gb":390000,"fold8-512gb":390000,"s25p-256gb":390000,"s26-256gb":390000,"s25u-1tb":390000,"s25u-256gb":390000,"s26fe-256gb":390000,"s26u-1tb":390000,"s26u-256gb":390000,"flip8-256gb":390000,"fold8u-512gb":390000,"ip17p-256gb":355000,"ipair-256gb":355000,"ip16-512gb":355000,"ip16-256gb":355000,"g57-128gb":330000,"ip18p-1tb":238000,"ipduo-1tb":238000,"ip18p-512gb":238000,"ipduo-2tb":238000,"ipduo-256gb":238000,"ipduo-512gb":238000,"ip18p-2tb":238000,"ip18p-256gb":238000,"a18-128gb":144000,"ip18pm-256gb":117000,"ip18pm-2tb":117000,"ip18pm-512gb":117000,"ip18pm-1tb":117000},"데이터플랜 50GB":{"a37-128gb":332000,"s25edge-256gb":445000,"s25edge-512gb":445000,"buddy5-128gb":400000,"ip17-256gb":413000,"ip17-512gb":413000,"s25u-512gb":373000,"s26u-512gb":373000,"s25-256gb":373000,"fold8u-1tb":373000,"flip8-512gb":373000,"fold8u-256gb":373000,"s26p-256gb":373000,"s25-512gb":373000,"s25p-512gb":373000,"fold8-256gb":373000,"s26-512gb":373000,"fold8-1tb":373000,"s26p-512gb":373000,"flip7-256gb":373000,"fold8-512gb":373000,"s25p-256gb":373000,"s26-256gb":373000,"s25u-1tb":373000,"s25u-256gb":373000,"s26fe-256gb":373000,"s26u-1tb":373000,"s26u-256gb":373000,"flip8-256gb":373000,"fold8u-512gb":373000,"ip17p-256gb":339000,"ipair-256gb":339000,"ip16-512gb":339000,"ip16-128gb":339000,"ip16-256gb":339000,"g57-128gb":330000,"ip18p-1tb":228000,"ipduo-1tb":228000,"ip18p-512gb":228000,"ipduo-2tb":228000,"ipduo-256gb":228000,"ipduo-512gb":228000,"ip18p-2tb":228000,"ip18p-256gb":228000,"a18-128gb":138000,"ip18pm-256gb":112000,"ip18pm-2tb":112000,"ip18pm-512gb":112000,"ip18pm-1tb":112000},"데이터플랜 31GB":{"a37-128gb":321000,"s25edge-256gb":431000,"s25edge-512gb":431000,"buddy5-128gb":400000,"ip17-256gb":401000,"ip17-512gb":401000,"s25u-512gb":361000,"s26u-512gb":361000,"s25-256gb":361000,"fold8u-1tb":361000,"flip8-512gb":361000,"fold8u-256gb":361000,"s26p-256gb":361000,"s25-512gb":361000,"s25p-512gb":361000,"fold8-256gb":361000,"s26-512gb":361000,"fold8-1tb":361000,"s26p-512gb":361000,"flip7-256gb":361000,"fold8-512gb":361000,"s25p-256gb":361000,"s26-256gb":361000,"s25u-1tb":361000,"s25u-256gb":361000,"s26fe-256gb":361000,"s26u-1tb":361000,"s26u-256gb":361000,"flip8-256gb":361000,"fold8u-512gb":361000,"ip17p-256gb":401000,"ipair-256gb":401000,"ip16-512gb":329000,"ip16-128gb":329000,"ip16-256gb":329000,"g57-128gb":330000,"ip18p-1tb":221000,"ipduo-1tb":221000,"ip18p-512gb":221000,"ipduo-2tb":221000,"ipduo-256gb":221000,"ipduo-512gb":221000,"ip18p-2tb":221000,"ip18p-256gb":221000,"a18-128gb":133000,"ip18pm-256gb":108000,"ip18pm-2tb":108000,"ip18pm-512gb":108000,"ip18pm-1tb":108000},"데이터플랜 24GB":{"a37-128gb":311000,"s25edge-256gb":417000,"s25edge-512gb":417000,"buddy5-128gb":400000,"ip17-256gb":389000,"ip17-512gb":389000,"s25u-512gb":350000,"s26u-512gb":350000,"s25-256gb":350000,"fold8u-1tb":350000,"flip8-512gb":350000,"fold8u-256gb":350000,"s26p-256gb":350000,"s25-512gb":350000,"s25p-512gb":350000,"fold8-256gb":350000,"s26-512gb":350000,"fold8-1tb":350000,"s26p-512gb":350000,"flip7-256gb":350000,"fold8-512gb":350000,"s25p-256gb":350000,"s26-256gb":350000,"s25u-1tb":350000,"s25u-256gb":350000,"s26fe-256gb":350000,"s26u-1tb":350000,"s26u-256gb":350000,"flip8-256gb":350000,"fold8u-512gb":350000,"ip17p-256gb":319000,"ipair-256gb":319000,"ip16-512gb":319000,"ip16-128gb":319000,"ip16-256gb":319000,"g57-128gb":330000,"ip18p-1tb":215000,"ipduo-1tb":215000,"ip18p-512gb":215000,"ipduo-2tb":215000,"ipduo-256gb":215000,"ipduo-512gb":215000,"ip18p-2tb":215000,"ip18p-256gb":215000,"a18-128gb":129000,"ip18pm-256gb":105000,"ip18pm-2tb":105000,"ip18pm-512gb":105000,"ip18pm-1tb":105000},"데이터플랜 14GB":{"a37-128gb":300000,"s25edge-256gb":388000,"s25edge-512gb":388000,"buddy5-128gb":400000,"ip17-256gb":364000,"ip17-512gb":364000,"s25u-512gb":326000,"s26u-512gb":326000,"s25-256gb":326000,"fold8u-1tb":326000,"flip8-512gb":326000,"fold8u-256gb":326000,"s26p-256gb":326000,"s25-512gb":326000,"s25p-512gb":326000,"fold8-256gb":326000,"s26-512gb":326000,"fold8-1tb":326000,"s26p-512gb":326000,"flip7-256gb":326000,"fold8-512gb":326000,"s25p-256gb":326000,"s26-256gb":326000,"s25u-1tb":326000,"s25u-256gb":326000,"s26fe-256gb":326000,"s26u-1tb":326000,"s26u-256gb":326000,"flip8-256gb":326000,"fold8u-512gb":326000,"ip17p-256gb":299000,"ipair-256gb":299000,"ip16-512gb":299000,"ip16-128gb":299000,"ip16-256gb":299000,"g57-128gb":330000,"ip18p-1tb":202000,"ipduo-1tb":202000,"ip18p-512gb":202000,"ipduo-2tb":202000,"ipduo-256gb":202000,"ipduo-512gb":202000,"ip18p-2tb":202000,"ip18p-256gb":202000,"a18-128gb":120000,"ip18pm-256gb":98000,"ip18pm-2tb":98000,"ip18pm-512gb":98000,"ip18pm-1tb":98000},"데이터플랜 9GB":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜 5GB":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜 1.5GB":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":188000,"ipair-256gb":188000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜 750MB":{"a37-128gb":158000,"s25edge-256gb":205000,"s25edge-512gb":205000,"buddy5-128gb":186000,"ip17-256gb":202000,"ip17-512gb":202000,"s25u-512gb":175000,"s26u-512gb":175000,"s25-256gb":175000,"fold8u-1tb":175000,"flip8-512gb":175000,"fold8u-256gb":175000,"s26p-256gb":175000,"s25-512gb":175000,"s25p-512gb":175000,"fold8-256gb":175000,"s26-512gb":175000,"fold8-1tb":175000,"s26p-512gb":175000,"flip7-256gb":175000,"fold8-512gb":175000,"s25p-256gb":175000,"s26-256gb":175000,"s25u-1tb":175000,"s25u-256gb":175000,"s26fe-256gb":175000,"s26u-1tb":175000,"s26u-256gb":175000,"flip8-256gb":175000,"fold8u-512gb":175000,"ip17p-256gb":202000,"ipair-256gb":202000,"ip16-512gb":168000,"ip16-128gb":168000,"ip16-256gb":168000,"g57-128gb":134000,"ip18p-1tb":116000,"ipduo-1tb":116000,"ip18p-512gb":116000,"ipduo-2tb":116000,"ipduo-256gb":116000,"ipduo-512gb":116000,"ip18p-2tb":116000,"ip18p-256gb":116000,"a18-128gb":64000,"ip18pm-256gb":52000,"ip18pm-2tb":52000,"ip18pm-512gb":52000,"ip18pm-1tb":52000},"데이터플랜 300MB":{"a18-128gb":62000},"데이터플랜300MB (시니어+0.7GB)":{"a18-128gb":62000},"데이터플랜750MB (시니어+0.5GB)":{"a37-128gb":158000,"s25edge-256gb":205000,"s25edge-512gb":205000,"buddy5-128gb":186000,"ip17-256gb":202000,"ip17-512gb":202000,"s25u-512gb":175000,"s26u-512gb":175000,"s25-256gb":175000,"fold8u-1tb":175000,"flip8-512gb":175000,"fold8u-256gb":175000,"s26p-256gb":175000,"s25-512gb":175000,"s25p-512gb":175000,"fold8-256gb":175000,"s26-512gb":175000,"fold8-1tb":175000,"s26p-512gb":175000,"flip7-256gb":175000,"fold8-512gb":175000,"s25p-256gb":175000,"s26-256gb":175000,"s25u-1tb":175000,"s25u-256gb":175000,"s26fe-256gb":175000,"s26u-1tb":175000,"s26u-256gb":175000,"flip8-256gb":175000,"fold8u-512gb":175000,"ip17p-256gb":202000,"ipair-256gb":202000,"ip16-512gb":168000,"ip16-128gb":168000,"ip16-256gb":168000,"g57-128gb":134000,"ip18p-1tb":116000,"ipduo-1tb":116000,"ip18p-512gb":116000,"ipduo-2tb":116000,"ipduo-256gb":116000,"ipduo-512gb":116000,"ip18p-2tb":116000,"ip18p-256gb":116000,"a18-128gb":64000,"ip18pm-256gb":52000,"ip18pm-2tb":52000,"ip18pm-512gb":52000,"ip18pm-1tb":52000},"데이터플랜1.5GB (시니어+1GB)":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":188000,"ipair-256gb":188000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜5GB (시니어+3GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜9GB (시니어+3GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜300MB (키즈+0.7GB)":{"a18-128gb":62000},"데이터플랜750MB (키즈+2.5GB)":{"a37-128gb":158000,"s25edge-256gb":205000,"s25edge-512gb":205000,"buddy5-128gb":186000,"ip17-256gb":202000,"ip17-512gb":202000,"s25u-512gb":175000,"s26u-512gb":175000,"s25-256gb":175000,"fold8u-1tb":175000,"flip8-512gb":175000,"fold8u-256gb":175000,"s26p-256gb":175000,"s25-512gb":175000,"s25p-512gb":175000,"fold8-256gb":175000,"s26-512gb":175000,"fold8-1tb":175000,"s26p-512gb":175000,"flip7-256gb":175000,"fold8-512gb":175000,"s25p-256gb":175000,"s26-256gb":175000,"s25u-1tb":175000,"s25u-256gb":175000,"s26fe-256gb":175000,"s26u-1tb":175000,"s26u-256gb":175000,"flip8-256gb":175000,"fold8u-512gb":175000,"ip17p-256gb":202000,"ipair-256gb":202000,"ip16-512gb":168000,"ip16-128gb":168000,"ip16-256gb":168000,"g57-128gb":134000,"ip18p-1tb":116000,"ipduo-1tb":116000,"ip18p-512gb":116000,"ipduo-2tb":116000,"ipduo-256gb":116000,"ipduo-512gb":116000,"ip18p-2tb":116000,"ip18p-256gb":116000,"a18-128gb":64000,"ip18pm-256gb":52000,"ip18pm-2tb":52000,"ip18pm-512gb":52000,"ip18pm-1tb":52000},"데이터플랜1.5GB (키즈+3.5GB)":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":227000,"ipair-256gb":227000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜5GB (키즈+1GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜9GB (키즈+1GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜300MB (청소년+0.7GB)":{"a18-128gb":62000},"데이터플랜750MB (청소년+0.5GB)":{"a37-128gb":158000,"s25edge-256gb":205000,"s25edge-512gb":205000,"buddy5-128gb":186000,"ip17-256gb":202000,"ip17-512gb":202000,"s25u-512gb":175000,"s26u-512gb":175000,"s25-256gb":175000,"fold8u-1tb":175000,"flip8-512gb":175000,"fold8u-256gb":175000,"s26p-256gb":175000,"s25-512gb":175000,"s25p-512gb":175000,"fold8-256gb":175000,"s26-512gb":175000,"fold8-1tb":175000,"s26p-512gb":175000,"flip7-256gb":175000,"fold8-512gb":175000,"s25p-256gb":175000,"s26-256gb":175000,"s25u-1tb":175000,"s25u-256gb":175000,"s26fe-256gb":175000,"s26u-1tb":175000,"s26u-256gb":175000,"flip8-256gb":175000,"fold8u-512gb":175000,"ip17p-256gb":202000,"ipair-256gb":202000,"ip16-512gb":168000,"ip16-128gb":168000,"ip16-256gb":168000,"g57-128gb":134000,"ip18p-1tb":116000,"ipduo-1tb":116000,"ip18p-512gb":116000,"ipduo-2tb":116000,"ipduo-256gb":116000,"ipduo-512gb":116000,"ip18p-2tb":116000,"ip18p-256gb":116000,"a18-128gb":64000,"ip18pm-256gb":52000,"ip18pm-2tb":52000,"ip18pm-512gb":52000,"ip18pm-1tb":52000},"데이터플랜1.5GB (청소년+1GB)":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":188000,"ipair-256gb":188000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜5GB (청소년+2GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜9GB (청소년+2GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜1.5GB (유쓰+0.5GB)":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":188000,"ipair-256gb":188000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜5GB (유쓰+4GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜9GB (유쓰+6GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜14GB (유쓰+12GB)":{"a37-128gb":300000,"s25edge-256gb":388000,"s25edge-512gb":388000,"buddy5-128gb":400000,"ip17-256gb":364000,"ip17-512gb":364000,"s25u-512gb":326000,"s26u-512gb":326000,"s25-256gb":326000,"fold8u-1tb":326000,"flip8-512gb":326000,"fold8u-256gb":326000,"s26p-256gb":326000,"s25-512gb":326000,"s25p-512gb":326000,"fold8-256gb":326000,"s26-512gb":326000,"fold8-1tb":326000,"s26p-512gb":326000,"flip7-256gb":326000,"fold8-512gb":326000,"s25p-256gb":326000,"s26-256gb":326000,"s25u-1tb":326000,"s25u-256gb":326000,"s26fe-256gb":326000,"s26u-1tb":326000,"s26u-256gb":326000,"flip8-256gb":326000,"fold8u-512gb":326000,"ip17p-256gb":299000,"ipair-256gb":299000,"ip16-512gb":299000,"ip16-128gb":299000,"ip16-256gb":299000,"g57-128gb":330000,"ip18p-1tb":202000,"ipduo-1tb":202000,"ip18p-512gb":202000,"ipduo-2tb":202000,"ipduo-256gb":202000,"ipduo-512gb":202000,"ip18p-2tb":202000,"ip18p-256gb":202000,"a18-128gb":120000,"ip18pm-256gb":98000,"ip18pm-2tb":98000,"ip18pm-512gb":98000,"ip18pm-1tb":98000},"데이터플랜24GB (유쓰+12GB)":{"a37-128gb":311000,"s25edge-256gb":417000,"s25edge-512gb":417000,"buddy5-128gb":400000,"ip17-256gb":389000,"ip17-512gb":389000,"s25u-512gb":350000,"s26u-512gb":350000,"s25-256gb":350000,"fold8u-1tb":350000,"flip8-512gb":350000,"fold8u-256gb":350000,"s26p-256gb":350000,"s25-512gb":350000,"s25p-512gb":350000,"fold8-256gb":350000,"s26-512gb":350000,"fold8-1tb":350000,"s26p-512gb":350000,"flip7-256gb":350000,"fold8-512gb":350000,"s25p-256gb":350000,"s26-256gb":350000,"s25u-1tb":350000,"s25u-256gb":350000,"s26fe-256gb":350000,"s26u-1tb":350000,"s26u-256gb":350000,"flip8-256gb":350000,"fold8u-512gb":350000,"ip17p-256gb":319000,"ipair-256gb":319000,"ip16-512gb":319000,"ip16-128gb":319000,"ip16-256gb":319000,"g57-128gb":330000,"ip18p-1tb":215000,"ipduo-1tb":215000,"ip18p-512gb":215000,"ipduo-2tb":215000,"ipduo-256gb":215000,"ipduo-512gb":215000,"ip18p-2tb":215000,"ip18p-256gb":215000,"a18-128gb":129000,"ip18pm-256gb":105000,"ip18pm-2tb":105000,"ip18pm-512gb":105000,"ip18pm-1tb":105000},"LTE 키즈 22":{"a18-128gb":49000},"LTE 현역병사 데이터 33":{"a37-128gb":180000,"s25edge-256gb":233000,"s25edge-512gb":233000,"buddy5-128gb":200000,"ip17-256gb":227000,"ip17-512gb":227000,"s25u-512gb":198000,"s26u-512gb":198000,"s25-256gb":198000,"fold8u-1tb":198000,"flip8-512gb":198000,"fold8u-256gb":198000,"s26p-256gb":198000,"s25-512gb":198000,"s25p-512gb":198000,"fold8-256gb":198000,"s26-512gb":198000,"fold8-1tb":198000,"s26p-512gb":198000,"flip7-256gb":198000,"fold8-512gb":198000,"s25p-256gb":198000,"s26-256gb":198000,"s25u-1tb":198000,"s25u-256gb":198000,"s26fe-256gb":198000,"s26u-1tb":198000,"s26u-256gb":198000,"flip8-256gb":198000,"fold8u-512gb":198000,"ip17p-256gb":227000,"ipair-256gb":227000,"ip16-512gb":188000,"ip16-128gb":188000,"ip16-256gb":188000,"g57-128gb":153000,"ip18p-1tb":129000,"ipduo-1tb":129000,"ip18p-512gb":129000,"ipduo-2tb":129000,"ipduo-256gb":129000,"ipduo-512gb":129000,"ip18p-2tb":129000,"ip18p-256gb":129000,"a18-128gb":73000,"ip18pm-256gb":59000,"ip18pm-2tb":59000,"ip18pm-512gb":59000,"ip18pm-1tb":59000},"데이터플랜150GB (Uth+60GB)":{"a37-128gb":395000,"s25edge-256gb":529000,"s25edge-512gb":529000,"buddy5-128gb":400000,"ip17-256gb":488000,"ip17-512gb":488000,"s25u-512gb":442000,"s26u-512gb":442000,"s25-256gb":442000,"fold8u-1tb":442000,"flip8-512gb":442000,"fold8u-256gb":442000,"s26p-256gb":442000,"s25-512gb":442000,"s25p-512gb":442000,"fold8-256gb":442000,"s26-512gb":442000,"fold8-1tb":442000,"s26p-512gb":442000,"flip7-256gb":442000,"fold8-512gb":442000,"s25p-256gb":442000,"s26-256gb":442000,"s25u-1tb":442000,"s25u-256gb":442000,"s26fe-256gb":442000,"s26u-1tb":442000,"s26u-256gb":442000,"flip8-256gb":442000,"fold8u-512gb":442000,"ip17p-256gb":400000,"ipair-256gb":400000,"ip16-512gb":400000,"ip16-128gb":400000,"ip16-256gb":400000,"g57-128gb":330000,"ip18p-1tb":267000,"ipduo-1tb":267000,"ip18p-512gb":267000,"ipduo-2tb":267000,"ipduo-256gb":267000,"ipduo-512gb":267000,"ip18p-2tb":267000,"ip18p-256gb":267000,"a18-128gb":151000,"ip18pm-256gb":133000,"ip18pm-2tb":133000,"ip18pm-512gb":133000,"ip18pm-1tb":133000},"데이터플랜80GB (Uth+30GB)":{"a37-128gb":348000,"s25edge-256gb":466000,"s25edge-512gb":466000,"buddy5-128gb":400000,"ip17-256gb":432000,"ip17-512gb":432000,"s25u-512gb":390000,"s26u-512gb":390000,"s25-256gb":390000,"fold8u-1tb":390000,"flip8-512gb":390000,"fold8u-256gb":390000,"s26p-256gb":390000,"s25-512gb":390000,"s25p-512gb":390000,"fold8-256gb":390000,"s26-512gb":390000,"fold8-1tb":390000,"s26p-512gb":390000,"flip7-256gb":390000,"fold8-512gb":390000,"s25p-256gb":390000,"s26-256gb":390000,"s25u-1tb":390000,"s25u-256gb":390000,"s26fe-256gb":390000,"s26u-1tb":390000,"s26u-256gb":390000,"flip8-256gb":390000,"fold8u-512gb":390000,"ip17p-256gb":355000,"ipair-256gb":355000,"ip16-512gb":355000,"ip16-128gb":355000,"ip16-256gb":355000,"g57-128gb":330000,"ip18p-1tb":238000,"ipduo-1tb":238000,"ip18p-512gb":238000,"ipduo-2tb":238000,"ipduo-256gb":238000,"ipduo-512gb":238000,"ip18p-2tb":238000,"ip18p-256gb":238000,"a18-128gb":144000,"ip18pm-256gb":117000,"ip18pm-2tb":117000,"ip18pm-512gb":117000,"ip18pm-1tb":117000},"데이터플랜31GB (Uth+10GB)":{"a37-128gb":321000,"s25edge-256gb":431000,"s25edge-512gb":431000,"buddy5-128gb":400000,"ip17-256gb":401000,"ip17-512gb":401000,"s25u-512gb":361000,"s26u-512gb":361000,"s25-256gb":361000,"fold8u-1tb":361000,"flip8-512gb":361000,"fold8u-256gb":361000,"s26p-256gb":361000,"s25-512gb":361000,"s25p-512gb":361000,"fold8-256gb":361000,"s26-512gb":361000,"fold8-1tb":361000,"s26p-512gb":361000,"flip7-256gb":361000,"fold8-512gb":361000,"s25p-256gb":361000,"s26-256gb":361000,"s25u-1tb":361000,"s25u-256gb":361000,"s26fe-256gb":361000,"s26u-1tb":361000,"s26u-256gb":361000,"flip8-256gb":361000,"fold8u-512gb":361000,"ip17p-256gb":329000,"ipair-256gb":329000,"ip16-512gb":329000,"ip16-128gb":329000,"ip16-256gb":329000,"g57-128gb":330000,"ip18p-1tb":221000,"ipduo-1tb":221000,"ip18p-512gb":221000,"ipduo-2tb":221000,"ipduo-256gb":221000,"ipduo-512gb":221000,"ip18p-2tb":221000,"ip18p-256gb":221000,"a18-128gb":133000,"ip18pm-256gb":108000,"ip18pm-2tb":108000,"ip18pm-512gb":108000,"ip18pm-1tb":108000},"데이터플랜14GB (Uth+12GB)":{"a37-128gb":300000,"s25edge-256gb":388000,"s25edge-512gb":388000,"buddy5-128gb":400000,"ip17-256gb":364000,"ip17-512gb":364000,"s25u-512gb":326000,"s26u-512gb":326000,"s25-256gb":326000,"fold8u-1tb":326000,"flip8-512gb":326000,"fold8u-256gb":326000,"s26p-256gb":326000,"s25-512gb":326000,"s25p-512gb":326000,"fold8-256gb":326000,"s26-512gb":326000,"fold8-1tb":326000,"s26p-512gb":326000,"flip7-256gb":326000,"fold8-512gb":326000,"s25p-256gb":326000,"s26-256gb":326000,"s25u-1tb":326000,"s25u-256gb":326000,"s26fe-256gb":326000,"s26u-1tb":326000,"s26u-256gb":326000,"flip8-256gb":326000,"fold8u-512gb":326000,"ip17p-256gb":299000,"ipair-256gb":299000,"ip16-512gb":299000,"ip16-128gb":299000,"ip16-256gb":299000,"g57-128gb":330000,"ip18p-1tb":202000,"ipduo-1tb":202000,"ip18p-512gb":202000,"ipduo-2tb":202000,"ipduo-256gb":202000,"ipduo-512gb":202000,"ip18p-2tb":202000,"ip18p-256gb":202000,"a18-128gb":120000,"ip18pm-256gb":98000,"ip18pm-2tb":98000,"ip18pm-512gb":98000,"ip18pm-1tb":98000},"데이터플랜9GB (Uth+6GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜5GB (Uth+4GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000},"데이터플랜150GB (복지)":{"a37-128gb":395000,"s25edge-256gb":529000,"s25edge-512gb":529000,"buddy5-128gb":400000,"ip17-256gb":488000,"ip17-512gb":488000,"s25u-512gb":442000,"s26u-512gb":442000,"s25-256gb":442000,"fold8u-1tb":442000,"flip8-512gb":442000,"fold8u-256gb":442000,"s26p-256gb":442000,"s25-512gb":442000,"s25p-512gb":442000,"fold8-256gb":442000,"s26-512gb":442000,"fold8-1tb":442000,"s26p-512gb":442000,"flip7-256gb":442000,"fold8-512gb":442000,"s25p-256gb":442000,"s26-256gb":442000,"s25u-1tb":442000,"s25u-256gb":442000,"s26fe-256gb":442000,"s26u-1tb":442000,"s26u-256gb":442000,"flip8-256gb":442000,"fold8u-512gb":442000,"ip17p-256gb":400000,"ipair-256gb":400000,"ip16-512gb":400000,"ip16-128gb":400000,"ip16-256gb":400000,"g57-128gb":330000,"ip18p-1tb":267000,"ipduo-1tb":267000,"ip18p-512gb":267000,"ipduo-2tb":267000,"ipduo-256gb":267000,"ipduo-512gb":267000,"ip18p-2tb":267000,"ip18p-256gb":267000,"a18-128gb":151000,"ip18pm-256gb":133000,"ip18pm-2tb":133000,"ip18pm-512gb":133000,"ip18pm-1tb":133000},"데이터플랜125GB (복지)":{"a37-128gb":369000,"s25edge-256gb":494000,"s25edge-512gb":494000,"buddy5-128gb":400000,"ip17-256gb":457000,"ip17-512gb":457000,"s25u-512gb":414000,"s26u-512gb":414000,"s25-256gb":414000,"fold8u-1tb":414000,"flip8-512gb":414000,"fold8u-256gb":414000,"s26p-256gb":414000,"s25-512gb":414000,"s25p-512gb":414000,"fold8-256gb":414000,"s26-512gb":414000,"fold8-1tb":414000,"s26p-512gb":414000,"flip7-256gb":414000,"fold8-512gb":414000,"s25p-256gb":414000,"s26-256gb":414000,"s25u-1tb":414000,"s25u-256gb":414000,"s26fe-256gb":414000,"s26u-1tb":414000,"s26u-256gb":414000,"flip8-256gb":414000,"fold8u-512gb":414000,"ip17p-256gb":375000,"ipair-256gb":375000,"ip16-512gb":375000,"ip16-128gb":375000,"ip16-256gb":375000,"g57-128gb":330000,"ip18p-1tb":251000,"ipduo-1tb":251000,"ip18p-512gb":251000,"ipduo-2tb":251000,"ipduo-256gb":251000,"ipduo-512gb":251000,"ip18p-2tb":251000,"ip18p-256gb":251000,"a18-128gb":151000,"ip18pm-256gb":124000,"ip18pm-2tb":124000,"ip18pm-512gb":124000,"ip18pm-1tb":124000},"데이터플랜95GB (복지)":{"a37-128gb":358000,"s25edge-256gb":480000,"s25edge-512gb":480000,"buddy5-128gb":400000,"ip17-256gb":444000,"ip17-512gb":444000,"s25u-512gb":402000,"s26u-512gb":402000,"s25-256gb":402000,"fold8u-1tb":402000,"flip8-512gb":402000,"fold8u-256gb":402000,"s26p-256gb":402000,"s25-512gb":402000,"s25p-512gb":402000,"fold8-256gb":402000,"s26-512gb":402000,"fold8-1tb":402000,"s26p-512gb":402000,"flip7-256gb":402000,"fold8-512gb":402000,"s25p-256gb":402000,"s26-256gb":402000,"s25u-1tb":402000,"s25u-256gb":402000,"s26fe-256gb":402000,"s26u-1tb":402000,"s26u-256gb":402000,"flip8-256gb":402000,"fold8u-512gb":402000,"ip17p-256gb":365000,"ipair-256gb":365000,"ip16-512gb":365000,"ip16-128gb":365000,"ip16-256gb":365000,"g57-128gb":330000,"ip18p-1tb":244000,"ipduo-1tb":244000,"ip18p-512gb":244000,"ipduo-2tb":244000,"ipduo-256gb":244000,"ipduo-512gb":244000,"ip18p-2tb":244000,"ip18p-256gb":244000,"a18-128gb":148000,"ip18pm-256gb":121000,"ip18pm-2tb":121000,"ip18pm-512gb":121000,"ip18pm-1tb":121000},"데이터플랜80GB (복지)":{"a37-128gb":348000,"s25edge-256gb":466000,"s25edge-512gb":466000,"buddy5-128gb":400000,"ip17-256gb":432000,"ip17-512gb":432000,"s25u-512gb":390000,"s26u-512gb":390000,"s25-256gb":390000,"fold8u-1tb":390000,"flip8-512gb":390000,"fold8u-256gb":390000,"s26p-256gb":390000,"s25-512gb":390000,"s25p-512gb":390000,"fold8-256gb":390000,"s26-512gb":390000,"fold8-1tb":390000,"s26p-512gb":390000,"flip7-256gb":390000,"fold8-512gb":390000,"s25p-256gb":390000,"s26-256gb":390000,"s25u-1tb":390000,"s25u-256gb":390000,"s26fe-256gb":390000,"s26u-1tb":390000,"s26u-256gb":390000,"flip8-256gb":390000,"fold8u-512gb":390000,"ip17p-256gb":355000,"ipair-256gb":355000,"ip16-512gb":355000,"ip16-128gb":355000,"ip16-256gb":355000,"g57-128gb":330000,"ip18p-1tb":238000,"ipduo-1tb":238000,"ip18p-512gb":238000,"ipduo-2tb":238000,"ipduo-256gb":238000,"ipduo-512gb":238000,"ip18p-2tb":238000,"ip18p-256gb":238000,"a18-128gb":144000,"ip18pm-256gb":117000,"ip18pm-2tb":117000,"ip18pm-512gb":117000,"ip18pm-1tb":117000},"데이터플랜50GB (복지)":{"a37-128gb":332000,"s25edge-256gb":445000,"s25edge-512gb":445000,"buddy5-128gb":400000,"ip17-256gb":413000,"ip17-512gb":413000,"s25u-512gb":373000,"s26u-512gb":373000,"s25-256gb":373000,"fold8u-1tb":373000,"flip8-512gb":373000,"fold8u-256gb":373000,"s26p-256gb":373000,"s25-512gb":373000,"s25p-512gb":373000,"fold8-256gb":373000,"s26-512gb":373000,"fold8-1tb":373000,"s26p-512gb":373000,"flip7-256gb":373000,"fold8-512gb":373000,"s25p-256gb":373000,"s26-256gb":373000,"s25u-1tb":373000,"s25u-256gb":373000,"s26fe-256gb":373000,"s26u-1tb":373000,"s26u-256gb":373000,"flip8-256gb":373000,"fold8u-512gb":373000,"ip17p-256gb":339000,"ipair-256gb":339000,"ip16-512gb":339000,"ip16-128gb":339000,"ip16-256gb":339000,"g57-128gb":330000,"ip18p-1tb":228000,"ipduo-1tb":228000,"ip18p-512gb":228000,"ipduo-2tb":228000,"ipduo-256gb":228000,"ipduo-512gb":228000,"ip18p-2tb":228000,"ip18p-256gb":228000,"a18-128gb":138000,"ip18pm-256gb":112000,"ip18pm-2tb":112000,"ip18pm-512gb":112000,"ip18pm-1tb":112000},"데이터플랜31GB (복지)":{"a37-128gb":321000,"s25edge-256gb":431000,"s25edge-512gb":431000,"buddy5-128gb":400000,"ip17-256gb":401000,"ip17-512gb":401000,"s25u-512gb":361000,"s26u-512gb":361000,"s25-256gb":361000,"fold8u-1tb":361000,"flip8-512gb":361000,"fold8u-256gb":361000,"s26p-256gb":361000,"s25-512gb":361000,"s25p-512gb":361000,"fold8-256gb":361000,"s26-512gb":361000,"fold8-1tb":361000,"s26p-512gb":361000,"flip7-256gb":361000,"fold8-512gb":361000,"s25p-256gb":361000,"s26-256gb":361000,"s25u-1tb":361000,"s25u-256gb":361000,"s26fe-256gb":361000,"s26u-1tb":361000,"s26u-256gb":361000,"flip8-256gb":361000,"fold8u-512gb":361000,"ip17p-256gb":329000,"ipair-256gb":329000,"ip16-512gb":329000,"ip16-128gb":329000,"ip16-256gb":329000,"g57-128gb":330000,"ip18p-1tb":221000,"ipduo-1tb":221000,"ip18p-512gb":221000,"ipduo-2tb":221000,"ipduo-256gb":221000,"ipduo-512gb":221000,"ip18p-2tb":221000,"ip18p-256gb":221000,"a18-128gb":133000,"ip18pm-256gb":108000,"ip18pm-2tb":108000,"ip18pm-512gb":108000,"ip18pm-1tb":108000},"데이터플랜24GB (복지)":{"a37-128gb":311000,"s25edge-256gb":417000,"s25edge-512gb":417000,"buddy5-128gb":400000,"ip17-256gb":389000,"ip17-512gb":389000,"s25u-512gb":350000,"s26u-512gb":350000,"s25-256gb":350000,"fold8u-1tb":350000,"flip8-512gb":350000,"fold8u-256gb":350000,"s26p-256gb":350000,"s25-512gb":350000,"s25p-512gb":350000,"fold8-256gb":350000,"s26-512gb":350000,"fold8-1tb":350000,"s26p-512gb":350000,"flip7-256gb":350000,"fold8-512gb":350000,"s25p-256gb":350000,"s26-256gb":350000,"s25u-1tb":350000,"s25u-256gb":350000,"s26fe-256gb":350000,"s26u-1tb":350000,"s26u-256gb":350000,"flip8-256gb":350000,"fold8u-512gb":350000,"ip17p-256gb":319000,"ipair-256gb":319000,"ip16-512gb":319000,"ip16-128gb":319000,"ip16-256gb":319000,"g57-128gb":330000,"ip18p-1tb":215000,"ipduo-1tb":215000,"ip18p-512gb":215000,"ipduo-2tb":215000,"ipduo-256gb":215000,"ipduo-512gb":215000,"ip18p-2tb":215000,"ip18p-256gb":215000,"a18-128gb":129000,"ip18pm-256gb":105000,"ip18pm-2tb":105000,"ip18pm-512gb":105000,"ip18pm-1tb":105000},"데이터플랜14GB (복지)":{"a37-128gb":300000,"s25edge-256gb":388000,"s25edge-512gb":388000,"buddy5-128gb":400000,"ip17-256gb":364000,"ip17-512gb":364000,"s25u-512gb":326000,"s26u-512gb":326000,"s25-256gb":326000,"fold8u-1tb":326000,"flip8-512gb":326000,"fold8u-256gb":326000,"s26p-256gb":326000,"s25-512gb":326000,"s25p-512gb":326000,"fold8-256gb":326000,"s26-512gb":326000,"fold8-1tb":326000,"s26p-512gb":326000,"flip7-256gb":326000,"fold8-512gb":326000,"s25p-256gb":326000,"s26-256gb":326000,"s25u-1tb":326000,"s25u-256gb":326000,"s26fe-256gb":326000,"s26u-1tb":326000,"s26u-256gb":326000,"flip8-256gb":326000,"fold8u-512gb":326000,"ip17p-256gb":299000,"ipair-256gb":299000,"ip16-512gb":299000,"ip16-128gb":299000,"ip16-256gb":299000,"g57-128gb":330000,"ip18p-1tb":202000,"ipduo-1tb":202000,"ip18p-512gb":202000,"ipduo-2tb":202000,"ipduo-256gb":202000,"ipduo-512gb":202000,"ip18p-2tb":202000,"ip18p-256gb":202000,"a18-128gb":120000,"ip18pm-256gb":98000,"ip18pm-2tb":98000,"ip18pm-512gb":98000,"ip18pm-1tb":98000},"데이터플랜9GB (복지+1GB)":{"a37-128gb":257000,"s25edge-256gb":332000,"s25edge-512gb":332000,"buddy5-128gb":354000,"ip17-256gb":314000,"ip17-512gb":314000,"s25u-512gb":280000,"s26u-512gb":280000,"s25-256gb":280000,"fold8u-1tb":280000,"flip8-512gb":280000,"fold8u-256gb":280000,"s26p-256gb":280000,"s25-512gb":280000,"s25p-512gb":280000,"fold8-256gb":280000,"s26-512gb":280000,"fold8-1tb":280000,"s26p-512gb":280000,"flip7-256gb":280000,"fold8-512gb":280000,"s25p-256gb":280000,"s26-256gb":280000,"s25u-1tb":280000,"s25u-256gb":280000,"s26fe-256gb":280000,"s26u-1tb":280000,"s26u-256gb":280000,"flip8-256gb":280000,"fold8u-512gb":280000,"ip17p-256gb":314000,"ipair-256gb":314000,"ip16-512gb":259000,"ip16-128gb":259000,"ip16-256gb":259000,"g57-128gb":282000,"ip18p-1tb":175000,"ipduo-1tb":175000,"ip18p-512gb":175000,"ipduo-2tb":175000,"ipduo-256gb":175000,"ipduo-512gb":175000,"ip18p-2tb":175000,"ip18p-256gb":175000,"a18-128gb":103000,"ip18pm-256gb":84000,"ip18pm-2tb":84000,"ip18pm-512gb":84000,"ip18pm-1tb":84000},"데이터플랜5GB (복지+1GB)":{"a37-128gb":202000,"s25edge-256gb":262000,"s25edge-512gb":262000,"buddy5-128gb":215000,"ip17-256gb":252000,"ip17-512gb":252000,"s25u-512gb":222000,"s26u-512gb":222000,"s25-256gb":222000,"fold8u-1tb":222000,"flip8-512gb":222000,"fold8u-256gb":222000,"s26p-256gb":222000,"s25-512gb":222000,"s25p-512gb":222000,"fold8-256gb":222000,"s26-512gb":222000,"fold8-1tb":222000,"s26p-512gb":222000,"flip7-256gb":222000,"fold8-512gb":222000,"s25p-256gb":222000,"s26-256gb":222000,"s25u-1tb":222000,"s25u-256gb":222000,"s26fe-256gb":222000,"s26u-1tb":222000,"s26u-256gb":222000,"flip8-256gb":222000,"fold8u-512gb":222000,"ip17p-256gb":208000,"ipair-256gb":208000,"ip16-512gb":208000,"ip16-128gb":208000,"ip16-256gb":208000,"g57-128gb":171000,"ip18p-1tb":142000,"ipduo-1tb":142000,"ip18p-512gb":142000,"ipduo-2tb":142000,"ipduo-256gb":142000,"ipduo-512gb":142000,"ip18p-2tb":142000,"ip18p-256gb":142000,"a18-128gb":82000,"ip18pm-256gb":66000,"ip18pm-2tb":66000,"ip18pm-512gb":66000,"ip18pm-1tb":66000}},
      kt: {"초이스 130":{"ipair-1tb":700000,"ipair-512gb":700000,"ipair-256gb":700000,"a18-128gb":250000,"s25edge-512gb":600000,"s25edge-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26u-256gb":600000,"s26p-512gb":600000,"s26p-256gb":600000,"s26-512gb":600000,"s26-256gb":600000,"fold8-1tb":600000,"fold8-512gb":600000,"fold8-256gb":600000,"ipduo-2tb":450000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-256gb":450000,"ip18pm-2tb":250000,"ip18pm-1tb":250000,"ip18pm-512gb":250000,"ip18pm-256gb":250000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-512gb":450000,"ip18p-256gb":450000,"s26fe-256gb":500000,"jump5-128gb":250000,"a37-128gb":250000,"fold8u-1tb":500000,"fold8u-512gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"flip8-256gb":500000,"s25u-1tb":600000,"s25u-512gb":600000,"s25u-256gb":600000,"s25p-512gb":600000,"s25p-256gb":600000,"s25-512gb":600000,"flip7-512gb":500000,"flip7-256gb":500000,"ip17e-512gb":450000,"ip17e-256gb":450000,"ip17-512gb":450000,"ip17-256gb":450000,"s25-256gb":600000,"a17-128gb":250000,"ip17p-1tb":450000,"ip17p-512gb":450000,"ip17p-256gb":450000,"s25fe-256gb":500000,"fold7-1tb":500000,"fold7-512gb":500000,"fold7-256gb":500000},"초이스 더블":{"ipair-1tb":700000,"ipair-512gb":700000,"ipair-256gb":700000,"a18-128gb":221000,"s25edge-512gb":600000,"s25edge-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26u-256gb":600000,"s26p-512gb":600000,"s26p-256gb":600000,"s26-512gb":600000,"s26-256gb":600000,"fold8-1tb":600000,"fold8-512gb":600000,"fold8-256gb":600000,"ipduo-2tb":450000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-256gb":450000,"ip18pm-2tb":221000,"ip18pm-1tb":221000,"ip18pm-512gb":221000,"ip18pm-256gb":221000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-512gb":450000,"ip18p-256gb":450000,"s26fe-256gb":500000,"jump5-128gb":221000,"a37-128gb":221000,"fold8u-1tb":500000,"fold8u-512gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"flip8-256gb":500000,"s25u-1tb":600000,"s25u-512gb":600000,"s25u-256gb":600000,"s25p-512gb":600000,"s25p-256gb":600000,"s25-512gb":600000,"flip7-512gb":500000,"flip7-256gb":500000,"ip17e-512gb":450000,"ip17e-256gb":450000,"ip17-512gb":450000,"ip17-256gb":450000,"s25-256gb":600000,"a17-128gb":221000,"ip17p-1tb":450000,"ip17p-512gb":450000,"ip17p-256gb":450000,"s25fe-256gb":500000,"fold7-1tb":500000,"fold7-512gb":500000,"fold7-256gb":500000},"초이스 110":{"ipair-1tb":700000,"ipair-512gb":700000,"ipair-256gb":700000,"a18-128gb":201000,"s25edge-512gb":600000,"s25edge-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26u-256gb":600000,"s26p-512gb":600000,"s26p-256gb":600000,"s26-512gb":600000,"s26-256gb":600000,"fold8-1tb":600000,"fold8-512gb":600000,"fold8-256gb":600000,"ipduo-2tb":450000,"ipduo-1tb":450000,"ipduo-512gb":450000,"ipduo-256gb":450000,"ip18pm-2tb":201000,"ip18pm-1tb":201000,"ip18pm-512gb":201000,"ip18pm-256gb":201000,"ip18p-2tb":450000,"ip18p-1tb":450000,"ip18p-512gb":450000,"ip18p-256gb":450000,"s26fe-256gb":500000,"jump5-128gb":201000,"a37-128gb":201000,"fold8u-1tb":500000,"fold8u-512gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"flip8-256gb":500000,"s25u-1tb":600000,"s25u-512gb":600000,"s25u-256gb":600000,"s25p-512gb":600000,"s25p-256gb":600000,"s25-512gb":600000,"flip7-512gb":500000,"flip7-256gb":500000,"ip17e-512gb":450000,"ip17e-256gb":450000,"ip17-512gb":450000,"ip17-256gb":450000,"s25-256gb":600000,"a17-128gb":201000,"ip17p-1tb":450000,"ip17p-512gb":450000,"ip17p-256gb":450000,"s25fe-256gb":500000,"fold7-1tb":500000,"fold7-512gb":500000,"fold7-256gb":500000},"초이스 90":{"ipair-1tb":700000,"ipair-512gb":700000,"ipair-256gb":700000,"a18-128gb":150000,"s25edge-512gb":600000,"s25edge-256gb":600000,"s26u-1tb":600000,"s26u-512gb":600000,"s26u-256gb":600000,"s26p-512gb":600000,"s26p-256gb":600000,"s26-512gb":600000,"s26-256gb":600000,"fold8-1tb":600000,"fold8-512gb":600000,"fold8-256gb":600000,"ipduo-2tb":400000,"ipduo-1tb":400000,"ipduo-512gb":400000,"ipduo-256gb":400000,"ip18pm-2tb":150000,"ip18pm-1tb":150000,"ip18pm-512gb":150000,"ip18pm-256gb":150000,"ip18p-2tb":400000,"ip18p-1tb":400000,"ip18p-512gb":400000,"ip18p-256gb":400000,"s26fe-256gb":500000,"jump5-128gb":150000,"a37-128gb":150000,"fold8u-1tb":500000,"fold8u-512gb":500000,"fold8u-256gb":500000,"flip8-512gb":500000,"flip8-256gb":500000,"s25u-1tb":600000,"s25u-512gb":600000,"s25u-256gb":600000,"s25p-512gb":600000,"s25p-256gb":600000,"s25-512gb":600000,"flip7-512gb":500000,"flip7-256gb":500000,"ip17e-512gb":450000,"ip17e-256gb":450000,"ip17-512gb":450000,"ip17-256gb":450000,"s25-256gb":600000,"a17-128gb":150000,"ip17p-1tb":450000,"ip17p-512gb":450000,"ip17p-256gb":450000,"s25fe-256gb":500000,"fold7-1tb":500000,"fold7-512gb":500000,"fold7-256gb":500000},"베이직 80":{"ipair-1tb":600000,"ipair-512gb":600000,"ipair-256gb":600000,"a18-128gb":147000,"s25edge-512gb":530000,"s25edge-256gb":530000,"s26u-1tb":530000,"s26u-512gb":530000,"s26u-256gb":530000,"s26p-512gb":530000,"s26p-256gb":530000,"s26-512gb":530000,"s26-256gb":530000,"fold8-1tb":530000,"fold8-512gb":530000,"fold8-256gb":530000,"ipduo-2tb":300000,"ipduo-1tb":300000,"ipduo-512gb":300000,"ipduo-256gb":300000,"ip18pm-2tb":147000,"ip18pm-1tb":147000,"ip18pm-512gb":147000,"ip18pm-256gb":147000,"ip18p-2tb":300000,"ip18p-1tb":300000,"ip18p-512gb":300000,"ip18p-256gb":300000,"s26fe-256gb":450000,"jump5-128gb":147000,"a37-128gb":147000,"fold8u-1tb":450000,"fold8u-512gb":450000,"fold8u-256gb":450000,"flip8-512gb":450000,"flip8-256gb":450000,"s25u-1tb":530000,"s25u-512gb":530000,"s25u-256gb":530000,"s25p-512gb":530000,"s25p-256gb":530000,"s25-512gb":530000,"flip7-512gb":450000,"flip7-256gb":450000,"ip17e-512gb":400000,"ip17e-256gb":400000,"ip17-512gb":400000,"ip17-256gb":400000,"s25-256gb":530000,"a17-128gb":147000,"ip17p-1tb":400000,"ip17p-512gb":400000,"ip17p-256gb":400000,"s25fe-256gb":500000,"fold7-1tb":450000,"fold7-512gb":450000,"fold7-256gb":450000},"베이직 110GB":{"ipair-1tb":500000,"ipair-512gb":500000,"ipair-256gb":500000,"a18-128gb":127000,"s25edge-512gb":445000,"s25edge-256gb":445000,"s26u-1tb":445000,"s26u-512gb":445000,"s26u-256gb":445000,"s26p-512gb":445000,"s26p-256gb":445000,"s26-512gb":445000,"s26-256gb":445000,"fold8-1tb":445000,"fold8-512gb":445000,"fold8-256gb":445000,"ipduo-2tb":256000,"ipduo-1tb":256000,"ipduo-512gb":256000,"ipduo-256gb":256000,"ip18pm-2tb":127000,"ip18pm-1tb":127000,"ip18pm-512gb":127000,"ip18pm-256gb":127000,"ip18p-2tb":256000,"ip18p-1tb":256000,"ip18p-512gb":256000,"ip18p-256gb":256000,"s26fe-256gb":377000,"jump5-128gb":127000,"a37-128gb":127000,"fold8u-1tb":377000,"fold8u-512gb":377000,"fold8u-256gb":377000,"flip8-512gb":377000,"flip8-256gb":377000,"s25u-1tb":445000,"s25u-512gb":445000,"s25u-256gb":445000,"s25p-512gb":445000,"s25p-256gb":445000,"s25-512gb":445000,"flip7-512gb":377000,"flip7-256gb":377000,"ip17e-512gb":340000,"ip17e-256gb":340000,"ip17-512gb":340000,"ip17-256gb":340000,"s25-256gb":445000,"a17-128gb":127000,"ip17p-1tb":340000,"ip17p-512gb":340000,"ip17p-256gb":340000,"s25fe-256gb":500000,"fold7-1tb":377000,"fold7-512gb":377000,"fold7-256gb":377000},"베이직 90GB":{"ipair-1tb":482000,"ipair-512gb":482000,"ipair-256gb":482000,"a18-128gb":122000,"s25edge-512gb":425000,"s25edge-256gb":425000,"s26u-1tb":425000,"s26u-512gb":425000,"s26u-256gb":425000,"s26p-512gb":425000,"s26p-256gb":425000,"s26-512gb":425000,"s26-256gb":425000,"fold8-1tb":425000,"fold8-512gb":425000,"fold8-256gb":425000,"ipduo-2tb":246000,"ipduo-1tb":246000,"ipduo-512gb":246000,"ipduo-256gb":246000,"ip18pm-2tb":122000,"ip18pm-1tb":122000,"ip18pm-512gb":122000,"ip18pm-256gb":122000,"ip18p-2tb":246000,"ip18p-1tb":246000,"ip18p-512gb":246000,"ip18p-256gb":246000,"s26fe-256gb":364000,"jump5-128gb":122000,"a37-128gb":122000,"fold8u-1tb":364000,"fold8u-512gb":364000,"fold8u-256gb":364000,"flip8-512gb":364000,"flip8-256gb":364000,"s25u-1tb":425000,"s25u-512gb":425000,"s25u-256gb":425000,"s25p-512gb":425000,"s25p-256gb":425000,"s25-512gb":425000,"flip7-512gb":364000,"flip7-256gb":364000,"ip17e-512gb":327000,"ip17e-256gb":327000,"ip17-512gb":327000,"ip17-256gb":327000,"s25-256gb":425000,"a17-128gb":122000,"ip17p-1tb":327000,"ip17p-512gb":327000,"ip17p-256gb":327000,"s25fe-256gb":364000,"fold7-1tb":364000,"fold7-512gb":364000,"fold7-256gb":364000},"베이직 70GB":{"ipair-1tb":471000,"ipair-512gb":471000,"ipair-256gb":471000,"a18-128gb":119000,"s25edge-512gb":411000,"s25edge-256gb":411000,"s26u-1tb":411000,"s26u-512gb":411000,"s26u-256gb":411000,"s26p-512gb":411000,"s26p-256gb":411000,"s26-512gb":411000,"s26-256gb":411000,"fold8-1tb":411000,"fold8-512gb":411000,"fold8-256gb":411000,"ipduo-2tb":238000,"ipduo-1tb":238000,"ipduo-512gb":238000,"ipduo-256gb":238000,"ip18pm-2tb":119000,"ip18pm-1tb":119000,"ip18pm-512gb":119000,"ip18pm-256gb":119000,"ip18p-2tb":238000,"ip18p-1tb":238000,"ip18p-512gb":238000,"ip18p-256gb":238000,"s26fe-256gb":355000,"jump5-128gb":119000,"a37-128gb":119000,"fold8u-1tb":355000,"fold8u-512gb":355000,"fold8u-256gb":355000,"flip8-512gb":355000,"flip8-256gb":355000,"s25u-1tb":411000,"s25u-512gb":411000,"s25u-256gb":411000,"s25p-512gb":411000,"s25p-256gb":411000,"s25-512gb":411000,"flip7-512gb":355000,"flip7-256gb":355000,"ip17e-512gb":317000,"ip17e-256gb":317000,"ip17-512gb":317000,"ip17-256gb":317000,"s25-256gb":411000,"a17-128gb":119000,"ip17p-1tb":317000,"ip17p-512gb":317000,"ip17p-256gb":317000,"s25fe-256gb":355000,"fold7-1tb":355000,"fold7-512gb":355000,"fold7-256gb":355000},"베이직 50GB":{"ipair-1tb":459000,"ipair-512gb":459000,"ipair-256gb":459000,"a18-128gb":116000,"s25edge-512gb":398000,"s25edge-256gb":398000,"s26u-1tb":398000,"s26u-512gb":398000,"s26u-256gb":398000,"s26p-512gb":398000,"s26p-256gb":398000,"s26-512gb":398000,"s26-256gb":398000,"fold8-1tb":398000,"fold8-512gb":398000,"fold8-256gb":398000,"ipduo-2tb":231000,"ipduo-1tb":231000,"ipduo-512gb":231000,"ipduo-256gb":231000,"ip18pm-2tb":116000,"ip18pm-1tb":116000,"ip18pm-512gb":116000,"ip18pm-256gb":116000,"ip18p-2tb":231000,"ip18p-1tb":231000,"ip18p-512gb":231000,"ip18p-256gb":231000,"s26fe-256gb":346000,"jump5-128gb":116000,"a37-128gb":116000,"fold8u-1tb":346000,"fold8u-512gb":346000,"fold8u-256gb":346000,"flip8-512gb":346000,"flip8-256gb":346000,"s25u-1tb":398000,"s25u-512gb":398000,"s25u-256gb":398000,"s25p-512gb":398000,"s25p-256gb":398000,"s25-512gb":398000,"flip7-512gb":346000,"flip7-256gb":346000,"ip17e-512gb":308000,"ip17e-256gb":308000,"ip17-512gb":308000,"ip17-256gb":308000,"s25-256gb":398000,"a17-128gb":116000,"ip17p-1tb":308000,"ip17p-512gb":308000,"ip17p-256gb":308000,"s25fe-256gb":346000,"fold7-1tb":346000,"fold7-512gb":346000,"fold7-256gb":346000},"베이직 30GB":{"ipair-1tb":441000,"ipair-512gb":441000,"ipair-256gb":441000,"a18-128gb":111000,"s25edge-512gb":377000,"s25edge-256gb":377000,"s26u-1tb":377000,"s26u-512gb":377000,"s26u-256gb":377000,"s26p-512gb":377000,"s26p-256gb":377000,"s26-512gb":377000,"s26-256gb":377000,"fold8-1tb":377000,"fold8-512gb":377000,"fold8-256gb":377000,"ipduo-2tb":220000,"ipduo-1tb":220000,"ipduo-512gb":220000,"ipduo-256gb":220000,"ip18pm-2tb":111000,"ip18pm-1tb":111000,"ip18pm-512gb":111000,"ip18pm-256gb":111000,"ip18p-2tb":220000,"ip18p-1tb":220000,"ip18p-512gb":220000,"ip18p-256gb":220000,"s26fe-256gb":332000,"jump5-128gb":111000,"a37-128gb":111000,"fold8u-1tb":332000,"fold8u-512gb":332000,"fold8u-256gb":332000,"flip8-512gb":332000,"flip8-256gb":332000,"s25u-1tb":377000,"s25u-512gb":377000,"s25u-256gb":377000,"s25p-512gb":377000,"s25p-256gb":377000,"s25-512gb":377000,"flip7-512gb":332000,"flip7-256gb":332000,"ip17e-512gb":294000,"ip17e-256gb":294000,"ip17-512gb":294000,"ip17-256gb":294000,"s25-256gb":377000,"a17-128gb":111000,"ip17p-1tb":294000,"ip17p-512gb":294000,"ip17p-256gb":294000,"s25fe-256gb":332000,"fold7-1tb":332000,"fold7-512gb":332000,"fold7-256gb":332000},"베이직 21GB":{"ipair-1tb":423000,"ipair-512gb":423000,"ipair-256gb":423000,"a18-128gb":107000,"s25edge-512gb":357000,"s25edge-256gb":357000,"s26u-1tb":357000,"s26u-512gb":357000,"s26u-256gb":357000,"s26p-512gb":357000,"s26p-256gb":357000,"s26-512gb":357000,"s26-256gb":357000,"fold8-1tb":357000,"fold8-512gb":357000,"fold8-256gb":357000,"ipduo-2tb":209000,"ipduo-1tb":209000,"ipduo-512gb":209000,"ipduo-256gb":209000,"ip18pm-2tb":107000,"ip18pm-1tb":107000,"ip18pm-512gb":107000,"ip18pm-256gb":107000,"ip18p-2tb":209000,"ip18p-1tb":209000,"ip18p-512gb":209000,"ip18p-256gb":209000,"s26fe-256gb":319000,"jump5-128gb":107000,"a37-128gb":107000,"fold8u-1tb":319000,"fold8u-512gb":319000,"fold8u-256gb":319000,"flip8-512gb":319000,"flip8-256gb":319000,"s25u-1tb":357000,"s25u-512gb":357000,"s25u-256gb":357000,"s25p-512gb":357000,"s25p-256gb":357000,"s25-512gb":357000,"flip7-512gb":319000,"flip7-256gb":319000,"ip17e-512gb":280000,"ip17e-256gb":280000,"ip17-512gb":280000,"ip17-256gb":280000,"s25-256gb":357000,"a17-128gb":107000,"ip17p-1tb":280000,"ip17p-512gb":280000,"ip17p-256gb":280000,"s25fe-256gb":319000,"fold7-1tb":319000,"fold7-512gb":319000,"fold7-256gb":319000},"베이직 14GB":{"ipair-1tb":400000,"ipair-512gb":400000,"ipair-256gb":400000,"a18-128gb":100000,"s25edge-512gb":330000,"s25edge-256gb":330000,"s26u-1tb":330000,"s26u-512gb":330000,"s26u-256gb":330000,"s26p-512gb":330000,"s26p-256gb":330000,"s26-512gb":330000,"s26-256gb":330000,"fold8-1tb":330000,"fold8-512gb":330000,"fold8-256gb":330000,"ipduo-2tb":195000,"ipduo-1tb":195000,"ipduo-512gb":195000,"ipduo-256gb":195000,"ip18pm-2tb":100000,"ip18pm-1tb":100000,"ip18pm-512gb":100000,"ip18pm-256gb":100000,"ip18p-2tb":195000,"ip18p-1tb":195000,"ip18p-512gb":195000,"ip18p-256gb":195000,"s26fe-256gb":300000,"jump5-128gb":100000,"a37-128gb":100000,"fold8u-1tb":300000,"fold8u-512gb":300000,"fold8u-256gb":300000,"flip8-512gb":300000,"flip8-256gb":300000,"s25u-1tb":330000,"s25u-512gb":330000,"s25u-256gb":330000,"s25p-512gb":330000,"s25p-256gb":330000,"s25-512gb":330000,"flip7-512gb":300000,"flip7-256gb":300000,"ip17e-512gb":262000,"ip17e-256gb":262000,"ip17-512gb":262000,"ip17-256gb":262000,"s25-256gb":330000,"a17-128gb":100000,"ip17p-1tb":262000,"ip17p-512gb":262000,"ip17p-256gb":262000,"s25fe-256gb":300000,"fold7-1tb":300000,"fold7-512gb":300000,"fold7-256gb":300000},"베이직 10GB":{"ipair-1tb":364000,"ipair-512gb":364000,"ipair-256gb":364000,"a18-128gb":91000,"s25edge-512gb":290000,"s25edge-256gb":290000,"s26u-1tb":290000,"s26u-512gb":290000,"s26u-256gb":290000,"s26p-512gb":290000,"s26p-256gb":290000,"s26-512gb":290000,"s26-256gb":290000,"fold8-1tb":290000,"fold8-512gb":290000,"fold8-256gb":290000,"ipduo-2tb":173000,"ipduo-1tb":173000,"ipduo-512gb":173000,"ipduo-256gb":173000,"ip18pm-2tb":91000,"ip18pm-1tb":91000,"ip18pm-512gb":91000,"ip18pm-256gb":91000,"ip18p-2tb":173000,"ip18p-1tb":173000,"ip18p-512gb":173000,"ip18p-256gb":173000,"s26fe-256gb":273000,"jump5-128gb":91000,"a37-128gb":91000,"fold8u-1tb":273000,"fold8u-512gb":273000,"fold8u-256gb":273000,"flip8-512gb":273000,"flip8-256gb":273000,"s25u-1tb":290000,"s25u-512gb":290000,"s25u-256gb":290000,"s25p-512gb":290000,"s25p-256gb":290000,"s25-512gb":290000,"flip7-512gb":273000,"flip7-256gb":273000,"ip17e-512gb":234000,"ip17e-256gb":234000,"ip17-512gb":234000,"ip17-256gb":234000,"s25-256gb":290000,"a17-128gb":91000,"ip17p-1tb":234000,"ip17p-512gb":234000,"ip17p-256gb":234000,"s25fe-256gb":273000,"fold7-1tb":273000,"fold7-512gb":273000,"fold7-256gb":273000},"베이직 7GB":{"ipair-1tb":341000,"ipair-512gb":341000,"ipair-256gb":341000,"a18-128gb":85000,"s25edge-512gb":263000,"s25edge-256gb":263000,"s26u-1tb":263000,"s26u-512gb":263000,"s26u-256gb":263000,"s26p-512gb":263000,"s26p-256gb":263000,"s26-512gb":263000,"s26-256gb":263000,"fold8-1tb":263000,"fold8-512gb":263000,"fold8-256gb":263000,"ipduo-2tb":158000,"ipduo-1tb":158000,"ipduo-512gb":158000,"ipduo-256gb":158000,"ip18pm-2tb":85000,"ip18pm-1tb":85000,"ip18pm-512gb":85000,"ip18pm-256gb":85000,"ip18p-2tb":158000,"ip18p-1tb":158000,"ip18p-512gb":158000,"ip18p-256gb":158000,"s26fe-256gb":255000,"jump5-128gb":85000,"a37-128gb":85000,"fold8u-1tb":255000,"fold8u-512gb":255000,"fold8u-256gb":255000,"flip8-512gb":255000,"flip8-256gb":255000,"s25u-1tb":263000,"s25u-512gb":263000,"s25u-256gb":263000,"s25p-512gb":263000,"s25p-256gb":263000,"s25-512gb":263000,"flip7-512gb":255000,"flip7-256gb":255000,"ip17e-512gb":215000,"ip17e-256gb":215000,"ip17-512gb":215000,"ip17-256gb":215000,"s25-256gb":263000,"a17-128gb":85000,"ip17p-1tb":215000,"ip17p-512gb":215000,"ip17p-256gb":215000,"s25fe-256gb":255000,"fold7-1tb":255000,"fold7-512gb":255000,"fold7-256gb":255000},"베이직 4GB":{"ipair-1tb":281000,"ipair-512gb":281000,"ipair-256gb":281000,"a18-128gb":69000,"s25edge-512gb":196000,"s25edge-256gb":196000,"s26u-1tb":196000,"s26u-512gb":196000,"s26u-256gb":196000,"s26p-512gb":196000,"s26p-256gb":196000,"s26-512gb":196000,"s26-256gb":196000,"fold8-1tb":196000,"fold8-512gb":196000,"fold8-256gb":196000,"ipduo-2tb":122000,"ipduo-1tb":122000,"ipduo-512gb":122000,"ipduo-256gb":122000,"ip18pm-2tb":69000,"ip18pm-1tb":69000,"ip18pm-512gb":69000,"ip18pm-256gb":69000,"ip18p-2tb":122000,"ip18p-1tb":122000,"ip18p-512gb":122000,"ip18p-256gb":122000,"s26fe-256gb":210000,"jump5-128gb":69000,"a37-128gb":69000,"fold8u-1tb":210000,"fold8u-512gb":210000,"fold8u-256gb":210000,"flip8-512gb":210000,"flip8-256gb":210000,"s25u-1tb":196000,"s25u-512gb":196000,"s25u-256gb":196000,"s25p-512gb":196000,"s25p-256gb":196000,"s25-512gb":196000,"flip7-512gb":210000,"flip7-256gb":210000,"ip17e-512gb":169000,"ip17e-256gb":169000,"ip17-512gb":169000,"ip17-256gb":169000,"s25-256gb":196000,"a17-128gb":69000,"ip17p-1tb":169000,"ip17p-512gb":169000,"ip17p-256gb":169000,"s25fe-256gb":210000,"fold7-1tb":210000,"fold7-512gb":210000,"fold7-256gb":210000},"베이직 1.4GB":{"ipair-1tb":246000,"ipair-512gb":246000,"ipair-256gb":246000,"a18-128gb":60000,"s25edge-512gb":156000,"s25edge-256gb":156000,"s26u-1tb":156000,"s26u-512gb":156000,"s26u-256gb":156000,"s26p-512gb":156000,"s26p-256gb":156000,"s26-512gb":156000,"s26-256gb":156000,"fold8-1tb":156000,"fold8-512gb":156000,"fold8-256gb":156000,"ipduo-2tb":100000,"ipduo-1tb":100000,"ipduo-512gb":100000,"ipduo-256gb":100000,"ip18pm-2tb":60000,"ip18pm-1tb":60000,"ip18pm-512gb":60000,"ip18pm-256gb":60000,"ip18p-2tb":100000,"ip18p-1tb":100000,"ip18p-512gb":100000,"ip18p-256gb":100000,"s26fe-256gb":183000,"jump5-128gb":60000,"a37-128gb":60000,"fold8u-1tb":183000,"fold8u-512gb":183000,"fold8u-256gb":183000,"flip8-512gb":183000,"flip8-256gb":183000,"s25u-1tb":156000,"s25u-512gb":156000,"s25u-256gb":156000,"s25p-512gb":156000,"s25p-256gb":156000,"s25-512gb":156000,"flip7-512gb":183000,"flip7-256gb":183000,"ip17e-512gb":141000,"ip17e-256gb":141000,"ip17-512gb":141000,"ip17-256gb":141000,"s25-256gb":156000,"a17-128gb":60000,"ip17p-1tb":141000,"ip17p-512gb":141000,"ip17p-256gb":141000,"s25fe-256gb":183000,"fold7-1tb":183000,"fold7-512gb":183000,"fold7-256gb":183000},"베이직 600MB":{"ipair-1tb":216000,"ipair-512gb":216000,"ipair-256gb":216000,"a18-128gb":52000,"s25edge-512gb":122000,"s25edge-256gb":122000,"s26u-1tb":122000,"s26u-512gb":122000,"s26u-256gb":122000,"s26p-512gb":122000,"s26p-256gb":122000,"s26-512gb":122000,"s26-256gb":122000,"fold8-1tb":122000,"fold8-512gb":122000,"fold8-256gb":122000,"ipduo-2tb":82000,"ipduo-1tb":82000,"ipduo-512gb":82000,"ipduo-256gb":82000,"ip18pm-2tb":52000,"ip18pm-1tb":52000,"ip18pm-512gb":52000,"ip18pm-256gb":52000,"ip18p-2tb":82000,"ip18p-1tb":82000,"ip18p-512gb":82000,"ip18p-256gb":82000,"s26fe-256gb":160000,"jump5-128gb":52000,"a37-128gb":52000,"fold8u-1tb":160000,"fold8u-512gb":160000,"fold8u-256gb":160000,"flip8-512gb":160000,"flip8-256gb":160000,"s25u-1tb":122000,"s25u-512gb":122000,"s25u-256gb":122000,"s25p-512gb":122000,"s25p-256gb":122000,"s25-512gb":122000,"flip7-512gb":160000,"flip7-256gb":160000,"ip17e-512gb":118000,"ip17e-256gb":118000,"ip17-512gb":118000,"ip17-256gb":118000,"s25-256gb":122000,"a17-128gb":52000,"ip17p-1tb":118000,"ip17p-512gb":118000,"ip17p-256gb":118000,"s25fe-256gb":160000,"fold7-1tb":160000,"fold7-512gb":160000,"fold7-256gb":160000},"음성 18.7":{"ipair-1tb":55000,"ipair-512gb":55000,"ipair-256gb":55000,"a18-128gb":20000,"s25edge-512gb":55000,"s25edge-256gb":55000,"s26u-1tb":55000,"s26u-512gb":55000,"s26u-256gb":55000,"s26p-512gb":55000,"s26p-256gb":55000,"s26-512gb":55000,"s26-256gb":55000,"fold8-1tb":55000,"fold8-512gb":55000,"fold8-256gb":55000,"ipduo-2tb":20000,"ipduo-1tb":20000,"ipduo-512gb":20000,"ipduo-256gb":20000,"ip18pm-2tb":20000,"ip18pm-1tb":20000,"ip18pm-512gb":20000,"ip18pm-256gb":20000,"ip18p-2tb":20000,"ip18p-1tb":20000,"ip18p-512gb":20000,"ip18p-256gb":20000,"s26fe-256gb":55000,"jump5-128gb":20000,"a37-128gb":20000,"fold8u-1tb":55000,"fold8u-512gb":55000,"fold8u-256gb":55000,"flip8-512gb":55000,"flip8-256gb":55000,"s25u-1tb":55000,"s25u-512gb":55000,"s25u-256gb":55000,"s25p-512gb":55000,"s25p-256gb":55000,"s25-512gb":55000,"flip7-512gb":55000,"flip7-256gb":55000,"ip17e-512gb":20000,"ip17e-256gb":20000,"ip17-512gb":20000,"ip17-256gb":20000,"s25-256gb":55000,"a17-128gb":20000,"ip17p-1tb":20000,"ip17p-512gb":20000,"ip17p-256gb":20000,"s25fe-256gb":55000,"fold7-1tb":55000,"fold7-512gb":55000,"fold7-256gb":55000},"음성 12.1":{"ipair-1tb":55000,"ipair-512gb":55000,"ipair-256gb":55000,"a18-128gb":8000,"s25edge-512gb":55000,"s25edge-256gb":55000,"s26u-1tb":55000,"s26u-512gb":55000,"s26u-256gb":55000,"s26p-512gb":55000,"s26p-256gb":55000,"s26-512gb":55000,"s26-256gb":55000,"fold8-1tb":55000,"fold8-512gb":55000,"fold8-256gb":55000,"ipduo-2tb":8000,"ipduo-1tb":8000,"ipduo-512gb":8000,"ipduo-256gb":8000,"ip18pm-2tb":8000,"ip18pm-1tb":8000,"ip18pm-512gb":8000,"ip18pm-256gb":8000,"ip18p-2tb":8000,"ip18p-1tb":8000,"ip18p-512gb":8000,"ip18p-256gb":8000,"s26fe-256gb":55000,"jump5-128gb":8000,"a37-128gb":8000,"fold8u-1tb":55000,"fold8u-512gb":55000,"fold8u-256gb":55000,"flip8-512gb":55000,"flip8-256gb":55000,"s25u-1tb":55000,"s25u-512gb":55000,"s25u-256gb":55000,"s25p-512gb":55000,"s25p-256gb":55000,"s25-512gb":55000,"flip7-512gb":55000,"flip7-256gb":55000,"ip17e-512gb":8000,"ip17e-256gb":8000,"ip17-512gb":8000,"ip17-256gb":8000,"s25-256gb":55000,"a17-128gb":8000,"ip17p-1tb":8000,"ip17p-512gb":8000,"ip17p-256gb":8000,"s25fe-256gb":55000,"fold7-1tb":55000,"fold7-512gb":55000,"fold7-256gb":55000}}
    },
    /* 1순위 출처(몽키컨설팅 캡처 등)에서 본 요금제별 값. 공식몰 planSub 를 매일 다시 만들어도 여기 값은 남아요.
       원본 기록: /mnt/project-files/gomusin-consult-research/monkey-subsidy.json */
    planSubExtra: [
      { c: 'skt', plan: '베스트 109', did: 's26n-256gb', v: 750000, at: '2026-11-29 14:50', note: '몽키컨설팅 캡처 (2026-11-29 14시 50분): 베스트 109 · 기기변경 750,000원만 확인. 다른 요금제는 확인 못 함. SK 공식몰 목록에는 아직 없음 (14시 51분, 190건 확인). 2026-12-04 12시 9분 SK 공식몰에 갤럭시 S26 NEW 256G가 새로 올라왔고 베스트 109 값도 750,000원으로 같음 (16개 요금제 모두 공식몰 값으로 넣음)' },
      { c: 'kt', plan: '초이스 110', did: 's26n-256gb', v: 750000, at: '2026-11-29 14:50', note: '몽키컨설팅 캡처 (2026-11-29 14시 50분): 초이스 110 · 번호이동 · 심플코스 750,000원만 확인 (기기변경 값은 확인 못 함). 다른 요금제는 확인 못 함. KT 공식몰 목록에는 아직 없음 (13시 40분 확인)' },
      { c: 'lgu', plan: '플러스플랜 115', did: 's26n-256gb', v: 750000, at: '2026-12-03 18:09', note: '몽키컨설팅 캡처 (사장님, 2026-12-03 18시 9분 받음 · 화면 표시 26/12/01 기준): 플러스플랜115 · 기기변경 · 식스플랜 24개월 · 출고가 1,403,600 · 이통사지원 750,000원만 확인. 다른 요금제 · 번호이동 · 신규는 확인 못 함' }
    ],
    planSubSrc: { skt: 'SK T다이렉트샵 휴대폰 지원금 (기기변경 · 24개월) · 2026-12-11 21시 57분 · 요금제 16종 5G · 4G 32목록 2,737줄 끝까지 봄, 우리 값 929칸 모두 같음 (아이폰 18 Pro Max 2T · 17e 512G는 오늘 목록에 없어 값 유지)', lgu: 'LG U+ 휴대폰 구매 지원금 (기기변경) · 2026-12-11 21시 55분 · 요금제 114종 끝까지 봄, 모두 같음 (플립8 · 폴드8 울트라 플러스플랜 95~130 · 데이터플랜 MAX 700,000원)', kt: 'KT 다이렉트샵 휴대폰 지원금 (기기변경 · 24개월) · 2026-12-11 21시 58분~22시 · 초이스 130 · 더블 · 110 · 90 4종 75건 끝까지 봄, 공시 · 출고가 모두 같음 (나머지 15종은 KT 조회 막힘으로 12-08 값 유지)' },
    /* 공식 출처에서 확인 못 한 공통지원금 → 화면에 0원 대신 "확인 못 함" (tiers 없으면 전체 구간). 확인되면 여기서 지우고 금액을 넣어요 */
    subUnknown: (function () {
      var u = {}, why = '3사 공식몰 지원금 목록에 없음 (2026-11-29 13시 확인: KT 75건 · LG 177건 · SK 5G 190건 · 4G 10건)';
      u['s26n-256gb'] = { kt: { why: '몽키컨설팅 캡처 (2026-11-29): 초이스 110 · 번호이동 750,000원만 확인. 다른 요금제는 확인 못 함' }, lgu: { why: '몽키컨설팅 캡처 (2026-12-03): 플러스플랜115 · 기기변경 750,000원만 확인. 다른 요금제는 확인 못 함' } };
      ['s26n-512gb', 's26pn-256gb', 's26pn-512gb', 's26un-256gb', 's26un-512gb', 's26un-1tb'].forEach(function (d) { u[d] = { skt: { why: why }, kt: { why: why }, lgu: { why: why } }; });
      return u;
    })(),
    officialAt: '2026-12-09 12:15',
    plans: plans,
    /* subsidy[단말기][통신사] = [1구간 85,000원↑, 2구간 68,000원↑, 3구간 55,000원↑, 4구간 47,000원↑, 5구간 47,000원 미만] */
    subsidy: subsidy,
    subsidyNote: 'LG U+ 는 공식 공시지원금(2026-11-26)이에요. SKT · KT 는 LG U+ 값을 참고로 넣은 것이라 오늘 정책으로 고쳐 주세요.',

    /* 할인 자료 (SKT · LG U+: 사장님 캡처 2026-11-27 기준) · discVer 를 올리면 매장 기기 자료도 새 값으로 바뀌어요 */
    discVer: 10,
    /* 공통지원금 개통 후 요금제 변경 기준 (차액정산금 면제). 사장님 확정값 · 매일 업데이트가 덮어쓰지 않아요 */
    planChange: {
      skt: { days: 185, min: 42000, ok: true, src: '사장님 확정 (2026-11-27)' },
      kt: { days: 185, min: 47000, ok: true, src: '사장님 확정 · 공식 확인 (2026-11-27)' },
      lgu: { days: 185, min: 45000, ok: true, src: '사장님 확정 (2026-11-27)' }
    },
    welfare: [
      { id: 'disabled', name: '장애등급', head: '35% 할인', fixed: 0, percent: 35, max: 0, desc: '월정액, 음성통화료, 데이터이용료 각 35% 할인' },
      { id: 'merit', name: '국가유공자', head: '35% 할인', fixed: 0, percent: 35, max: 0, desc: '월정액, 음성통화료, 데이터이용료 각 35% 할인' },
      { id: 'near-poor', name: '차상위계층', base: 'fee', head: '12,100원+35% (최대 23,650원)', fixed: 12100, percent: 35, max: 23650, desc: '월정액 할인 한도는 12,100원, 총 할인 한도는 45,100원 (부가세 포함)\n① 월정액이 최대 12,100원 할인\n② 할인이 적용된 월정액+국내 음성통화 요금+데이터 통화료의 35% 할인 (최대 11,550원)' },
      { id: 'basic-life', name: '기초생활수급자 (생계/의료)', base: 'fee', head: '28,600원 할인', fixed: 28600, percent: 0, max: 28600, desc: '월정액 할인 한도는 28,600원, 총 할인 한도는 45,100원 (부가세 포함)\n① 월정액이 최대 28,600원 할인\n② 국내 음성통화 요금+데이터 통화료의 50% 할인 (최대 8,250원)' },
      { id: 'basic-house', name: '기초생활수급자 (주거/교육)', base: 'fee', head: '12,100원+35% (최대 23,650원)', fixed: 12100, percent: 35, max: 23650, desc: '월정액 할인 한도 12,100원, 총 할인 한도 45,100원 (부가세 포함)\n① 월정액이 최대 12,100원 할인\n② 할인이 적용된 월정액+국내 음성통화 요금+데이터 통화료의 35% 할인 (최대 11,550원)' },
      { id: 'pension', name: '기초연금수급자', head: '50% (최대 12,100원)', fixed: 0, percent: 50, max: 12100, desc: '월정액+음성통화료+데이터이용료 합산액 50% 할인 (최대 12,100원)' }
    ],

    bundles: [
      /* calc: group = 그룹 할인 총액을 인원수로 나눔 · perLine = 회선마다 · tier = 내 요금제 금액별 · pct = 월정액 % · total = 가족 휴대폰 요금 합계별 · 없으면 직접 입력 */
      { id: 'skt-yojeum', carrier: 'skt', name: '요즘가족결합', tags: '무무선,유무선', value: 0, note: '', calc: 'group', minN: 1, maxN: 5, src: 'T world 요즘가족결합 상품 페이지 (2026-11-27 확인)',
        nets: [{ k: 'none', l: '휴대폰만 (2회선부터)', t: { 2: 6000, 3: 15000, 4: 20000, 5: 24000 } }, { k: 'giga', l: '기가 · 기가라이트 인터넷', t: { 1: 3500, 2: 7000, 3: 18000, 4: 24000, 5: 24000 } }, { k: 'lan', l: '광랜 인터넷 (100M)', t: { 1: 3500, 2: 7000, 3: 18000, 4: 18000, 5: 18000 } }],
        desc: 'SK 모바일을 사용하는 가족 회선수에 따라 인터넷과 모바일을 동시에 할인 (균등 / 지정 할인 중 택 1)\n모바일 1회선+인터넷 1회선 또는 모바일 2회선부터 결합 가능\n※ 가족 휴대폰 할인 총액을 회선마다 똑같이 나누거나 1회선에 몰아서 받아요' },
      { id: 'skt-cable', carrier: 'skt', name: '케이블 가족결합', tags: '유무선', value: 0, note: '', desc: '티브로드, 딜라이브에서 가입한 인터넷과 SK휴대폰을 결합하면 할인 (균등 / 지정 할인 중 택1)\n모바일 1회선부터 결합 가능\n※ 금액은 상담 화면에서 직접 넣어요' },
      { id: 'skt-tvplus', carrier: 'skt', name: 'TV플러스', tags: '유무선', value: 2200, note: '', desc: '이동전화와 B tv (3년 약정 기준)를 묶으면 최대 2,200원 할인\n※ 결합 시 유/무선 동일 명의 1회선 필수\n※ B tv POP 상품과 결합 불가' },
      { id: 'skt-oncable', carrier: 'skt', name: '온가족 케이블 플랜', tags: '유무선', value: 0, note: '', desc: 'LG헬로비전, SKB 케이블 인터넷, 현대 HCN, 서경방송, 금강방송, 푸른방송, JCN울산중앙방송, 광주방송, 남인천방송에서 가입한 인터넷과 SK휴대폰을 결합하면 할인 (균등 / 지정 할인 중 택1)\n※ 금액은 상담 화면에서 직접 넣어요' },
      { id: 'skt-onfam', carrier: 'skt', name: '온가족할인 (T끼리온가족)', tags: '무무선,유무선', value: 0, calc: 'opt', basis: 'fee', minN: 1, maxN: 1, cards: true, opts: [{ k: 'p10', l: '10%', sub: '가족 합산 가입 연수 기준', pct: 10 }, { k: 'p30', l: '30%', sub: '가족 합산 가입 연수 기준', pct: 30 }], note: '26.08.01~ 신규 결합 불가 [회선 추가 불가]', desc: 'SK 모바일 사용하는 가족 구성원의 합산 가입 연수에 따라 모바일 월정액 할인 (기존 고객만)\n※ 요금제 월정액에 % 를 곱해서 계산해요', src: '사장님 캡처 (2026-11-27) · 10% / 30% 두 가지만 사용' },
      { id: 'skt-newon', carrier: 'skt', name: 'NEW 온가족플랜', tags: '유무선', value: 0, note: '22.10.08~ 신규 결합 불가 [회선 추가 불가]', desc: 'SK 모바일을 사용하는 가족 회선수에 따라 인터넷과 모바일을 동시에 할인 (기존 고객만)\n※ 금액은 상담 화면에서 직접 넣어요' },
      { id: 'skt-onfree', carrier: 'skt', name: '온가족프리', tags: '유무선', value: 3300, note: '22.10.08~ 신규 결합 불가 [회선 추가 불가]', desc: '결합 시 모바일 월정액 3,300원 할인 & 인터넷 기본료 할인 + 500MB 무료 제공 (기존 고객만)' },

      { id: 'kt-premium', carrier: 'kt', name: '프리미엄 가족결합', tags: '유무선', value: 0, note: '', calc: 'pct', rate: 25, minFee: 77000, teen: 5500, teenMinFee: 80000, minN: 2, maxN: 10, src: 'KT닷컴 프리미엄 가족결합 상품 페이지 (2026-11-27 확인)',
        desc: '월정액 77,000원 이상 모바일 요금제 2~10번째 회선은 월정액 25% 할인 (선택약정 25%와 중복)\n베이스(첫 번째) 회선 1개는 25% 대신 총액 결합할인 또는 정액 결합할인을 받아요\n만 18세 이하 청소년 자녀 (부모 · 자녀 모두 8만원 이상 5G) 월 5,500원 추가 할인' },
      { id: 'kt-total', carrier: 'kt', name: '총액 결합할인', tags: '유무선', value: 0, note: '', calc: 'total', minN: 1, maxN: 10, src: 'KT닷컴 총액 결합할인 상품 페이지 (2026-11-27 확인)',
        cuts: [0, 22000, 64900, 108900, 141900, 174900],
        nets: [{ k: 'basic', l: '프리미엄 · 에센스 · 베이직 인터넷', m: [0, 0, 5500, 16610, 22110, 27610] }, { k: 'slim', l: '인터넷 슬림', m: [0, 0, 3300, 14300, 18700, 23100] }],
        desc: '인터넷 + 휴대폰 (최대 10대) · 가족 휴대폰 월정액 합계에 따라 휴대폰 할인 총액이 정해져요\n할인 총액을 인원수대로 똑같이 나누거나, 기여도별로 나누거나, 1대에 몰아서 받아요' },
      { id: 'kt-fixed', carrier: 'kt', name: '정액 결합할인', tags: '유무선', value: 0, note: '', calc: 'tier', minN: 1, maxN: 10, tiers: [[0, 0], [37000, 3000], [61000, 5000], [77000, 7000]], src: 'KT닷컴 정액 결합할인 상품 페이지 (2026-11-27 확인)',
        desc: '인터넷과 휴대폰을 결합하면 휴대폰은 각자 요금제에 따라 할인\n월정액 37,000원 이상 3,000원 · 61,000원 이상 5,000원 · 77,000원 이상 7,000원' },
      { id: 'kt-wireless', carrier: 'kt', name: '우리가족 무선결합', tags: '무무선', value: 0, note: '', calc: 'tier', minN: 2, maxN: 5, tiers: [[0, 1100], [29700, 3300], [54890, 5500], [73700, 7700], [84700, 11000]], src: 'KT닷컴 우리가족 무선결합 상품 페이지 (2026-11-27 확인)',
        desc: '인터넷 없이 가족 휴대폰 2~5회선 결합 · 신규/우수기변/재약정 고객 24개월 할인\n요금제 월정액에 따라 회선마다 1,100 ~ 11,000원 할인' },
      { id: 'kt-y', carrier: 'kt', name: 'Y끼리 무선결합', tags: '무무선', value: 0, note: '', calc: 'tier', minN: 2, maxN: 5, tiers: [[0, 1100], [29700, 3300], [54890, 5500], [73700, 7700], [84700, 11000]], src: 'KT닷컴 Y끼리 무선결합 상품 페이지 (2026-11-27 확인)',
        desc: '만 19~34세 Y덤 고객끼리 2~5회선 결합 (가족 아니어도 됨) · 24개월 할인\n요금제 월정액에 따라 회선마다 1,100 ~ 11,000원 할인' },

      { id: 'lgu-together', carrier: 'lgu', name: 'U+ 투게더 결합', tags: '무무선,유무선', value: 0, note: '', calc: 'perLine', minN: 2, maxN: 5, basis: 'fee', cuts: [0], rows: { 2: [10000], 3: [14000], 4: [20000] }, teen: 10000, src: 'LG U+ 투게더 결합 상품 페이지 (2026-11-27 확인)',
        desc: 'U+모바일 최대 5회선, 유선 추가 결합 할인까지 누릴 수 있는 결합상품\n2명 10,000원 · 3명 14,000원 · 4~5명 20,000원 (1인당)\n플러스플랜 라인, 데이터플랜MAX, 5G 시그니처/프리미어 라인, LTE 프리미어 라인 요금제만 결합 가능\n※ 만 18세 이하 청소년은 월 10,000원 추가 할인' },
      { id: 'lgu-cham', carrier: 'lgu', name: '참 쉬운 가족결합', tags: '무무선,유무선', value: 0, note: '', calc: 'perLine', minN: 1, maxN: 10, basis: 'after', cuts: [0, 69000, 88000], rows: { 1: [0, 0, 0], 2: [2200, 3300, 4400], 3: [3300, 5500, 6600], 4: [4400, 6600, 8800] }, src: 'LG U+ 참 쉬운 가족 결합 상품 페이지 (2026-11-27 확인)',
        desc: 'U+모바일 최대 10회선, 인터넷 3회선까지 결합 가능하며 가족 회선수 + 월정액에 따라 인터넷과 모바일을 동시에 할인\n※ 휴대폰 할인은 약정할인(선택약정) 적용 후 월정액 기준이에요' },
      { id: 'lgu-famlove-mm', carrier: 'lgu', name: '가족무한사랑 (무무선)', tags: '무무선', value: 0, note: '', calc: 'perLine', minN: 2, maxN: 4, basis: 'fee', cuts: [0, 48400], rows: { 2: [1650, 3300], 3: [2200, 4400], 4: [2750, 5500] }, longOpts: [[0, '없음'], [11000, '가족 합산 15~29년 (가구 월 11,000원)'], [22000, '가족 합산 30년 이상 (가구 월 22,000원)']], src: 'LG U+ 가족무한사랑 상품 페이지 (2026-11-27 확인)',
        desc: 'U+모바일 최소 2회선, 최대 4회선까지 결합 가능하며 월정액에 따라 할인 (균등 / 지정 할인 중 택1)\n※ 장기고객인 경우 추가할인 가능 (가구 할인금액을 인원수대로 나눠요)' },
      { id: 'lgu-cable', carrier: 'lgu', name: '참 쉬운 케이블 가족결합', tags: '유무선', value: 0, note: '', calc: 'perLine', minN: 1, maxN: 10, basis: 'after', cuts: [0, 69000, 88000], rows: { 1: [0, 0, 0], 2: [2200, 3300, 4400], 3: [3300, 5500, 6600], 4: [4400, 6600, 8800] }, src: 'LG U+ 참 쉬운 케이블 가족 결합 상품 페이지 (2026-11-27 확인)',
        desc: 'LG헬로비전, 현대HCN, 서경방송, 푸른방송, 딜라이브, 광주방송에서 가입한 인터넷과 U+휴대폰을 결합하면 할인 (균등 / 지정 할인 중 택1)' },
      { id: 'lgu-famlove-ym', carrier: 'lgu', name: '가족무한사랑 (유무선)', tags: '유무선', value: 0, note: '20.05.07~ 신규 결합 불가 [26/12/01부터 회선 추가 불가]', desc: 'LG U+ 인터넷과 휴대폰을 결합하여 요금 할인을 받을 수 있는 할인프로그램으로 휴대폰은 최대 5대까지 결합 가능 (기존 고객만)\n※ 금액은 상담 화면에서 직접 넣어요' },
      { id: 'lgu-home2', carrier: 'lgu', name: '한방에Home2', tags: '유무선', value: 0, note: '17.12.01~ 신규 결합 불가 [26/12/01부터 회선 추가 불가]', desc: '결합 가족 수만큼 인터넷과 휴대폰 요금이 모바일 월정액과 회선 수에 따라 할인되는 서비스 (기존 고객만)\n※ 금액은 상담 화면에서 직접 넣어요' },
      { id: 'lgu-yo', carrier: 'lgu', name: '한방에Yo', tags: '유무선', value: 0, calc: 'opt', basis: 'fee', minN: 1, maxN: 1, cuts: [0, 68200], red: '※ 14년 1월 10일 이전 결합자들은 할인액이 상이할 수 있습니다.', opts: [{ k: 'net', l: '인터넷+WiFi', amt: [5500, 8800] }, { k: 'tv', l: 'TV결합(대표자)', amt: [2200, 2200], check: true }, { k: 'nettv', l: '인터넷+WiFi+TV결합(대표자)', amt: [7700, 11000] }], adds: [{ k: 'a3', l: '3천원 추가할인', cond: '조건 : 2인 이상 결합시 구성원 1명 이상이 월정액 65.8 이상 가입한 경우 대표자 1인 한정 할인', amt: 3000 }, { k: 'a4', l: '4천원 추가할인', cond: "조건 : 광기가 가입 시 '3천원 추가할인' 선택한 경우 대표자 1인 한정 할인", amt: 4000, need: 'a3' }], note: '17.12.01~ 신규 결합 불가 [26/12/01부터 회선 추가 불가]', desc: '인터넷과 휴대폰을 결합하면 월정액에 따라 모바일 요금이 할인되는 서비스 (기존 고객만)\n※ 월정액 68,200원(옛 기본료 62,000원) 이상 8,800원 · 미만 5,500원 · TV 대표자 +2,200원', src: 'LG유플러스 한방에yo 혜택 강화 보도 (2014-01-09: 62,000원 이상 8,000원 · 미만 5,000원 · TV 대표자 +2,000원, 부가세 포함으로 환산) · 사장님 캡처 (플러스플랜115 + 인터넷+WiFi = 8,800원)' }
    ],

    cards: [
      { id: 'skt-b1', carrier: 'skt', issuer: '신한', name: 'SK T&Life 신한카드', tiers: '300000:19000,700000:20000,1200000:21000', promo: '추가할인 프로모션', note: '', color: '#3B2FD6' },
      { id: 'skt-b2', carrier: 'skt', issuer: '국민', name: 'T-economy KB국민카드', tiers: '200000:10000,300000:12000,700000:17000', promo: '추가할인 프로모션', note: '', color: '#F07A1A' },
      { id: 'skt-b3', carrier: 'skt', issuer: '삼성', name: 'SK T나는혜택 삼성카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#D7192D' },
      { id: 'skt-b4', carrier: 'skt', issuer: '현대', name: '현대카드 M Edition3 (통신할인형 2.0)', tiers: '500000:33000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#7FD0D6' },
      { id: 'skt-b5', carrier: 'skt', issuer: '롯데', name: '롯데 텔로 NE', tiers: '400000:28000,800000:29000', promo: '추가할인 프로모션', note: '', color: '#4A4A4F' },
      { id: 'skt-b6', carrier: 'skt', issuer: '하나', name: '하나 CLUB SK (모바일)', tiers: '400000:5000,700000:10000,1000000:15000', promo: '', note: '', color: '#3D3F45' },
      { id: 'skt-b7', carrier: 'skt', issuer: '하나', name: '하나 CLUB SK (카드) 일반', tiers: '400000:2000,700000:3000,1000000:6000', promo: '', note: '', color: '#3D3F45' },
      { id: 'skt-b8', carrier: 'skt', issuer: '하나', name: '하나 CLUB SK (카드) LTE', tiers: '400000:4000,700000:7000,1000000:13000', promo: '', note: '', color: '#3D3F45' },
      { id: 'kt-c1', carrier: 'kt', issuer: '국민', name: 'KT DC Plus KB국민카드', tiers: '300000:7000,700000:11000', promo: '', note: '', color: '#E9ECF2' },
      { id: 'kt-c2', carrier: 'kt', issuer: '삼성', name: 'KT 삼성카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#B3131B' },
      { id: 'kt-c3', carrier: 'kt', issuer: '현대', name: '현대카드 M Edition3 (청구할인형 2.0)', tiers: '1000000:22000,1500000:40000', promo: '', note: '', color: '#7FD0D6' },
      { id: 'kt-c4', carrier: 'kt', issuer: '현대', name: '현대카드 M Edition3 (청구할인형)', tiers: '300000:13000,700000:18000', promo: '', note: '', color: '#8FD8C8' },
      { id: 'kt-c5', carrier: 'kt', issuer: '현대', name: '현대카드 M Edition3 (통신할인형 2.0)', tiers: '500000:34000,1000000:35000', promo: '캐시백 프로모션', note: '', color: '#8FD8C8' },
      { id: 'kt-c6', carrier: 'kt', issuer: '신한', name: 'KT 가족만족 DC 신한카드', tiers: '300000:22000,700000:27000', promo: '추가할인 프로모션', note: '', color: '#8A6A5A' },
      { id: 'kt-c7', carrier: 'kt', issuer: '신한', name: 'KT 으랏차차 신한카드', tiers: '500000:23000,2000000:46000', promo: '캐시백 프로모션', note: '', color: '#6B2FA0' },
      { id: 'kt-c8', carrier: 'kt', issuer: '롯데', name: 'KT DC 롯데카드', tiers: '400000:28000,800000:29000', promo: '추가할인 프로모션', note: '', color: '#4A4A4F' },
      { id: 'kt-c9', carrier: 'kt', issuer: '하나', name: 'KT DC PLUS 고객용 더 심플 하나카드', tiers: '300000:10000,800000:15000', promo: '', note: '', color: '#5B4FC4' },
      { id: 'kt-c10', carrier: 'kt', issuer: 'BC', name: 'KT DC Plus BC바로카드', tiers: '300000:8000,700000:15000', promo: '추가할인 프로모션', note: '', color: '#2A2A2E' },
      { id: 'kt-c11', carrier: 'kt', issuer: 'BC', name: 'KT SUPER DC BC 바로카드', tiers: '400000:13000,800000:14000,1200000:15000', promo: '추가할인 프로모션', note: '', color: '#1E1E22' },
      { id: 'kt-c12', carrier: 'kt', issuer: '우리', name: 'KT 36 Plus 우리카드', tiers: '400000:24000,800000:29000,1200000:31000', promo: '추가할인 프로모션', note: '', color: '#F2F2F2' },
      { id: 'kt-c13', carrier: 'kt', issuer: '우리', name: 'KT Plus 우리카드', tiers: '400000:10000,800000:15000,1200000:20000', promo: '', note: '', color: '#F7F7F7' },
      { id: 'kt-c14', carrier: 'kt', issuer: '기업', name: 'olleh Super DC IBK 기업BC카드 (슈퍼DC)', tiers: '300000:7000,700000:15000', promo: '', note: '', color: '#EDEFF3' },
      { id: 'kt-c15', carrier: 'kt', issuer: '대구', name: 'olleh Super DC iM뱅크카드 (슈퍼DC)', tiers: '300000:7000,700000:15000', promo: '', note: '', color: '#EDEFF3' },
      { id: 'lgu-b1', carrier: 'lgu', issuer: '국민', name: 'LG U+ KB 심플라이트2 카드', tiers: '300000:7000,700000:11000', promo: '', note: '', color: '#E9EAF0' },
      { id: 'lgu-b2', carrier: 'lgu', issuer: '삼성', name: 'LG U+ 삼성카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#F7F2F7' },
      { id: 'lgu-b3', carrier: 'lgu', issuer: '현대', name: '현대카드 M Edition3 (통신할인형 2.0)', tiers: '500000:34000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#7FD0D6' },
      { id: 'lgu-b4', carrier: 'lgu', issuer: '신한', name: 'LGU+ 사장님 통할인 신한카드', tiers: '700000:10000,2500000:42000', promo: '', note: '', color: '#3B3A9E' },
      { id: 'lgu-b5', carrier: 'lgu', issuer: '신한', name: 'LG U+ Bora 신한카드 BigPlus', tiers: '400000:22000,800000:24000', promo: '캐시백 프로모션', note: '', color: '#C9A9E6' },
      { id: 'lgu-b6', carrier: 'lgu', issuer: '롯데', name: 'U+ DC 롯데카드', tiers: '400000:28000,800000:29000', promo: '추가할인 프로모션', note: '', color: '#3A3A3C' },
      { id: 'lgu-b7', carrier: 'lgu', issuer: '롯데', name: 'LG U+ x LOCA 롯데카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#1F1F21' },
      { id: 'lgu-b8', carrier: 'lgu', issuer: '하나', name: '더 심플 하나카드', tiers: '300000:10000,800000:15000', promo: '', note: '', color: '#4B4FA8' },
      { id: 'lgu-b9', carrier: 'lgu', issuer: '하나', name: 'U+Family 하나카드', tiers: '300000:24000,700000:25000', promo: '추가할인 프로모션', note: '', color: '#3FB6E0' },
      { id: 'lgu-b10', carrier: 'lgu', issuer: '우리', name: 'LG U+ X 우리카드', tiers: '400000:10000,800000:15000,1200000:20000', promo: '', note: '', color: '#F4F5F7' },
      { id: 'lgu-b11', carrier: 'lgu', issuer: '우리', name: 'LG U+ X 36 우리카드', tiers: '400000:24000,800000:29000,1200000:31000', promo: '추가할인 프로모션', note: '', color: '#F4F5F7' },
      { id: 'lgu-b12', carrier: 'lgu', issuer: '농협', name: 'NH올원 LG U+ 카드', tiers: '300000:21000,700000:27000', promo: '캐시백 프로모션', note: '', color: '#E0453A' },
      { id: 'lgu-b13', carrier: 'lgu', issuer: '국민', name: 'U+ KB국민 체크카드', tiers: '300000:4000,500000:6000', promo: '', note: '', color: '#A88E99' }
    ],
    /* 라이트할부카드: 휴대폰 할부를 카드로 결제하고 카드 실적에 따라 매달 할부금을 할인받아요 */
    lightCards: [
      { id: 'skt-l1', carrier: 'skt', issuer: '국민', name: 'T 라이트 KB국민카드', tiers: '300000:25000,700000:26000,1000000:27000', promo: '추가할인 프로모션,캐시백 프로모션', note: '', color: '#F6F1E7' },
      { id: 'skt-l2', carrier: 'skt', issuer: '삼성', name: 'T PREMIUM 삼성카드', tiers: '800000:35000,1600000:50000,2500000:70000', promo: '추가할인 프로모션', note: '', color: '#1E2B4F' },
      { id: 'skt-l3', carrier: 'skt', issuer: '삼성', name: 'SK T나는혜택 삼성카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#D7192D' },
      { id: 'skt-l4', carrier: 'skt', issuer: '삼성', name: 'T라이트 삼성카드', tiers: '400000:22000,800000:23000,1200000:24000', promo: '추가할인 프로모션', note: '삼성 단말기 전용', maker: '삼성', color: '#202022' },
      { id: 'skt-l5', carrier: 'skt', issuer: '현대', name: '현대카드 M Edition3 (통신할인형 2.0)', tiers: '500000:33000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#7FD0D6' },
      { id: 'skt-l6', carrier: 'skt', issuer: '현대', name: '현대카드 M Edition3 (라이트할부형 2.0)', tiers: '500000:33000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#7FD0D6' },
      { id: 'skt-l7', carrier: 'skt', issuer: '신한', name: 'SK T&Life 신한카드', tiers: '300000:19000,700000:20000,1200000:21000', promo: '추가할인 프로모션', note: '', color: '#3B2FD6' },
      { id: 'skt-l8', carrier: 'skt', issuer: '신한', name: '신한카드 파인애플', tiers: '300000:22000,700000:24000', promo: '추가할인 프로모션', note: '아이폰 전용', maker: '애플', color: '#4E7C80' },
      { id: 'skt-l9', carrier: 'skt', issuer: '신한', name: 'T라이트 신한카드', tiers: '300000:22000,700000:24000', promo: '추가할인 프로모션', note: '', color: '#F6D24A' },
      { id: 'skt-l10', carrier: 'skt', issuer: '롯데', name: 'T라이트 카드', tiers: '500000:34000,1000000:35000', promo: '캐시백 프로모션', note: '', color: '#C9A38E' },
      { id: 'skt-l11', carrier: 'skt', issuer: '우리', name: 'T라이트 우리카드', tiers: '400000:24000,800000:29000,1200000:31000', promo: '추가할인 프로모션', note: '', color: '#F4F5F7' },
      { id: 'skt-l12', carrier: 'skt', issuer: '농협', name: 'NH농협 T라이트카드', tiers: '400000:23000,800000:29000', promo: '캐시백 프로모션', note: '', color: '#F7E3D5' },
      { id: 'lgu-l1', carrier: 'lgu', issuer: '국민', name: 'LGU+ 라이트할부 II KB국민카드', tiers: '300000:25000,700000:26000,1000000:27000', promo: '추가할인 프로모션,캐시백 프로모션', note: '', color: '#F6F1E7' },
      { id: 'lgu-l2', carrier: 'lgu', issuer: '삼성', name: 'U+ 라이트 삼성카드', tiers: '400000:22000,800000:23000,1200000:24000', promo: '캐시백 프로모션', note: '', color: '#E7E2EA' },
      { id: 'lgu-l3', carrier: 'lgu', issuer: '삼성', name: 'LG U+ 삼성카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#F7F2F7' },
      { id: 'lgu-l4', carrier: 'lgu', issuer: '현대', name: '현대카드 M Edition3 (통신할인형 2.0)', tiers: '500000:34000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#7FD0D6' },
      { id: 'lgu-l5', carrier: 'lgu', issuer: '신한', name: 'LG U+ 애플리즘 신한카드', tiers: '300000:10000,700000:15000', promo: '', note: '아이폰 전용', maker: '애플', color: '#EDEDEB' },
      { id: 'lgu-l6', carrier: 'lgu', issuer: '신한', name: 'LG U+ 스마트플랜 Plus 신한카드', tiers: '300000:22000,700000:24000', promo: '캐시백 프로모션', note: '', color: '#F2B6C8' },
      { id: 'lgu-l7', carrier: 'lgu', issuer: '신한', name: 'LG U+ Bora 신한카드 BigPlus', tiers: '400000:22000,800000:24000', promo: '캐시백 프로모션', note: '', color: '#C9A9E6' },
      { id: 'lgu-l8', carrier: 'lgu', issuer: '롯데', name: 'LG U+ x LOCA 롯데카드', tiers: '300000:20000,700000:21000,1200000:22000', promo: '추가할인 프로모션', note: '', color: '#1F1F21' },
      { id: 'lgu-l9', carrier: 'lgu', issuer: '롯데', name: 'LG U+ x LOCA 라이트할부 롯데카드', tiers: '500000:34000,1000000:35000', promo: '추가할인 프로모션', note: '', color: '#ECECEC' },
      { id: 'lgu-l10', carrier: 'lgu', issuer: '하나', name: '더 심플 하나카드', tiers: '300000:10000,800000:15000', promo: '', note: '', color: '#4B4FA8' },
      { id: 'lgu-l11', carrier: 'lgu', issuer: '하나', name: 'U+Family 하나카드', tiers: '300000:24000,700000:25000', promo: '추가할인 프로모션', note: '', color: '#3FB6E0' },
      { id: 'lgu-l12', carrier: 'lgu', issuer: '우리', name: 'LG U+ X 우리카드', tiers: '400000:10000,800000:15000,1200000:20000', promo: '', note: '', color: '#F4F5F7' },
      { id: 'lgu-l13', carrier: 'lgu', issuer: '우리', name: 'LG U+ X 36 우리카드', tiers: '400000:24000,800000:29000,1200000:31000', promo: '추가할인 프로모션', note: '', color: '#F4F5F7' }
    ],
    /* 번호 하나 더 (마이투넘버 등) · 통신사별 */
    dualInfo: {
      skt: { name: '마이투넘버', fee: 8800, intro: 'USIM과 eSIM을 동시에 사용하여 하나의 휴대폰으로 두 개의 번호를 이용할 수 있는 서비스', info: '음성 : 대표회선 요금제 제공량 공유\n문자 : 무제한\n데이터 : 별도 데이터 250MB + 대표 회선의 공유 데이터 이용 (이후 최대 400Kbps 속도 무제한)', caution: 'Data 함께쓰기 공유가능 요금제 외 대표회선 지정 불가\n듀얼번호 가입회선은 약정 혜택 (공시지원금, 선택약정할인), 결합할인 등 요금할인 적용 불가' },
      kt: { name: '듀얼번호', fee: 8800, intro: '듀얼심 기기 (아이폰XS / 갤럭시 폴더블4 이후)에서 번호 하나를 더 쓰는 서비스', info: '음성/문자 : 메인회선 제공량 이용\n데이터 : 1GB 제공', caution: '듀얼심 기기 전용 (KT닷컴 확인)' },
      lgu: { name: '듀얼넘버 플러스', fee: 8800, intro: 'USIM과 eSIM을 동시에 사용하여 하나의 휴대폰으로 두 개의 번호를 이용할 수 있는 서비스', info: '음성 : 대표회선 요금제 제공량 공유\n문자 : 대표회선 요금제 제공량 공유\n데이터 : 별도 데이터 250MB + 대표 회선의 데이터 나눠쓰기 (이후 최대 400Kbps 속도 무제한)', caution: '5G 청소년 요금제, LTE 요금제, 데이터 주고받기, 테더링(데이터 함께 쓰기) 대표회선 지정 불가\n듀얼번호 가입회선은 약정 혜택(공시지원금, 선택약정할인), 결합할인 등 요금할인 적용 불가' }
    },
    /* 가족 할인 (통신사별, 요금제 조건이 맞을 때 월정액에서 정액 할인) */
    famDisc: {
      lgu: [{ id: 'lgu-pp130', name: '플러스플랜130 가족할인', amount: 15000, minFee: 33000, opt: '월정액 33,000원 이상 요금제', period: '21. 07. 01 ~', target: '① 부모가 플러스플랜130 요금제 가입 (대표 법정대리인으로 등록 필수)\n② 만 18세 이하 고객\n③ 스마트폰(LTE/5G) 월정액 33,000원 이상\n(데이터플랜300~MAX, 플러스플랜95~130, 5G 슬림+~시그니처, 5G 라이트 청소년, 5G 키즈39/45, LTE 프리미어 에센셜/플러스, LTE 추걱데 44~69, LTE 속걱데 78~105, LTE 데이터33, LTE 추걱데 청소년 33~69, LTE 키즈 39)', cond: '기간 내 부모가 5G 시그니처 요금제 가입 후 자녀 요금할인 등록 필수', benefit: '요금할인 등록일로부터 만 20세 도래 시 까지 요금할인 제공\n- 월 최대 15,000원 할인', caution: '월정액 한도 내에서 제공되며, 기타할인과 중복 시 할인금액이 월정액을 초과할 수 없습니다.' }]
    },
    /* 군인 할인 (통신사별) */
    military: {
      skt: { rate: 20, target: '의무 복무 중인 현역병 (군 입대 예정자 포함) 및 대체복무요원', plans: '베스트/라이트, 5GX플랜, 0청년, T플랜, 0플랜, 주말엔 팅, 뉴T끼리 맞춤형 요금제, 넷플릭스 멤버십 요금제 (0플랜 히어로/슈퍼히어로 요금제 제외)', benefit: '① 입대일 30일 전부터 전역월 말일까지 월간 요금제 월정액 20% 할인\n② 월정액 39,000원 이상 데이터 추가 제공 (평일 18시~22시, 주말/공휴일 매일 5GB 제공 / 심야 00시~7시 데이터 75% 할인)', caution: '직업군인 (장교, 부사관, 후보생, 공중보건의), ROTC, 사관학교 (육군/공군/해군), 경찰대학 등 의무 복무가 아닌 생도 (교육생), 사회복무요원 (공익근무요원), 방위산업체, 상근예비역, 승선근무예비역 가입 불가', docs: '현역병 입영통지서, 입영사실확인서, 병적증명서, 주민등록초본 (입영일자 표기), 복무확인서, 병무청 입영일자/결과조회 출력 등 현역 군인을 입증할 수 있는 서류' },
      kt: { rate: 20, target: '의무 복무 중인 현역병 (확인 필요)', plans: 'KT닷컴에서 확인', benefit: '월정액 20% 할인 (확인 필요)', caution: '', docs: '현역 군인을 입증할 수 있는 서류' },
      lgu: { rate: 20, title: '현역병사 요금할인', target: '의무 복무 중인 현역 병사 (병무청 홈페이지 기준)\n① 현역병사 (육군/해군/해병/공군)\n② 전환복무 (의무경찰/의무소방/해양경찰)\n③ 상근예비역', plans: '통합/5G/LTE 요금제 (LTE 현역병사 요금제 제외)', benefit: '입대월로부터 최대 24개월간 요금제 월정액 20% 할인 제공', caution: '기초생활수급자, 차상위계층 복지할인과 중복 할인 불가\n직업군인, 대체복무(사회복무/산업기능/전문연구 등), 교정시설 정비교도대 가입불가\n투게더 청소년 1만원 할인과 중복 할인 불가', docs: '현역병사 5종 : 현역병 입영통지서, 입영사실확인서, 군복무확인서, 병적증명서, 초본(병역사항포함)\n전환복무요원 3종 : 병적증명서, 초본(병역사항포함), 대체복무요원 복무확인서' }
    },
    passes: [{ id: 'pp24', name: '프리미엄패스 24개월', months: 24, off: 0 }],

    usimFee: 7700,
    militaryRate: 20,
    cautions: '- 요금제는 개통 후 6개월(183일) 유지해 주세요. 먼저 바꾸면 지원금 차액이 청구될 수 있어요.\n- 부가서비스는 안내한 기간이 지나면 해지해 주세요.\n- 번호이동은 이전 통신사 남은 할부금 · 위약금이 따로 청구될 수 있어요.',

    addonVer: 4,
    addons: [
      { id: 'skt-ac-hi', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 고급', fee: 9000, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-mid', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 일반', fee: 7100, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-brk', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 파손', fee: 6500, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-brkf', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 파손F', fee: 9100, months: 0, dev: 'FO,FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-flip', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 플립', fee: 9800, months: 0, dev: 'FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-fold', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 폴드', fee: 12400, months: 0, dev: 'FO', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-ihi', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 i고급', fee: 9800, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-imid', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 i일반', fee: 8000, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-ac-ibrk', grp: 'T 올케어+6', carrier: 'skt', kind: '보험', name: 'T 올케어+6 i파손', fee: 6900, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-hi', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 고급', fee: 6200, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-mid', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 일반', fee: 4200, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-b-brk', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '파손6', fee: 3400, months: 0, dev: 'A', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-b-brkf', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '파손6 F', fee: 7700, months: 0, dev: 'FO,FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-flip', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 플립', fee: 8900, months: 0, dev: 'FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-fold', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 폴드', fee: 11900, months: 0, dev: 'FO', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-ihi', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 i고급', fee: 7400, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-lb-imid', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '분실파손6 i일반', fee: 5400, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'skt-b-ibrk', grp: '분실파손6 · 파손6', carrier: 'skt', kind: '보험', name: '파손6 i파손', fee: 4100, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'kt-vvip', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 VVIP', fee: 7800, months: 0, dev: 'A,FO,FL', minP: 1000000, maxP: 0, cond: '출고가 100만원 이상', push: '' },
      { id: 'kt-hi', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 고급', fee: 5800, months: 0, dev: 'A,FO,FL', minP: 600000, maxP: 1000000, cond: '출고가 60만원 이상', push: '' },
      { id: 'kt-mid', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 일반', fee: 4400, months: 0, dev: 'A,FO,FL', minP: 0, maxP: 600000, cond: '출고가 60만원 미만', push: '' },
      { id: 'kt-brk', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 파손', fee: 4200, months: 0, dev: 'A,FO,FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'kt-gc-fold', grp: '갤럭시케어', carrier: 'kt', kind: '보험', name: '갤럭시케어 폴드', fee: 13500, months: 0, dev: 'FO', minP: 0, maxP: 0, cond: '폴드 또는 출고가 200만원 이상', push: '' },
      { id: 'kt-gc-200', grp: '갤럭시케어', carrier: 'kt', kind: '보험', name: '갤럭시케어 200', fee: 12900, months: 0, dev: 'A', minP: 1500000, maxP: 0, cond: '출고가 150만원 이상', push: '' },
      { id: 'kt-gc-150', grp: '갤럭시케어', carrier: 'kt', kind: '보험', name: '갤럭시케어 150', fee: 8900, months: 0, dev: 'A,FL', minP: 800000, maxP: 1500000, cond: '출고가 80만원 이상 또는 플립', push: '' },
      { id: 'kt-gc-80', grp: '갤럭시케어', carrier: 'kt', kind: '보험', name: '갤럭시케어 80', fee: 5900, months: 0, dev: 'A', minP: 0, maxP: 800000, cond: '출고가 80만원 미만', push: '' },
      { id: 'kt-ivvip', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 i-VVIP', fee: 8300, months: 0, dev: 'I', minP: 1000000, maxP: 0, cond: '출고가 100만원 이상', push: '' },
      { id: 'kt-ihi', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 i-고급', fee: 5800, months: 0, dev: 'I', minP: 600000, maxP: 1000000, cond: '', push: '' },
      { id: 'kt-imid', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 i-일반', fee: 4400, months: 0, dev: 'I', minP: 0, maxP: 600000, cond: '', push: '' },
      { id: 'kt-ibrk', grp: '슈퍼안심', carrier: 'kt', kind: '보험', name: '슈퍼안심 i-파손', fee: 4200, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'kt-ic-200', grp: '아이폰케어', carrier: 'kt', kind: '보험', name: '아이폰케어 200', fee: 13700, months: 0, dev: 'I', minP: 1500000, maxP: 0, cond: '출고가 150만원 이상 (확인 필요)', push: '' },
      { id: 'kt-ic-150', grp: '아이폰케어', carrier: 'kt', kind: '보험', name: '아이폰케어 150', fee: 10200, months: 0, dev: 'I', minP: 1000000, maxP: 1500000, cond: '(확인 필요)', push: '' },
      { id: 'kt-ic-100', grp: '아이폰케어', carrier: 'kt', kind: '보험', name: '아이폰케어 100', fee: 8200, months: 0, dev: 'I', minP: 0, maxP: 1000000, cond: '(확인 필요)', push: '' },
      { id: 'kt-365', grp: 'KT 365 폰케어', carrier: 'kt', kind: '보험', name: 'KT 365 폰케어', fee: 5900, months: 0, dev: 'A,FO,FL,I', minP: 0, maxP: 0, cond: '월 5,900원부터 · 기종별 다름', push: '' },
      { id: 'lgu-hi', grp: '폰안심패스', carrier: 'lgu', kind: '보험', name: '폰안심패스 고급', fee: 8700, months: 0, dev: 'A', minP: 1000001, maxP: 0, cond: '출고가 100만원 초과', push: '' },
      { id: 'lgu-mid', grp: '폰안심패스', carrier: 'lgu', kind: '보험', name: '폰안심패스 일반', fee: 6600, months: 0, dev: 'A', minP: 500001, maxP: 1000001, cond: '출고가 50~100만원', push: '' },
      { id: 'lgu-lite', grp: '폰안심패스', carrier: 'lgu', kind: '보험', name: '폰안심패스 라이트', fee: 5100, months: 0, dev: 'A', minP: 0, maxP: 500001, cond: '출고가 50만원 이하', push: '' },
      { id: 'lgu-bhi', grp: '폰안심패스', carrier: 'lgu', kind: '보험', name: '폰안심패스 파손 고급', fee: 6200, months: 0, dev: 'A', minP: 1000001, maxP: 0, cond: '파손만 · 100만원 초과', push: '' },
      { id: 'lgu-bmid', grp: '폰안심패스', carrier: 'lgu', kind: '보험', name: '폰안심패스 파손 일반', fee: 4900, months: 0, dev: 'A', minP: 0, maxP: 1000001, cond: '파손만 · 100만원 이하', push: '' },
      { id: 'lgu-ff', grp: '폴드 · 플립', carrier: 'lgu', kind: '보험', name: '폰안심패스 폴드/플립', fee: 10500, months: 0, dev: 'FO,FL', minP: 0, maxP: 0, cond: '', push: '' },
      { id: 'lgu-ffb', grp: '폴드 · 플립', carrier: 'lgu', kind: '보험', name: '폰안심패스 폴드/플립 파손', fee: 9500, months: 0, dev: 'FO,FL', minP: 0, maxP: 0, cond: '파손만', push: '' },
      { id: 'lgu-swap300', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 300', fee: 15990, months: 0, dev: 'A,I', minP: 2500001, maxP: 0, cond: '출고가 250만원 초과 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swap250', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 250', fee: 13990, months: 0, dev: 'A,I', minP: 2000001, maxP: 2500001, cond: '출고가 200~250만원 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swap200', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 200', fee: 12990, months: 0, dev: 'A,I', minP: 1500001, maxP: 2000001, cond: '출고가 150~200만원 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swap150', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 150', fee: 9990, months: 0, dev: 'A,I', minP: 1000001, maxP: 1500001, cond: '출고가 100~150만원 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swap100', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 100', fee: 7990, months: 0, dev: 'A,I', minP: 500001, maxP: 1000001, cond: '출고가 50~100만원 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swap50', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 50', fee: 5990, months: 0, dev: 'A,I', minP: 0, maxP: 500001, cond: '출고가 50만원 이하 · 36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-swapff', grp: '폰교체패스', carrier: 'lgu', kind: '보험', name: '폰교체패스 플립/폴드', fee: 13990, months: 0, dev: 'FO,FL', minP: 0, maxP: 0, cond: '36개월 · 교체 2회 · 무제한 수리', push: '' },
      { id: 'lgu-ihi', grp: '폰안심패스 I (아이폰)', carrier: 'lgu', kind: '보험', name: '폰안심패스 I 고급', fee: 10000, months: 0, dev: 'I', minP: 1500001, maxP: 0, cond: '출고가 150만원 초과', push: '' },
      { id: 'lgu-imid', grp: '폰안심패스 I (아이폰)', carrier: 'lgu', kind: '보험', name: '폰안심패스 I 일반', fee: 8000, months: 0, dev: 'I', minP: 1000001, maxP: 1500001, cond: '출고가 100~150만원', push: '' },
      { id: 'lgu-ilite', grp: '폰안심패스 I (아이폰)', carrier: 'lgu', kind: '보험', name: '폰안심패스 I 라이트', fee: 5700, months: 0, dev: 'I', minP: 0, maxP: 1000001, cond: '출고가 100만원 이하', push: '' },
      { id: 'lgu-ibhi', grp: '폰안심패스 I (아이폰)', carrier: 'lgu', kind: '보험', name: '폰안심패스 I 파손 고급', fee: 5000, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '파손만', push: '' },
      { id: 'lgu-ibmid', grp: '폰안심패스 I (아이폰)', carrier: 'lgu', kind: '보험', name: '폰안심패스 I 파손 일반', fee: 4800, months: 0, dev: 'I', minP: 0, maxP: 0, cond: '파손만', push: '' },
      { id: 'skt-melon-p', grp: '음악', carrier: 'skt', kind: '부가', name: '멜론 익스트리밍 플러스', fee: 10700, months: 3, cond: '', push: '유치' },
      { id: 'skt-melon', grp: '음악', carrier: 'skt', kind: '부가', name: '멜론 익스트리밍', fee: 8300, months: 3, cond: '', push: '유치' },
      { id: 'skt-vprof', grp: '컬러링 · 통화연결음', carrier: 'skt', kind: '부가', name: 'V 프로필', fee: 3300, months: 3, cond: '', push: '유치' },
      { id: 'skt-cloud', grp: '안심 · 보안', carrier: 'skt', kind: '부가', name: 'PASS 안심클라우드', fee: 5500, months: 3, cond: '', push: '' },
      { id: 'skt-office', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '오피스도우미', fee: 5500, months: 3, cond: '', push: '' },
      { id: 'skt-medi', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '메디케어', fee: 4400, months: 3, cond: '', push: '' },
      { id: 'skt-detox', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '디톡스케어', fee: 4400, months: 3, cond: '', push: '' },
      { id: 'skt-pet', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '멍과함께', fee: 4400, months: 3, cond: '', push: '' },
      { id: 'skt-move', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '이동의재미', fee: 9900, months: 3, cond: '', push: '' },
      { id: 'skt-life', grp: '생활 · 기타', carrier: 'skt', kind: '부가', name: '생활의재미', fee: 9900, months: 3, cond: '', push: '' },
      { id: 'skt-smart3', grp: '통화편의', carrier: 'skt', kind: '부가', name: '마이스마트콜3', fee: 3500, months: 3, cond: '', push: '' },
      { id: 'skt-safe', grp: '안심 · 보안', carrier: 'skt', kind: '부가', name: 'T안심콜', fee: 2200, months: 3, cond: '', push: '' },
      { id: 'skt-phish', grp: '안심 · 보안', carrier: 'skt', kind: '부가', name: '스마트피싱보호', fee: 1650, months: 3, cond: '', push: '' },
      { id: 'skt-fwd', grp: '통화편의', carrier: 'skt', kind: '부가', name: '착신전환 일반', fee: 1650, months: 0, cond: '', push: '' },
      { id: 'kt-pack-l', grp: '패키지', carrier: 'kt', kind: '부가', name: '필수팩 L', fee: 9900, months: 3, cond: '음악 · 전자책 · 보이는 통화연결음 · 듀얼번호', push: '유치' },
      { id: 'kt-genie', grp: '음악', carrier: 'kt', kind: '부가', name: '지니 스마트 음악감상', fee: 6140, months: 3, cond: '', push: '유치' },
      { id: 'kt-vcolor', grp: '컬러링 · 통화연결음', carrier: 'kt', kind: '부가', name: 'V컬러링', fee: 3300, months: 3, cond: '멤버십 회원 처음 두 달 무료', push: '유치' },
      { id: 'kt-millie', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '밀리의서재', fee: 9900, months: 3, cond: '', push: '유치' },
      { id: 'kt-genipack', grp: '음악', carrier: 'kt', kind: '부가', name: '지니팩', fee: 10600, months: 3, cond: '', push: '' },
      { id: 'kt-realgenie', grp: '음악', carrier: 'kt', kind: '부가', name: '리얼지니팩', fee: 16500, months: 3, cond: '', push: '' },
      { id: 'kt-yt', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '유튜브 프리미엄 (KT 구독)', fee: 8000, months: 3, cond: '월 8,000원부터', push: '' },
      { id: 'kt-ytpack', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '유튜브 프리미엄 생활구독팩', fee: 14900, months: 3, cond: '', push: '' },
      { id: 'kt-tving', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '티빙 (KT 구독)', fee: 5000, months: 3, cond: '월 5,000원부터', push: '' },
      { id: 'kt-disney', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '디즈니+ (KT 구독)', fee: 11500, months: 3, cond: '월 11,500원부터', push: '' },
      { id: 'kt-nf', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: '넷플릭스 (KT 구독)', fee: 7000, months: 3, cond: '월 7,000원부터', push: '' },
      { id: 'kt-gai', grp: 'OTT · 구독', carrier: 'kt', kind: '부가', name: 'Google AI', fee: 7000, months: 3, cond: '월 7,000원부터', push: '' },
      { id: 'kt-ring', grp: '컬러링 · 통화연결음', carrier: 'kt', kind: '부가', name: '링투유', fee: 990, months: 3, cond: '', push: '' },
      { id: 'kt-dual', grp: '통화편의', carrier: 'kt', kind: '부가', name: '듀얼번호 Lite', fee: 3300, months: 0, cond: '', push: '' },
      { id: 'kt-catch', grp: '통화편의', carrier: 'kt', kind: '부가', name: '캐치콜', fee: 550, months: 0, cond: '멤버십 회원 처음 두 달 무료', push: '' },
      { id: 'kt-safebox', grp: '안심 · 보안', carrier: 'kt', kind: '부가', name: 'KT 안심박스', fee: 3300, months: 0, cond: '자녀 · 어르신 위치 알림', push: '' },
      { id: 'kt-share', grp: '생활 · 기타', carrier: 'kt', kind: '부가', name: '데이터쉐어링', fee: 5000, months: 0, cond: '', push: '' },
      { id: 'lgu-rep-kyobo', grp: '대표 부가서비스', carrier: 'lgu', kind: '부가', name: '교보문고 sam + 구글 원', fee: 16500, months: 3, cond: '전자책 + 구글 원', push: '유치' },
      { id: 'lgu-rep-vcol', grp: '대표 부가서비스', carrier: 'lgu', kind: '부가', name: 'V컬러링 음악감상 플러스 + 벨링 콘텐츠팩', fee: 15400, months: 3, cond: '', push: '유치' },
      { id: 'lgu-vcolor', grp: '컬러링 · 통화연결음', carrier: 'lgu', kind: '부가', name: 'V컬러링', fee: 3300, months: 3, cond: '', push: '유치' },
      { id: 'lgu-genie', grp: '음악', carrier: 'lgu', kind: '부가', name: '지니뮤직 마음껏 듣기', fee: 9600, months: 3, cond: '', push: '유치' },
      { id: 'lgu-feel', grp: '컬러링 · 통화연결음', carrier: 'lgu', kind: '부가', name: '필링', fee: 990, months: 3, cond: '', push: '유치' },
      { id: 'lgu-feel-l', grp: '컬러링 · 통화연결음', carrier: 'lgu', kind: '부가', name: '필링 라이트', fee: 1540, months: 3, cond: '', push: '' },
      { id: 'lgu-dual', grp: '통화편의', carrier: 'lgu', kind: '부가', name: '듀얼넘버', fee: 3300, months: 0, cond: '', push: '' },
      { id: 'lgu-dual-oo', grp: '통화편의', carrier: 'lgu', kind: '부가', name: '듀얼넘버 온앤오프', fee: 3850, months: 0, cond: '', push: '' },
      { id: 'lgu-callok', grp: '통화편의', carrier: 'lgu', kind: '부가', name: '통화가능안내', fee: 550, months: 0, cond: '', push: '' },
      { id: 'lgu-gone', grp: 'OTT · 구독', carrier: 'lgu', kind: '부가', name: '구글 원', fee: 2400, months: 3, cond: '월 2,400원부터', push: '' },
      { id: 'dual', carrier: '', kind: '듀얼', name: '듀얼번호 (번호 하나 더)', fee: 3300, months: 0 },
      { id: 'swap1', carrier: '', kind: '폰교체', name: '폰교체 프로그램 (예시)', fee: 6900, months: 0 }
    ],
    usims: [
      { id: 'skt-usim', carrier: 'skt', name: '일반 · NFC 유심', fee: 7700, cond: '확인 필요' },
      { id: 'skt-esim', carrier: 'skt', name: 'eSIM', fee: 2750, cond: '확인 필요' },
      { id: 'kt-usim', carrier: 'kt', name: 'NFC 유심', fee: 7700, cond: '' },
      { id: 'kt-usim2', carrier: 'kt', name: '공용 NFC 바로유심', fee: 8800, cond: '' },
      { id: 'kt-esim', carrier: 'kt', name: 'eSIM', fee: 2750, cond: '' },
      { id: 'lgu-usim', carrier: 'lgu', name: '일반 · NFC 유심', fee: 7700, cond: '확인 필요' },
      { id: 'lgu-esim', carrier: 'lgu', name: 'eSIM', fee: 2750, cond: '확인 필요' },
      { id: 'mv-usim', carrier: '', name: '알뜰폰 유심', fee: 7700, cond: '통신사마다 다름' }
    ],

    /* ---------- 인터넷 · TV (3년 약정, 부가세 포함, 월) ----------
       fees: [100M, 500M, 1G] · tv.fees: 인터넷에 더해지는 TV 요금 (속도별)
       bundleOff: 휴대폰과 결합하면 인터넷에서 빠지는 금액 (속도별) */
    wiredTvVer: 4,
    wiredVer: 4,
    wired: {
      kt: {
        tvCombo: { inet: 5500, tv: 2640 }, /* 인터넷 + TV 함께: 인터넷 5,500 · TV 2,640 할인 (몽키 화면 2026-11-29: 베이직 와이드 34,100 → 28,600, 지니TV 라이트 15,840 → 13,200) */
        install: { inet: [36000, 45000], tv: [15400, 19250], hours: '평일 9~18시 · 토 9~12시 · 야간 설치 안 됨', src: '설치 안내 비교 자료 (2025~2026)' },
        name: 'KT', inet: ['인터넷 슬림 (100M)', '인터넷 베이직 (500M)', '인터넷 에센스 (1G)'], fees: [22000, 33000, 38500],
        prodNote: '인터넷 상품 · TV · 전화 · 결합 · 카드: 사장님 캡처 (2026-11-29)',
        products: [
          { id: 'basic', name: '기본상품', note: '인터넷을 기본으로, 필요하면 와이파이를 골라요.', items: [
            { sp: '100M', name: '인터넷 슬림', fee: 22000, bi: 0, opts: 'WiFi 미적용:0, KT WiFi 7D:4950, 기가 와이파이 홈 ax:3300', desc: ['최대 100M · 경제적인 가격에 실속 있는 인터넷'] },
            { sp: '200M', name: '인터넷 슬림 플러스', fee: 30250, bi: 0, opts: 'WiFi 미적용:0, KT WiFi 7D:4950, 기가 와이파이 홈 ax:3300', desc: ['최대 200M (하루 150GB 넘으면 그날만 100M)', '거래처에 정책 확인 후 가입'] },
            { sp: '500M', name: '인터넷 베이직', fee: 33000, bi: 1, opts: 'WiFi 미적용:0, KT WiFi 7D:4950, 기가 와이파이 홈 ax:3300', desc: ['최대 500M · 100M 대비 5배 (하루 150GB 넘으면 그날만 100M)'] },
            { sp: '1G', name: '인터넷 에센스', fee: 38500, bi: 2, opts: 'WiFi 미적용:0, KT WiFi 7D:4950, 기가 와이파이 홈 ax:3300', desc: ['최대 1G · 100M 대비 10배 기가급 인터넷 (하루 150GB 넘으면 그날만 100M)'] },
            { sp: '2.5G', name: '인터넷 프리미엄', fee: 44000, bi: 2, opts: 'WiFi 미적용:0, KT WiFi 7D:4950, 기가 와이파이 홈 ax:3300', desc: ['최대 2.5G · 끊김 없는 인터넷 (하루 250GB 넘으면 그날만 100M)', 'GiGA WiFi 최대 5천원 할인 · PC 2대까지'] },
            { sp: '5G', name: '인터넷 프리미엄 플러스', fee: 60500, bi: 2, opts: '기가 와이파이 홈 ax:0, 기가 와이파이 홈 ax 2대:0', desc: ['최대 5G (하루 500GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 2대 기본 · PC 3대까지'] },
            { sp: '10G', name: '인터넷 슈퍼프리미엄', fee: 88000, bi: 2, opts: '기가 와이파이 홈 ax:0, 기가 와이파이 홈 ax 2대:0', desc: ['최대 10G (하루 1,000GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 2대 기본 · PC 5대까지'] }
          ] },
          { id: 'wifi', name: 'WIFI패키지', note: '인터넷과 와이파이를 한 번에, 할인된 가격으로 주는 패키지예요.', items: [
            { sp: '100M', name: '인터넷 슬림 와이파이', fee: 23100, bi: 0, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:1100', desc: ['최대 100M', 'GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '500M', name: '인터넷 베이직 와이파이', fee: 34100, bi: 1, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:1100', desc: ['최대 500M (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '1G', name: '인터넷 에센스 와이파이', fee: 38500, bi: 2, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:1100', desc: ['최대 1G (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '2.5G', name: '인터넷 프리미엄 와이파이', fee: 44000, bi: 2, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:0', desc: ['최대 2.5G (하루 250GB 넘으면 그날만 100M)'] }
          ] },
          { id: 'wi', name: 'GiGA Wi 인터넷', note: '인터넷 + 기본 와이파이 + GiGA WiFi Buddy(ax)를 주는 패키지예요.', items: [
            { sp: '100M', name: '인터넷 슬림 와이드', fee: 23100, bi: 0, opts: '기가 와이파이 홈 ax + 버디 ax:1650, KT WiFi 7D + 버디 ax:2750', desc: ['최대 100M', '공유기 1대 + WiFi Buddy(ax) 1대 (선 없이 집 안 어디서나 와이파이)'] },
            { sp: '500M', name: '인터넷 베이직 와이드', fee: 34100, bi: 1, opts: '기가 와이파이 홈 ax + 버디 ax:1650, KT WiFi 7D + 버디 ax:2750', desc: ['최대 500M (하루 150GB 넘으면 그날만 100M)', '공유기 1대 + WiFi Buddy(ax) 1대'] },
            { sp: '1G', name: '인터넷 에센스 와이드', fee: 38500, bi: 2, opts: '기가 와이파이 홈 ax + 버디 ax:1650, KT WiFi 7D + 버디 ax:2750', desc: ['최대 1G (하루 150GB 넘으면 그날만 100M)', '공유기 1대 + WiFi Buddy(ax) 1대'] },
            { sp: '2.5G', name: '인터넷 프리미엄 와이드', fee: 44000, bi: 2, opts: '기가 와이파이 홈 ax + 버디 ax:1650, KT WiFi 7D + 버디 ax:1650', desc: ['최대 2.5G (하루 250GB 넘으면 그날만 100M)', '공유기 1대 + WiFi Buddy(ax) 1대'] }
          ] },
          { id: 'single', name: 'GiGA Wi 싱글', note: '유선 인터넷 없이 와이파이만 쓰는 상품이에요. 인터넷을 적게 쓰고 TV를 주로 보는 분께 알맞아요.', items: [
            { sp: '500M', name: '싱글 인터넷 베이직', fee: 26400, bi: 1, opts: '기가 와이파이 홈 ax:0', desc: ['최대 500M 무선 WiFi 인터넷 (하루 150GB 넘으면 그날만 100M)', '동시 접속 3대 (더 필요하면 추가 단말 가입)'] }
          ] },
          { id: 'safe', name: '안심 인터넷 패키지', note: '악성코드 차단 · 시간 관리 · 유해 차단 · 게임 등 프로그램 차단과 KT 안심박스를 주는 패키지예요.', items: [
            { sp: '100M', name: '인터넷 슬림팩S', fee: 23650, bi: 0, opts: '기가 와이파이 홈 ax:1100, KT WiFi 7D:2200', desc: ['최대 100M', '유해 사이트 · 악성코드 차단 · 이용 시간 관리 · 스미싱 차단 · PC 원격', '안심박스 2대 기본 제공'] },
            { sp: '100M+', name: '인터넷 슬림팩M', fee: 24750, bi: 0, opts: '기가 와이파이 홈 ax + 버디 ax:1650, KT WiFi 7D + 버디 ax:2750', desc: ['최대 100M', '공유기 1대 + WiFi Buddy(ax) 1대 · 안심박스 2대 기본 제공'] },
            { sp: '500M', name: '인터넷 베이직팩S', fee: 34650, bi: 1, opts: '기가 와이파이 홈 ax:1100, KT WiFi 7D:2200', desc: ['최대 500M (하루 150GB 넘으면 그날만 100M)', '안심 서비스 · 안심박스 2대 기본 제공'] },
            { sp: '1G', name: '인터넷 에센스팩S', fee: 40150, bi: 2, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:1100', desc: ['최대 1G (하루 150GB 넘으면 그날만 100M)', '안심 서비스 · 안심박스 2대 기본 제공'] },
            { sp: '2.5G', name: '인터넷 프리미엄팩S', fee: 45650, bi: 2, opts: '기가 와이파이 홈 ax:0, KT WiFi 7D:0', desc: ['최대 2.5G (하루 250GB 넘으면 그날만 100M)', '안심 서비스 · 안심박스 2대 기본 제공'] }
          ] }
        ],
        phones: [
          { id: 'n-w3000', kind: '일반 전화', name: '유선 3000', fee: 8470, desc: '집전화 · 인터넷전화로 거는 통화 3,000분 무료 (휴대폰 제외)' },
          { id: 'n-wm3000', kind: '일반 전화', name: '유무선 3000', fee: 11550, desc: 'KT 휴대폰 · 집전화 · 인터넷전화로 거는 통화 3,000분 무료' },
          { id: 'n-ai1', kind: '일반 전화', name: 'AI 전화 인사말', fee: 7900, desc: '30분 무료통화 + AI 통화비서 인사말 (사장이지 앱)' },
          { id: 'n-ai2', kind: '일반 전화', name: 'AI 전화 통화편의', fee: 9900, desc: '30분 무료통화 + AI 인사말 · 착신전환 · AI 메모 · 수신 이력' },
          { id: 'n-ai3', kind: '일반 전화', name: 'AI 전화 통화녹음', fee: 12100, desc: '30분 무료통화 + 통화편의 + 통화녹음 100건 · 텍스트 변환 · 요약' },
          { id: 'n-basic', kind: '일반 전화', name: '기본요금제', fee: 5720, desc: '판매점 · 대리점 가입 안 됨 (지사 · 고객센터만)' },
          { id: 'i-our3000', kind: '인터넷 전화', name: '우리끼리 3000', fee: 5390, dev: 3972, desc: '망내 유선 3,000분 · 문자 150건' },
          { id: 'i-w3000', kind: '인터넷 전화', name: '유선 3000', fee: 8470, dev: 3972, desc: '망내외 유선 3,000분' },
          { id: 'i-wm3000', kind: '인터넷 전화', name: '유무선 3000', fee: 11550, desc: 'KT 휴대폰 · 유선 3,000분 (단말기 구매 0원)' },
          { id: 'i-std', kind: '인터넷 전화', name: '표준', fee: 2970, dev: 3972, desc: '음성 · 영상 1.5원/초 · 거래처에 따라 정책 안 될 수 있음' },
          { id: 'i-basic', kind: '인터넷 전화', name: '기본요금제', fee: 2200, dev: 3972, desc: '판매점 · 대리점 가입 안 됨 (지사 · 고객센터만)' }
        ],
        bundles: [
          { name: '총액결합할인', desc: 'KT 휴대폰 가족 회선 수에 따라 인터넷 + 휴대폰(최대 10회선) 할인 (기여도 · 지정회선 · 동일 할인 중 1개)' },
          { name: '프리미엄 가족결합', desc: '인터넷 + 휴대폰 월정액 77,000원 이상 결합 시 휴대폰(최대 10회선) · 인터넷 할인' },
          { name: '정액결합할인', desc: '휴대폰 1회선 이상 + 인터넷 1회선 결합 시 휴대폰(최대 10회선) · 인터넷 할인' },
          { name: '따로 살아도 가족결합', desc: '2번째 회선부터 인터넷/TV 수만큼 추가 할인 (최대 5회선) · 추가 회선 기준으로 상담' },
          { name: '프리미엄 싱글결합', desc: '인터넷 500M 이상 + 휴대폰 77,000원 이상이면 휴대폰 월정액 25% 할인 (휴대폰 1회선만)' },
          { name: '인터넷뭉올', desc: '2016-08-01부터 신규 결합 안 됨 (회선 추가만) · 휴대폰 최대 5회선' }
        ],
        tv: [
          { id: 'kt-basic', name: '지니TV 베이직', ch: 236, fee: 14740, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '지상파 · 종편 등 기본 채널' },
          { id: 'kt-lite', name: '지니TV 라이트', ch: 240, fee: 15840, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '애니박스 · KBS Sports · SPOTV+ 등 인기 채널' },
          { id: 'kt-ess', name: '지니TV 에센스', ch: 266, fee: 20240, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: 'OCN 시리즈 · Edu TV · CLASSIC 등 다양한 채널' },
          { id: 'kt-modeung', name: '지니TV 모든G', ch: 256, fee: 23540, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니A2 케어:5500', desc: '실시간 채널 + 영화 · 티비 · 시리즈 콘텐츠' },
          { id: 'kt-disney-modeung', name: '지니TV 디즈니+ 모든G', ch: 256, fee: 28100, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니A2 케어:5500', desc: '모든G + 디즈니+ 스탠다드', note: '만 19세 이상 · 디즈니+ 계정 연결 필수' },
          { id: 'kt-vod', name: '지니TV VOD 초이스', ch: 266, fee: 24816, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 매달 유료콘텐츠 1만원 쿠폰 (말일 소멸)' },
          { id: 'kt-kids', name: '지니TV 키즈랜드팩 초이스', ch: 266, fee: 24816, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 키즈랜드팩' },
          { id: 'kt-disney-std', name: '지니TV 디즈니+ 초이스 스탠다드', ch: 266, fee: 29480, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 디즈니+ 스탠다드', note: '만 19세 이상 · 디즈니+ 계정 연결 필수' },
          { id: 'kt-disney-pre', name: '지니TV 디즈니+ 초이스 프리미엄', ch: 266, fee: 32480, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 디즈니+ 프리미엄', note: '만 19세 이상 · 디즈니+ 계정 연결 필수' },
          { id: 'kt-super', name: '지니TV 슈퍼팩 초이스', ch: 266, fee: 29480, stbs: '셋톱박스 미적용:0, 지니TV 탭4:8779, 지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 프라임 슈퍼팩 (영화 · 국내/해외 드라마 · 애니 · 예능)' },
          { id: 'kt-tving-std', name: '지니TV 티빙 초이스 스탠다드', ch: 266, fee: 31980, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 티빙 스탠다드 (2대 동시 · FHD)', note: '만 19세 이상 · 법인 · 개인사업자 가입 안 됨' },
          { id: 'kt-tving-pre', name: '지니TV 티빙 초이스 프리미엄', ch: 266, fee: 35480, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '에센스 채널 + 티빙 프리미엄 (4대 동시 · 4K/FHD)', note: '만 19세 이상 · 법인 · 개인사업자 가입 안 됨' },
          { id: 'kt-nf-hd', name: '지니TV 넷플릭스 초이스 HD', ch: 266, fee: 31980, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '넷플릭스 스탠다드 + 지니TV 에센스 266개 채널', note: '만 19세 이상' },
          { id: 'kt-nf-uhd', name: '지니TV 넷플릭스 초이스 UHD', ch: 266, fee: 35480, stbs: '지니TV 사운드바:8800, 기가지니4:6600, 기가지니2:4400, 기가지니A2 케어:5500', desc: '넷플릭스 프리미엄 + 지니TV 에센스 266개 채널', note: '만 19세 이상' },
          { id: 'kt-sky-basic', name: '지니TV 스카이라이프 베이직', ch: 219, fee: 14740, stbs: '일반:2200', desc: 'JTBC Golf · KBS N Sports · SBS Sports 등 219개 채널' },
          { id: 'kt-sky-lite', name: '지니TV 스카이라이프 라이트', ch: 220, fee: 15840, stbs: '일반:2200', desc: '중화TV · 매일경제TV · 스크린 등 220개 채널' },
          { id: 'kt-sky-ess', name: '지니TV 스카이라이프 에센스', ch: 225, fee: 20240, stbs: '일반:2200', desc: '채널W · 쿠키건강TV · 동아TV 등 225개 전 채널' },
          { id: 'kt-sky-enter', name: '지니TV 스카이라이프 엔터', ch: 225, fee: 24816, stbs: '일반:2200', desc: '스카이라이프 에센스 채널 + 매월 유료콘텐츠 1만원 쿠폰 (말일 소멸)' },
          { id: 'kt-sky-kids', name: '지니TV 스카이라이프 프라임 키즈랜드', ch: 225, fee: 24816, stbs: '일반:2200', desc: '스카이라이프 에센스 채널 + 프라임 키즈랜드팩 (콘텐츠 8만 편 무제한)' }
        ],
        stb: 3300, wifi: [1100, 1100, 0], tel: 6050,
        bundleOff: [3300, 11000, 11000], bundleName: '총액결합할인', mobileHint: '휴대폰 회선마다 3,300 ~ 27,610원'
      },
      skt: {
        tvCombo: { inet: 3300, tv: 0 }, /* 인터넷 + B tv 함께 3,300 할인: 직원 기준(500M + 스탠다드 = 39,600)에 맞춤. 인터넷/TV 어느 쪽 할인인지는 확인 필요 */
        install: { inet: [36300, 45375], tv: [17600, 22000], hours: '평일 9~18시 · 토 10~12시', src: '설치 안내 비교 자료 (2025~2026)' },
        name: 'SK텔레콤', inet: ['광랜 (100M)', '기가라이트 (500M)', '기가 (1G)'], fees: [22000, 33000, 38500],
        prodNote: '인터넷 상품 · 와이파이 · 전화 · 스마트홈: 사장님 캡처 (2026-11-29)',
        products: [
          { id: 'basic', name: '기본상품', note: '인터넷을 기본으로, 필요하면 와이파이를 골라요.', items: [
            { sp: '100M', name: '광랜인터넷 100M', fee: 22000, bi: 0, opts: 'WiFi 미적용:0, Giga WiFi 7:5500, Giga WiFi:3300', desc: ['최대 100M 속도로 경제적인 가격에 실속 있는 인터넷'] },
            { sp: '500M', name: '기가라이트인터넷 500M', fee: 33000, bi: 1, opts: 'WiFi 미적용:0, Giga WiFi 7:5500, Giga WiFi:3300', desc: ['최대 500M · 100M 대비 5배 빠른 인터넷 (하루 150GB 넘으면 그날만 100M)'] },
            { sp: '1G', name: '기가인터넷 1G', fee: 38500, bi: 2, opts: 'WiFi 미적용:0, Giga WiFi 7:5500, Giga WiFi:3300, Giga WiFi 프리미엄:5500', desc: ['최대 1G · 100M 대비 10배 빠른 기가급 인터넷 (하루 150GB 넘으면 그날만 100M)'] }
          ] },
          { id: 'wifi', name: 'WIFI통합상품', note: '인터넷과 와이파이를 한 번에, 할인된 가격으로 골라요.', items: [
            { sp: '100M', name: '광랜인터넷 와이파이', fee: 23100, bi: 0, opts: 'Giga WiFi:0, Giga WiFi 7:1100', desc: ['최대 100M · GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '500M', name: '기가라이트인터넷 와이파이', fee: 34100, bi: 1, opts: 'Giga WiFi:0, Giga WiFi 7:1100', desc: ['최대 500M (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '1G', name: '기가인터넷 와이파이', fee: 39600, bi: 2, opts: 'Giga WiFi:0, Giga WiFi 7:1100', desc: ['최대 1G (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 1대 기본 제공'] },
            { sp: '2.5G', name: '기가프리미엄X2.5', fee: 44000, bi: 2, opts: 'Giga WiFi 7:0, Giga WiFi 프리미엄:0', desc: ['최대 2.5G · 끊김 없는 안정된 인터넷 (하루 300GB 넘으면 그날만 100M)', 'GiGA WiFi 프리미엄 공유기 1대 기본 제공'] },
            { sp: '5G', name: '기가프리미엄X5', fee: 55000, bi: 2, opts: 'Giga WiFi 7:0, Giga WiFi 프리미엄:0', desc: ['최대 5G (하루 500GB 넘으면 그날만 100M)', 'GiGA WiFi 프리미엄 공유기 1대 기본 제공'] },
            { sp: '10G', name: '기가프리미엄X10', fee: 82500, bi: 2, opts: 'Giga WiFi 7:0, Giga WiFi 프리미엄:0', desc: ['최대 10G · 가장 빠른 인터넷 (하루 1TB 넘으면 그날만 100M)', 'GiGA WiFi 프리미엄 공유기 1대 기본 제공'] }
          ] }
        ],
        phones: [
          { id: 'n-basic', kind: '일반 전화', name: '기본 요금제', fee: 1100, desc: '시내 42.9원/3분 · 휴대폰 15.95원/10초' },
          { id: 'n-free5000', kind: '일반 전화', name: '집전화 프리 5000', fee: 7700, desc: '집전화 가입자끼리 무제한 무료 통화' },
          { id: 'n-free250', kind: '일반 전화', name: '무료 250', fee: 11000, desc: '음성 250분 · 온가족무료 4인 결합 시 기본료 무료' },
          { id: 'i-basic', kind: '인터넷 전화', name: '기본 요금제', fee: 2200, desc: '망내 070 무료 · 휴대폰 12.87원/10초 · 시내외 41.8원/3분 (단말기 미구매)' },
          { id: 'i-free5000', kind: '인터넷 전화', name: '집전화 프리 5000', fee: 7700, desc: '집전화 가입자끼리 무제한 무료 통화 (단말기 미구매)' },
          { id: 'i-free250', kind: '인터넷 전화', name: '무료 250', fee: 11000, desc: '음성 250분 · 온가족무료 4인 결합 시 기본료 무료 (단말기 미구매)' }
        ],
        smart: [
          { id: 'sk-one', name: '스마트홈 One (기기 1대마다)', fee: 1100, desc: '집 안 생활 기기를 밖에서 확인 · 관리' },
          { id: 'sk-all', name: '스마트홈 모두쓰기', fee: 9900, desc: '기기 대수 상관없이 무제한 연결' },
          { id: 'sk-bridge', name: '브릿지 (분납)', fee: 608, desc: '와이파이 공유기와 연결해 스마트홈 기기 제어 · 일시납이면 20,000원' },
          { id: 'sk-tracker', name: '삼성 SmartThings 트래커 (일시납)', fee: 0, once: 66000, desc: '실내에서도 위치 확인 · LTE-M 선불 99 요금제와 함께' }
        ],
        smartNote: '자사 인터넷 · 3년 약정 기준',
        tv: [
          { id: 'skb-eco', name: 'B tv 이코노미', ch: 183, fee: 12100, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: '드라마 · 예능 등 주요 채널' },
          { id: 'skb-std', name: 'B tv 스탠다드', ch: 236, fee: 15400, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: '드라마 · 예능 · 애니 · 골프 · 스포츠 등' },
          { id: 'skb-stdp', name: 'B tv 스탠다드+', ch: 236, fee: 23100, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: '스탠다드 채널 + B tv+ 월정액' },
          { id: 'skb-all', name: 'B tv All', ch: 255, fee: 18700, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: '실시간 채널 전체 · VOD 월정액 최대 2개 10% 할인', note: '기가 인터넷 가입 시 월 3,300원 VOD 쿠폰 (최대 3년)' },
          { id: 'skb-allp', name: 'B tv All+', ch: 255, fee: 24200, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: 'All 채널 + 약 20만 편 다시보기 월정액' },
          { id: 'skb-catch', name: 'B tv All + 캐치온', ch: 259, fee: 27500, stbs: '애플TV 3세대:6600, Btv Air 4세대:8800, Btv Air 3세대:8800, AI 5 셋톱 케어:5500, AI 4 vision:8800, AI 스피커형:6600, AI:6600, UHD:4400, Smart3 미니:4400, Smart3:4400', desc: 'All + 캐치온 1 · 2 채널 · 캐치온 VOD 무제한', note: '기가 인터넷 가입 시 월 3,300원 VOD 쿠폰 (최대 3년)' },
          { id: 'skb-max', name: 'B tv+ max', ch: 255, fee: 25300, stbs: 'AI 5 셋톱 케어:5500, AI 4 vision:8800, AI Sound Max:8800, AI 스피커형:6600, Smart3 미니:4400, Smart3:4400', desc: '실시간 채널 + 모든 장르 · 지상파 3사 콘텐츠 무제한', note: 'B tv 안에서 유튜브 프리미엄 가입 시 월 2,000원 할인' },
          { id: 'skb-std-nf', name: 'B tv 스탠다드 넷플릭스', ch: 236, fee: 27700, stbs: 'AI 5 셋톱 케어:5500, AI 4 vision:8800, Smart3:4400', desc: '스탠다드 채널 + 넷플릭스 스탠다드', note: '만 19세 이상' },
          { id: 'skb-std-nfp', name: 'B tv 스탠다드 넷플릭스 프리미엄', ch: 236, fee: 30700, stbs: 'AI 5 셋톱 케어:5500, AI 4 vision:8800, Smart3:4400', desc: '스탠다드 채널 + 넷플릭스 프리미엄', note: '만 19세 이상' },
          { id: 'skb-all-nf', name: 'B tv All 넷플릭스', ch: 255, fee: 30200, stbs: 'AI 5 셋톱 케어:5500, AI 4 vision:8800, Smart3:4400', desc: 'All 채널 + 넷플릭스 스탠다드', note: '만 19세 이상' },
          { id: 'skb-all-nfp', name: 'B tv All 넷플릭스 프리미엄', ch: 255, fee: 33200, stbs: 'AI 5 셋톱 케어:5500, AI 4 vision:8800, Smart3:4400', desc: 'All 채널 + 넷플릭스 프리미엄', note: '만 19세 이상' },
          { id: 'skb-pop100', name: 'B tv pop 100', ch: 111, fee: 7700, stbs: 'AI 스피커형:6600, Smart3:4400', desc: '지상파 · 종편 등 주요 채널 (케이블TV)', note: '결합 할인 안 됨', noBundle: true },
          { id: 'skb-pop180', name: 'B tv pop 180', ch: 186, fee: 11000, stbs: 'AI 스피커형:6600, Smart3:4400', desc: '지상파 · 종편 · 드라마 등 인기 채널 (케이블TV)', note: '결합 할인 안 됨', noBundle: true },
          { id: 'skb-pop230', name: 'B tv pop 230', ch: 231, fee: 13200, stbs: 'AI 스피커형:6600, Smart3:4400', desc: '영화 · 스포츠/레저 · 뉴스/경제 등 231개 전 채널 (케이블TV)', note: '결합 할인 안 됨', noBundle: true },
          { id: 'skb-pop180p', name: 'B tv pop 180+', ch: 186, fee: 18700, stbs: 'AI 스피커형:6600, Smart3:4400', desc: '영화 · 방송 · 애니 · 키즈 모든 장르 콘텐츠 + 186개 채널 (케이블TV)', note: '결합 할인 안 됨', noBundle: true },
          { id: 'skb-pop230p', name: 'B tv pop 230+', ch: 231, fee: 20900, stbs: 'AI 스피커형:6600, Smart3:4400', desc: '모든 장르 콘텐츠 + 231개 채널 (케이블TV)', note: '결합 할인 안 됨', noBundle: true }
        ],
        stb: 4400, wifi: [3300, 3300, 3300], tel: 1100,
        bundleOff: [3300, 9900, 12100], bundleName: '요즘가족결합', mobileHint: '휴대폰 회선마다 3,500 ~ 24,000원'
      },
      lgu: {
        tvCombo: { inet: 5500, tv: 2200 }, /* 인터넷 + TV 함께 가입하면 인터넷 5,500 · TV 2,200 할인 (직원 확인 화면 2026-11-29) */
        install: { inet: [36300, 45375], tv: [22000, 27500], tvOnly: [34100, 42625], hours: '평일 9~19시 · 주말 · 공휴일 · 야간 25% 추가', src: 'TV: LG U+ 공식 (2024-06-25 이후 가입) · 인터넷: 비교 자료' },
        name: 'LG U+', inet: ['광랜안심 (100M)', '기가슬림안심 (500M)', '기가안심 (1G)'], fees: [22000, 33000, 38500],
        prodNote: '인터넷 상품 · TV · 스마트홈: 사장님 캡처 (2026-11-29)',
        products: [
          { id: 'basic', name: '기본상품', note: '인터넷 + 와이파이 + 유해차단을 함께 쓰는 상품이에요.', items: [
            { sp: '100M', name: '와이파이기본 광랜 안심 100M', fee: 22000, bi: 0, opts: '기가WiFi:0, 기가WiFi 프리미엄:5500', desc: ['최대 100M · 경제적인 가격에 실속 있는 인터넷', 'GiGA WiFi 공유기 1대 기본 제공', '유해 사이트 · 악성코드 · 은닉 사이트 차단'] },
            { sp: '200M', name: '와이파이기본 안심 200M', fee: 25300, bi: 0, opts: '기가WiFi6:0', desc: ['최대 200M · 100M 대비 2배 (하루 100GB 넘으면 그날만 100M)', '기가 WiFi6 공유기 1대 기본 제공', '유해 사이트 · 악성코드 차단'] },
            { sp: '500M', name: '와이파이기본 기가 Slim안심 500M', fee: 33000, bi: 1, opts: '기가WiFi:0, 기가WiFi6:0, 기가WiFi 프리미엄:5500', desc: ['최대 500M · 100M 대비 5배 (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi 공유기 1대 기본 제공', '유해 사이트 · 악성코드 · 은닉 사이트 차단'] },
            { sp: '1G', name: '와이파이기본 기가 안심 1G', fee: 38500, bi: 2, opts: '기가WiFi:0, 기가WiFi6:0, 기가WiFi 프리미엄:5500', desc: ['최대 1G · 100M 대비 10배', '와이파이 칸은 500M과 같게 넣어 뒀어요 (사진에서 잘림)'] }
          ] },
          { id: 'care', name: '프리미엄 안심 보상', note: '인터넷 + 와이파이 + 유해차단 + 안심/보상 케어를 함께 쓰는 상품이에요.', items: [
            { sp: '100M', name: '프리미엄 안심 보상 100M', fee: 27500, bi: 0, opts: '기가WiFi6:0', desc: ['최대 100M · 실속 있는 인터넷', 'GiGA WiFi 공유기 1대 기본 제공', '스미싱 · 피싱 · 해킹 · 큐싱 의심 사이트 차단'] },
            { sp: '200M', name: '프리미엄 안심 보상 200M', fee: 30800, bi: 0, opts: '기가WiFi6:0', desc: ['최대 200M (하루 100GB 넘으면 그날만 100M)', '기가 WiFi6 공유기 1대 기본 제공', '유해 사이트 · 악성코드 · 스미싱 · 피싱 · 해킹 · 큐싱 차단'] },
            { sp: '500M', name: '프리미엄 안심 보상 500M', fee: 39600, bi: 1, opts: '기가WiFi7:0, 기가WiFi6 2대:0, 기가WiFi6 + 스마트홈 스피커:0', desc: ['최대 500M · 영상 시청에 알맞은 인터넷', '금융 보상 케어 서비스 기본 제공', '스미싱 · 피싱 · 해킹 · 큐싱 의심 사이트 차단'] },
            { sp: '1G', name: '프리미엄 안심 보상 1G', fee: 45100, bi: 2, opts: '기가WiFi7:0, 기가WiFi6 2대:0, 기가WiFi6 + 스마트홈 스피커:0', desc: ['최대 1G · 100M 대비 10배 기가급 인터넷', '금융 보상 케어 서비스 기본 제공', '스미싱 · 피싱 · 해킹 · 큐싱 차단 · PC 최대 3대'] }
          ] },
          { id: 'prem', name: '프리미엄 안심', note: '인터넷 + 와이파이 + 유해차단 + (추가) 와이파이 또는 AI 스피커를 함께 쓰는 상품이에요.', items: [
            { sp: '100M', name: '프리미엄 안심 100M', fee: 25300, bi: 0, opts: '기가 WiFi + 스마트홈 스피커:0', desc: ['최대 100M · 실속 있는 인터넷', 'GiGA WiFi 공유기 1대 + AI 스피커 기본 제공', '유해 사이트 · 악성코드 · 은닉 사이트 차단'] },
            { sp: '200M', name: '프리미엄 안심 200M', fee: 28600, bi: 0, opts: '기가WiFi6 + 스마트홈 스피커:0', desc: ['최대 200M (하루 100GB 넘으면 그날만 100M)', '기가 WiFi6 공유기 1대 + AI 스피커 기본 제공', '유해 사이트 · 악성코드 차단'] },
            { sp: '500M', name: '프리미엄 안심 500M', fee: 37400, bi: 1, opts: '기가WiFi6 2대:0, 기가WiFi6 + 스마트홈 스피커:0', desc: ['최대 500M (하루 150GB 넘으면 그날만 100M)', 'GiGA WiFi6 1대 + (추가) WiFi6 1대 또는 AI 스피커', 'PC 원격 진단 · 유해 사이트 차단'] },
            { sp: '1G', name: '프리미엄 안심 1기가', fee: 42900, bi: 2, opts: '기가WiFi6 2대:0, 기가WiFi6 + 스마트홈 스피커:0', desc: ['최대 1G (하루 300GB 넘으면 그날만 100M)', 'GiGA WiFi6 1대 + (추가) WiFi6 1대 또는 AI 스피커', 'PC 원격 진단 · PC 추가 연결 · 유해 사이트 차단'] }
          ] }
        ],
        smart: [
          { id: 'lg-doorcam', name: '우리집 지킴이 도어캠', fee: 14300, desc: 'AI 움직임 감지 · 귀가 확인 · 택배 분실 예방 (도어캠 1대 + KB 도난/화재보험)' },
          { id: 'lg-family', name: '우리집 돌봄이 Family (동글형 허브)', fee: 11000, desc: '자유 선택 기기 3종 (맘카 · clock+3 · 버튼봇 · 무드등 등)' },
          { id: 'lg-kids', name: '우리집 돌봄이 Kids (동글형 허브)', fee: 12100, desc: '아이 돌봄 특화 · 슈퍼맘카 + KB 화재/가전가구 파손 보상보험' },
          { id: 'lg-pet', name: '우리집 돌봄이 Pet (동글형 허브)', fee: 11000, desc: '반려동물 전용 기기 2개 선택 (맘카 · 정수기 · 펫토이 · 급식기 · 무드등)' },
          { id: 'lg-easy2', name: '우리집 지킴이 Easy2+ (허브 + 맘카 일체형)', fee: 11000, desc: '침입 경보 + 신고 · 맘카 Easy2 + 도어센서 2개 + 동작감지센서' },
          { id: 'lg-mamca', name: '슈퍼 맘카 추가 (분납)', fee: 7700, desc: '16배 줌 · QHD 홈 CCTV · Easy2+ 패키지와는 같이 안 돼요' }
        ],
        smartNote: '자사 인터넷 · 36개월 기준 · 부가세 포함',
        tv: [
          { id: 'lgu-sil', name: 'U+tv 실속형', ch: 217, fee: 15400, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: 'U+tv 고객이 자주 보는 217개 채널 · 아이들나라 (모바일) 기본 제공' },
          { id: 'lgu-basic', name: 'U+tv 기본형', ch: 223, fee: 16500, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: '자주 보는 223개 채널 · 아이들나라 (모바일) 기본 제공' },
          { id: 'lgu-high', name: 'U+tv 고급형', ch: 232, fee: 17600, stbs: 'U+tv 사운드바:6600, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: '인기 케이블 · 프리미엄 27개 채널 포함 232개 채널 · 아이들나라 (모바일) 기본 제공' },
          { id: 'lgu-pre', name: 'U+tv 프리미엄', ch: 252, fee: 18700, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: '프리미엄 27개 + 해외 13개 채널 포함 252개 채널 · 아이들나라 (모바일) 기본 제공' },
          { id: 'lgu-prep', name: 'U+tv 프리미엄 플러스', ch: 257, fee: 22000, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: '257개 채널 + UHD 팩 (UMAX · UHD Dream TV · SKY UHD 등 5개) · 아이들나라 (모바일) 기본 제공' },
          { id: 'lgu-bpass', name: 'U+tv 기본형 방송패스', ch: 222, fee: 22000, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, 4K UHD4:4400, 4K UHD3:4400', desc: '222개 채널 + SBS/KBS/MBC/JTBC 드라마 · 예능 무제한' },
          { id: 'lgu-ppass', name: 'U+tv 프리미엄 방송패스', ch: 257, fee: 24200, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, 4K UHD4:4400, 4K UHD3:4400', desc: '257개 채널 + SBS/KBS/MBC/JTBC 드라마 · 예능 무제한' },
          { id: 'lgu-pvod', name: 'U+tv 프리미엄 VOD', ch: 257, fee: 24200, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: '매월 최신 영화 VIP 전용관 + 매월 VOD 5,500원 쿠폰 · 아이들나라 (모바일) 기본 제공', note: 'UHD3 셋톱이면 GFN 베이직 이용 가능' },
          { id: 'lgu-disney-std', name: 'U+tv 프리미엄 디즈니+ 스탠다드', ch: 257, fee: 28600, stbs: 'U+tv 사운드바:3300, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '257개 채널 + VIP 전용관 + 디즈니+ 스탠다드', note: '만 19세 이상 · 가입 후 디즈니+ 계정 등록 필수' },
          { id: 'lgu-disney', name: 'U+tv 프리미엄 디즈니+', ch: 257, fee: 32600, stbs: 'U+tv 사운드바:3300, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '257개 채널 + VIP 전용관 + 디즈니+ 프리미엄', note: '만 19세 이상 · 가입 후 디즈니+ 계정 등록 필수' },
          { id: 'lgu-my', name: 'U+tv 프리미엄 내맘대로', ch: 257, fee: 29700, stbs: 'U+tv 사운드바:6600, U+tv 프리5 for iPad:20777, U+tv 프리5 SE:22214, U+tv 프리4 LE:15705, U+tv 프리4 SE:21083, U+tv 프리3 LE:12527, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400, 고급형:3300', desc: 'VIP 전용관 + 3가지 월정액 (유플레이 · VOD 16,500원 쿠폰 · 키즈패키지) 중 1개' },
          { id: 'lgu-tving', name: 'U+tv 프리미엄 티빙', ch: 257, fee: 32200, stbs: 'U+tv 사운드바:6600, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '모든 U+tv 채널 + 티빙 (2대 동시 시청)', note: '만 19세 이상' },
          { id: 'lgu-tving-p', name: 'U+tv 프리미엄 티빙 플러스', ch: 257, fee: 35700, stbs: 'U+tv 사운드바:6600, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '모든 U+tv 채널 + 티빙 (4대 동시 시청)', note: '만 19세 이상' },
          { id: 'lgu-nf-hd', name: 'U+tv 프리미엄 넷플릭스 HD', ch: 257, fee: 32200, stbs: 'U+tv 사운드바:6600, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '257개 채널 + 넷플릭스 스탠다드 (HD)', note: '만 19세 이상' },
          { id: 'lgu-uplay', name: 'U+tv 프리미엄 유플레이', ch: 257, fee: 26400, stbs: 'U+tv 사운드바:6600, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '유플레이 모든 콘텐츠' },
          { id: 'lgu-nf-uhd', name: 'U+tv 프리미엄 넷플릭스 UHD', ch: 257, fee: 35700, stbs: 'U+tv 사운드바:6600, 크롬캐스트:2750, 4K UHD4:4400, 4K UHD3:4400', desc: '프리미엄 + 넷플릭스 UHD (4대 동시 접속)' }
        ],
        stb: 4400, wifi: [0, 0, 0], tel: 3300,
        bundleOff: [5500, 9900, 13200], bundleName: '참쉬운가족결합', mobileHint: '휴대폰 회선마다 2,200 ~ 8,800원'
      }
    },
    wiredNote: '요금 비교 자료(2026-08 ~ 11) 기준이에요. 행사 · 지역에 따라 다를 수 있어요.',

    usedStock: [
      { id: 'u1', name: '갤럭시 S25 256GB', grade: 'A', price: 590000, battery: 94, color: '네이비', store: 'bupyeong', memo: '' },
      { id: 'u2', name: '갤럭시 S24 256GB', grade: 'B', price: 420000, battery: 88, color: '블랙', store: 'ganseok', memo: '' },
      { id: 'u3', name: '아이폰 16 128GB', grade: 'A', price: 760000, battery: 92, color: '울트라마린', store: 'sungui', memo: '' },
      { id: 'u4', name: '아이폰 15 128GB', grade: 'B', price: 540000, battery: 86, color: '블랙', store: 'bupyeong', memo: '' },
      { id: 'u5', name: '갤럭시 Z 플립6 256GB', grade: 'S', price: 520000, battery: 97, color: '민트', store: 'ganseok', memo: '' }
    ],

    notices: [
      { date: BASE, text: '출고가 · LG U+ 공시지원금 · 3사 요금제를 오늘 공식 자료로 바꿨어요.' },
      { date: BASE, text: 'SKT · KT 공시지원금은 참고값이에요. [관리 → 공통지원금]에서 오늘 정책으로 고쳐 주세요.' }
    ]
  };

  /* 요금제별 값(planSub)이 있는 통신사는 구간 표도 공식 값으로 맞춰요 (구간마다 가장 낮은 요금제 기준).
     planSub 에 없는 단말기는 그 통신사 공식몰 목록에 없는 것 → 0원 + 화면에 "확인 못 함" */
  (function () {
    var D = window.DEFAULT_DATA, rep = { skt: ['베스트 89', '라이트 69', '라이트 55', '라이트 49', '라이트 39'], lgu: ['데이터플랜 MAX', '데이터플랜 95GB', '데이터플랜 14GB', '데이터플랜 9GB', '데이터플랜 5GB'], kt: ['초이스 90', '베이직 110GB', '베이직 14GB', '베이직 10GB', '베이직 4GB'] };
    D.planSubNote = {};
    (D.planSubExtra || []).forEach(function (x) {
      var t = (D.planSub[x.c] = D.planSub[x.c] || {}); (t[x.plan] = t[x.plan] || {})[x.did] = x.v;
      (D.planSubNote[x.c] = D.planSubNote[x.c] || {})[x.did] = x.note;
    });
    Object.keys(D.planSub || {}).forEach(function (cid) {
      var t = D.planSub[cid], pick = rep[cid]; if (!pick) return;
      Object.keys(D.subsidy).forEach(function (did) {
        var s = D.subsidy[did]; if (!s || !s[cid]) return;
        var seen = Object.keys(t).some(function (pn) { return t[pn][did] != null; });
        if (!seen) { s[cid] = [0, 0, 0, 0, 0]; return; }
        s[cid] = pick.map(function (pn) { return (t[pn] || {})[did] || 0; });
      });
    });
  })();
})();
