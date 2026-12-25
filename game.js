/* سلام سيتي — لعبة أطفال ثلاثية الأبعاد في المتصفح
   مشهد ثلاثي الأبعاد خفيف، تحكم باللمس والكيبورد، أذكار من ملف adhkar.json
   الأطوار: حر (شغّال) + تحدّي الأذكار (شغّال) + سباق/مطاردة (جاهزين للإضافة بعدين) */
import * as THREE from './vendor/three.module.min.js?v=17.73';

const $ = (id) => document.getElementById(id);
const el = {
  canvas: $('scene'), hud: $('hud'), starCount: $('starCount'), pointCount: $('pointCount'),
  dhikrCount: $('dhikrCount'), muteBtn: $('muteBtn'), muteIco: $('muteIco'), homeBtn: $('homeBtn'),
  moneyVal: $('moneyVal'), moneyPill: $('moneyPill'),
  ramadanBtn: $('ramadanBtn'), ramadanNow: $('ramadanNow'), fastPill: $('fastPill'),
  homeLabel: $('homeLabel'), actionBtn: $('actionBtn'), controls: $('controls'), toast: $('toast'),
  salaamBtn: $('salaamBtn'), salamCard: $('salamCard'), salamLine: $('salamLine'), salamBar: $('salamBar'),
  roomNav: $('roomNav'), hospital: $('hospital'), heliPad: $('heliPad'),
  missionList: $('missionList'), stageNum: $('stageNum'), stageProg: $('stageProg'),
  missionsPanel: $('missionsPanel'), stagesScreen: $('stagesScreen'), stageGrid: $('stageGrid'),
  missionBtn: $('missionBtn'), mpClose: $('mpClose'), mpStages: $('mpStages'), stClose: $('stClose'),
  missionBadge: $('missionBadge'), homeActs: $('homeActs'),
  card: $('card'), cardTitle: $('cardTitle'), cardText: $('cardText'), cardText2: $('cardText2'), cardSource: $('cardSource'), cardReciter: $('cardReciter'),
  cardTip: $('cardTip'), cardOk: $('cardOk'), cardReplay: $('cardReplay'), cardAlt: $('cardAlt'),
  exitBtn: $('exitBtn'), mountBtn: $('mountBtn'), walkPad: $('walkPad'), hornBtn: $('hornBtn'), sirenBtn: $('sirenBtn'),
  fuelVal: $('fuelVal'), litterBtn: $('litterBtn'), shopPanel: $('shopPanel'), shopTitle: $('shopTitle'), shopList: $('shopList'),
  shopPoints: $('shopPoints'), shopClose: $('shopClose'),
  clockText: $('clockText'), clockPill: $('clockPill'),
  prayerBar: $('prayerBar'), prayerText: $('prayerText'), prayerGo: $('prayerGo'), prayerLater: $('prayerLater'),
  miniWrap: $('miniMapWrap'), miniCanvas: $('miniMapCanvas'), miniDist: $('miniDist'),
  hasanatVal: $('hasanatVal'), prayerPill: $('prayerPill'), prayerLeft: $('prayerLeft'), prayerGive: $('prayerGive'),
  parentCard: $('parentCard'), parentWho: $('parentWho'), parentLine: $('parentLine'), parentBtns: $('parentBtns'),
  lifeCard: $('lifeCard'), hungerBar: $('hungerBar'), energyBar: $('energyBar'),
  miniTurn: $('miniTurn'), miniToggle: $('miniToggle'),
  prayerStop: $('prayerStop'), prayerGoNow: $('prayerGoNow'),
  prayerDone: $('prayerDone'), prayerDoneTitle: $('prayerDoneTitle'), prayerDoneText: $('prayerDoneText'),
  prayerDoneOk: $('prayerDoneOk'),
  start: $('start'), intro: $('intro'), introTitle: $('introTitle'), introList: $('introList'),
  gender: $('gender'), genderNow: $('genderNow'), genderSwitch: $('genderSwitch'), genderBoy: $('genderBoy'), genderGirl: $('genderGirl'), genderMan: $('genderMan'), genderWoman: $('genderWoman'), genderContinue: $('genderContinue'),
  introStart: $('introStart'), introBack: $('introBack'),
  quiz: $('quiz'), qProgress: $('qProgress'), qScore: $('qScore'), qBarFill: $('qBarFill'),
  qText: $('qText'), qOptions: $('qOptions'), quizExit: $('quizExit'),
  result: $('result'), resTitle: $('resTitle'), resText: $('resText'),
  resAgain: $('resAgain'), resHome: $('resHome'), fade: $('fade'),
  playNow: $('playNow'), playQuiz: $('playQuiz'), moreBtn: $('moreBtn'), moreOpts: $('moreOpts'),
  goalBar: $('goalBar'), hintHand: $('hintHand'), goalArrow: $('goalArrow'), placeBar: $('placeBar'),
};

const AR_D = '٠١٢٣٤٥٦٧٨٩';
const ar = (n) => String(n).split('').map((c) => (/\d/.test(c) ? AR_D[+c] : c)).join('');
/* أي رقم لاتيني في نص بيتحول عربي-هندي عشان الشكل يبقى موحّد */
const arDigits = (s) => (typeof s === 'string' ? s.replace(/[0-9]/g, (c) => AR_D[+c]) : s);
/* صيغة العدد بالعربي: ١ مفرد، ٢ مثنى، ٣–١٠ جمع، ١١+ مفرد منصوب */
function countPhrase(n, f) {
  const k = n % 100;
  if (n === 1) return f.one;
  if (n === 2) return f.two;
  if (k >= 3 && k <= 10) return ar(n) + ' ' + f.few;
  return ar(n) + ' ' + f.many;
}
const P_STAR = { one: 'نجمة واحدة', two: 'نجمتين', few: 'نجوم', many: 'نجمة' };
const P_PRAY = { one: 'صلاة واحدة', two: 'صلاتين', few: 'صلوات', many: 'صلاة' };
const P_DELIV = { one: 'توصيلة واحدة', two: 'توصيلتين', few: 'توصيلات', many: 'توصيلة' };
const P_QUIZ = { one: 'سؤال واحد', two: 'سؤالين', few: 'أسئلة', many: 'سؤال' };
const P_TRASH = { one: 'زبالة واحدة', two: 'زبلتين', few: 'زبالات', many: 'زبلة' };
const P_SEC = { one: 'ثانية واحدة', two: 'ثانيتين', few: 'ثواني', many: 'ثانية' };
const P_POINT = { one: 'نقطة واحدة', two: 'نقطتين', few: 'نقاط', many: 'نقطة' };
const missionTitle = {
  stars: (n) => 'اجمع ' + countPhrase(n, P_STAR),
  pray: (n) => (n <= 1 ? 'صلّي في الجامع في وقت الصلاة' : 'صلّي ' + countPhrase(n, P_PRAY) + ' في الجامع'),
  deliver: (n) => 'وصّل ' + countPhrase(n, P_DELIV) + ' للعلامة الذهبية',
  quiz: (n) => 'جاوب ' + countPhrase(n, P_QUIZ) + ' صح في تحدي الأذكار',
  clean: (n) => 'نظّف الشارع: لمّ ' + countPhrase(n, P_TRASH) + ' وارميهم في السلة',
};
/* الأرقام الصغيرة في الرسايل بتتكتب بالكلمات — أوضح للطفل */
const AR_WORDS = ['صفر', 'واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة', 'عشرة',
  'حداشر', 'اتناشر', 'تلاتاشر', 'أربعتاشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'تمانية عشر', 'تسعة عشر', 'عشرين'];
const AR_FUSHA = ['صفر', 'واحد', 'اثنين', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة', 'عشرة',
  'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر', 'عشرين'];
const AR_TENS = { 30: 'ثلاثين', 40: 'أربعين', 50: 'خمسين', 60: 'ستين', 70: 'سبعين', 80: 'ثمانين', 90: 'تسعين' };
function starWord(n) {
  if (n === 1) return 'نجمة واحدة';
  if (n === 2) return 'نجمتين';
  return wordsFusha(ar(n)) + ' نجوم';
}
function wordsFusha(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[٠-٩]+/g, (m) => {
    let n = 0;
    for (const c of m) n = n * 10 + AR_IND.indexOf(c);
    if (n >= 0 && n <= 20) return AR_FUSHA[n];
    if (AR_TENS[n]) return AR_TENS[n];
    return m;
  });
}
const AR_IND = '٠١٢٣٤٥٦٧٨٩';
function wordsSmall(str) {
  if (typeof str !== 'string') return str;
  return str.replace(/[٠-٩]+/g, (m, off, whole) => {
    const before = whole[off - 1] || '', after = whole[off + m.length] || '';
    if (/[:.\/٪%]/.test(before) || /[:.\/٪%]/.test(after)) return m;
    let n = 0;
    for (const c of m) n = n * 10 + AR_IND.indexOf(c);
    return n >= 0 && n <= 20 ? AR_WORDS[n] : m;
  });
}
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const HQ = /[?&]hq=1/.test(location.search);
window.__bootStart = performance.now();
async function fetchT(url, opts, ms) {
  if (/[?&]nofetch=1/.test(location.search)) throw new Error('offline-sim');
  const ac = new AbortController();
  const t = setTimeout(() => { try { ac.abort(); } catch (e) {} }, ms || 6000);
  try {
    const o = Object.assign({}, opts || {}, { signal: ac.signal });
    return await fetch(url, o);
  } finally { clearTimeout(t); }
}
function showFatal(msg) {
  try {
    const boot = document.getElementById('boot');
    const box = document.getElementById('bootErr');
    const txt = document.getElementById('beMsg');
    if (boot) boot.classList.remove('hidden');
    if (box) box.classList.remove('hidden');
    if (txt && msg) txt.textContent = msg;
    const bar = document.querySelector('.bootBar');
    if (bar) bar.style.display = 'none';
    const t = document.getElementById('bootTxt');
    if (t) t.style.display = 'none';
  } catch (e) {}
}
(function bootWatchdog() {
  setTimeout(() => {
    if (window.__gameReady) return;
    showFatal('اللعبة بتاخد وقت أطول من المتوقع على الشبكة أو الجهاز ده. جرّب تحاول تاني — أو اتأكد إن النت شغال.');
  }, 35000);
})();
(function bootGuards() {
  window.addEventListener('error', (e) => {
    if (window.__gameReady) return;
    showFatal('حصل خطأ وانت بتحمّل: ' + ((e && e.message) || 'خطأ غير معروف') + ' — جرّب تحاول تاني أو تفتح اللينك في متصفح تاني.');
  });
  window.addEventListener('unhandledrejection', (e) => {
    if (window.__gameReady) return;
    const m = (e && e.reason && (e.reason.message || e.reason)) || 'خطأ غير معروف';
    showFatal('حصل خطأ وانت بتحمّل: ' + m);
  });
  const retry = document.getElementById('beRetry');
  if (retry) retry.addEventListener('click', () => { location.reload(); });
})();
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) { return false; }
}
/* v17.59: كل وصول للتخزين بيلف في غلاف آمن — Safari (تصفح خاص) و iframe من موقع تاني
   بيرموا استثناء عند مجرد قراءة localStorage، واللعبة كانت بتقع بشاشة "حصل خطأ وانت بتحمّل". */
const LS = (() => {
  const mem = Object.create(null);
  let ok = false;
  try { const k = '__sc_probe'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); ok = true; } catch (e) { ok = false; }
  return {
    ok,
    get(k) { try { if (ok) return window.localStorage.getItem(k); } catch (e) {} return k in mem ? mem[k] : null; },
    set(k, v) { try { if (ok) { window.localStorage.setItem(k, v); return; } } catch (e) {} mem[k] = String(v); },
    del(k) { try { if (ok) { window.localStorage.removeItem(k); return; } } catch (e) {} delete mem[k]; },
    all() {
      const o = {};
      if (ok) { try { for (let i = 0; i < window.localStorage.length; i++) { const k = window.localStorage.key(i); o[k] = String(window.localStorage.getItem(k)).slice(0, 40); } } catch (e) {} }
      else { for (const k in mem) o[k] = String(mem[k]).slice(0, 40); }
      return o;
    }
  };
})();
const LSG = (k) => LS.get(k), LSS = (k, v) => LS.set(k, v), LSR = (k) => LS.del(k);
let LOW_Q = /[?&]low=1/.test(location.search) || !!LSG('salamcity.lowq');

/* ------------------------------------------------------------------ */
/* renderer                                                            */
/* ------------------------------------------------------------------ */
let renderer = null;
(function makeRenderer() {
  if (!hasWebGL()) {
    showFatal('جهازك أو متصفحك مش بيدعم الجرافيك (WebGL) اللي اللعبة محتاجاه. جرّب تفتح اللينك في Chrome أو من متصفح تاني، أو حدّث المتصفح.');
    throw new Error('no-webgl');
  }
  try {
    renderer = new THREE.WebGLRenderer({ canvas: el.canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) {
    showFatal('مش قادرين نشغّل الجرافيك على الجهاز ده. جرّب تقفل التطبيقات التانية وتفتح اللينك تاني، أو جرّب متصفح تاني.');
    throw e;
  }
})();
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
/* قدرة الجهاز: GPU ضعيف أو رامات/أنوية قليلة → جودة منخفضة تلقائي */
(function detectDevice() {
  let gpu = '';
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) gpu = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
  } catch (e) {}
  const softGpu = /swiftshader|software|basic render|llvmpipe|mali-4|mali-t|adreno [23]|powervr sgx/i.test(gpu);
  const lowMem = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const fewCores = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  if (softGpu || lowMem || fewCores) LOW_Q = true;
  if (/[?&]hq=1/.test(location.search)) LOW_Q = false;   /* ?hq=1 يجبر الجودة العالية */
  window.__deviceInfo = { gpu: gpu.slice(0, 60), deviceMemory: navigator.deviceMemory || null, cores: navigator.hardwareConcurrency || null, low: LOW_Q };
})();
function applyQuality() {
  if (LOW_Q) {
    renderer.shadowMap.enabled = false;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));
    world.traverse((o) => { if (o.isMesh) o.castShadow = false; });
  } else {
    renderer.shadowMap.enabled = true;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  }
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  const qb = document.getElementById('qualityBtn');
  if (qb) qb.textContent = 'جودة الجرافيك: ' + (LOW_Q ? 'منخفضة' : 'عالية');
}
let pixelCap = 1.75;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, LOW_Q ? 1 : pixelCap));

const world = new THREE.Scene();
const SKY = 0x9ed4f2;
(function skyGradient() {
  const c = document.createElement('canvas');
  c.width = 8; c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#3f86c9');
  grad.addColorStop(0.45, '#8cc6e8');
  grad.addColorStop(0.72, '#cfe6f2');
  grad.addColorStop(1, '#e9f0e2');
  g.fillStyle = grad; g.fillRect(0, 0, 8, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  world.background = tex;
  world.userData.skyTex = tex;
})();
world.fog = new THREE.Fog(SKY, 110, 260);

const cam = new THREE.PerspectiveCamera(70, 1, 0.5, 460);
cam.position.set(0, 5, 10);

const room = new THREE.Scene();
room.background = new THREE.Color(0xd9cdb6);
const roomCam = new THREE.PerspectiveCamera(60, 1, 0.1, 90);
roomCam.position.set(0, 3.4, 11.2);
roomCam.lookAt(0, 1.5, -3.2);
const roofCam = new THREE.PerspectiveCamera(66, 1, 0.3, 460);
roofCam.position.set(0, 6, 6);
roofCam.lookAt(0, 2, 0);

const hemi = new THREE.HemisphereLight(0xffffff, 0x7fa06a, 1.25);
world.add(hemi);
const sun = new THREE.DirectionalLight(0xffeecb, 2.15);
sun.position.set(28, 46, 18);
const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(3.4, 12, 10), new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false }));
world.add(sunDisc);
/* قمر ونجوم السما */
const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(2.9, 14, 12),
  new THREE.MeshBasicMaterial({ color: 0xe8efff, fog: false, transparent: true, opacity: 0 }));
world.add(moonDisc);
const skyStarGeo = new THREE.BufferGeometry();
{
  const arr = [];
  for (let i = 0; i < 240; i++) {
    const a = Math.random() * Math.PI * 2, b = 0.06 + Math.random() * 1.15, r = 360;
    arr.push(Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r);
  }
  skyStarGeo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
}
const skyStarMat = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, transparent: true, opacity: 0, fog: false, depthWrite: false });
const skyStars = new THREE.Points(skyStarGeo, skyStarMat);
world.add(skyStars);
/* v17.18: قبة سما متدرجة (لون فوق ولون عند الأفق) بدل اللون الواحد */
const skyDomeMat = new THREE.ShaderMaterial({
  uniforms: { top: { value: new THREE.Color(0x3f7fc4) }, bot: { value: new THREE.Color(0xd8e8f4) } },
  vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 vP;\n' +
    'void main(){ float h = clamp(normalize(vP).y * 2.1 + 0.06, 0.0, 1.0); gl_FragColor = vec4(mix(bot, top, h), 1.0); }',
  side: THREE.BackSide, depthWrite: false, fog: false
});
const SKY_DAY_TOP = new THREE.Color(0x2f74b8), SKY_DAY_BOT = new THREE.Color(0xcfe6f7);
const SKY_DUSK_TOP = new THREE.Color(0x5b4a86), SKY_DUSK_BOT = new THREE.Color(0xf2a35e);
const skyDome = new THREE.Mesh(new THREE.SphereGeometry(430, 18, 12), skyDomeMat);
skyDome.renderOrder = -1;
world.add(skyDome);
function placeSun() {
  const t = ((clockMin % 1440) / 1440) * Math.PI * 2 - Math.PI / 2;
  const x = -Math.cos(t) * 380, y = Math.sin(t) * 300, z = 120;   /* تغيب على البحر (+x) */
  sunDisc.position.set(x, Math.max(y, -20), z);
  sunFlare.position.copy(sunDisc.position);
  sun.position.set(x * 0.12 + 20, Math.max(y, 12) + 10, z * 0.12 + 20);
  const day = y > 0;
  sun.intensity = day ? 2.0 : 0.35;
  hemi.intensity = day ? 1.25 : 0.55;
}
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -70; sun.shadow.camera.right = 70;
sun.shadow.camera.top = 70; sun.shadow.camera.bottom = -70;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 180;
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.035;
world.add(sun);
/* ضوء تعبئة بارد من الناحية التانية — يمنع الأوجه تبقى مسطحة وسودة */
const fill = new THREE.DirectionalLight(0xbcd8ff, 0.42);
fill.position.set(-32, 22, -26);
world.add(fill);

room.add(new THREE.HemisphereLight(0xfff6e0, 0x404a60, 1.45));
[[0, 3.6, 2.4, 12], [-9, 3.6, 0.5, 10], [8.4, 3.6, 0.5, 10]].forEach(([x, y, z, i]) => {
  const l = new THREE.PointLight(0xffe6b0, i, 22, 2);
  l.position.set(x, y, z);
  room.add(l);
});

/* ------------------------------------------------------------------ */
/* materials + helpers                                                 */
/* ------------------------------------------------------------------ */
const matCache = new Map();
function mat(color, opts = {}) {
  const key = color + '|' + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.03, ...opts }));
  return matCache.get(key);
}
/* ------------------------------------------------------------------ */
/* world                                                               */
/* ------------------------------------------------------------------ */
const ROADS = [-90, -60, -30, 0, 30, 60, 90];
const ROAD_HALF = 5;
const WORLD_R = 4000;
const SEA_X = 120, DESERT_X = -120;

const ground = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000), mat(0x8fc96a));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
world.add(ground);

/* ---------- v17.0: قاعدة البحر والصحرا (بتمنع أي فتحات بين الشرائح) ---------- */
const seaBase = new THREE.Mesh(new THREE.PlaneGeometry(320, 900),
  new THREE.MeshStandardMaterial({ color: 0x2b7fb8, roughness: 0.2, metalness: 0.3 }));
seaBase.rotation.x = -Math.PI / 2;
seaBase.position.set(300, 0.05, 0);
world.add(seaBase);
const sandBase = new THREE.Mesh(new THREE.PlaneGeometry(320, 900), mat(0xdfc794));
sandBase.rotation.x = -Math.PI / 2;
sandBase.position.set(-300, 0.05, 0);
world.add(sandBase);

/* ---------- merged static geometry (few draw calls) ---------- */
function mergeParts(parts) {
  const pos = [], nor = [], col = [];
  const c = new THREE.Color();
  for (const p of parts) {
    const g = p.geo;
    if (p.matrix) g.applyMatrix4(p.matrix);
    const ng = g.index ? g.toNonIndexed() : g;
    const pa = ng.attributes.position.array, na = ng.attributes.normal.array;
    c.set(p.color);
    for (let i = 0; i < pa.length; i += 3) {
      pos.push(pa[i], pa[i + 1], pa[i + 2]);
      nor.push(na[i], na[i + 1], na[i + 2]);
      col.push(c.r, c.g, c.b);
    }
    g.dispose();
    if (ng !== g) ng.dispose();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return geo;
}
const solidParts = [];
const glowParts = [];
const solidMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.02 });
const glowMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, emissive: 0x1a1a1a });
function push(list, geo, color, x, y, z, ry = 0) {
  const m = new THREE.Matrix4().makeRotationY(ry);
  m.setPosition(x, y, z);
  list.push({ geo, color, matrix: m });
}
let slabs = [];
/* الأسطح والمواسي واللافتات الأفقية الكبيرة: بتتسجّل عشان الكاميرا تفضل بعيد عنها */
const box = (list, color, x, y, z, w, h, d, ry = 0) => {
  push(list, new THREE.BoxGeometry(w, h, d), color, x, y, z, ry);
  if (h <= 0.8 && w >= 2.5 && d >= 1.2) {
    const bot = y - h / 2;
    if (bot >= 2.0 && bot <= 7.2) {
      let ww = w, dd = d;
      if (ry) { const c = Math.abs(Math.cos(ry)), s2 = Math.abs(Math.sin(ry)); ww = w * c + d * s2; dd = w * s2 + d * c; }
      slabs.push({ minX: x - ww / 2, maxX: x + ww / 2, minZ: z - dd / 2, maxZ: z + dd / 2, y: bot });
    }
  }
};
const cyl = (list, color, x, y, z, r, h, ry = 0) => push(list, new THREE.CylinderGeometry(r, r, h, 10), color, x, y, z, ry);
const cone = (list, color, x, y, z, r, h, ry = 0, seg = 7) => push(list, new THREE.ConeGeometry(r, h, seg), color, x, y, z, ry);
const sph = (list, color, x, y, z, r) => push(list, new THREE.SphereGeometry(r, 12, 8), color, x, y, z, 0);
let colliders = [];
const addCollider = (x, z, w, d) => colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2 });

/* ---------- الشوارع: شبكة ٧×٧ واسعة بأرصفة وخطوط ---------- */
const CITY = 135;
ROADS.forEach((v) => {
  box(solidParts, 0x4b5158, v, 0.06, 0, ROAD_HALF * 2, 0.08, CITY * 2);
  box(solidParts, 0x4b5158, 0, 0.06, v, CITY * 2, 0.08, ROAD_HALF * 2);
  if (v === 0) box(solidParts, 0x44494f, 0, 0.055, 0, 300, 0.08, 16);   /* الطريق السريع بين البحر والصحرا */
  [-1, 1].forEach((sgn) => {
    box(solidParts, 0xb9bfae, v + sgn * (ROAD_HALF + 1.2), 0.13, 0, 2.4, 0.26, CITY * 2);
    box(solidParts, 0xb9bfae, 0, 0.13, v + sgn * (ROAD_HALF + 1.2), CITY * 2, 0.26, 2.4);
  });


  for (let k = -CITY + 5; k <= CITY - 5; k += 9) {
    box(solidParts, 0xf1ede0, v, 0.103, k, 0.3, 0.006, 2.4);
    box(solidParts, 0xf1ede0, k, 0.103, v, 2.4, 0.006, 0.3);
  }
});
/* ---------- مطبات السرعة وخطوط عبور المشاة ---------- */
const BUMPS = [];
let carBounce = 0;
(function buildBumps() {
  const spots = [
    { x: 0, z: 18, axis: 'z' }, { x: 0, z: -18, axis: 'z' },
    { x: 0, z: 52, axis: 'z' }, { x: 0, z: -52, axis: 'z' },
    { x: 30, z: 0, axis: 'x' }, { x: -30, z: 0, axis: 'x' },
    { x: 60, z: 0, axis: 'x' }, { x: -60, z: 0, axis: 'x' },
  ];
  const yellow = mat(0xe8c76a), dark = mat(0x2a2f36);
  spots.forEach((b) => {
    const w = b.axis === 'z' ? ROAD_HALF * 2 : 1.6;
    const d = b.axis === 'z' ? 1.6 : ROAD_HALF * 2;
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, d), yellow);
    m.position.set(b.x, 0.085, b.z);
    m.receiveShadow = true;
    world.add(m);
    for (let k = -3; k <= 3; k++) {
      const sw = b.axis === 'z' ? 1.1 : 1.62;
      const sd = b.axis === 'z' ? 1.62 : 1.1;
      const st = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.16, sd), dark);
      st.position.set(b.x + (b.axis === 'z' ? k * 2.3 : 0), 0.09, b.z + (b.axis === 'z' ? 0 : k * 2.3));
      world.add(st);
    }
    BUMPS.push({ x: b.x, z: b.z, axis: b.axis, cool: 0 });
  });
  /* خطوط عبور المشاة عند التقاطعات الرئيسية */
  const zebra = mat(0xf1ede0);
  if (!window.__ZEBRAS) window.__ZEBRAS = [];
  const ZB = window.__ZEBRAS;
  [[0, 0], [30, 30], [-30, -30], [0, 30], [-30, 0]].forEach(([cx, cz]) => {
    for (let k = -3; k <= 3; k++) {
      const s1 = new THREE.Mesh(new THREE.BoxGeometry(ROAD_HALF * 1.7, 0.006, 0.5), zebra);
      s1.position.set(cx, 0.103, cz + 8.2 + k * 0.9);
      world.add(s1);
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.006, ROAD_HALF * 1.7), zebra);
      s2.position.set(cx + 8.2 + k * 0.9, 0.103, cz);
      world.add(s2);
    }
    /* منطقة خطوط العبور (للحساب): محور z بيعدّي شارع x=cx، ومحور x بيعدّي شارع z=cz */
    ZB.push({ axis: 'z', roadAt: cx, x: cx, z: cz + 8.2, half: ROAD_HALF * 0.85, band: 2.9 });
    ZB.push({ axis: 'x', roadAt: cz, x: cx + 8.2, z: cz, half: ROAD_HALF * 0.85, band: 2.9 });
  });
})();


/* ---------- عربيات واقفة على الأرصفة ---------- */
(function buildParkedCars() {
  const colors = [0x3f6f8f, 0xb4553f, 0x4f7a4a, 0xd8c27a, 0x8a5a3b, 0x5b5f6a, 0xc9a227, 0x7a3f4a];
  const spots = [
    [8.6, -6, 0], [-8.6, 8, 0], [22, -8.6, Math.PI / 2], [-22, 8.6, Math.PI / 2],
    [8.6, 26, 0], [-8.6, -26, 0], [38, -8.6, Math.PI / 2], [-38, 8.6, Math.PI / 2],
    [8.6, 44, 0], [-8.6, -44, 0],
  ];
  spots.forEach(([x, z, rot], i) => {
    const g = new THREE.Group();
    const col = colors[i % colors.length];
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.75, 4.2), mat(col));
    body.position.y = 0.72; body.castShadow = true; g.add(body);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 2.1), mat(0xdfe9f2));
    cab.position.set(0, 1.38, -0.15); g.add(cab);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.12, 2.16), mat(col));
    roof.position.set(0, 1.76, -0.15); g.add(roof);
    [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]].forEach(([wx, wz]) => {
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10), mat(0x22262b));
      w.rotation.z = Math.PI / 2;
      w.position.set(wx, 0.34, wz);
      g.add(w);
    });
    g.position.set(x, 0, z);
    g.rotation.y = rot;
    world.add(g);
    const swap = Math.abs(Math.sin(rot)) > 0.5;
    addCollider(x, z, swap ? 4.4 : 2.3, swap ? 2.3 : 4.4);
  });
})();

/* ---------- بيوت ومباني ---------- */
const HOME = { x: -15.5, z: -18, doorZ: -15 };
function house(x, z, rot, wallColor, roofColor, opts = {}) {
  const w = opts.w || 6, d = opts.d || 6, h = opts.h || 4;
  const cos = Math.cos(rot), sin = Math.sin(rot);
  box(solidParts, wallColor, x, h / 2, z, w, h, d, rot);
  if (opts.flat) {
    box(solidParts, roofColor, x, h + 0.16, z, w + 0.5, 0.32, d + 0.5, rot);
    box(solidParts, 0xefe6d6, x, h + 0.75, z + d / 2 + 0.1, w + 0.5, 0.9, 0.24, rot);
    box(solidParts, 0xefe6d6, x, h + 0.75, z - d / 2 - 0.1, w + 0.5, 0.9, 0.24, rot);
    box(solidParts, 0xefe6d6, x + w / 2 + 0.1, h + 0.75, z, 0.24, 0.9, d + 0.5, rot);
    box(solidParts, 0xefe6d6, x - w / 2 - 0.1, h + 0.75, z, 0.24, 0.9, d + 0.5, rot);
  } else {
    push(solidParts, new THREE.ConeGeometry(Math.max(w, d) * 0.78, 2.3, 4), roofColor, x, h + 1.15, z, rot + Math.PI / 4);
  }
  const dx = x + sin * (d / 2 + 0.06), dz = z + cos * (d / 2 + 0.06);
  box(solidParts, opts.doorColor || 0x7a4b2a, dx, 1.25, dz, 1.5, 2.5, 0.25, rot);
  box(glowParts, 0xbfe6ff, x + cos * (-w * 0.3) + sin * (d / 2 + 0.05), h * 0.62, z - sin * (-w * 0.3) + cos * (d / 2 + 0.05), 1.2, 1.2, 0.14, rot);
  box(glowParts, 0xbfe6ff, x + cos * (w * 0.3) + sin * (d / 2 + 0.05), h * 0.62, z - sin * (w * 0.3) + cos * (d / 2 + 0.05), 1.2, 1.2, 0.14, rot);
  const swap = Math.abs(sin) > 0.5;
  addCollider(x, z, swap ? d : w, swap ? w : d);
}
/* v17.34: واجهة عمارة حقيقية — باب بدرجة سلم، إطار حوالين كل شباك، شرفات،
   شباك أرضي للمحل، ومظلة مخطط ولافتة — وتفاصيل سطح على بعض العمارات */
const WALLS2 = [0xf7f4ec, 0xe8d9b8, 0x9fd6d2, 0xc9806a, 0xd8dade, 0xf3e6a8];
const FRAMES = [0x8a6a4a, 0x5b7fa6, 0x3f6f5f, 0x9c5b3f, 0x7a7f88, 0xb07a3a];
const AWNING_PAIRS = [[0xc0392b, 0xf5f0e6], [0x2f8f4f, 0xf5f0e6], [0x2f6fb0, 0xf5f0e6], [0xc9a227, 0x8a4b2a]];
let bVar = 0;
function building(x, z, rot, w, d, floors, wallColor) {
  const v = bVar++;
  const h = floors * 3.1 + 0.7;
  const cos = Math.cos(rot), sin = Math.sin(rot);
  const fx = sin, fz = cos;                       /* اتجاه الواجهة */
  const ux = cos, uz = -sin;                      /* اتجاه عرض الواجهة */
  const face = (off) => [x + fx * (d / 2 + off), z + fz * (d / 2 + off)];
  const at = (t, off) => [x + ux * (w * t) + fx * (d / 2 + off), z + uz * (w * t) + fz * (d / 2 + off)];
  const frameCol = FRAMES[v % FRAMES.length];
  const trimCol = v % 2 ? 0xece7db : 0xdcd4c4;

  /* الجسم + الكورنيش */
  box(solidParts, wallColor, x, h / 2, z, w, h, d, rot);
  box(solidParts, trimCol, x, h + 0.18, z, w + 0.55, 0.36, d + 0.55, rot);
  box(solidParts, trimCol, x, 0.55, z, w + 0.35, 1.1, d + 0.35, rot);

  /* الباب: إطار + باب خشب غامق + درجة سلم */
  const [dx, dz] = face(0.03);
  box(solidParts, frameCol, dx, 1.55, dz, 2.35, 3.0, 0.12, rot);
  const [dx2, dz2] = face(0.11);
  box(solidParts, 0x4a2f1c, dx2, 1.4, dz2, 1.85, 2.7, 0.14, rot);
  box(solidParts, 0x6b4526, dx2, 2.55, dz2, 1.85, 0.35, 0.16, rot);
  const [sx, sz] = face(0.45);
  box(solidParts, 0x9aa0a6, sx, 0.17, sz, 2.3, 0.34, 0.9, rot);
  box(solidParts, 0x8b9198, sx, 0.05, sz, 2.6, 0.1, 1.2, rot);

  /* الدور الأرضي: شباك محل عريض + مظلة مخطط + لافتة */
  if (v % 3 !== 2) {
    const [gx, gz] = at(0.3, 0.05);
    box(solidParts, frameCol, gx, 1.75, gz, w * 0.42, 1.9, 0.1, rot);
    box(glowParts, 0xbfe6ff, gx, 1.75, gz, w * 0.36, 1.6, 0.12, rot);
    const pair = AWNING_PAIRS[v % AWNING_PAIRS.length];
    const [ax, az] = at(0.3, 0.55);
    for (let i = 0; i < 5; i++) {
      const t = 0.3 + (i - 2) * 0.075;
      const [px, pz] = at(t, 0.55);
      box(solidParts, i % 2 ? pair[0] : pair[1], px, 2.95, pz, w * 0.075, 0.1, 1.0, rot);
    }
    box(solidParts, 0x8a8f98, ax, 2.7, az, 0.08, 0.5, 0.08, rot);
    const [nx, nz] = face(0.12);
    box(solidParts, pair[0], nx, 3.55, nz, w * 0.55, 0.62, 0.14, rot);
    box(solidParts, pair[1], nx, 3.55, nz + 0.02 * fz, w * 0.48, 0.46, 0.16, rot);
  }

  /* الأدوار: كل شباك ليه إطار بلون مختلف + شرفة نازلة تحته */
  for (let f = 1; f < floors; f++) {
    const y = 1.9 + f * 3.1;
    [-0.3, 0.3].forEach((t) => {
      const [wx, wz] = at(t, 0.03);
      box(solidParts, frameCol, wx, y, wz, 1.95, 1.62, 0.1, rot);
      const [gx2, gz2] = at(t, 0.09);
      box(glowParts, 0x9fc6e0, gx2, y, gz2, 1.62, 1.32, 0.1, rot);
      /* شرفة: بلاطة نازلة + درابزين */
      const [bx2, bz2] = at(t, 0.42);
      box(solidParts, trimCol, bx2, y - 0.85, bz2, 2.1, 0.14, 0.85, rot);
      const [rx2, rz2] = at(t, 0.82);
      box(solidParts, frameCol, rx2, y - 0.55, rz2, 2.1, 0.5, 0.09, rot);
      [-0.95, 0.95].forEach((sgn) => {
        const [px2, pz2] = at(t + sgn / (w * 2), 0.42);
        box(solidParts, frameCol, px2, y - 0.55, pz2, 0.09, 0.5, 0.85, rot);
      });
    });
    /* شباك على الجنب */
    const [swx, swz] = [x + ux * (w / 2 + 0.05), z + uz * (w / 2 + 0.05)];
    box(solidParts, frameCol, swx, y, swz, 0.1, 1.5, 1.8, rot);
    box(glowParts, 0x9fc6e0, swx, y, swz, 0.12, 1.25, 1.5, rot);
  }

  /* سطح: خزان مية + درابزين + طبق دش + حبل غسيل */
  const ry = h + 0.4;
  if (v % 2 === 0) {
    box(solidParts, 0x8f9aa6, x + ux * (w * 0.22), ry + 0.75, z + uz * (w * 0.22), 1.1, 1.3, 1.1, rot);
    cyl(solidParts, 0x76818d, x + ux * (w * 0.22), ry + 1.5, z + uz * (w * 0.22), 0.56, 0.2);
  } else {
    [-0.35, 0.35].forEach((t) => {
      box(solidParts, 0xb9bfae, x + ux * (w * t), ry + 0.4, z + uz * (w * t), 0.07, 0.8, 0.07, rot);
    });
    box(solidParts, 0xb9bfae, x, ry + 0.78, z, w * 0.75, 0.06, 0.06, rot);
    [[-0.2, 0xf2d472], [0.05, 0x7fb2d8], [0.28, 0xd86f6f]].forEach(([t, c]) => {
      box(solidParts, c, x + ux * (w * t), ry + 0.45, z + uz * (w * t), 0.05, 0.62, 0.5, rot);
    });
  }
  if (v % 3 === 0) {
    cyl(solidParts, 0xd8d8d8, x - ux * (w * 0.28), ry + 0.35, z - uz * (w * 0.28), 0.06, 0.7);
    cone(solidParts, 0xf0f0f0, x - ux * (w * 0.28), ry + 0.95, z - uz * (w * 0.28), 0.5, 0.35, 0.7, 9);
  }
  /* درابزين السطح */
  box(solidParts, trimCol, x, ry + 0.35, z + fz * (d / 2), w, 0.5, 0.08, rot);

  const swap = Math.abs(sin) > 0.5;
  addCollider(x, z, swap ? d : w, swap ? w : d);
}
const WALLS = [0xf2ead9, 0xd8e4ef, 0xf0dccb, 0xd9e8d6, 0xefe6c8, 0xe4dced, 0xeae3d6, 0xd6dfe6];
const ROOFS = [0xb4553f, 0x8d5a3b, 0x5b7fa6, 0x9c5b3f];
house(HOME.x, HOME.z, 0, 0xf7efe0, 0xb4553f, { doorColor: 0xc9a227, flat: true });
/* ---------- سطح البيت: مشربية + خزان مية + نخل + حبل غسيل ---------- */
(function buildRoof() {
  const rx = HOME.x, rz = HOME.z, ry = 4.32;
  box(solidParts, 0xcdb894, rx, ry, rz, 5.4, 0.08, 5.4);              /* بلاط السطح */
  /* v17.7: هليكوبتر واقفة على سطح البيت */
  try {
    const roofHeli = buildHeli();
    roofHeli.scale.setScalar(0.78);
    roofHeli.position.set(rx + 1.35, ry + 0.16, rz + 1.35);
    roofHeli.rotation.y = -0.7;
    world.add(roofHeli);
    cyl(solidParts, 0x4a5560, rx + 1.35, ry + 0.05, rz + 1.35, 1.9, 0.06);
    cyl(solidParts, 0xf2f2f2, rx + 1.35, ry + 0.09, rz + 1.35, 1.62, 0.05);
    cyl(solidParts, 0x2f6fb0, rx + 1.35, ry + 0.11, rz + 1.35, 1.5, 0.05);
    /* حرف H أبيض في النص */
    box(solidParts, 0xf7f7f7, rx + 1.35 - 0.42, ry + 0.14, rz + 1.35, 0.22, 0.04, 1.0);
    box(solidParts, 0xf7f7f7, rx + 1.35 + 0.42, ry + 0.14, rz + 1.35, 0.22, 0.04, 1.0);
    box(solidParts, 0xf7f7f7, rx + 1.35, ry + 0.14, rz + 1.35, 0.62, 0.04, 0.22);
    window.__roofHeli = roofHeli;
  } catch (e) {}
  box(solidParts, 0x8f9aa6, rx - 2.3, ry + 0.85, rz + 2.3, 1.3, 1.5, 1.3);
  cyl(solidParts, 0x76818d, rx - 2.3, ry + 1.7, rz + 2.3, 0.66, 0.2);
  box(solidParts, 0xa4613c, rx - 2.4, ry + 0.3, rz + 2.2, 0.7, 0.6, 0.7);
  cone(solidParts, 0x3f7a34, rx - 2.4, ry + 1.1, rz + 2.2, 0.55, 1.1, 0, 7);
  box(solidParts, 0xa4613c, rx - 0.9, ry + 0.3, rz + 2.4, 0.6, 0.6, 0.6);
  cone(solidParts, 0x4e8a3a, rx - 0.9, ry + 1.0, rz + 2.4, 0.5, 1.0, 0, 7);
  box(solidParts, 0xb9bfae, rx - 1.7, ry + 1.9, rz, 0.08, 0.08, 4.4);
  box(solidParts, 0xb9bfae, rx - 1.7, ry + 1.4, rz - 2.0, 0.1, 1.2, 0.1);
  box(solidParts, 0xb9bfae, rx - 1.7, ry + 1.4, rz + 2.0, 0.1, 1.2, 0.1);
  [[-1.0, 0xf2d472], [0.2, 0x7fb2d8], [1.4, 0xd86f6f]].forEach(([dz, c]) => {
    box(solidParts, c, rx - 1.7, ry + 1.35, rz + dz, 0.05, 0.95, 0.75);
  });
  box(solidParts, 0x9c6b3f, rx + 0.9, ry + 0.35, rz + 1.2, 1.2, 0.5, 0.9);
})();
house(-8.5, -18.5, Math.PI / 2, WALLS[1], ROOFS[2]);

const BLOCKS = [];
for (let i = 0; i < ROADS.length - 1; i++) {
  for (let j = 0; j < ROADS.length - 1; j++) {
    BLOCKS.push([(ROADS[i] + ROADS[i + 1]) / 2, (ROADS[j] + ROADS[j + 1]) / 2]);
  }
}
const SHOP_BLOCKS = [[15, -15], [45, -15], [15, 45], [-45, 15], [-45, -15], [45, 15], [-45, 45], [45, -45], [-15, -45], [15, -45], [-75, -15], [75, -15], [-45, -75], [45, 75], [-15, 45], [75, 15]];
let hi = 0;
BLOCKS.forEach(([cx, cz]) => {
  if (cx === -15 && cz === -15) return;          /* بيت اللاعب */
  if (cx === 15 && cz === 15) return;            /* الجامع */
  if (cx === -15 && cz === 15) return;           /* المحطة */
  if (cx === 75 && cz === 45) return;            /* قدّام المدرسة — المباني كانت بتسدّ بابها */
  if (SHOP_BLOCKS.some(([sx, sz]) => cx === sx && cz === sz)) return;   /* محلات الخدمات */
  const n = 1 + (hi % 2);
  for (let k = 0; k < n; k++) {
    const w = 10 + (hi % 3) * 2, d = 10 + ((hi + 1) % 3) * 2;
    const floors = 2 + ((hi * 7) % 5);
    const off = n === 2 ? (k === 0 ? -4.2 : 4.2) : 0;
    building(cx + off, cz + (k === 0 ? 3 : -3), 0, w, d, floors, WALLS2[(hi++ * 5) % WALLS2.length]);
  }
});

/* أشجار وأعمدة نور */
const treeSpots = [];
ROADS.forEach((v) => {
  for (let k = -CITY + 18; k <= CITY - 18; k += 34) {
    treeSpots.push([v + 7.6, k]);
    treeSpots.push([k, v + 7.6]);
  }
});
treeSpots.forEach(([x, z], i) => {
  if (Math.abs(x - HOME.x) < 9 && Math.abs(z - HOME.z) < 12) return;
  /* v17.47: شجرة كانت واقفة على مدخل دريم بارك (٩٧٫٦، −٤٩) وبتحجب العجلة — شيلناها */
  if (Math.hypot(x - 98, z + 58) < 16) return;
  const s = 0.9 + (i % 3) * 0.12;
  cyl(solidParts, 0x8a5a3b, x, 0.85 * s, z, 0.28 * s, 1.7 * s);
  for (let k = 0; k < 3; k++) cone(solidParts, k % 2 ? 0x3f8a3d : 0x4f9d4a, x, (1.6 + k * 0.85) * s, z, (1.55 - k * 0.36) * s, 1.7 * s, k * 0.5);
  addCollider(x, z, 2.2, 2.2);   /* v16.9.9: تصادم يغطي ورق الشجرة فعلاً */
});
const lampSpots = [];
ROADS.forEach((v) => {
  for (let k = -CITY + 26; k <= CITY - 26; k += 52) {
    lampSpots.push([v + 6.6, k]);
    lampSpots.push([k, v - 6.6]);
  }
});
lampSpots.forEach(([x, z]) => {
  cyl(solidParts, 0x3b4148, x, 2.1, z, 0.1, 4.2);
  sph(glowParts, 0xffe08a, x, 4.25, z, 0.28);
});
/* بركة نور الكشاف على الأرض بالليل */
const poolParts = [];
lampSpots.forEach(([x, z]) => cyl(poolParts, 0xffdf9a, x, 0.05, z, 3.6, 0.02));
const lampPoolMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
const lampPools = new THREE.Mesh(mergeParts(poolParts), lampPoolMat);
lampPools.renderOrder = 2;
lampPools.frustumCulled = false;
world.add(lampPools);

/* إشارات مرور: بقت في نظام الإشارات المتحرك (v17.34) تحت */

/* لافتات أسماء الشوارع */
const signTextures = [];
function streetSign(text, x, z, ry) {
  /* v17.35: أصغر شوية + إطار على الضهر عشان ما يبقاش لوح أسود كبير */
  cyl(solidParts, 0x3b4148, x, 2.6, z, 0.14, 5.2);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide }));
  m.position.set(x, 5.2, z);
  m.rotation.y = ry;
  world.add(m);
  /* ضهر اللافتة مصمت عشان النص ميبانش مقلوب */
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 1.1),
    new THREE.MeshBasicMaterial({ color: 0x2a4a42, side: THREE.FrontSide }));
  back.position.set(x, 5.2, z);
  back.rotation.y = ry + Math.PI;
  world.add(back);
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 1.2),
    new THREE.MeshBasicMaterial({ color: 0xf2d472, side: THREE.FrontSide }));
  bk.position.set(x, 5.2, z);
  bk.rotation.y = ry + Math.PI;
  world.add(bk);
  back.position.z += Math.cos(ry) * 0.02;
  back.position.x -= Math.sin(ry) * 0.02;
  signTextures.push({ canvas: c, tex, text });
}
function drawSigns() {
  signTextures.forEach(({ canvas, tex, text }) => {
    const g = canvas.getContext('2d');
    g.fillStyle = '#0f3b2e'; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = '#f2d472'; g.lineWidth = 9; g.strokeRect(7, 7, 498, 114);
    g.fillStyle = '#f7e9b8';
    g.font = 'bold 62px CairoLocal, Cairo, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, 256, 68);
    tex.needsUpdate = true;
  });
}
drawSigns();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawSigns);
streetSign('شارع الجامع', 30, 6.8, 0);
streetSign('شارع النيل', -30, -6.8, 0);
streetSign('شارع السوق', 6.8, 30, Math.PI / 2);
streetSign('شارع المدارس', -6.8, -30, Math.PI / 2);
streetSign('شارع المستشفى', 60, 6.8, 0);
streetSign('شارع الحدائق', -60, -6.8, 0);

/* ---------- v17.0: لافتات الأماكن الكبيرة (بحر / صحرا) ---------- */
const waterMeshes = [];
function bigSign(text, x, z, ry) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 4.6, 8), mat(0x3b4148));
  pole.position.set(x, 2.3, z);
  g.add(pole);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 160;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.12),
    new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide }));
  m.position.set(x, 5.0, z);
  m.rotation.y = ry;
  g.add(m);
  /* ضهر اللافتة: لوح مصمت بلون اللافتة عشان النص ميبانش مقلوب من ورا */
  const back = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 2.12),
    new THREE.MeshBasicMaterial({ color: 0x0f3b2e, side: THREE.FrontSide }));
  back.position.set(x, 5.0, z);
  back.rotation.y = ry + Math.PI;
  g.add(back);
  const draw = () => {
    const q = c.getContext('2d');
    q.fillStyle = '#0f3b2e'; q.fillRect(0, 0, 512, 160);
    q.strokeStyle = '#f2d472'; q.lineWidth = 10; q.strokeRect(8, 8, 496, 144);
    q.fillStyle = '#f7e9b8';
    q.font = 'bold 78px CairoLocal, Cairo, sans-serif';
    q.textAlign = 'center'; q.textBaseline = 'middle';
    q.fillText(text, 256, 86);
    tex.needsUpdate = true;
  };
  draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  return g;
}

/* الجامع */
const MOSQUE = { x: 15, z: 12, doorZ: 7 };
(function buildMosque() {
  box(solidParts, 0xf3ead6, MOSQUE.x, 2.6, MOSQUE.z, 11, 5.2, 10);
  sph(solidParts, 0x2f8f6f, MOSQUE.x, 5.2, MOSQUE.z, 4.2);
  box(solidParts, 0x2f8f6f, MOSQUE.x, 5.6, MOSQUE.z, 11.2, 0.5, 10.2);
  cyl(solidParts, 0xf3ead6, MOSQUE.x + 6, 7.5, MOSQUE.z - 3.5, 1.0, 15);
  sph(solidParts, 0xc9a227, MOSQUE.x + 6, 15.2, MOSQUE.z - 3.5, 1.25);
  box(solidParts, 0xc9a227, MOSQUE.x, 2.4, MOSQUE.z - 5.1, 3.2, 4.8, 0.3);
  box(glowParts, 0xfff0c0, MOSQUE.x, 3.4, MOSQUE.z - 5.0, 2.2, 2.6, 0.12);
  [-3.6, 3.6].forEach((dx) => box(glowParts, 0x9fd8ff, MOSQUE.x + dx, 3.2, MOSQUE.z - 5.05, 1.4, 2.0, 0.12));
  /* v17.35: واجهة الجامع — شبابيك وشريط ولافتة عشان ما تبقاش حيطة فاضية */
  [-4.1, 0, 4.1].forEach((dx) => {
    box(solidParts, 0x6b4a2f, MOSQUE.x + dx, 3.1, MOSQUE.z - 5.14, 1.9, 2.6, 0.12);
    box(glowParts, 0x9fd8ff, MOSQUE.x + dx, 3.1, MOSQUE.z - 5.2, 1.5, 2.2, 0.1);
    box(solidParts, 0xc9a227, MOSQUE.x + dx, 4.5, MOSQUE.z - 5.16, 2.1, 0.14, 0.12);
  });
  box(solidParts, 0xc9a227, MOSQUE.x, 5.05, MOSQUE.z - 5.13, 10.4, 0.2, 0.12);
  lifeSign('الجامع', MOSQUE.x, 5.7, MOSQUE.z - 5.2, Math.PI, 3.4, 0.75);
  /* الوش اللي ورا: نفس شبابيك القبلة ولافتة تانية */
  [-4.1, 0, 4.1].forEach((dx) => {
    box(solidParts, 0x6b4a2f, MOSQUE.x + dx, 3.1, MOSQUE.z + 5.14, 1.9, 2.6, 0.12);
    box(glowParts, 0x9fd8ff, MOSQUE.x + dx, 3.1, MOSQUE.z + 5.2, 1.5, 2.2, 0.1);
    box(solidParts, 0xc9a227, MOSQUE.x + dx, 4.5, MOSQUE.z + 5.16, 2.1, 0.14, 0.12);
  });
  box(solidParts, 0xc9a227, MOSQUE.x, 5.05, MOSQUE.z + 5.13, 10.4, 0.2, 0.12);
  lifeSign('الجامع', MOSQUE.x, 5.7, MOSQUE.z + 5.2, 0, 3.4, 0.75);
  /* الجناب: ٣ شبابيك كل ناحية */
  [-5.4, 0, 5.4].forEach((dz) => {
    box(solidParts, 0x6b4a2f, MOSQUE.x - 5.54, 3.1, MOSQUE.z + dz, 0.12, 2.4, 1.7);
    box(glowParts, 0x9fd8ff, MOSQUE.x - 5.6, 3.1, MOSQUE.z + dz, 0.1, 2.0, 1.3);
    box(solidParts, 0x6b4a2f, MOSQUE.x + 5.54, 3.1, MOSQUE.z + dz, 0.12, 2.4, 1.7);
    box(glowParts, 0x9fd8ff, MOSQUE.x + 5.6, 3.1, MOSQUE.z + dz, 0.1, 2.0, 1.3);
  });
  addCollider(MOSQUE.x, MOSQUE.z, 11, 10);
  addCollider(MOSQUE.x + 6, MOSQUE.z - 3.5, 2, 2);
})();
const mosqueBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 26, 12, 1, true),
  new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
mosqueBeam.position.set(MOSQUE.x, 13, MOSQUE.z);
world.add(mosqueBeam);
const mosqueRing = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.16, 8, 28),
  new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0xc9a227, emissiveIntensity: 1 }));
mosqueRing.rotation.x = -Math.PI / 2;
mosqueRing.position.set(MOSQUE.x, 0.16, MOSQUE.doorZ - 1.6);
world.add(mosqueRing);

/* محطة المركبات */
const STATION = { x: -15, z: 12 };

/* ------------------------------------------------------------------ */
/* خدمات الشارع (ريجستري: زوّد محل جديد بسطر)                          */
/* ------------------------------------------------------------------ */
const SERVICES = [
  { id: 'market', name: 'السوبر ماركت', x: 15, z: -15, wall: 0xf0e6d2, roof: 0x3f8a5a, sign: 0x4fae74,
    items: [{ label: 'عيش وجبنة', cost: 3 }, { label: 'فاكهة طازة', cost: 4 }, { label: 'مية وشيبسي', cost: 5 }] },
  { id: 'pharmacy', name: 'الصيدلية', x: 45, z: -15, wall: 0xeef4f8, roof: 0x3f6f8f, sign: 0x5b9ecb,
    items: [{ label: 'دوا يرجّع طاقتك', cost: 5 }, { label: 'فيتامينات', cost: 6 }, { label: 'كمامة', cost: 2 }] },
  { id: 'cafe', name: 'المقهى', x: 15, z: 45, wall: 0xf3e7d6, roof: 0x8a5a3b, sign: 0xc08a4a,
    items: [{ label: 'شاي بالنعناع', cost: 2 }, { label: 'قهوة', cost: 3 }, { label: 'حلويات', cost: 4 }] },
  { id: 'bakery', name: 'الفرن', x: -45, z: 15, wall: 0xf5ead6, roof: 0xb4553f, sign: 0xd08a3a,
    items: [{ label: 'عيش بلدي', cost: 2 }, { label: 'فطير', cost: 3 }, { label: 'كحك', cost: 4 }] },
  { id: 'clinic', name: 'العيادة', x: -45, z: -15, wall: 0xeef7f4, roof: 0x2f8f6f, sign: 0x54b99a,
    items: [{ label: 'كشف عند الدكتور', cost: 5 }, { label: 'دوا للبرد', cost: 4 }, { label: 'فيتامينات', cost: 6 }] },
  { id: 'hospital', name: 'المستشفى', x: 45, z: 15, wall: 0xf7f2f2, roof: 0xb44a4a, sign: 0xd86f6f,
    items: [{ label: 'اطمن على نفسك', cost: 0 }, { label: 'اسأل على حد', cost: 0 }] },
  { id: 'bank', name: 'البنك', x: -45, z: 45, wall: 0xf2f4f8, roof: 0x3f5f8f, sign: 0x6f8fc0,
    items: [{ label: 'ادفع فاتورة الكهربا والماية', cost: 0 }, { label: 'مهمة الزكاة (شرط اللعبة)', cost: 0 }, { label: 'حوّش ١٠ نقط', cost: 10 }, { label: 'اعرف رصيدك', cost: 0 }] },
  { id: 'post', name: 'البريد', x: 45, z: -45, wall: 0xf5efd9, roof: 0xc9a227, sign: 0xe0bb4a,
    items: [{ label: 'ابعت طرد', cost: 3 }, { label: 'اسأل على جواب', cost: 0 }] },
  { id: 'library', name: 'المكتبة', x: -15, z: -45, wall: 0xefe6d6, roof: 0x7a5a3b, sign: 0xa8825a,
    items: [{ label: 'اقرا كتاب', cost: 0 }, { label: 'استلف كتاب', cost: 2 }] },
  { id: 'cinema', name: 'السينما', x: 15, z: -45, wall: 0x62718c, roof: 0x44505f, sign: 0xd86f6f,
    items: [{ label: 'تذكرة فيلم', cost: 6 }, { label: 'فشار', cost: 2 }] },
  { id: 'hotel', name: 'الفندق', x: -75, z: -15, wall: 0xf7f2e6, roof: 0x8a6a3b, sign: 0xc9a227,
    items: [{ label: 'احجز ليلة', cost: 15 }, { label: 'اسأل على فطار', cost: 0 }] },
  { id: 'fun', name: 'الملاهي', x: 75, z: -15, wall: 0xf7e9f2, roof: 0x9a4f8a, sign: 0xd07ac0,
    items: [{ label: 'اركب اللعبة', cost: 4 }, { label: 'ايس كريم', cost: 2 }] },
  { id: 'gym', name: 'النادي الرياضي', x: -45, z: -75, wall: 0xeef4f8, roof: 0x2f6f8f, sign: 0x4f9ecb,
    items: [{ label: 'اتمرن شوية', cost: 0 }, { label: 'كورة مع الشباب', cost: 2 }] },
  { id: 'myshop', name: 'محل فاضي للإيجار', x: 75, z: 15, wall: 0xf7f0e2, roof: 0xc9a227, sign: 0xe0c05a,
    items: [{ label: 'افتح محل بقالة', cost: 60 }, { label: 'اعرف دخل المحل', cost: 0 }] },
  { id: 'company', name: 'مكتب التوظيف', x: -15, z: 45, wall: 0xeef2f8, roof: 0x3f5f8f, sign: 0x5b8fd0,
    items: [{ label: 'خد شغلانة توصيل', cost: 0 }, { label: 'اسأل عن شغل', cost: 0 }] },
  { id: 'estate', name: 'مكتب العقارات', x: 45, z: 75, wall: 0xf2ead9, roof: 0x6f5a3b, sign: 0xa89a6a,
    items: [{ label: 'اسأل عن شقة', cost: 0 }, { label: 'اسأل عن محل', cost: 0 }] },
];
let savings = 0;
const purchases = {};
function buildService(s) {
  box(solidParts, s.wall, s.x, 3.3, s.z, 12, 6.6, 12);
  box(solidParts, s.roof, s.x, 6.75, s.z, 12.7, 0.45, 12.7);
  box(solidParts, 0x8a6a44, s.x, 1.5, s.z + 6.06, 3.2, 3, 0.3);
  /* نور دافي فوق الباب عشان المدخل ما يبقاش مستطيل أسود */
  box(glowParts, 0xffe2a8, s.x, 2.86, s.z + 6.12, 2.7, 0.2, 0.12);
  box(solidParts, 0xc9a26a, s.x - 1.35, 1.5, s.z + 6.12, 0.22, 3, 0.16);
  box(solidParts, 0xc9a26a, s.x + 1.35, 1.5, s.z + 6.12, 0.22, 3, 0.16);
  /* v17.35: لافتة بالنص على الحيطة فوق الباب بدل الشريط الفاضي */
  lifeSign(s.name, s.x, 4.35, s.z + 6.14, 0, 7.2, 0.85);
  box(solidParts, 0xc9a26a, s.x, 3.86, s.z + 6.13, 7.5, 0.1, 0.12);
  const win = (dx, wy) => {
    box(glowParts, 0xbfe6ff, s.x + dx, wy, s.z + 6.1, 2.0, 1.4, 0.1);
    box(solidParts, 0x6b4a2f, s.x + dx, wy + 0.78, s.z + 6.14, 2.24, 0.14, 0.14);
    box(solidParts, 0x6b4a2f, s.x + dx, wy - 0.78, s.z + 6.14, 2.24, 0.14, 0.18);
    box(solidParts, 0x6b4a2f, s.x + dx - 1.06, wy, s.z + 6.14, 0.14, 1.7, 0.14);
    box(solidParts, 0x6b4a2f, s.x + dx + 1.06, wy, s.z + 6.14, 0.14, 1.7, 0.14);
    box(solidParts, 0x8a5a3b, s.x + dx, wy - 0.86, s.z + 6.22, 2.36, 0.1, 0.36);
  };
  win(-3.9, 2.6); win(3.9, 2.6); win(-3.9, 5.5); win(3.9, 5.5); win(-1.3, 5.5); win(1.3, 5.5);
  /* شبابيك جانبية عشان المباني ما تبقاش واجهة مصمتة */
  box(glowParts, 0xbfe6ff, s.x - 6.1, 2.4, s.z - 1.6, 0.14, 1.5, 2.2);
  box(glowParts, 0xbfe6ff, s.x - 6.1, 2.4, s.z + 2.6, 0.14, 1.5, 2.2);
  box(glowParts, 0xbfe6ff, s.x + 6.1, 2.4, s.z - 1.6, 0.14, 1.5, 2.2);
  box(glowParts, 0xbfe6ff, s.x + 6.1, 2.4, s.z + 2.6, 0.14, 1.5, 2.2);
  addCollider(s.x, s.z, 12, 12);
  s.door = { x: s.x, z: s.z + 6.2 };
  s.act = () => openService(s);
}
SERVICES.forEach(buildService);

/* لوحة الخدمات (محل / محطة بنزين) */
function openPanel(title, rows) {
  el.shopTitle.textContent = title;
  el.shopPoints.textContent = countPhrase(points, P_POINT);
  el.shopList.innerHTML = '';
  rows.forEach((r) => {
    const b = document.createElement('button');
    b.className = 'svcRow';
    const t = document.createElement('span');
    t.textContent = r.label;
    b.appendChild(t);
    if (r.cost) {
      const c = document.createElement('span');
      c.className = 'svcCost';
      c.textContent = ar(r.cost) + ' ' + (r.unit || 'نقط');
      b.appendChild(c);
    }
    b.addEventListener('click', () => { initAudio(); r.fn(); });
    el.shopList.appendChild(b);
  });
  el.shopPanel.classList.remove('hidden');
  document.body.classList.add('panelOn');
  window.__shopOpenedAt = performance.now();
  beep(700, 0.08, 'sine', 0.08);
}
function closePanel() { el.shopPanel.classList.add('hidden'); document.body.classList.remove('panelOn'); }
if (el.shopClose) el.shopClose.addEventListener('click', () => { initAudio(); closePanel(); });

function svcDo(s, it) {
  /* الصيدلية بتتدفع بالفلوس (جنيه) مش بالنقاط — عشان الطفل يتعلم إن الدوا بيتشرى */
  if (s.id === 'pharmacy') {
    const c = it.cost || 0;
    if (c && wallet < c) { toast('محتاج ' + ar(c) + ' جنيه للدوا — معاك ' + ar(Math.max(0, wallet)), 2400); beep(300, 0.14, 'sine', 0.06); return; }
    if (c) { wallet -= c; saveMoney(); updateMoneyHud(); }
    energy = 100;
    hunger = Math.min(100, hunger + 10);
    updateHud();
    updateGoalHint();
    toast('خدت الدوا — طاقتك رجعت تاني' + (c ? ' · ' + ar(c) + ' جنيه' : ''), 2400);
    beep(880, 0.1, 'sine', 0.09);
    return;
  }
  if (it.cost && points < it.cost) {
    toast('نقاطك مش كفاية — اجمع نجوم وارجع', 2200);
    beep(300, 0.14, 'sine', 0.06);
    return;
  }
  if (it.cost) points -= it.cost;
  purchases[s.id] = (purchases[s.id] || 0) + 1;
  const say = (msg, extra) => {
    updateHud();
    if (el.shopPoints) el.shopPoints.textContent = countPhrase(points, P_POINT);
    toast(msg, 2200);
    beep(880, 0.1, 'sine', 0.09);
    if (extra) beep(1170, 0.12, 'sine', 0.08, 0.1);
  };
  if (s.id === 'bank' && it.label.indexOf('ادفع') === 0) { payBills(); return; }
  if (s.id === 'bank' && it.label.indexOf('الزكاة') > -1) { payZakat(); return; }
  if (s.id === 'bank') {
    if (it.label.indexOf('حوّش') === 0) {
      savings += 10;
      score(5, 'الأمانة', 'اتحوّش ١٠ نقط في البنك — الأمانة ٥ نقاط · رصيدك ' + ar(savings));
      if (el.shopPoints) el.shopPoints.textContent = countPhrase(points, P_POINT);
      return;
    }
    if (it.label.indexOf('اسحب') === 0) {
      if (savings >= 10) { savings -= 10; points += 10; say('سحبت ١٠ نقط — رصيدك ' + ar(savings)); }
      else say('رصيدك في البنك أقل من ١٠ نقط');
      return;
    }
    say('رصيدك في البنك ' + ar(savings) + ' نقطة');
    return;
  }
  if (s.id === 'hotel' && it.label.indexOf('احجز') === 0) {
    fade(() => { clockMin = (clockMin + 480) % 1440; updateHudClock(); updateDayNight(); });
    say('حجزت ليلة في الفندق — نمت ٨ ساعات', true);
    return;
  }
  if (s.id === 'cinema' && it.label.indexOf('تذكرة') === 0) {
    fade(() => { clockMin = (clockMin + 90) % 1440; updateHudClock(); updateDayNight(); });
    say('اتفرجت على فيلم — وقت حلو', true);
    return;
  }
  if (s.id === 'post' && it.label.indexOf('ابعت') === 0) {
    missionEvent('deliver');
    say('بعتّ الطرد — وصل بالسلامة', true);
    return;
  }
  if (s.id === 'gym' || s.id === 'library') { points += 1; say(it.label + ' — نقطة زيادة', true); return; }
  if (s.id === 'cafe' || s.id === 'bakery' || s.id === 'market') {
    eatFood(30, it.label);
    updateHud();
    if (el.shopPoints) el.shopPoints.textContent = countPhrase(points, P_POINT);
    return;
  }
  if (s.id === 'hospital') { say(it.label.indexOf('اطمن') === 0 ? 'الحمد لله، كل حاجة تمام' : 'الدكتور بيطمن على الناس'); return; }
  if (s.id === 'fun') { say('اتونست في الملاهي', true); return; }
  if (s.id === 'myshop') {
    if (it.label.indexOf('افتح') === 0) { openMyShop(); return; }
    if (!myshop.owned) { say('المحل لسه فاضي — افتحه بـ' + ar(myshop.price) + ' نقطة'); return; }
    say('محلك شغال — كسبت منه ' + ar(myshop.earned) + ' نقطة لحد دلوقتي');
    return;
  }
  if (s.id === 'company') {
    if (it.label.indexOf('خد') === 0) { startJob(); return; }
    say('في شغل توصيل وسواقة — خد الشغلانة وابدأ');
    return;
  }
  if (s.id === 'estate') { say('الشقة غرفتين ومطبخ — كلم صاحب المكتب'); return; }
  say('اشتريت ' + it.label + ' — بالهنا', true);
}
const QUEUE_SERVICES = { clinic: 1, hospital: 1, bank: 1, post: 1 };
let lastQueueAt = -999;
function queueAct(good) {
  if (Math.abs(clockMin - lastQueueAt) < 25) { toast('الدور عدّى خلاص — استنى اللي بعده', 1800); return; }
  lastQueueAt = clockMin;
  if (good) score(5, 'احترام النظام', 'استنيت دورك زي الناس — احترام النظام خمسة');
  else score(-5, 'احترام النظام', 'خدت دور حد — خصم خمسة من احترام النظام');
}
function openService(s) {
  const rows = s.items.map((it) => ({
    label: it.label,
    cost: it.cost,
    unit: s.id === 'pharmacy' ? 'جنيه' : '',
    fn: () => svcDo(s, it),
  }));
  if (QUEUE_SERVICES[s.id]) {
    rows.unshift({ label: 'خد دور حد', cost: 0, fn: () => queueAct(false) });
    rows.unshift({ label: 'استنى دورك في الطابور', cost: 0, fn: () => queueAct(true) });
  }
  openPanel(s.name, rows);
}

/* ---------- محل بتملكه ---------- */
const myshop = { owned: false, earned: 0, lastHour: -1, price: 60 };
function updateMyShop() {
  if (!myshop.owned) return;
  const hour = Math.floor(clockMin / 60);
  if (hour === myshop.lastHour) return;
  myshop.lastHour = hour;
  points += 2;
  myshop.earned += 2;
  updateHud();
}
function openMyShop() {
  if (myshop.owned) return;
  if (points < myshop.price) { toast('محتاج ' + ar(myshop.price) + ' نقطة عشان تفتح المحل', 2200); return; }
  points -= myshop.price;
  myshop.owned = true;
  myshop.lastHour = Math.floor(clockMin / 60);
  updateHud();
  toast('مبروك! المحل بقى بتاعك — بيكسبك نقطتين كل ساعة', 2800);
  beep(880, 0.12, 'sine', 0.1);
  beep(1170, 0.16, 'sine', 0.09, 0.12);
}

/* ---------- شغل التوصيل (زي أوبر) ---------- */
const JOB_SPOTS = [
  { x: 15, z: -8.8 }, { x: 45, z: -8.8 }, { x: -45, z: -8.8 }, { x: 15, z: 51.2 },
  { x: -45, z: 21.2 }, { x: -15, z: -38.8 }, { x: 45, z: 68.8 }, { x: -15, z: 51.2 },
];
const job = { active: false, target: null, done: 0, need: 3, marker: null };
function jobMarkerMesh() {
  if (job.marker) return job.marker;
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.16, 8, 26),
    new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0xc9a227, emissiveIntensity: 1.2 }));
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 14, 10, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xf2d472, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  beam.position.y = 7;
  g.add(beam);
  world.add(g);
  job.marker = g;
  return g;
}
function nextJobTarget() {
  const cur = job.target;
  let pick = JOB_SPOTS[Math.floor(Math.random() * JOB_SPOTS.length)];
  let guard = 0;
  while (cur && pick.x === cur.x && pick.z === cur.z && guard++ < 8) {
    pick = JOB_SPOTS[Math.floor(Math.random() * JOB_SPOTS.length)];
  }
  job.target = { x: pick.x, z: pick.z };
  const m = jobMarkerMesh();
  m.position.set(pick.x, 0.12, pick.z);
  m.visible = true;
}
function startJob() {
  if (job.active) { toast('انت شغال أصلاً — ' + ar(job.need - job.done) + ' مشاوير فاضلة', 2200); return; }
  job.active = true;
  job.done = 0;
  job.need = 3;
  nextJobTarget();
  closePanel();
  toast('خدت شغلانة توصيل — ' + ar(job.need) + ' مشاوير. العلامة الذهبية على الخريطة', 3000);
  beep(760, 0.1, 'triangle', 0.09);
}
function finishJob() {
  job.active = false;
  job.target = null;
  if (job.marker) job.marker.visible = false;
  points += 15;
  wallet += 25;
  updateMoneyHud();
  saveMoney();
  updateHud();
  toast('خلصت الشغلانة — ' + ar(15) + ' نقطة و' + ar(25) + ' جنيه', 3400);
  beep(880, 0.12, 'sine', 0.1);
  beep(1170, 0.14, 'sine', 0.09, 0.12);
}
function updateJob() {
  if (!job.active || !job.target) return;
  const px = mode === 'walk' ? walkState.pos.x : carState.pos.x;
  const pz = mode === 'walk' ? walkState.pos.z : carState.pos.z;
  if (Math.hypot(px - job.target.x, pz - job.target.z) < 6) {
    job.done++;
    missionEvent('deliver');
    addMoney(5);
    score(10, 'الأمانة', 'وصّلت الطرد في وقته — الأمانة ' + ar(10) + ' نقاط و' + ar(5) + ' جنيه');
    beep(900, 0.1, 'sine', 0.09);
    if (job.done >= job.need) finishJob();
    else { toastLater('توصيلة ' + ar(job.done) + ' من ' + ar(job.need) + ' — عشرة نقط زيادة', 2900, 2200); nextJobTarget(); }
  }
}

/* بنزين حقيقي */
let fuel = 100, fuelWarned = false;
function updateFuelHud() {
  if (!el.fuelVal) return;
  el.fuelVal.textContent = ar(Math.round(fuel)) + '٪';
}
function refuel() {
  if (fuel >= 99.5) { toast('التانك مليان أصلاً', 1800); return; }
  const cost = 20;
  if (points >= cost) points -= cost;
  fuel = 100;
  fuelWarned = false;
  updateHud();
  updateFuelHud();
  toast(points >= cost ? 'فوّلت بنزين — ' + ar(cost) + ' نقط' : 'فوّلت بنزين — الحساب علينا المرة دي', 2200);
  beep(520, 0.12, 'triangle', 0.09);
  beep(760, 0.16, 'triangle', 0.08, 0.12);
}
function openStation() {
  openPanel('محطة البنزين', [
    { label: 'فوّل بنزين', cost: 20, fn: refuel },
    { label: 'بدّل المركبة', fn: () => { swapVehicle(); closePanel(); } },
  ]);
}
(function buildStation() {
  box(solidParts, 0x9aa0a6, STATION.x, 0.09, STATION.z, 16, 0.06, 12);
  box(solidParts, 0x8d939a, STATION.x, 0.14, STATION.z - 5.6, 16, 0.1, 0.5);
  box(solidParts, 0x2f6bd8, STATION.x - 6.6, 2.4, STATION.z - 4.6, 0.35, 4.8, 0.35);
  box(solidParts, 0x2f6bd8, STATION.x + 6.6, 2.4, STATION.z - 4.6, 0.35, 4.8, 0.35);
  box(solidParts, 0xf2d472, STATION.x, 5, STATION.z - 4.6, 13.6, 1.6, 0.4);
  box(glowParts, 0x0a1a33, STATION.x, 5, STATION.z - 4.35, 12.4, 1.1, 0.1);
  /* v17.72: لافتة المحطة كانت لوح دهبي ١٣٫٦×١٫٦ من غير أي كتابة، واللوح الغامق
     اللي وراها مش باين من ناحية الشارع — فمن ناحية البيت كانت بتبان مستطيل
     زيتوني/رملي مسطّح بعرض الشارع كله (ده اللي الناشر شافه). بقت مكتوب عليها
     «محطة البنزين» من الناحيتين. */
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 96;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const paint = () => {
    const q = cv.getContext('2d');
    q.fillStyle = '#f2d472'; q.fillRect(0, 0, 1024, 96);
    q.fillStyle = '#0a1a33'; q.fillRect(0, 0, 1024, 7); q.fillRect(0, 89, 1024, 7);
    q.fillStyle = '#0a1a33'; q.textAlign = 'center'; q.textBaseline = 'middle';
    q.font = 'bold 50px CairoLocal, Cairo, sans-serif';
    q.fillText('محطة البنزين', 512, 50);
    tex.needsUpdate = true;
  };
  paint();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(paint);
  const sMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true });
  const sFront = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 1.1), sMat);
  sFront.position.set(STATION.x, 5, STATION.z - 4.83); sFront.rotation.y = Math.PI; world.add(sFront);
  const sBack = new THREE.Mesh(new THREE.PlaneGeometry(12.4, 1.1), sMat);
  sBack.position.set(STATION.x, 5, STATION.z - 4.29); world.add(sBack);
})();
const homeRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.14, 8, 26),
  new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0xc9a227, emissiveIntensity: 0.9 }));
homeRing.rotation.x = -Math.PI / 2;
homeRing.position.set(HOME.x, 0.16, HOME.z + 4.6);
world.add(homeRing);
const homeArrow = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.7, 4), mat(0xf2d472, { emissive: 0x6b5310, emissiveIntensity: 0.5 }));
homeArrow.position.set(HOME.x, 8.6, HOME.doorZ + 0.2);
homeArrow.rotation.x = Math.PI;
homeArrow.visible = false;   /* v17.7.2: المعيّن الأصفر اتشال — مكانه لافتة «بيتك» مكتوبة */
world.add(homeArrow);
try {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 160;
  const q = cv.getContext('2d');
  q.fillStyle = 'rgba(18,33,46,.92)'; q.fillRect(0, 0, 512, 160);
  q.strokeStyle = '#ffd75e'; q.lineWidth = 8; q.strokeRect(6, 6, 500, 148);
  q.fillStyle = '#ffd75e'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.font = 'bold 84px "Noto Naskh Arabic", system-ui, sans-serif';
  q.fillText('بيتك', 256, 84);
  const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
  const lbl = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false }));
  lbl.scale.set(5.6, 1.75, 1);
  lbl.position.set(HOME.x, 8.8, HOME.doorZ + 0.2);
  world.add(lbl); window.__homeLabel = lbl;
} catch (e) {}

/* ---------- v16.9.8: أصص زرع على الرصيف (تفاصيل من غير عوائق) ---------- */
(function streetPlanters() {
  const seen = new Set();
  const potY = 0.26;
  ROADS.forEach((v) => {
    for (let k = -CITY + 13; k <= CITY - 13; k += 26) {
      [[v + 6.35, k], [v - 6.35, k], [k, v + 6.35], [k, v - 6.35]].forEach(([x, z]) => {
        const key = Math.round(x / 2) + ':' + Math.round(z / 2);
        if (seen.has(key)) return;
        if (treeSpots.some(([tx, tz]) => Math.abs(tx - x) < 3.4 && Math.abs(tz - z) < 3.4)) return;
        if (Math.abs(x - HOME.x) < 9 && Math.abs(z - HOME.z) < 12) return;
        if (Math.abs(x - MOSQUE.x) < 9 && Math.abs(z - MOSQUE.z) < 11) return;
        seen.add(key);
        cyl(solidParts, 0xb0764f, x, potY + 0.24, z, 0.27, 0.48);
        cyl(solidParts, 0xc98d61, x, potY + 0.5, z, 0.3, 0.07);
        sph(solidParts, 0x4f9d4a, x, potY + 0.74, z, 0.32);
        sph(solidParts, 0x6fbf5f, x + 0.11, potY + 0.88, z - 0.08, 0.18);
      });
    }
  });
})();

const solidMesh = new THREE.Mesh(mergeParts(solidParts), solidMat);
solidMesh.castShadow = true; solidMesh.receiveShadow = true;
world.add(solidMesh);
const glowMesh = new THREE.Mesh(mergeParts(glowParts), glowMat);
world.add(glowMesh);

/* ---------- توليد المدينة بالـchunks (مدينة لا نهائية) ---------- */
const CHUNK = 90;
const chunkMap = new Map();
const CHUNK_LOAD = 2;
const CHUNK_KEEP = 3;
const SIGN_NAMES = ['شارع الجامع', 'شارع النيل', 'شارع السوق', 'شارع المدارس', 'شارع المستشفى', 'شارع الحدائق', 'شارع الأزهر', 'شارع السلام', 'شارع النصر', 'شارع البحر'];

function rngFor(i, j) {
  let a = (i * 374761393 + j * 668265263) >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function bldg(solid, glow, cols, x, z, rot, w, d, floors, color) {
  const h = floors * 3.1 + 0.7;
  const cos = Math.cos(rot), sin = Math.sin(rot);
  box(solid, color, x, h / 2, z, w, h, d, rot);
  box(solid, 0xe3e6e0, x, h + 0.2, z, w + 0.5, 0.4, d + 0.5, rot);
  box(solid, 0x5c4632, x + sin * (d / 2 + 0.06), 1.5, z + cos * (d / 2 + 0.06), 1.9, 3, 0.2, rot);
  for (let f = 1; f < floors; f++) {
    const y = 1.9 + f * 3.1;
    box(glow, 0x9fc6e0, x + sin * (d / 2 + 0.05), y, z + cos * (d / 2 + 0.05), w * 0.8, 1.2, 0.12, rot);
    box(glow, 0x9fc6e0, x + cos * (w / 2 + 0.05), y, z - sin * (w / 2 + 0.05), 0.12, 1.2, d * 0.62, rot);
  }
  const swap = Math.abs(sin) > 0.5;
  cols.push({ minX: x - (swap ? d : w) / 2, maxX: x + (swap ? d : w) / 2, minZ: z - (swap ? w : d) / 2, maxZ: z + (swap ? w : d) / 2 });
}

function seaChunk(ci, cj, key, rand) {
  const ox = ci * CHUNK, oz = cj * CHUNK;
  const g = new THREE.Group();
  const shore = ci === 2;                    /* أول شريحة بحر = الكورنيش والشاطئ */
  const WATER_X = 152;
  const wEnd = ox + CHUNK / 2 + 6;
  const wStart = shore ? WATER_X : ox - CHUNK / 2;
  const water = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(10, wEnd - wStart), CHUNK + 8),
    new THREE.MeshStandardMaterial({ color: 0x2f86c4, roughness: 0.16, metalness: 0.36, transparent: true, opacity: 0.94 }));
  water.rotation.x = -Math.PI / 2;
  water.position.set((wStart + wEnd) / 2, 0.1, oz);
  water.userData.baseY = 0.1;
  g.add(water);
  waterMeshes.push(water);

  const solid = [];
  /* الطريق السريع بيخلص عند الكورنيش (ميدان صغير) */
  if (shore) {
    box(solid, 0x44494f, 133, 0.06, 0, 6, 0.08, 16);
    box(solid, 0x4b5158, 137.5, 0.06, 0, 9, 0.08, 22);
    box(solid, 0xc9d0c4, 137.5, 0.2, 10.6, 9, 0.34, 0.5);
    box(solid, 0xc9d0c4, 137.5, 0.2, -10.6, 9, 0.34, 0.5);
  }

  if (shore) {
    box(solid, 0xe9d9ac, 148.6, 0.07, oz, 8.4, 0.14, CHUNK + 8);
    box(solid, 0xdfcf9e, 146.2, 0.1, oz, 2.4, 0.06, CHUNK + 8);
    box(solid, 0xdff2fa, WATER_X - 1.4, 0.09, oz, 2.8, 0.05, CHUNK + 8);
    box(solid, 0xcfd0c9, 139.4, 0.16, oz, 10.6, 0.32, CHUNK + 8);
    box(solid, 0xa9b0a6, 134.2, 0.16, oz, 0.6, 0.36, CHUNK + 8);
    box(solid, 0xb9bfae, 144.2, 0.2, oz, 1.4, 0.4, CHUNK + 8);
    for (let k = -CHUNK / 2; k <= CHUNK / 2; k += 3) {
      cyl(solid, 0xf3efe4, 144.7, 0.78, oz + k, 0.085, 1.56);
    }
    box(solid, 0xf7f4ea, 144.7, 1.46, oz, 0.16, 0.16, CHUNK + 8);
    box(solid, 0xf7f4ea, 144.7, 1.0, oz, 0.11, 0.11, CHUNK + 8);
    for (let k = -CHUNK / 2 + 12; k <= CHUNK / 2 - 12; k += 30) {
      if (Math.abs(k) < 18) continue;
      const px = 135.3, pz = oz + k;
      cyl(solid, 0x9c7a4a, px, 2.4, pz, 0.26, 4.8);
      for (let q = 0; q < 6; q++) {
        const a = (q / 6) * Math.PI * 2;
        const leaf = new THREE.ConeGeometry(0.62, 3.5, 4);
        leaf.rotateZ(Math.PI / 2.5); leaf.rotateY(a);
        push(solid, leaf, 0x3f8a3d, px + Math.cos(a) * 1.2, 4.95, pz + Math.sin(a) * 1.2, 0);
      }
      box(solid, 0xb98a5a, 142.2, 0.56, pz + 5, 1.4, 0.16, 3.2);
      box(solid, 0x9a7048, 142.2, 0.3, pz + 5, 0.3, 0.5, 0.3);
      cyl(solid, 0x3b4148, 143.2, 2.2, pz - 5, 0.09, 4.4);
      sph(solid, 0xffe9a8, 143.2, 4.55, pz - 5, 0.26);
    }
    box(solid, 0xf2f5f8, 151.4, 0.55, oz + 26, 4.4, 1.0, 1.7, 0.3);
    box(solid, 0xe2e8ee, 151.4, 1.05, oz + 26, 3.4, 0.5, 1.2, 0.3);
  } else if (rand() < 0.5) {
    const bx = ox + (rand() - 0.5) * 40, bz = oz + (rand() - 0.5) * 60;
    box(solid, 0xf2f5f8, bx, 0.6, bz, 4.6, 1.1, 1.9, rand() * 3);
    box(solid, 0xfdfaf2, bx, 2.4, bz, 0.12, 3.6, 2.4, rand() * 3);
  }
  const sm = new THREE.Mesh(mergeParts(solid), solidMat);
  sm.receiveShadow = true;
  g.add(sm);

  if (shore) {
    g.add(bigSign('كورنيش البحر', 139.4, oz + 30, 0));
    g.add(bigSign('الشاطئ', 150, oz - 26, 0));
  }
  world.add(g);
  const cols = [{ minX: ox - 45.6, maxX: ox + 60, minZ: oz - 60, maxZ: oz + 60, chunk: key, water: true }];
  if (shore) cols.push({ minX: 144.4, maxX: 400, minZ: oz - 60, maxZ: oz + 60, chunk: key });
  cols.forEach((c) => colliders.push(c));
  chunkMap.set(key, { group: g, cols, stars: [], cx: ox, cz: oz });
}

function desertChunk(ci, cj, key, rand) {
  const ox = ci * CHUNK, oz = cj * CHUNK;
  const edge = ci === -2;
  const solid = [];
  box(solid, 0xe0c893, ox, 0.06, oz, CHUNK + 6, 0.08, CHUNK + 6);
  box(solid, 0x44494f, ox, 0.06, 0, CHUNK + 6, 0.08, 16);
  for (let k = -CHUNK / 2; k <= CHUNK / 2; k += 7) box(solid, 0xf1ede0, ox + k, 0.11, 0, 2.6, 0.02, 0.34);
  box(solid, 0xc9d0c4, ox, 0.2, 9.2, CHUNK + 6, 0.34, 0.5);
  box(solid, 0xc9d0c4, ox, 0.2, -9.2, CHUNK + 6, 0.34, 0.5);
  for (let i = 0; i < 4; i++) {
    const dx = ox - 40 + rand() * 80, dz = oz - 40 + rand() * 80;
    if (Math.abs(dz) < 12) continue;
    push(solid, new THREE.SphereGeometry(1, 10, 6), 0xe6cf9c, dx, 0.15, dz, 0);
    solid[solid.length - 1].geo.scale(10 + rand() * 8, 2.4 + rand() * 1.8, 9 + rand() * 6);
  }
  if (edge) {
    push(solid, new THREE.ConeGeometry(26, 30, 7), 0xbba074, ox - 14, 15, oz + 34, 0);
    push(solid, new THREE.ConeGeometry(16, 19, 6), 0xa88d63, ox + 16, 9.5, oz + 52, 0.6);
    push(solid, new THREE.ConeGeometry(11, 13, 6), 0xc7ab7c, ox - 40, 6.5, oz + 14, 0.3);
    for (let i = 0; i < 10; i++) {
      const rx = ox - 50 + rand() * 90, rz = oz - 55 + rand() * 50;
      push(solid, new THREE.SphereGeometry(1, 8, 6), 0x9b9284, rx, 0.35, rz, 0);
      solid[solid.length - 1].geo.scale(1.6 + rand() * 1.4, 1.1 + rand(), 1.4 + rand());
    }
    /* ---------- نقطة الوصول: واحة صغيرة (نخيل + خيمة + جمل كرتوني) ---------- */
    const ax = ox + 32, az = oz + 18;
    const palmAt = (px, pz, hh) => {
      cyl(solid, 0x9c7a4a, px, hh / 2, pz, 0.26, hh);
      for (let q = 0; q < 6; q++) {
        const a = (q / 6) * Math.PI * 2;
        const leaf = new THREE.ConeGeometry(0.64, 3.7, 4);
        leaf.rotateZ(Math.PI / 2.4); leaf.rotateY(a);
        push(solid, leaf, 0x3f8a3d, px + Math.cos(a) * 1.2, hh + 0.05, pz + Math.sin(a) * 1.2, 0);
      }
      sph(solid, 0xb98a3f, px + 0.25, hh - 0.4, pz, 0.33);
    };
    palmAt(ax - 5, az + 7, 6.4);
    palmAt(ax + 2.6, az + 10.5, 5.6);
    palmAt(ax - 1.6, az + 15, 7.1);
    palmAt(ax - 9.5, az + 11, 5.2);
    /* خيمة بدوية */
    box(solid, 0xf0e2c8, ax + 7.5, 1.2, az + 13.5, 4.8, 2.4, 4.4);
    push(solid, new THREE.ConeGeometry(3.7, 1.9, 4), 0xc96f4a, ax + 7.5, 3.3, az + 13.5, Math.PI / 4);
    box(solid, 0x8a5a34, ax + 7.5, 0.6, az + 15.8, 1.2, 1.2, 0.12);
    /* جمل كرتوني بسيط */
    const cx0 = ax - 10.5, cz0 = az + 19;
    box(solid, 0xd9b06a, cx0, 1.78, cz0, 2.3, 1.05, 0.95);
    sph(solid, 0xd9b06a, cx0 - 0.1, 2.5, cz0, 0.6);
    box(solid, 0xd9b06a, cx0 + 1.3, 2.28, cz0, 0.55, 1.5, 0.5);
    box(solid, 0xcaa15f, cx0 + 1.42, 3.12, cz0, 0.98, 0.5, 0.46);
    box(solid, 0xb08a4e, cx0 - 1.35, 2.1, cz0, 0.35, 0.7, 0.35);
    [[-0.78, 0.34], [-0.78, -0.34], [0.78, 0.34], [0.78, -0.34]].forEach(([lx, lz]) => {
      cyl(solid, 0xcaa15f, cx0 + lx, 0.62, cz0 + lz, 0.16, 1.24);
    });
    /* تل صخري صغير أقرب للوصول */
    push(solid, new THREE.ConeGeometry(9, 7, 6), 0xc2a479, ax - 20, 3.5, az + 24, 0.4);
    push(solid, new THREE.ConeGeometry(6, 4.4, 6), 0xb09367, ax - 13, 2.2, az + 27, 0.9);
  }
  for (let k = 0; k < 3; k++) {
    const px = ox - 34 + rand() * 68, pz = oz - 34 + rand() * 68;
    if (Math.abs(pz) < 12) continue;
    cyl(solid, 0x9c7a4a, px, 2.4, pz, 0.24, 4.8);
    for (let q = 0; q < 5; q++) {
      const a = (q / 5) * Math.PI * 2;
      const leaf = new THREE.ConeGeometry(0.58, 3.3, 4);
      leaf.rotateZ(Math.PI / 2.4); leaf.rotateY(a);
      push(solid, leaf, 0x3f8a3d, px + Math.cos(a) * 1.15, 4.85, pz + Math.sin(a) * 1.15, 0);
    }
  }
  const g = new THREE.Group();
  const sm = new THREE.Mesh(mergeParts(solid), solidMat);
  sm.receiveShadow = true;
  g.add(sm);
  if (edge) g.add(bigSign('الصحرا', ox + 26, oz + 22, Math.PI));
  world.add(g);
  chunkMap.set(key, { group: g, cols: [], stars: [], cx: ox, cz: oz });
}
function buildChunk(ci, cj) {
  const key = ci + ',' + cj;
  const slabFrom = slabs.length;

  if (chunkMap.has(key)) return;
  const rand = rngFor(ci, cj);
  if (ci >= 2) { seaChunk(ci, cj, key, rand); return; }
  if (ci <= -2) { desertChunk(ci, cj, key, rand); return; }
  const solid = [], glow = [], cols = [];
  const ox = ci * CHUNK, oz = cj * CHUNK;

  [-30, 0, 30].forEach((dx) => {
    const x = ox + dx;
    box(solid, 0x4b5158, x, 0.06, oz, 10, 0.08, CHUNK + 12);
    [-1, 1].forEach((s) => box(solid, 0xb9bfae, x + s * 6.2, 0.13, oz, 2.4, 0.26, CHUNK + 12));
    for (let k = -CHUNK / 2 + 6; k <= CHUNK / 2 - 6; k += 9) box(solid, 0xf1ede0, x, 0.11, oz + k, 0.3, 0.02, 2.4);
  });
  [-30, 0, 30].forEach((dz) => {
    const z = oz + dz;
    box(solid, 0x4b5158, ox, 0.06, z, CHUNK + 12, 0.08, 10);
    [-1, 1].forEach((s) => box(solid, 0xb9bfae, ox, 0.13, z + s * 6.2, CHUNK + 12, 0.26, 2.4));
    for (let k = -CHUNK / 2 + 6; k <= CHUNK / 2 - 6; k += 9) box(solid, 0xf1ede0, ox + k, 0.11, z, 2.4, 0.02, 0.3);
  });

  [-15, 15].forEach((dx) => [-15, 15].forEach((dz) => {
    const bx = ox + dx, bz = oz + dz;
    const n = rand() < 0.4 ? 1 : 2;
    for (let k = 0; k < n; k++) {
      const w = 9 + rand() * 7, d = 9 + rand() * 7;
      const floors = 2 + Math.floor(rand() * 6);
      const px = bx + (n === 2 ? (k ? 3.6 : -3.6) : 0) + (rand() - 0.5) * 2;
      const pz = bz + (n === 2 ? (k ? 3.2 : -3.2) : 0) + (rand() - 0.5) * 2;
      bldg(solid, glow, cols, px, pz, rand() < 0.5 ? 0 : Math.PI / 2, w, d, floors, WALLS[Math.floor(rand() * WALLS.length)]);
    }
    /* شجرة أو عمود نور */
    if (rand() < 0.6) {
      const tx = bx + (rand() - 0.5) * 16, tz = bz + (rand() - 0.5) * 16;
      const s = 0.85 + rand() * 0.35;
      cyl(solid, 0x8a5a3b, tx, 0.85 * s, tz, 0.28 * s, 1.7 * s);
      for (let q = 0; q < 3; q++) cone(solid, q % 2 ? 0x3f8a3d : 0x4f9d4a, tx, (1.6 + q * 0.85) * s, tz, (1.55 - q * 0.36) * s, 1.7 * s, q * 0.5);
      cols.push({ minX: tx - 0.5, maxX: tx + 0.5, minZ: tz - 0.5, maxZ: tz + 0.5 });
    }
    if (rand() < 0.5) {
      const lx = bx + (rand() - 0.5) * 18, lz = bz + (rand() - 0.5) * 18;
      cyl(solid, 0x3b4148, lx, 2.1, lz, 0.1, 4.2);
      sph(glow, 0xffe08a, lx, 4.25, lz, 0.28);
    }
  }));

  const g = new THREE.Group();
  const sm = new THREE.Mesh(mergeParts(solid), solidMat);
  sm.castShadow = true; sm.receiveShadow = true;
  g.add(sm);
  if (glow.length) g.add(new THREE.Mesh(mergeParts(glow), glowMat));
  world.add(g);

  /* نجمة أو اتنين في الشارع */
  const chunkStars = [];
  const nStars = 2;
  for (let k = 0; k < nStars; k++) {
    const onX = rand() < 0.5;
    const sx = onX ? ox + [-30, 0, 30][Math.floor(rand() * 3)] : ox + (rand() - 0.5) * 70;
    const sz = onX ? oz + (rand() - 0.5) * 70 : oz + [-30, 0, 30][Math.floor(rand() * 3)];
    const skey = key + '#' + k;
    if (collectedStars.has(skey)) continue;
    const m = new THREE.Mesh(starGeo, starMat);
    m.position.set(sx, 1.15, sz);
    m.userData.spin = 1.3 + rand() * 0.8;
    m.userData.base = 1.15;
    m.userData.taken = false;
    m.userData.key = skey;
    world.add(m);
    stars.push(m);
    chunkStars.push(m);
  }

  for (let i = slabFrom; i < slabs.length; i++) slabs[i].chunk = key;
  chunkMap.set(key, { group: g, cols, stars: chunkStars, cx: ox, cz: oz });
  cols.forEach((c) => { c.chunk = key; colliders.push(c); });
}

function unloadChunk(key) {
  const ch = chunkMap.get(key);
  if (!ch) return;
  world.remove(ch.group);
  ch.group.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); });
  colliders = colliders.filter((c) => c.chunk !== key);
  slabs = slabs.filter((sl) => sl.chunk !== key);
  ch.stars.forEach((s) => { world.remove(s); const i = stars.indexOf(s); if (i >= 0) stars.splice(i, 1); });
  chunkMap.delete(key);
}

let lastChunkKey = '';
function updateChunks(px, pz) {
  /* جوه محافظة مسافرة: مفيش بناء مدينة حوالينا */
  if (RAIL.cur) return;
  const ci = Math.round(px / CHUNK), cj = Math.round(pz / CHUNK);
  const key = ci + ',' + cj;
  if (key === lastChunkKey) return;
  lastChunkKey = key;
  for (let i = ci - CHUNK_LOAD; i <= ci + CHUNK_LOAD; i++) {
    for (let j = cj - CHUNK_LOAD; j <= cj + CHUNK_LOAD; j++) {
      if (Math.abs(i) <= 1 && Math.abs(j) <= 1) continue;   /* المدينة الأصلية */
      buildChunk(i, j);
    }
  }
  [...chunkMap.keys()].forEach((k) => {
    const [i, j] = k.split(',').map(Number);
    if (Math.abs(i - ci) > CHUNK_KEEP || Math.abs(j - cj) > CHUNK_KEEP) unloadChunk(k);
  });
}
/* ---------- v17.0: عربيات الطريق السريع (بتقف لو حد قدامها) ---------- */
const HW_CARS = [];
(function buildHighwayCars() {
  const cols = [0xd8534f, 0x4f7fd8, 0xf0c14b, 0x63b06a, 0x9a6ad8];
  for (let i = 0; i < 5; i++) {
    const parts = [];
    box(parts, cols[i], 0, 0.62, 0, 4.6, 1.0, 2.0);
    box(parts, 0x2b3038, 0, 1.3, 0, 2.4, 0.78, 1.8);
    box(parts, 0xffeecb, 2.32, 0.74, 0.58, 0.14, 0.3, 0.36);
    box(parts, 0xffeecb, 2.32, 0.74, -0.58, 0.14, 0.3, 0.36);
    box(parts, 0xff5a4a, -2.32, 0.74, 0.58, 0.14, 0.26, 0.34);
    box(parts, 0xff5a4a, -2.32, 0.74, -0.58, 0.14, 0.26, 0.34);
    const mesh = new THREE.Mesh(mergeParts(parts), solidMat);
    mesh.castShadow = true;
    const lane = i % 2 === 0 ? -3.4 : 3.4;
    const dir = lane < 0 ? 1 : -1;
    mesh.position.set(-150 + i * 68, 0, lane);
    mesh.rotation.y = dir > 0 ? 0 : Math.PI;
    world.add(mesh);
    HW_CARS.push({ mesh, dir, top: 15 + i * 1.6, cur: 15 + i * 1.6, lane });
  }
})();
let waterPhase = 0;
function updateWater(dt) {
  waterPhase += dt;
  for (let i = 0; i < waterMeshes.length; i++) {
    const w = waterMeshes[i];
    w.position.y = w.userData.baseY + Math.sin(waterPhase * 1.15 + i * 0.7) * 0.02;
  }
}
function updateHighwayCars(dt) {
  const p = mmPos();
  for (const c of HW_CARS) {
    const ahead = (p.x - c.mesh.position.x) * c.dir;
    const sameLane = Math.abs(p.z - c.lane) < 3.6;
    const stop = sameLane && ahead > 0 && ahead < 15;
    const target = stop ? 0 : c.top;
    c.cur += (target - c.cur) * Math.min(1, dt * (stop ? 7 : 1.5));
    c.mesh.position.x += c.cur * c.dir * dt;
    if (c.dir > 0 && c.mesh.position.x > 172) c.mesh.position.x = -172;
    if (c.dir < 0 && c.mesh.position.x < -172) c.mesh.position.x = 172;
  }
}

/* ---------- v17.0: الكباري وإشارات المرور ---------- */
const BRIDGES = [];       /* أسطح مرفوعة: {minX,maxX,minZ,maxZ,y,axis,a,b} */
function surfaceY(x, z) {
  let y = 0;
  for (const b of BRIDGES) {
    if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) continue;
    let h = b.y;
    if (b.axis === 'z') h = b.y * clamp((z - b.a) / (b.b - b.a), 0, 1);
    else if (b.axis === 'x') h = b.y * clamp((x - b.a) / (b.b - b.a), 0, 1);
    if (h > y) y = h;
  }
  return y;
}
function onBridge(x, z) {
  for (const b of BRIDGES) {
    if (x > b.minX && x < b.maxX && z > b.minZ && z < b.maxZ) return b;
  }
  return null;
}
/* نمنع السقوط من على الكوبري: لو اللاعب على سطح مرفوع، ممنوع يخرج برّه */
/* الكوبري: الرامب والسطح مستطيلات متجاورة — الحساب على اتحادهم عشان المشي يعدّي من الرامب للسطح بسلاسة */
function onBridgeUnion(x, z) {
  for (const b of BRIDGES) {
    if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) return b;
  }
  return null;
}
function bridgeClamp(pos, prevX, prevZ) {
  if (surfaceY(prevX, prevZ) < 0.6) return false;
  if (!onBridgeUnion(prevX, prevZ)) return false;
  if (!onBridgeUnion(pos.x, pos.z)) {
    pos.x = prevX; pos.z = prevZ;
    return true;
  }
  return false;
}

(function buildBridges() {
  const solid = [];
  const W = 4.2;                                  /* ارتفاع سطح الكوبري */
  /* كوبري الطريق السريع فوق شارع ٦٠ */
  const bx0 = 52, bx1 = 68;                       /* سطح الكوبري */
  box(solid, 0x565c63, (bx0 + bx1) / 2, W, 0, bx1 - bx0, 0.55, 18);
  box(solid, 0x8f958f, (bx0 + bx1) / 2, W + 0.34, 8.6, bx1 - bx0, 0.34, 0.5);
  box(solid, 0x8f958f, (bx0 + bx1) / 2, W + 0.34, -8.6, bx1 - bx0, 0.34, 0.5);
  for (let k = -8; k <= 8; k += 4) {
    box(solid, 0xd9d2c2, bx0 + 0.4, W + 0.62, k, 0.24, 1.24, 0.24);
    box(solid, 0xd9d2c2, bx1 - 0.4, W + 0.62, k, 0.24, 1.24, 0.24);
  }
  box(solid, 0xf3efe4, bx0 + 0.4, W + 1.18, 0, 0.2, 0.2, 17.6);
  box(solid, 0xf3efe4, bx1 - 0.4, W + 1.18, 0, 0.2, 0.2, 17.6);
  box(solid, 0xf3efe4, bx0 + 0.4, W + 0.72, 0, 0.16, 0.16, 17.6);
  box(solid, 0xf3efe4, bx1 - 0.4, W + 0.72, 0, 0.16, 0.16, 17.6);
  box(solid, 0xf1ede0, (bx0 + bx1) / 2, W + 0.34, 0, bx1 - bx0, 0.02, 0.3);
  /* الرامبات */
  const rampLen = 15, ang = Math.atan2(W, rampLen);
  const hyp = Math.hypot(rampLen, W);
  const addRamp = (cx, cz, sign) => {
    const m = new THREE.Matrix4().makeRotationX(sign * ang);
    m.setPosition(cx, W / 2, cz);
    solid.push({ geo: new THREE.BoxGeometry(16, 0.5, hyp), color: 0x565c63, matrix: m });
  };
  addRamp((bx0 + bx1) / 2, -16.5, -1);
  addRamp((bx0 + bx1) / 2, 16.5, 1);
  /* حواجز الرامبات */
  [-1, 1].forEach((side) => {
    const m = new THREE.Matrix4().makeRotationX(side * ang);
    m.setPosition(bx0 + 0.5, W / 2 + 0.75, side * 16.5);
    solid.push({ geo: new THREE.BoxGeometry(0.18, 0.9, hyp), color: 0xf3efe4, matrix: m });
    const m2 = new THREE.Matrix4().makeRotationX(side * ang);
    m2.setPosition(bx1 - 0.5, W / 2 + 0.75, side * 16.5);
    solid.push({ geo: new THREE.BoxGeometry(0.18, 0.9, hyp), color: 0xf3efe4, matrix: m2 });
  });
  /* كوبري مشاة فوق الطريق السريع عند شارع -٣٠ */
  const px0 = -31.4, px1 = -28.6, PW = 4.8;
  box(solid, 0xd9d2c2, (px0 + px1) / 2, PW, 0, px1 - px0, 0.4, 17);
  [-1, 1].forEach((side) => {
    box(solid, 0xf3efe4, px0 + 0.12, PW + 0.62, 0, 0.16, 1.05, 17);
    box(solid, 0xf3efe4, px1 - 0.12, PW + 0.62, 0, 0.16, 1.05, 17);
    const st = new THREE.Matrix4().makeRotationX(side * Math.atan2(PW, 8));
    st.setPosition((px0 + px1) / 2, PW / 2, side * 12.5);
    solid.push({ geo: new THREE.BoxGeometry(px1 - px0, 0.36, Math.hypot(8, PW)), color: 0xd9d2c2, matrix: st });
    for (let k = 0; k < 5; k++) {
      const t = k / 4;
      box(solid, 0xcfc8b8, (px0 + px1) / 2, PW * t * 0.5 + 0.2, side * (8.5 + 8 * (1 - t)), 3, 0.3, 0.6);
    }
  });
  const bm = new THREE.Mesh(mergeParts(solid), solidMat);
  bm.castShadow = true; bm.receiveShadow = true;
  world.add(bm);

  BRIDGES.push({ minX: bx0, maxX: bx1, minZ: -9, maxZ: 9, y: W, axis: null });
  BRIDGES.push({ minX: bx0, maxX: bx1, minZ: -24, maxZ: -9, y: W, axis: 'z', a: -24, b: -9 });
  BRIDGES.push({ minX: bx0, maxX: bx1, minZ: 9, maxZ: 24, y: W, axis: 'z', a: 24, b: 9 });
  BRIDGES.push({ minX: px0, maxX: px1, minZ: -8.5, maxZ: 8.5, y: PW, axis: null });
  BRIDGES.push({ minX: px0, maxX: px1, minZ: -16.5, maxZ: -8.5, y: PW, axis: 'z', a: -16.5, b: -8.5 });
  BRIDGES.push({ minX: px0, maxX: px1, minZ: 8.5, maxZ: 16.5, y: PW, axis: 'z', a: 16.5, b: 8.5 });

  /* لافتات الكباري */
  world.add(bigSign('كوبري', bx0 - 4, -12, Math.PI / 2));
})();

/* إشارات مرور على كل تقاطع: رأسين لكل تقاطع (محور z ومحور x) */
const TL = { spots: [], t: 0, phase: 0, nsState: 'g', ewState: 'r', nsLamps: [], ewLamps: [] };
const TL_DUR = [7, 2, 7, 2];
(function buildTrafficLights() {
  const spots = [];
  ROADS.forEach((x) => ROADS.forEach((z) => { if (Math.abs(x) <= 60 && Math.abs(z) <= 60) spots.push([x, z]); }));
  const poleParts = [];
  spots.forEach(([x, z]) => {
    cyl(poleParts, 0x3b4148, x + 6.6, 2.2, z + 6.6, 0.11, 4.4);
    box(poleParts, 0x2b3038, x + 6.6, 4.4, z + 6.6, 0.5, 1.4, 0.44);
    box(poleParts, 0x2b3038, x + 6.6 + 0.42, 4.4, z + 6.6, 0.44, 1.4, 0.5);
  });
  const pm = new THREE.Mesh(mergeParts(poleParts), solidMat);
  world.add(pm);
  const geo = new THREE.SphereGeometry(0.16, 10, 8);
  const ys = [4.78, 4.4, 4.02];
  const mkLamp = (dx, dz, y) => {
    const im = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: 0x1b1f24 }), spots.length);
    const d = new THREE.Object3D();
    spots.forEach(([x, z], i) => {
      d.position.set(x + dx, y, z + dz);
      d.scale.setScalar(1);
      d.updateMatrix();
      im.setMatrixAt(i, d.matrix);
    });
    im.instanceMatrix.needsUpdate = true;
    world.add(im);
    return im;
  };
  TL.spots = spots;
  TL.nsLamps = ys.map((y) => mkLamp(6.6, 6.6 + 0.25, y));
  TL.ewLamps = ys.map((y) => mkLamp(6.6 + 0.25, 6.6, y));
})();
function updateTrafficLights(dt) {
  TL.t += dt;
  if (TL.t > TL_DUR[TL.phase]) { TL.t = 0; TL.phase = (TL.phase + 1) % 4; }
  const ns = TL.phase === 0 ? 2 : TL.phase === 1 ? 1 : 0;
  const ew = TL.phase === 2 ? 2 : TL.phase === 3 ? 1 : 0;
  TL.nsState = ['r', 'a', 'g'][ns];
  TL.ewState = ['r', 'a', 'g'][ew];
  const BR = [0xff5a4a, 0xffc44a, 0x5ad07a], OFF = 0x1b1f24;
  TL.nsLamps.forEach((im, k) => { im.material.color.setHex(k === ns ? BR[k] : OFF); });
  TL.ewLamps.forEach((im, k) => { im.material.color.setHex(k === ew ? BR[k] : OFF); });
}
const collectedStars = new Set();

/* stars */
const starGeo = new THREE.OctahedronGeometry(0.55, 0);
const starMat = new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0xd39a00, emissiveIntensity: 0.85, roughness: 0.3, metalness: 0.3 });
const STAR_POS = [
  [-90, -45], [-90, 0], [-90, 45], [-60, -75], [-60, 30], [-30, -45], [-30, 75], [0, -75],
  [0, -15], [0, 45], [0, 90], [30, -45], [30, 15], [30, 75], [60, -30], [60, 60],
  [90, -45], [90, 0], [90, 45], [-45, 0], [45, 0], [-75, 0], [75, 0], [-15, -60],
];
const stars = STAR_POS.map(([x, z], i) => {
  const m = new THREE.Mesh(starGeo, starMat);
  m.position.set(x, 1.15, z);
  m.userData.spin = 1.4 + (i % 4) * 0.25;
  m.userData.base = 1.15;
  m.userData.taken = false;
  world.add(m);
  return m;
});

/* ---------- دخان الشكمان ---------- */
const smokeTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
const smoke = [];
for (let i = 0; i < 14; i++) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: smokeTex, color: 0xdadada, transparent: true, opacity: 0, depthWrite: false }));
  m.visible = false;
  world.add(m);
  smoke.push({ mesh: m, life: 0 });
}
function puff(x, y, z) {
  const p = smoke.find((s2) => s2.life <= 0);
  if (!p) return;
  p.life = 0.85;
  p.mesh.visible = true;
  p.mesh.position.set(x, y, z);
  p.mesh.scale.setScalar(0.45);
  p.mesh.material.opacity = 0.14;
}
function updateSmoke(dt) {
  for (const p of smoke) {
    if (p.life <= 0) continue;
    p.life -= dt;
    if (p.life <= 0) { p.mesh.visible = false; continue; }
    p.mesh.material.opacity = Math.max(0, p.life) * 0.14;
    p.mesh.position.y += dt * 0.75;
    p.mesh.scale.addScalar(dt * 1.15);
    p.mesh.quaternion.copy(cam.quaternion);
  }
}

/* ---------- وهج الشمس ---------- */
const flareTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62);
  gr.addColorStop(0, 'rgba(255,246,214,0.95)');
  gr.addColorStop(0.35, 'rgba(255,226,150,0.45)');
  gr.addColorStop(1, 'rgba(255,226,150,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
})();
const sunFlare = new THREE.Sprite(new THREE.SpriteMaterial({ map: flareTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
sunFlare.scale.setScalar(46);
world.add(sunFlare);

/* ------------------------------------------------------------------ */
/* car + avatar                                                        */
/* ------------------------------------------------------------------ */
function buildCar() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.72, 4.15), mat(0xd9453d, { roughness: 0.45, metalness: 0.25 }));
  body.position.y = 0.92; body.castShadow = true; g.add(body);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.26, 4.0), mat(0xb8342d, { roughness: 0.6 }));
  skirt.position.y = 0.62; g.add(skirt);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.5, 2.15), mat(0xf4f7fa, { roughness: 0.35, metalness: 0.15 }));
  cabin.position.set(0, 1.42, -0.25); cabin.castShadow = true; g.add(cabin);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.26, 2.19), mat(0x27405c, { roughness: 0.15, metalness: 0.5 }));
  glass.position.set(0, 1.47, -0.25); g.add(glass);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.08, 1.7), mat(0xb9c4d0, { roughness: 0.45 }));
  roof.position.set(0, 1.7, -0.3); g.add(roof);
  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 1.2), mat(0xe04a42, { roughness: 0.45 }));
  hood.position.set(0, 1.28, 1.35); g.add(hood);
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.32, 10);
  const wheelMat = mat(0x1d2024, { roughness: 0.9 });
  const wheels = [];
  [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); w.castShadow = true;
    g.add(w); wheels.push(w);
  });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 });
  [-0.65, 0.65].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.1), lightMat);
    l.position.set(x, 1.0, 2.06); g.add(l);
  });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x8c1a12, emissive: 0x6b0f08, emissiveIntensity: 0.8 });
  [-0.65, 0.65].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, 0.1), tailMat);
    l.position.set(x, 1.02, -2.06); g.add(l);
  });
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.0, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.05; blob.scale.set(0.75, 1.15, 1); g.add(blob);
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.99, 1.02, 0.5);
  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.66, 1.32), mat(0xd9453d, { roughness: 0.45, metalness: 0.25 }));
  doorPanel.position.set(0, 0, -0.66); doorPanel.castShadow = true; doorPivot.add(doorPanel);
  const doorWin = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.3, 0.92), mat(0x27405c, { roughness: 0.15, metalness: 0.5 }));
  doorWin.position.set(0, 0.1, -0.62); doorPivot.add(doorWin);
  const doorHandle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.22), mat(0x9aa4ae, { metalness: 0.6, roughness: 0.35 }));
  doorHandle.position.set(0.02, -0.12, -1.12); doorPivot.add(doorHandle);
  g.add(doorPivot);
  g.userData.door = doorPivot;
  const head = new THREE.PointLight(0xfff2cc, 0, 30, 2);
  head.position.set(0, 1.05, 2.5);
  g.add(head);
  g.userData.headLight = head;
  g.userData.doorOpen = 0;
  g.userData.wheels = wheels;
  return g;
}

/* نوع الشخصية متاح من أول لحظة (قبل ما الشخصية تتبني) */
let AV_GENDER = (() => {
  try {
    const raw = LSG('salamcity.save.v1');
    const o = raw ? JSON.parse(raw) : null;
    return o && ['boy', 'girl', 'man', 'woman'].indexOf(o.gender) >= 0 ? o.gender : null;
  } catch (e) { return null; }
})();
function buildAvatar(kind) {
  /* v17.60: الشخصية بقت كاملة — دراعات ورجلين وشعر ووش وهدوم بلون شاشة الاختيار.
     كلها low-poly ومن غير أي زيادة في عدد الـdraw calls عن الأول (مواد مشتركة). */
  const g = new THREE.Group();
  const kind0 = kind || AV_GENDER || 'boy';
  const girl = kind0 === 'girl' || kind0 === 'woman';
  const adult = kind0 === 'man' || kind0 === 'woman';
  const skin = mat(0xe0b48c);
  const eye = mat(0x241a12, { roughness: 0.5 });
  const addEyes = (parent, y, z, spread, r) => {
    [-spread, spread].forEach((x) => {
      const e = new THREE.Mesh(new THREE.SphereGeometry(r || 0.045, 8, 6), eye);
      e.position.set(x, y, z); parent.add(e);
    });
  };
  if (!girl) {
    /* v17.72: الراجل — جلابية بيضا وطاقية وشنب، أكبر شوية من الولد */
    const pants = mat(adult ? 0x2a3550 : 0x2b4a7a);
    [-0.15, 0.15].forEach((x) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.74, 8), pants);
      leg.position.set(x, 0.37, 0); leg.castShadow = true; g.add(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.3), mat(0x1f2a3a));
      shoe.position.set(x, 0.06, 0.05); g.add(shoe);
    });
    const shirtMat = mat(adult ? 0xe6dfcf : 0x2f6bd8);
    const body = new THREE.Mesh(new THREE.BoxGeometry(adult ? 0.74 : 0.66, adult ? 0.8 : 0.74, adult ? 0.44 : 0.4), shirtMat);
    body.position.y = 1.08; body.castShadow = true; g.add(body);
    if (adult) {
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.52, 0.9, 14), shirtMat);
      skirt.position.y = 0.55; skirt.castShadow = true; g.add(skirt);
    }
    const head = new THREE.Mesh(new THREE.SphereGeometry(adult ? 0.345 : 0.33, 16, 12), skin);
    head.position.y = adult ? 1.73 : 1.7; head.castShadow = true; g.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(adult ? 0.33 : 0.345, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(adult ? 0xf4f0e6 : 0x1f2a3a));
    cap.position.y = adult ? 1.76 : 1.72; g.add(cap);
    if (adult) {
      const stache = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.055, 0.07), mat(0x3a2a1e));
      stache.position.set(0, 1.60, 0.30); g.add(stache);
    }
    addEyes(g, adult ? 1.75 : 1.72, 0.30, 0.11, 0.05);
    head.userData.headPart = true; cap.userData.headPart = true;
    g.userData.headParts = [head, cap];
    const armsB = [];
    [-0.43, 0.43].forEach((x) => {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.095, 0.5, 8), shirtMat);
      arm.position.set(x, 1.12, 0); arm.rotation.z = x > 0 ? 0.16 : -0.16; arm.castShadow = true; g.add(arm);
      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), skin);
      hand.position.set(x + (x > 0 ? 0.05 : -0.05), 0.85, 0); g.add(hand);
      armsB.push(arm);
    });
    g.userData.arms = armsB;
    g.userData.body = body;
    g.userData.kind = adult ? 'man' : 'boy';
    if (adult) return adultWrap(g, kind0);
    return g;
  }
  /* بنت: عباية طويلة محتشمة + طرحة (حجاب) — نفس بنفسجي شاشة الاختيار 0x8a5fb0 */
  /* v17.72: الست — نفس العباية المحتشمة لكن بلون أغمق وأطول شوية */
  const dressCol = adult ? 0x5b3f7d : 0x8a5fb0, scarfCol = adult ? 0x4a3266 : 0x7a4fa0;
  const dressMat = mat(dressCol);
  const dress = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.54, 1.26, 14), dressMat);
  dress.position.y = 0.63; dress.castShadow = true; g.add(dress);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.54, 0.36), dressMat);
  torso.position.y = 1.22; torso.castShadow = true; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.30, 16, 12), skin);
  head.position.y = 1.66; head.castShadow = true; g.add(head);
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.345, 18, 12), mat(scarfCol));
  hood.position.set(0, 1.68, -0.075); hood.scale.set(1.02, 1.05, 1.0); hood.castShadow = true; g.add(hood);
  const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.44, 0.56, 14), mat(scarfCol));
  drape.position.set(0, 1.33, -0.03); g.add(drape);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.235, 14, 10), skin);
  face.position.set(0, 1.65, 0.10); face.scale.set(1, 1.06, 0.72); g.add(face);
  addEyes(g, 1.68, 0.30, 0.075, 0.04);
  head.userData.headPart = true; hood.userData.headPart = true; drape.userData.headPart = true; face.userData.headPart = true;
  g.userData.headParts = [head, hood, drape, face];
  const armsG = [];
  [-0.36, 0.36].forEach((x) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.62, 8), dressMat);
    arm.position.set(x, 1.06, 0); arm.rotation.z = x > 0 ? 0.14 : -0.14; arm.castShadow = true; g.add(arm);
    armsG.push(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 6), skin);
    hand.position.set(x + (x > 0 ? 0.05 : -0.05), 0.76, 0); g.add(hand);
  });
  g.userData.arms = armsG;
  g.userData.body = torso;
  g.userData.dress = dress;
  g.userData.kind = adult ? 'woman' : 'girl';
  if (adult) return adultWrap(g, kind0);
  return g;
}
/* v17.72: الكبار أطول شوية من الأولاد — بنلفّ الجسم في جروب مقياسه ١٫١٦
   وبنشارك نفس الـuserData عشان كل الكود اللي بيقرأ body/arms يفضل شغال */
function adultWrap(inner, kind0) {
  const wrap = new THREE.Group();
  wrap.add(inner);
  wrap.scale.setScalar(1.16);
  wrap.userData = inner.userData;
  wrap.userData.kind = kind0;
  return wrap;
}

const car = buildCar();
try {
  car.userData.paint = [];
  car.traverse((o) => {
    if (o.isMesh && o.material && o.material.color) {
      const h = o.material.color.getHex();
      if (h === 0xd9453d || h === 0xb8342d || h === 0xe04a42) car.userData.paint.push(o);
    }
  });
} catch (e) {}
world.add(car);
let avatar = buildAvatar();
world.add(avatar);

/* motorcycle */
function buildMoto() {
  const g = new THREE.Group();
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.18, 12);
  const wheelMat = mat(0x1d2024, { roughness: 0.9 });
  const rear = new THREE.Mesh(wheelGeo, wheelMat);
  rear.rotation.z = Math.PI / 2; rear.position.set(0, 0.42, -0.78); rear.castShadow = true; g.add(rear);
  const steerG = new THREE.Group();
  steerG.position.set(0, 0, 0.78);
  const front = new THREE.Mesh(wheelGeo, wheelMat);
  front.rotation.z = Math.PI / 2; front.position.set(0, 0.42, 0); front.castShadow = true; steerG.add(front);
  const fork = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.75, 0.12), mat(0x9aa4ae, { metalness: 0.5, roughness: 0.4 }));
  fork.position.set(0, 0.82, 0); steerG.add(fork);
  g.add(steerG);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.3, 1.5), mat(0x2f6bd8, { roughness: 0.5, metalness: 0.3 }));
  frame.position.set(0, 0.72, 0); g.add(frame);
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.55), mat(0x2f6bd8, { roughness: 0.4, metalness: 0.4 }));
  tank.position.set(0, 0.98, 0.22); g.add(tank);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.62), mat(0x1f2733));
  seat.position.set(0, 0.98, -0.36); g.add(seat);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.07, 0.07), mat(0x3b4148));
  bar.position.set(0, 1.18, 0.62); g.add(bar);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.1), new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 }));
  head.position.set(0, 1.05, 0.76); g.add(head);
  /* rider (modest, simple) */
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.62, 0.3), mat(0x3f6f5a));
  torso.position.set(0, 1.32, -0.1); torso.rotation.x = -0.12; g.add(torso);
  const headM = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), mat(0xd9a97e));
  headM.position.set(0, 1.72, 0.02); g.add(headM);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x1f2a3a));
  cap.position.set(0, 1.75, 0.02); g.add(cap);
  [-0.26, 0.26].forEach((x) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.55, 6), mat(0xd9a97e));
    arm.position.set(x, 1.28, 0.25); arm.rotation.x = 1.15; g.add(arm);
  });
  const blob = new THREE.Mesh(new THREE.CircleGeometry(1.2, 16), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.06; blob.scale.set(0.6, 1.1, 1); g.add(blob);
  g.userData.wheels = [rear, front];
  g.userData.steerGroup = steerG;
  const mhead = new THREE.PointLight(0xfff2cc, 0, 26, 2);
  mhead.position.set(0, 1.0, 1.2);
  g.add(mhead);
  g.userData.headLight = mhead;
  return g;
}
const moto = buildMoto();

/* فان نقل (عربية تالتة) */
function buildVan() {
  const g = new THREE.Group();
  const bodyMat = mat(0xeef3f8, { roughness: 0.5, metalness: 0.15 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.45, 5.0), bodyMat);
  body.position.y = 1.22; body.castShadow = true; g.add(body);
  /* شريط لون أسفل الهيكل */
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.26, 5.04), mat(0x3f6f8f));
  stripe.position.y = 0.72; g.add(stripe);
  /* سقف بدرجة أفتح */
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.12, 4.96), mat(0xf7fafc, { roughness: 0.7 }));
  roof.position.y = 1.99; g.add(roof);
  /* الكابينة قدام */
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.78, 1.45), mat(0xf4f7fa));
  cab.position.set(0, 2.05, 1.62); g.add(cab);
  const glassMat = mat(0x27405c, { roughness: 0.15, metalness: 0.5 });
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.5, 1.3), glassMat);
  windshield.position.set(0, 2.02, 1.66); g.add(windshield);
  /* شبابيك جانبية */
  [-1.12, 1.12].forEach((x) => {
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 2.6), glassMat);
    w.position.set(x, 1.72, 0.15); g.add(w);
  });
  /* شباك خلفي + أبواب خلفية */
  const rearWin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.42, 0.06), glassMat);
  rearWin.position.set(0, 1.72, -2.52); g.add(rearWin);
  const seamMat = mat(0xb9c4cf, { roughness: 0.9 });
  [-0.28, 0.28].forEach((x) => {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.06), seamMat);
    seam.position.set(x, 1.05, -2.53); g.add(seam);
  });
  const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 10);
  const wheelMat = mat(0x1d2024, { roughness: 0.9 });
  const wheels = [];
  [[-1.0, 1.65], [1.0, 1.65], [-1.0, -1.6], [1.0, -1.6]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.46, z); w.castShadow = true;
    g.add(w); wheels.push(w);
  });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 });
  [-0.72, 0.72].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.1), lightMat);
    l.position.set(x, 0.86, 2.52); g.add(l);
  });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0xd8453f, emissive: 0x8f1f1b, emissiveIntensity: 0.6 });
  [-0.78, 0.78].forEach((x) => {
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.08), tailMat);
    t.position.set(x, 0.9, -2.54); g.add(t);
  });
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.3, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.02; g.add(blob);
  g.userData.wheels = wheels;
  g.userData.body = body;
  return g;
}
function buildHeli() {
  const g = new THREE.Group();
  const bodyMat = mat(0x4a86d8, { roughness: 0.4, metalness: 0.3 });
  const darkMat = mat(0x1d2024, { roughness: 0.85 });
  const glassMat = mat(0x9fd8ff, { roughness: 0.15, metalness: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.7, 3.1), bodyMat);
  body.position.set(0, 1.55, 0); body.castShadow = true; g.add(body);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), glassMat);
  nose.scale.set(1, 0.85, 1.05); nose.position.set(0, 1.62, 1.45); g.add(nose);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.95, 0.7), glassMat);
  cabin.position.set(0, 2.02, 1.1); g.add(cabin);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.26, 3.18), mat(0xf2f6fa, { roughness: 0.6 }));
  stripe.position.set(0, 1.15, 0); g.add(stripe);
  const rearWin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.6, 0.08), glassMat);
  rearWin.position.set(0, 1.95, -1.56); g.add(rearWin);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.34, 3.4, 8), bodyMat);
  boom.rotation.x = Math.PI / 2; boom.position.set(0, 1.8, -2.9); g.add(boom);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.7), bodyMat);
  fin.position.set(0, 2.3, -4.35); g.add(fin);
  const tail = new THREE.Group(); tail.position.set(0.18, 2.32, -4.35); g.add(tail);
  for (let i = 0; i < 2; i++) {
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.15, 0.16), darkMat);
    bl.rotation.z = (i * Math.PI) / 2; tail.add(bl);
  }
  const rotor = new THREE.Group(); rotor.position.set(0, 2.62, 0); g.add(rotor);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.32, 8), darkMat);
  rotor.add(hub);
  for (let i = 0; i < 2; i++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.07, 6.2), darkMat);
    blade.rotation.y = (i * Math.PI) / 2; blade.castShadow = true; rotor.add(blade);
  }
  for (const s of [-1, 1]) {
    const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.0, 8), darkMat);
    skid.rotation.x = Math.PI / 2; skid.position.set(s * 0.86, 0.55, 0.1); g.add(skid);
    for (const z of [-0.9, 0.9]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), darkMat);
      strut.position.set(s * 0.7, 1.0, z); strut.rotation.z = s * 0.18; g.add(strut);
    }
  }
  const blur = new THREE.Mesh(new THREE.CircleGeometry(3.1, 24), new THREE.MeshBasicMaterial({ color: 0x2a2f36, transparent: true, opacity: 0.14, depthWrite: false }));
  blur.rotation.x = -Math.PI / 2; blur.position.y = 2.6; g.add(blur);
  g.userData.rotor = rotor;
  g.userData.tailRotor = tail;
  g.userData.blur = blur;
  return g;
}
const heli = buildHeli();
heli.scale.setScalar(0.92);
heli.visible = false;
world.add(heli);
/* سحاب فوق المدينة — بيبان وانت طاير */
const clouds = [];
{
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92, fog: false });
  for (let i = 0; i < 14; i++) {
    const c = new THREE.Group();
    const n = 3 + (i % 3);
    for (let j = 0; j < n; j++) {
      const puffM = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), cloudMat);
      puffM.scale.set(6 + (j % 2) * 2, 1.7, 4.4);
      puffM.position.set(j * 5.5 - (n - 1) * 2.7, (j % 2) * 0.6, (j % 3) * 1.8 - 1.8);
      c.add(puffM);
    }
    const ang = (i / 14) * Math.PI * 2;
    const rad = 40 + (i % 4) * 26;
    c.position.set(Math.cos(ang) * rad, 33 + (i % 5) * 3.4, Math.sin(ang) * rad);
    c.rotation.y = ang;
    world.add(c);
    clouds.push(c);
  }
}
const van = buildVan();
van.scale.setScalar(0.78);
van.visible = false;
world.add(van);
moto.scale.setScalar(1.14);
moto.visible = false;
world.add(moto);

/* pedestrians (modest clothing, simple low-poly) */
function personGeo(kind) {
  const parts = [];
  const skin = 0xd9a97e;
  if (kind === 'woman') {
    parts.push({ geo: new THREE.ConeGeometry(0.36, 1.55, 10), color: 0x4a3a5e, matrix: new THREE.Matrix4().setPosition(0, 0.78, 0) });
    parts.push({ geo: new THREE.BoxGeometry(0.42, 0.5, 0.26), color: 0x6a5580, matrix: new THREE.Matrix4().setPosition(0, 1.42, 0) });
    parts.push({ geo: new THREE.SphereGeometry(0.17, 12, 10), color: skin, matrix: new THREE.Matrix4().setPosition(0, 1.72, 0) });
    parts.push({ geo: new THREE.SphereGeometry(0.21, 12, 10), color: 0x3a2f4e, matrix: new THREE.Matrix4().setPosition(0, 1.74, -0.02) });
  } else if (kind === 'child') {
    parts.push({ geo: new THREE.BoxGeometry(0.3, 0.62, 0.26), color: 0x3f7fbf, matrix: new THREE.Matrix4().setPosition(0, 0.62, 0) });
    parts.push({ geo: new THREE.BoxGeometry(0.34, 0.4, 0.24), color: 0xf0d060, matrix: new THREE.Matrix4().setPosition(0, 1.1, 0) });
    parts.push({ geo: new THREE.SphereGeometry(0.16, 12, 10), color: skin, matrix: new THREE.Matrix4().setPosition(0, 1.44, 0) });
  } else {
    parts.push({ geo: new THREE.BoxGeometry(0.34, 0.85, 0.28), color: 0x2b3f5e, matrix: new THREE.Matrix4().setPosition(0, 0.44, 0) });
    parts.push({ geo: new THREE.BoxGeometry(0.44, 0.66, 0.28), color: 0xe4eaf1, matrix: new THREE.Matrix4().setPosition(0, 1.2, 0) });
    parts.push({ geo: new THREE.SphereGeometry(0.17, 12, 10), color: skin, matrix: new THREE.Matrix4().setPosition(0, 1.66, 0) });
    parts.push({ geo: new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), color: 0x2a2118, matrix: new THREE.Matrix4().setPosition(0, 1.68, 0) });
  }
  return mergeParts(parts);
}
const pedGeos = { man: personGeo('man'), woman: personGeo('woman'), child: personGeo('child') };
const pedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
const peds = [];
const PED_ROUTES = [
  ['man', 'x', -7.4, -80, 80, 1.15], ['woman', 'x', 7.4, 80, -80, 0.95],
  ['child', 'x', -7.4, -30, 30, 1.3], ['man', 'x', 7.4, -85, 55, 1.05],
  ['woman', 'z', -7.4, -80, 80, 1.0], ['man', 'z', 7.4, 80, -80, 1.2],
  ['child', 'z', 7.4, -40, 40, 1.25], ['woman', 'x', -37.4, -60, 60, 0.9],
  ['man', 'z', 37.4, -70, 70, 1.1], ['child', 'x', 37.4, -20, 60, 1.2],
  ['man', 'z', -12, -38, -22, 1.0], ['woman', 'z', 12, -22, -38, 0.9],
  ['child', 'z', -22, -38, -22, 1.15], ['man', 'z', 22, 22, 38, 1.05],
  ['woman', 'z', -2.5, 22, 38, 0.95], ['man', 'z', 2.5, 38, 22, 1.1],
];
PED_ROUTES.forEach(([kind, axis, fixed, from, to, speed], i) => {
  const m = new THREE.Mesh(pedGeos[kind], pedMat);
  m.castShadow = true;
  const p = { mesh: m, axis, fixed, from, to, speed, t: Math.random(), dir: Math.random() > 0.5 ? 1 : -1 };
  world.add(m);
  peds.push(p);
});


/* ------------------------------------------------------------------ */
/* حياة المدينة: عربيات واقفة وعربيات ماشية في الشارع                  */
/* ------------------------------------------------------------------ */
function propCar(color) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.85, 4.2), mat(color, { roughness: 0.42, metalness: 0.28 }));
  body.position.y = 0.78; body.castShadow = true; g.add(body);
  /* كابينة: زجاج غامق + سقف بلون العربية — مش بلوك أسود */
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.52, 1.85), mat(0x2f4f74, { roughness: 0.12, metalness: 0.6 }));
  glass.position.set(0, 1.42, -0.1); glass.castShadow = true; g.add(glass);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.14, 1.9), mat(color, { roughness: 0.45, metalness: 0.25 }));
  roof.position.set(0, 1.72, -0.1); roof.castShadow = true; g.add(roof);
  const pillarF = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.5, 0.1), mat(color, { roughness: 0.5 }));
  pillarF.position.set(0, 1.42, 0.85); g.add(pillarF);
  const pillarB = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.5, 0.1), mat(color, { roughness: 0.5 }));
  pillarB.position.set(0, 1.42, -1.05); g.add(pillarB);
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 10);
  const wm = mat(0x1d2024, { roughness: 0.9 });
  [[-0.92, 1.35], [0.92, 1.35], [-0.92, -1.35], [0.92, -1.35]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wm);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.36, z); g.add(w);
  });
  return g;
}
const PARK_COLORS = [0xd9534f, 0x4a86d8, 0xe8c04a, 0xf2f4f8, 0x8a8f98, 0x3f7a4a];
const PARKED_SPOTS = [[-3.55, -40], [-3.55, -70], [3.55, -12], [3.55, 48], [-3.55, 78], [33.55, 20], [-33.55, -22], [3.55, -95]];
PARKED_SPOTS.forEach(([x, z], i) => {
  const m = propCar(PARK_COLORS[i % PARK_COLORS.length]);
  m.position.set(x, 0, z);
  world.add(m);
  addCollider(x, z, 2.0, 4.3);
});
/* عربيات ماشية: بتمشي في حارتها وبتقف عند الإشارة الحمرا — من غير أي تصادم */
const TRAFFIC = [
  { axis: 'z', lane: 2.6, p: -100, speed: 6.4, dir: 1, color: 0xe8c04a },
  { axis: 'z', lane: -2.6, p: 40, speed: 5.6, dir: -1, color: 0x4a86d8 },
  { axis: 'z', lane: -2.6, p: -60, speed: 7.1, dir: 1, color: 0xf2f4f8 },
  { axis: 'z', lane: 2.6, p: 84, speed: 5.9, dir: -1, color: 0x8a8f98 },
  { axis: 'x', lane: 2.6, p: -70, speed: 6.1, dir: 1, color: 0xd9534f },
  { axis: 'x', lane: -2.6, p: 30, speed: 5.4, dir: -1, color: 0x3f7a4a },
  { axis: 'x', lane: -2.6, p: -18, speed: 6.6, dir: 1, color: 0xf2f4f8 },
];
TRAFFIC.forEach((t) => {
  t.mesh = propCar(t.color);
  world.add(t.mesh);
  t.place = () => {
    if (t.axis === 'z') { t.mesh.position.set(t.lane, 0, t.p); t.mesh.rotation.y = t.dir > 0 ? 0 : Math.PI; }
    else { t.mesh.position.set(t.p, 0, t.lane); t.mesh.rotation.y = t.dir > 0 ? Math.PI / 2 : -Math.PI / 2; }
  };
  t.place();
});
function trafficStop(t, pos) {
  const red = (t.axis === 'z' ? TL.nsState : TL.ewState) !== 'g';
  if (!red) return null;
  const ahead = t.dir > 0 ? Math.ceil((pos + 8.8) / 30) * 30 : Math.floor((pos - 8.8) / 30) * 30;
  const line = ahead - t.dir * 8.8;
  const dLine = (line - pos) * t.dir;
  if (dLine > -1.5 && dLine < 26) return line;
  return null;
}
function updateTraffic(dt) {
  for (const t of TRAFFIC) {
    let slow = 1;
    const aheadP = t.p + t.dir * 7;
    const check = (px, pz) => {
      const dx = Math.abs(px - (t.axis === 'z' ? t.lane : aheadP));
      const dz = Math.abs(pz - (t.axis === 'z' ? aheadP : t.lane));
      if (dx < 2.6 && dz < 4.5) slow = 0;
    };
    check(carState.pos.x, carState.pos.z);
    check(walkState.pos.x, walkState.pos.z);
    let next = t.p + t.dir * t.speed * dt * slow;
    const line = trafficStop(t, t.p);
    if (line !== null) {
      const dLine = (line - t.p) * t.dir;
      if (dLine <= 0.05) next = t.p;
      else if ((next - line) * t.dir > 0) next = line;
    }
    t.p = next;
    if (t.p > 112) t.p = -112;
    if (t.p < -112) t.p = 112;
    t.place();
  }
}
/* ------------------------------------------------------------------ */
/* عمال النظافة والسلال والزبالة                                       */
/* ------------------------------------------------------------------ */
const BINS = [];
const CLEANERS = [];
const litters = [];
let carried = 0;
(function buildCleanScene() {
  const binBody = new THREE.CylinderGeometry(0.34, 0.3, 0.9, 10);
  const binLid = new THREE.CylinderGeometry(0.39, 0.39, 0.1, 10);
  const binMat = mat(0x2f7a4a), lidMat = mat(0x1f5a36);
  [[8.5, -8.5], [-8.5, -8.5], [22, -8.5], [-22, -8.5], [38, -8.5], [-38, -8.5],
   [8.5, 8.5], [-8.5, 8.5], [22, 8.5], [52, -8.5], [8.5, 38], [-8.5, 38]].forEach(([x, z]) => {
    const m = new THREE.Mesh(binBody, binMat);
    m.position.set(x, 0.45, z); m.castShadow = true; world.add(m);
    const l = new THREE.Mesh(binLid, lidMat);
    l.position.set(x, 0.95, z); world.add(l);
    BINS.push({ x, z });
  });
  function makeCleaner(x, z, dir, hasCart) {
    const g = new THREE.Group();
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.8, 0.38), mat(0x2b3a4a));
    legs.position.y = 0.42; g.add(legs);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.9, 0.42), mat(0xff8a2b));
    body.position.y = 1.2; body.castShadow = true; g.add(body);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.16, 0.44), mat(0xf2d472));
    stripe.position.y = 1.12; g.add(stripe);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), mat(0xe8c39c));
    head.position.y = 1.85; g.add(head);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.27, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x2f7a4a));
    cap.position.y = 1.9; g.add(cap);
    const broomStick = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 6), mat(0x8a5a3b));
    broomStick.position.set(0.52, 1.0, 0.16); broomStick.rotation.z = 0.3; g.add(broomStick);
    const brush = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.32), mat(0xc9a227));
    brush.position.set(0.86, 0.26, 0.16); g.add(brush);
    if (hasCart) {
      const cart = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.15, 0.95), mat(0x3f6f8f));
      cart.position.set(-1.3, 0.78, 0); cart.castShadow = true; g.add(cart);
      const cartTop = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 1.05), mat(0x2b3a4a));
      cartTop.position.set(-1.3, 1.4, 0); g.add(cartTop);
      [-0.5, 0.5].forEach((dz) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 8), mat(0x22262b));
        w.rotation.x = Math.PI / 2; w.position.set(-1.9, 0.26, dz); g.add(w);
      });
    }
    g.position.set(x, 0, z);
    world.add(g);
    CLEANERS.push({ g, dir, pause: 0, hasCart });
  }
  makeCleaner(8.5, -24, 1, false);
  makeCleaner(-8.5, 24, -1, true);
  makeCleaner(22, 8.5, 1, false);
})();
function updateCleaners(dt) {
  CLEANERS.forEach((c) => {
    if (c.pause > 0) { c.pause -= dt; return; }
    c.g.position.z += c.dir * 1.15 * dt;
    if (c.g.position.z > 40) c.dir = -1;
    if (c.g.position.z < -40) c.dir = 1;
    if (Math.random() < dt * 0.10) c.pause = 1.1 + Math.random() * 1.4;
    c.g.rotation.y = c.dir > 0 ? 0 : Math.PI;
    c.g.position.y = Math.abs(Math.sin(performance.now() / 210)) * 0.05;
  });
}
function dropLitter() {
  if (mode !== 'walk') return;
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.12, 0.22), mat(0xd86f6f));
  m.position.set(walkState.pos.x + Math.sin(walkState.yaw) * 0.7, 0.09, walkState.pos.z + Math.cos(walkState.yaw) * 0.7);
  world.add(m);
  litters.push({ mesh: m, x: m.position.x, z: m.position.z });
  score(-5, 'النظافة', 'رميت زبالة على الأرض — خصم خمسة من النظافة · لمّها وارميها في السلة');
  beep(300, 0.14, 'sine', 0.05);
}
function nearestLitter(p) {
  let best = null, bd = 2.6;
  for (const l of litters) {
    const d = Math.hypot(p.x - l.x, p.z - l.z);
    if (d < bd) { bd = d; best = l; }
  }
  return best;
}
function nearestBin(p) {
  let best = null, bd = 3.0;
  for (const b of BINS) {
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    if (d < bd) { bd = d; best = b; }
  }
  return best;
}
function pickupLitter(l) {
  world.remove(l.mesh);
  const i = litters.indexOf(l);
  if (i >= 0) litters.splice(i, 1);
  carried++;
  toast('لمّيتها — ودّيها السلة', 1800);
  beep(700, 0.09, 'triangle', 0.07);
}
function binDeposit() {
  if (carried <= 0) { toast('مفيش زبالة في إيدك — لمّ اللي في الأرض الأول', 2000); return; }
  carried--;
  missionEvent('clean');
  score(3, 'النظافة', 'برافو! حافظت على نظافة الشارع — النظافة ثلاثة');
  beep(880, 0.1, 'sine', 0.09);
  beep(1170, 0.14, 'sine', 0.08, 0.1);
}

/* ------------------------------------------------------------------ */
/* room                                                               */
/* ------------------------------------------------------------------ */
const roomGroup = new THREE.Group();
room.add(roomGroup);
const ROOM_VIEWS = {
  living:  { pos: [0, 2.75, 6.9], look: [0, 1.45, -3.4] },
  bedroom: { pos: [-8.6, 2.7, 5.0], look: [-9.2, 1.3, -6.2] },
  kitchen: { pos: [8.6, 2.7, 5.6], look: [9.6, 1.2, -6.2] },
  bath:    { pos: [0.05, -38.4, 1.95], look: [0.1, -38.95, -2.3] },
};
let roomView = 'living';
const roomTarget = { pos: new THREE.Vector3(...ROOM_VIEWS.living.pos), look: new THREE.Vector3(...ROOM_VIEWS.living.look) };
(function buildRoom() {
  const F = (w, h, d, color, x, y, z, opts) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts || {}));
    m.position.set(x, y, z);
    m.receiveShadow = true;
    roomGroup.add(m);
    return m;
  };
  const CYL = (rt, rb, h, color, x, y, z, opts, seg = 12) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color, opts || {}));
    m.position.set(x, y, z);
    roomGroup.add(m);
    return m;
  };
  /* الأرض والحوائط */
  F(26.4, 0.2, 17.4, 0xc79a6b, 0, -0.1, 0);
  const WALL = 0xf2e8d5;
  F(26.4, 5, 0.2, WALL, 0, 2.5, -8.5);
  F(0.2, 5, 17.4, 0xe8dcc6, -13.1, 2.5, 0);
  F(0.2, 5, 17.4, 0xe8dcc6, 13.1, 2.5, 0);
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(26.4, 0.2, 17.4),
    new THREE.MeshBasicMaterial({ color: 0xf3ead6 }));
  ceil.position.set(0, 5.05, 0);
  roomGroup.add(ceil);
  /* قواطيع بين الأوض وبوابات */
  [-4, 4].forEach((x) => {
    F(0.16, 5, 4.6, 0xece1cb, x, 2.5, -6.2);
    F(0.16, 5, 4.6, 0xece1cb, x, 2.5, 6.2);
    F(0.16, 1.1, 3.4, 0xece1cb, x, 4.45, 0);
  });

  /* ============ الصالة ============ */
  F(7.4, 0.06, 5.6, 0x8b3a4a, 0, 0.03, 0.6);
  F(5.2, 0.5, 1.7, 0x3f6f8f, 0, 0.4, -1.5);            /* كنبة */
  F(5.2, 0.95, 0.32, 0x35617e, 0, 0.95, -2.25);
  F(0.42, 0.75, 1.7, 0x35617e, -2.5, 0.65, -1.5);
  F(0.42, 0.75, 1.7, 0x35617e, 2.5, 0.65, -1.5);
  F(2.2, 0.42, 1.1, 0xf4efe4, -1.5, 0.8, -1.5);        /* كوسن */
  F(2.2, 0.42, 1.1, 0xf4efe4, 1.5, 0.8, -1.5);
  F(2.8, 0.14, 1.4, 0x7a4b2a, 0, 0.58, 1.4);           /* ترابيزة */
  F(0.2, 0.55, 0.2, 0x5d3a20, -1.2, 0.28, 1.4);
  F(0.2, 0.55, 0.2, 0x5d3a20, 1.2, 0.28, 1.4);
  F(4.2, 0.6, 0.7, 0x6b4a2f, 0, 0.3, -8.05);           /* وحدة التليفزيون */
  F(3.4, 1.9, 0.16, 0x1b1f26, 0, 2.5, -8.34);
  const tvScreen = F(3.1, 1.65, 0.06, 0x9fd8ff, 0, 2.5, -8.24, { emissive: 0x2f6a86, emissiveIntensity: 0.8 });
  tvScreen.material = tvScreen.material.clone();
  roomGroup.userData.tvScreen = tvScreen;
  roomGroup.userData.tvChannels = [
    { c: 0x9fd8ff, e: 0x2f6a86, name: 'قناة الأطفال', sound: 900 },
    { c: 0x8ee6a0, e: 0x2f7a46, name: 'قناة الطبيعة', sound: 700 },
    { c: 0xf2d472, e: 0x8a6a12, name: 'قناة الأخبار', sound: 620 },
    { c: 0xd7a6ff, e: 0x5b3f8a, name: 'قناة أفلام', sound: 760 },
    { c: 0xffffff, e: 0x9a9a9a, name: 'قناة القرآن', sound: 560 },
  ];
  /* نبات */
  CYL(0.45, 0.55, 0.8, 0xa4613c, 3.2, 0.4, 3.2);
  CYL(0.05, 0.05, 1.2, 0x4e7a3a, 3.2, 1.4, 3.2);
  F(1.4, 0.5, 1.4, 0x3f7a34, 3.2, 2.1, 3.2);

  /* ============ أوضة النوم ============ */
  F(4.6, 0.05, 3.4, 0x9a5b3f, -9.4, 0.03, 0.2);
  F(4.0, 0.5, 3.0, 0x8a5a3b, -9.6, 0.32, -5.4);        /* سرير */
  F(3.9, 0.36, 2.9, 0xf6f2e8, -9.6, 0.74, -5.4);
  F(1.3, 0.22, 2.1, 0xfdfaf2, -11.0, 0.98, -5.4);
  F(3.9, 0.14, 1.9, 0x4d8a8a, -9.6, 0.92, -4.6);       /* بطانية */
  F(1.0, 0.9, 1.0, 0x8a5a3b, -12.2, 0.45, -4.0);       /* كومودينو */
  CYL(0.22, 0.3, 0.42, 0xf2d472, -12.2, 1.2, -4.0, { emissive: 0x8a6a12, emissiveIntensity: 0.7 });
  F(0.12, 1.9, 2.8, 0xbfe6ff, -12.98, 2.7, -1.2, { emissive: 0x6fa9c9, emissiveIntensity: 0.7 });
  F(0.1, 2.1, 3.0, 0xe8dcc6, -12.92, 2.7, -1.2);
  /* الدولاب (تغيير الهدوم) */
  const wardrobe = new THREE.Group();
  const wbox = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.3, 1.1), mat(0x9c6b3f));
  wbox.position.y = 1.65; wbox.castShadow = true; wardrobe.add(wbox);
  [-0.7, 0.7].forEach((x) => {
    const dr = new THREE.Mesh(new THREE.BoxGeometry(1.32, 3.05, 0.1), mat(0xb07c4c));
    dr.position.set(x, 1.65, 0.58); wardrobe.add(dr);
  });
  [-0.1, 0.1].forEach((x) => {
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 6), mat(0xe8c76a, { metalness: 0.7, roughness: 0.3 }));
    h.position.set(x, 1.65, 0.64); wardrobe.add(h);
  });
  const glow = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.1, 6, 24),
    new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0xc9a227, emissiveIntensity: 1.2 }));
  glow.position.set(0, 0.35, 0.95); glow.rotation.x = -Math.PI / 2; wardrobe.add(glow);
  wardrobe.position.set(-6.4, 0, -7.7);
  wardrobe.userData.glow = glow;
  roomGroup.add(wardrobe);

  /* ============ المطبخ ============ */
  F(8.0, 1.0, 1.1, 0xd9d3c6, 8.4, 0.5, -7.75);
  F(8.2, 0.14, 1.24, 0x4a4f57, 8.4, 1.07, -7.75);
  F(8.0, 1.3, 0.6, 0xe7dfcf, 8.4, 3.5, -8.05);
  F(1.5, 2.7, 1.15, 0xe8edf2, 12.0, 1.35, -6.7);       /* تلاجة */
  F(0.06, 0.5, 0.1, 0x9aa4ae, 11.4, 1.9, -6.1);
  F(1.7, 0.1, 1.24, 0x2a2f36, 6.3, 1.16, -7.75);       /* بوتاجاز */
  [[5.85, -7.5], [6.75, -7.5], [5.85, -8.0], [6.75, -8.0]].forEach(([bx, bz]) => {
    CYL(0.16, 0.16, 0.05, 0x8d969e, bx, 1.24, bz);
  });
  F(1.2, 0.1, 0.9, 0xb9c4d0, 10.3, 1.16, -7.75);       /* حوض */
  CYL(0.05, 0.05, 0.6, 0xc3ccd4, 10.3, 1.45, -8.15);
  /* سفرة */
  F(3.0, 0.12, 2.0, 0x8a5a3b, 8.4, 1.02, 0.6);
  [[7.2, -0.3], [9.6, -0.3], [7.2, 1.5], [9.6, 1.5]].forEach(([tx, tz]) => {
    F(0.16, 1.0, 0.16, 0x6f452a, tx, 0.5, tz);
  });
  [[7.0, 0.6], [9.8, 0.6]].forEach(([cx, cz]) => {
    F(0.9, 0.1, 0.9, 0xb07c4c, cx, 0.5, cz);
    F(0.9, 1.0, 0.12, 0xb07c4c, cx, 1.0, cz + 0.4);
  });
  CYL(0.45, 0.45, 0.35, 0xf2d472, 8.4, 3.2, 0.6, { emissive: 0x8a6a12, emissiveIntensity: 0.8 });

  /* ============ سلم السطح ============ */
  for (let i = 0; i < 9; i++) {
    F(1.7, 0.34 * (i + 1), 0.92, i % 2 ? 0xdcd2c1 : 0xd3c8b6, 2.7, 0.17 * (i + 1), 2.6 - i * 0.92);
  }
  F(0.16, 0.9, 0.16, 0xc9a227, 3.5, 1.0, 2.6);
  F(0.16, 0.9, 0.16, 0xc9a227, 3.5, 2.4, -2.2);

  roomGroup.userData.wardrobe = wardrobe;

  /* ============ الحمام (أوضة منفصلة تحت الأرض) ============ */
  const B = -40;
  F(3.6, 0.2, 5.0, 0xdfe6ea, 0, B - 0.1, 0);
  F(3.6, 2.7, 0.2, 0xeaf1f4, 0, B + 1.35, -2.5);
  F(0.2, 2.7, 5.0, 0xeaf1f4, -1.8, B + 1.35, 0);
  F(0.2, 2.7, 5.0, 0xeaf1f4, 1.8, B + 1.35, 0);
  F(3.6, 0.2, 5.0, 0xf6fbfd, 0, B + 2.75, 0);
  /* دش في الركن الشمال */
  F(1.2, 0.08, 1.2, 0xc3ccd4, -1.0, B + 0.04, -1.85);
  F(0.07, 2.0, 1.2, 0xd7f0ff, -1.62, B + 1.05, -1.85);
  CYL(0.05, 0.05, 0.9, 0xb9c4d0, -1.0, B + 2.1, -2.35);
  F(0.32, 0.09, 0.32, 0xb9c4d0, -1.0, B + 1.68, -2.2);
  /* حوض ومريّة يمين */
  F(0.8, 0.78, 0.46, 0xf4f7fa, 1.0, B + 0.39, -2.2);
  F(0.72, 0.12, 0.42, 0xc3ccd4, 1.0, B + 0.82, -2.2);
  CYL(0.035, 0.035, 0.3, 0xc3ccd4, 1.0, B + 0.96, -2.34);
  F(0.55, 1.0, 0.07, 0xbfe6ff, 1.0, B + 1.72, -2.4, { emissive: 0x6fa9c9, emissiveIntensity: 0.7 });
  F(0.65, 1.12, 0.04, 0xe8dcc6, 1.0, B + 1.72, -2.44);
  /* تواليت في النص */
  F(0.58, 0.4, 0.74, 0xf7fbff, 0.1, B + 0.2, -1.9);
  F(0.66, 0.46, 0.3, 0xeaf1f4, 0.1, B + 0.66, -2.24);
  F(0.46, 0.06, 0.58, 0xdfe6ea, 0.1, B + 0.42, -1.9);
  /* فوطة */
  F(0.05, 0.62, 0.8, 0xf2d472, 1.65, B + 1.35, 0.5);
  const bathLight = new THREE.PointLight(0xfff4e0, 3.2, 9, 2);
  bathLight.position.set(0, B + 2.3, -0.3);
  room.add(bathLight);
})();
let roomAvatar = buildAvatar();
roomAvatar.position.set(-7.6, 0, 0.4);
roomAvatar.rotation.y = Math.PI - 0.2;
room.add(roomAvatar);
function rebuildAvatars() {
  const swap = (old, parent) => {
    const kind = (old && old.userData && old.userData.kind) || 'boy';
    const next = buildAvatar(gender || kind);
    next.position.copy(old.position);
    next.rotation.copy(old.rotation);
    next.visible = old.visible;
    next.scale.copy(old.scale);
    parent.remove(old);
    parent.add(next);
    try { old.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } catch (e) {}
    return next;
  };
  avatar = swap(avatar, world);
  roomAvatar = swap(roomAvatar, room);
  const dressHex = (gender === 'woman') ? 0x5b3f7d : 0x8a5fb0;
  if (avatar.userData.dress) avatar.userData.dress.material = mat(dressHex);
  if (roomAvatar.userData.dress) roomAvatar.userData.dress.material = mat(dressHex);
}

/* ------------------------------------------------------------------ */
/* مراحل ومهمات (مولّدة تلقائيًا، بلا سقف)                            */
/* ------------------------------------------------------------------ */
const SAVE_KEY = 'salamcity.save.v1';
const SAVE_DEFAULT = {
  stage: 1, unlockedStage: 1, missions: {}, bestStage: 1,
  unlocked: { athkar: false, stars: false, chase: false },
};
function cloneDefault() { return JSON.parse(JSON.stringify(SAVE_DEFAULT)); }
function loadSave() {
  try {
    const raw = LSG(SAVE_KEY);
    if (!raw) return cloneDefault();
    return Object.assign(cloneDefault(), JSON.parse(raw));
  } catch (e) { return cloneDefault(); }
}
let save = loadSave();
function persist() {
  try { if (typeof points === 'number') save.points = points; } catch (e) {}
  try { if (typeof starsCollected === 'number') save.stars = starsCollected; } catch (e) {}
  try { if (typeof hasanat === 'number') save.hasanat = hasanat; } catch (e) {}
  try { LSS(SAVE_KEY, JSON.stringify(save)); } catch (e) {}
}

function missionRng(seed) {
  let x = (seed * 2654435761) % 4294967296;
  return () => {
    x = (x * 1103515245 + 12345) % 2147483648;
    return x / 2147483648;
  };
}

/* القوالب: كلها بتشتغل بالميكانيكا الموجودة */
function makeMission(kind, stage, r) {
  const diff = 1 + stage * 0.07;
  if (kind === 'stars') {
    const n = 3 + Math.round(diff * 2 + r() * 4);
    return { type: 'stars', need: n, title: missionTitle.stars(n) };
  }
  if (kind === 'pray') {
    const n = 1 + Math.floor(r() * (1 + stage * 0.04));
    return { type: 'pray', need: n, title: missionTitle.pray(n) };
  }
  if (kind === 'deliver') {
    const n = 1 + Math.floor(r() * 3);
    return { type: 'deliver', need: n, title: missionTitle.deliver(n) };
  }
  if (kind === 'quiz') {
    const n = 1 + Math.floor(r() * 3);
    return { type: 'quiz', need: n, title: missionTitle.quiz(n) };
  }
  /* v17.72: مهمة طوارئ واحدة على الأقل في كل مرحلة — الإسعاف/المطافي/الشرطة */
  if (kind === 'emg') return { type: 'emg', need: 1, title: 'خلّص مهمة طوارئ — إسعاف أو مطافي أو شرطة' };
  if (kind === 'roof') return { type: 'roof', title: 'اطلع السطح واتفرج على المدينة' };
  if (kind === 'kitchen') return { type: 'kitchen', title: 'اتعشى مع العيلة في المطبخ' };
  if (kind === 'night') return { type: 'night', title: 'سوق بالعربية بالليل' };
  if (kind === 'clean') return { type: 'clean', need: 3, title: missionTitle.clean(3) };
  if (kind === 'ride') return { type: 'card', id2: 'ride', title: 'اركب واقرأ دعاء الركوب' };
  if (kind === 'salam') return { type: 'card', id2: 'home-salam', title: 'ادخل البيت وقول «سلام البيت»' };
  if (kind === 'clothes') return { type: 'card', id2: 'new-clothes', title: 'غيّر هدومك عند الدولاب' };
  if (kind === 'leave') return { type: 'card', id2: 'leave-home', title: 'اخرج من البيت بدعاء الخروج' };
  return { type: 'explore', title: 'روح للبحر أو الصحرا وارجع' };
}

const MISSION_POOL = ['stars', 'ride', 'salam', 'leave', 'pray', 'deliver', 'explore', 'quiz', 'night', 'clean', 'emg'];
function stageMissions(stage) {
  const r = missionRng(stage + 11);
  const count = 8 + Math.floor(r() * 8);          /* ٨ – ١٥ مهمة */
  const out = [];
  const mustHave = ['ride', 'salam', 'emg'];
  mustHave.forEach((k) => out.push(makeMission(k, stage, r)));
  const rest = MISSION_POOL.filter((k) => mustHave.indexOf(k) < 0);
  const repeatable = { stars: 1, pray: 1, deliver: 1 };
  const used = {};
  mustHave.forEach((k) => { used[k] = 1; });
  let guard = 0;
  while (out.length < count && guard++ < 200) {
    const k = rest[Math.floor(r() * rest.length)];
    if (used[k] && !repeatable[k]) continue;
    used[k] = (used[k] || 0) + 1;
    out.push(makeMission(k, stage, r));
  }
  /* دمج المهمات المتكررة من نفس النوع في مهمة واحدة بعدّاد أكبر */
  const merged = [];
  const byKind = {};
  out.forEach((m) => {
    const key = m.type + (m.id2 || '');
    if (byKind[key] && (m.need || 1) > 0) {
      byKind[key].need = (byKind[key].need || 1) + (m.need || 1);
      byKind[key].title = byKind[key].title.replace(/\d+/, ar(byKind[key].need));
    } else {
      byKind[key] = m;
      merged.push(m);
    }
  });
  merged.forEach((m) => {
    const n = m.need || 1;
    if (missionTitle[m.type]) m.title = missionTitle[m.type](n);
  });
  return merged.map((m, i) => Object.assign(m, { id: `s${stage}m${i}` }));
}
const stageCache = {};
function currentStage() {
  const st = save.stage;
  if (!stageCache[st]) stageCache[st] = stageMissions(st);
  return { num: st, missions: stageCache[st] };
}
function stageProgress(num) {
  if (!save.missions[num]) save.missions[num] = {};
  return save.missions[num];
}
function missionDone(num, id) {
  const pr = stageProgress(num);
  return pr[id] || 0;
}
function stageComplete(num) {
  const list = stageCache[num] || stageMissions(num);
  return list.every((m) => missionDone(num, m.id) >= (m.need || 1));
}
function stageCounts(num) {
  const list = stageCache[num] || stageMissions(num);
  let done = 0;
  list.forEach((m) => { if (missionDone(num, m.id) >= (m.need || 1)) done++; });
  return { done, total: list.length };
}

function missionEvent(type, payload) {
  const num = save.stage;
  const list = currentStage().missions;
  let changed = false;
  for (const m of list) {
    const need = m.need || 1;
    const cur = missionDone(num, m.id);
    if (cur >= need) continue;
    if (m.type !== type) continue;
    if (m.id2 && payload !== m.id2) continue;
    stageProgress(num)[m.id] = cur + 1;
    try { dayMission(); } catch (e) {}
    changed = true;
    beep(1040, 0.07, 'sine', 0.08);
  }
  if (!changed) return;
  persist();
  renderMissions();
  if (stageComplete(num)) completeStage(num);
}

function completeStage(num) {
  const reward = 20 + num * 5;
  points += reward;
  starsCollected = Math.min(stars.length, starsCollected + 2);
  save.unlockedStage = Math.max(save.unlockedStage, num + 1);
  save.bestStage = Math.max(save.bestStage, num);
  save.unlocked.athkar = save.unlocked.athkar || num + 1 >= 3;
  save.unlocked.stars = save.unlocked.stars || num + 1 >= 5;
  save.unlocked.chase = save.unlocked.chase || num + 1 >= 8;
  save.stage = num + 1;
  persist();
  updateHud();
  beep(880, 0.12, 'sine', 0.12);
  beep(1170, 0.16, 'sine', 0.11, 0.12);
  beep(1560, 0.24, 'sine', 0.1, 0.26);
  const stageMsg = `خلصت المرحلة ${wordsFusha(ar(num))}! ${ar(reward)} نقطة زيادة — المرحلة ${wordsFusha(ar(num + 1))} اتفتحت`;
  if (performance.now() - lastToastAt < 2600) toastLater(stageMsg, 2900, 3200);
  else toast(stageMsg, 3200);
  placeMissionMarker();
  renderMissions();
}

/* علامة التوصيل */
let missionMarker = null;
function buildMissionMarker() {
  const g = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.22, 8, 28),
    new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0xc9a227, emissiveIntensity: 1.1 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.18;
  g.add(ring);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 9, 8),
    new THREE.MeshBasicMaterial({ color: 0xf2d472, transparent: true, opacity: 0.18 }));
  beam.position.y = 4.5;
  g.add(beam);
  g.userData.ring = ring;
  g.visible = false;
  world.add(g);
  return g;
}
function placeMissionMarker() {
  if (!missionMarker) missionMarker = buildMissionMarker();
  const hasDeliver = currentStage().missions.some((m) => m.type === 'deliver' && missionDone(save.stage, m.id) < (m.need || 1));
  if (!hasDeliver) { missionMarker.visible = false; return; }
  const r = missionRng(save.stage * 31 + 5);
  const rx = ROADS[Math.floor(r() * ROADS.length)];
  const rz = ROADS[Math.floor(r() * ROADS.length)];
  missionMarker.position.set(rx + 9, 0, rz + 9);
  missionMarker.visible = true;
}
function updateMissionMarker(dt) {
  if (!missionMarker || !missionMarker.visible) return;
  missionMarker.userData.ring.rotation.z += dt * 1.4;
  const d = Math.hypot(carState.pos.x - missionMarker.position.x, carState.pos.z - missionMarker.position.z);
  if (d < 5.5) {
    missionEvent('deliver');
    placeMissionMarker();
  }
}

/* واجهة المهمات */

/* ===== v17.15 — مهمة الصبح: سلسلة يومي بتعلّم أذكار الصبح (بلوك معزول) ===== */
/* v17.16: المهام بقت من ملف بيانات missions.json — مش من كود.
   عشان تضيف مهمة: ضيف عنصر في الملف، مفيش حاجة هنا بتتغير. */
const MISSIONS_FALLBACK = [{ id: 'morning', title: 'مهمة الصبح', steps: [
  { dhikr: 'wake', where: 'أوضتك', place: 'room:bed' },
  { dhikr: 'toilet-in', where: 'الحمام', place: 'room:bath' },
  { dhikr: 'wudu', where: 'الحمام', place: 'room:bath' },
  { dhikr: 'mosque-in', where: 'الجامع', place: 'city:mosque' },
  { dhikr: 'home-salam', where: 'البيت', place: 'city:home' },
] }];
let MISSION_DATA = { missions: MISSIONS_FALLBACK };
let ADULT_DATA = { missions: [] };
/* v17.18: خريطة السيناريوهات — كل ذكر في الملف الموسّع له scene، ودي أماكنه في المدينة */
const SCENE_PLACES = {
  'مسجد':      { where: 'الجامع',        room: false, get x() { return MOSQUE.x; }, get z() { return MOSQUE.doorZ - 2; } },
  'بيت':       { where: 'البيت',         room: false, get x() { return HOME.x; },   get z() { return HOME.z + 3; } },
  'أوضة':      { where: 'أوضتك',         room: true,  x: -9.6, z: -5.4 },
  'مدرسة':     { where: 'المدرسة',       room: false, x: 75, z: 47.6 },
  'حديقة':     { where: 'الحديقة',       room: false, x: 66, z: -5.5 },
  'سوق':       { where: 'السوبر ماركت',  room: false, x: 10.5, z: -7.6 },
  'مستشفى':    { where: 'المستشفى',      room: false, x: 45, z: 15 },
  'بحر':       { where: 'البحر',         room: false, x: 95, z: 0 },
  'صحراء':     { where: 'الصحرا',        room: false, x: -95, z: 0 },
};
/* v17.19: مهام بأسماء حقيقية. الذكر بيتحط في مكانه الطبيعي بس،
   واللي مالوش مكان طبيعي بيتقدم كـ«موقف» من غير مشي. */
const PLACE_RE = /دخول|الخروج|الوضوء|المسجد|الجامع|السوق|البيت|الخلاء|الحمام|الركوب|النوم|الاستيقاظ|الجمعة|الأذان|الإقامة/;
const SITUATIONS = [
  { id: 'sit-tired',  title: 'لما تكون تعبان',        re: /مرض|وجع|تعب|شفاء|عافية|سقم|ألم/ },
  { id: 'sit-scared', title: 'لما تخاف أو تضيق',      re: /خوف|حزن|هم|كرب|ضيق|غم|تشاؤم|وسوسة|شيطان/ },
  { id: 'sit-money',  title: 'لما تحتاج رزق',         re: /مال|دين|رزق|فقر|بركة|قرض|غنى/ },
  { id: 'sit-travel', title: 'مسافر',                  re: /سفر|طريق|ركوب|مركب|دابة|مطار|قطر|بحر/ },
];
function buildAutoMissions() {
  const out = [];
  if (MISSION_DATA && MISSION_DATA.complete) {
    /* الملف الكامل شغال: مفيش توليد. شبكة أمان: أي ذكر مش مذكور يتحط في مهمة لوحده */
    try {
      const used = new Set();
      (MISSION_DATA.missions || []).forEach((mm) => (mm.steps || []).forEach((st) => {
        if (st.dhikr) used.add(st.dhikr);
        (st.alt || []).forEach((x) => used.add(x));
      }));
      const orphans = ((typeof ADHKAR !== 'undefined' && ADHKAR.adhkar) || []).filter((d) => !used.has(d.id));
      if (orphans.length) {
        out.push({
          id: 'orphans', title: 'أذكار كمان', auto: true, situation: true,
          steps: orphans.map((d) => ({ dhikr: d.id, where: 'أي مكان', place: false }))
        });
      }
    } catch (e) {}
    return out;
  }
  const all = ((typeof ADHKAR !== 'undefined' && ADHKAR.adhkar) || []).slice();
  const used = new Set();
  /* أ) أذكار الأماكن: المكان اللي ليها علاقة حقيقية بالذكر بس */
  const placeNames = {
    'مسجد': 'في المسجد', 'بيت': 'في البيت', 'أوضة': 'في أوضتك', 'مدرسة': 'في المدرسة',
    'حديقة': 'في الحديقة', 'سوق': 'في السوق', 'مستشفى': 'في المستشفى',
    'بحر': 'على البحر', 'صحراء': 'في الصحرا',
  };
  Object.keys(placeNames).forEach((sc) => {
    const list = all.filter((d) => (d.scene === sc) && PLACE_RE.test(d.title || ''));
    if (!list.length) return;
    list.forEach((d) => used.add(d.id));
    out.push({
      id: 'place-' + sc,
      title: placeNames[sc],
      auto: true,
      steps: list.map((d) => ({ dhikr: d.id, where: SCENE_PLACES[sc].where, scene: sc, place: true }))
    });
  });
  /* ب) المسافر: كل أذكار السفر حتى لو مكانها مطار أو محطة — في محطة القطار */
  const travel = all.filter((d) => !used.has(d.id) && /سفر|مطار|قطر|ركوب|مركب|دابة/.test((d.title || '') + ' ' + (d.scene || '')));
  if (travel.length) {
    travel.forEach((d) => used.add(d.id));
    travel.slice(0, 8).forEach(() => {});
    out.push({
      id: 'travel', title: 'مسافر', auto: true,
      steps: travel.slice(0, 8).map((d) => ({ dhikr: d.id, where: 'محطة القطار', scene: 'قطر', place: false }))
    });
  }
  /* ج) المواقف: بطاقة موقف بدون مشي */
  SITUATIONS.forEach((S) => {
    const list = all.filter((d) => !used.has(d.id) && S.re.test((d.title || '') + ' ' + (d.text || '').slice(0, 60)));
    if (!list.length) return;
    list.forEach((d) => used.add(d.id));
    out.push({
      id: S.id, title: S.title, auto: true, situation: true,
      steps: list.map((d) => ({ dhikr: d.id, where: 'أي مكان', place: false }))
    });
  });
  /* د) باقي المواقف الشائعة */
  const MORE = [
    { id: 'sit-newborn', title: 'مولود جديد', re: /مولود|الوليد|المولود/ },
    { id: 'sit-rain',    title: 'لما تشتي الدنيا', re: /مطر|الريح|الرعد|البرق|السحاب/ },
    { id: 'sit-food',    title: 'وقت الأكل', re: /الطعام|الأكل|الفطار|السحور|الشرب/ },
    { id: 'sit-guest',   title: 'الضيف والعطاس', re: /ضيف|عطس|العاطس|السلام على/ },
    { id: 'sit-anger',   title: 'لما تزعل', re: /غضب|الغضب|زعل|الشيطان|وسوسة/ },
    { id: 'sit-moon',    title: 'الهلال والليل', re: /الهلال|رأى الهلال|الليل|النوم/ },
    { id: 'sit-praise',  title: 'لما تسمع خبر حلو', re: /مدح|فرح|سرور|بشرى|خير/ },
    { id: 'sit-permit',  title: 'الاستئذان', re: /استئذان|أستأذن|الدخول على/ },
    { id: 'sit-hardship', title: 'الكرب والهمّ', re: /كرب|همّ|الهم|الغم|الشدة|المصيبة/ },
    { id: 'sit-doubt',   title: 'لما تحتار', re: /الشك|الوسوسة|الخاطر|القدر|القضاء/ },
    { id: 'sit-ruqya',   title: 'الرقية والشفاء', re: /الرقية|رقية|العين|الحسد|الشفاء|المريض/ },
    { id: 'sit-istighfar', title: 'الاستغفار', re: /استغفر|الاستغفار|التوبة|الذنب/ },
  ];
  MORE.forEach((S) => {
    const list = all.filter((d) => !used.has(d.id) && S.re.test((d.title || '') + ' ' + (d.text || '').slice(0, 80)));
    if (!list.length) return;
    list.forEach((d) => used.add(d.id));
    out.push({ id: S.id, title: S.title, auto: true, situation: true,
      steps: list.map((d) => ({ dhikr: d.id, where: 'أي مكان', place: false })) });
  });
  /* هـ) اللي فاضل: يتجمّع بأقرانه (نفس البادئة = بدائل لنفس الذكر) في مهمة واحدة */
  const left = all.filter((d) => !used.has(d.id));
  const groups = {};
  left.forEach((d) => {
    const k = (d.id || '').split('-')[0] || 'other';
    (groups[k] = groups[k] || []).push(d);
  });
  const steps = Object.keys(groups).map((k) => {
    const g = groups[k];
    return { dhikr: g[0].id, alt: g.slice(1).map((x) => x.id), where: 'أي مكان', place: false };
  });
  const parts = Math.ceil(steps.length / 6);
  for (let i = 0; i < steps.length; i += 6) {
    const chunk = steps.slice(i, i + 6);
    const n = i / 6 + 1;
    out.push({
      id: 'more-' + n,
      title: 'أذكار كمان' + (parts > 1 ? (n === 1 ? ' · الأول' : n === 2 ? ' · التاني' : ' · ' + ar(n)) : ''),
      auto: true, situation: true, steps: chunk
    });
  }
  return out;
}
const PLACE_PTS = {
  'room:bed':  { where: 'أوضتك', room: true,  x: -9.6, z: -5.4 },
  'room:bath': { where: 'الحمام', room: true,  x: 0, z: -37.2 },
  'city:mosque': { where: 'الجامع', room: false, get x() { return MOSQUE.x; }, get z() { return MOSQUE.doorZ - 2; } },
  'city:home':   { where: 'البيت',  room: false, get x() { return HOME.x; },   get z() { return HOME.z + 3; } },
  'city:market': { where: 'السوبر ماركت', room: false, x: 10.5, z: -7.6 },
  'city:school': { where: 'المدرسة', room: false, x: 75, z: 47.6 },
  'city:hospital': { where: 'المستشفى', room: false, x: 45, z: 15 },
  'city:park': { where: 'الحديقة', room: false, x: 66, z: -5.5 },
  'city:airport': { where: 'المطار', room: false, x: 108, z: 78, look: { x: 108, z: 110 } },
  'city:sea': { where: 'البحر', room: false, x: 116, z: 0, look: { x: 121.5, z: 0 } },
  'city:desert': { where: 'الصحرا', room: false, x: -116, z: 0, look: { x: -122, z: 0 } },
};
function stepPlace(st) {
  if (typeof st.place === 'string' && PLACE_PTS[st.place]) return PLACE_PTS[st.place];
  const sc = st.scene || (byId[st.card] || {}).scene || (byId[st.card] || {}).situation;
  const p = SCENE_PLACES[sc];
  if (p) return p;
  if (st.card === 'mosque-in') return SCENE_PLACES['مسجد'];
  if (st.card === 'home-salam') return SCENE_PLACES['بيت'];
  return SCENE_PLACES['أوضة'];
}
function stepNear() {
  const m = morningState();
  if (!m.on) return false;
  const st = missionSteps()[m.step];
  if (!st) return false;
  /* v17.48: خطوات عربيات الطوارئ بتتحسب وانت راكب العربية الصح */
  if (st.vehicle) {
    if (mode !== 'drive' || activeVehicle !== st.vehicle) return false;
    if (st.place === false) return true;
    const p = stepPlace(st);
    try { return Math.hypot(carState.pos.x - p.x, carState.pos.z - p.z) < 11; } catch (e) { return false; }
  }
  if (mode === 'drive') return false;
  if (st.place === false) return true;
  const p = stepPlace(st);
  const inRoom = (mode === 'room');
  if (!!p.room !== inRoom) return false;
  try {
    /* v17.46: وانت راكب مركب الصيد الخطوة بتتحسب كمان (كانت بتتقفل) */
    const here = (mode === 'boat') ? BOAT : walkState.pos;
    const dx = here.x - p.x, dz = here.z - p.z;
    return Math.hypot(dx, dz) < 11;
  } catch (e) { return false; }
}
function runStep() {
  const m = morningState();
  if (!m.on) return false;
  const st = missionSteps()[m.step];
  if (!st) return false;
  morningPick(st, () => {
    morningPass = true;
    try { showCard(st.card); } finally { morningPass = false; }
    morningStepDone();
  });
  return true;
}
const STEPBTN_BASE = 'position:fixed;z-index:39;background:#f2d472;color:#1a1206;' +
  'border:0;border-radius:16px;padding:12px 16px;font:800 16px "Noto Naskh Arabic",system-ui;box-shadow:0 4px 14px rgba(0,0,0,.35);';
/* v17.42: بندور على أوله مكان فاضي — كان بيغطّي زرار «ارمي» */
const STEPBTN_SPOTS = ['right:14px;bottom:300px', 'right:14px;bottom:378px', 'right:14px;bottom:240px',
  'left:14px;bottom:200px', 'left:14px;bottom:276px', 'right:14px;bottom:452px', 'right:14px;bottom:210px'];
function stepBtnFit(b) {
  const others = [...document.querySelectorAll('button, #miniMapWrap, #morningPill, #walkPad')]
    .filter((x) => x !== b).map((x) => x.getBoundingClientRect()).filter((r) => r.width > 2 && r.height > 2);
  for (const spot of STEPBTN_SPOTS) {
    b.style.cssText = STEPBTN_BASE + spot;
    const r = b.getBoundingClientRect();
    const hit = others.some((q) => Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left)) * Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top)) > 0);
    if (!hit) return spot;
  }
  return STEPBTN_SPOTS[0];
}
function stepBtnTick() {
  try {
    let b = document.getElementById('stepBtn');
    const on = (mode === 'walk' || mode === 'boat' || mode === 'drive') && stepNear();
    if (!b) {
      if (!on) return;
      b = document.createElement('button');
      b.id = 'stepBtn';
      b.style.cssText = STEPBTN_BASE + STEPBTN_SPOTS[0];
      b.textContent = 'كمّل الخطوة';
      b.addEventListener('click', () => { initAudio(); runStep(); });
      document.body.appendChild(b);
    }
    b.style.display = on ? 'block' : 'none';
    if (on && !b.dataset.fit) { b.dataset.fit = stepBtnFit(b); }
  } catch (e) {}
}
setInterval(stepBtnTick, 400);
function openSteps(mm) {
  try {
    let box = document.getElementById('stepsBox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'stepsBox';
      box.style.cssText = 'position:fixed;inset:0;z-index:95;display:none;align-items:center;justify-content:center;background:rgba(6,12,20,.78);padding:16px';
      document.body.appendChild(box);
    }
    const act = activeMission();
    const isActive = act && act.id === mm.id;
    const doneN = isActive ? morningState().step : 0;
    const rows = (mm.steps || []).map((st, i) => {
      const d = byId[st.dhikr] || {};
      const ok = isActive && i < doneN;
      const mark = ok
        ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;background:#ffd75e">${CHECK_SVG}</span>`
        : `<span style="display:inline-flex;width:20px;height:20px;border-radius:50%;border:2px solid rgba(255,255,255,.22)"></span>`;
      return `<div style="display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid rgba(255,255,255,.08)">
        ${mark}
        <span style="color:#ffd75e;font-weight:800;min-width:22px">${ar(i + 1)}</span>
        <span style="flex:1${ok ? ';color:#8fa3bb' : ''}">${d.title || st.label || st.where || st.dhikr || 'خطوة'}</span>
        <span style="color:#9fb0c8;font-size:13px">${st.where || ''}</span></div>`;
    }).join('');
    box.innerHTML = `<div style="background:#12212e;border:2px solid #ffd75e;border-radius:18px;padding:16px;width:100%;max-width:430px;max-height:80vh;overflow:auto;color:#fff;font:700 15px/1.6 "Noto Naskh Arabic",system-ui">
      <div style="color:#ffd75e;font-size:19px;margin-bottom:10px">${mm.title} — ${stepsWord((mm.steps || []).length)}</div>${rows}
      <button id="stepsStart" style="margin-top:12px;width:100%;padding:12px;border-radius:14px;border:0;background:#f2d472;color:#1a1206;font:800 16px "Noto Naskh Arabic",system-ui">ابدأ</button>
      <button id="stepsClose" style="margin-top:8px;width:100%;padding:10px;border-radius:14px;border:1px solid #4a6a86;background:#1b3145;color:#fff;font:700 15px "Noto Naskh Arabic",system-ui">تمام</button></div>`;
    box.style.display = 'flex';
    box.querySelector('#stepsClose').addEventListener('click', () => { box.style.display = 'none'; });
    box.querySelector('#stepsStart').addEventListener('click', () => {
      box.style.display = 'none';
      save.missionId = mm.id;
      morningStart();
      const mp = document.getElementById('missionsPanel'); if (mp) mp.classList.add('hidden');
    });
  } catch (e) {}
}
function audienceNow() { return save.audience === 'adults' ? 'adults' : 'kids'; }
function setAudience(v) {
  save.audience = v === 'adults' ? 'adults' : 'kids';
  save.missionId = null;
  /* v17.34: تقدّم المهمة ميتسرّبش بين العوالم */
  const m = morningState();
  m.on = false;
  m.step = 0;
  morningPass = false;
  persist();
  renderMissions();
  morningHud();
  return audienceNow();
}
function missionList() {
  if (audienceNow() === 'adults') return (ADULT_DATA.missions || []);
  return (MISSION_DATA.missions || MISSIONS_FALLBACK).concat(buildAutoMissions());
}
function activeMission() {
  const id = save.missionId || 'morning';
  return missionList().find((m) => m.id === id) || missionList()[0];
}
function missionSteps() {
  const m = activeMission();
  return (m.steps || []).map((st) => Object.assign({ card: st.dhikr, mark: st.where }, st));
}
async function loadAdultMissions() {
  try {
    const r = await fetchT('missions-adults.json?v=17.73', { cache: 'no-cache' }, 6000);
    const d = await r.json();
    if (d && Array.isArray(d.missions) && d.missions.length) ADULT_DATA = d;
  } catch (e) {}
  return ADULT_DATA;
}
async function loadMissions() {
  try {
    const r = await fetchT('missions.json?v=17.73', { cache: 'no-cache' }, 6000);
    const d = await r.json();
    if (d && Array.isArray(d.missions) && d.missions.length) MISSION_DATA = d;
  } catch (e) {}
  return MISSION_DATA;
}
/* نص التوجيه: في السهل بنقول اسم الذكر، وفي الأصعب بنقول المكان بس */
function stepHint(st) {
  const d = byId[st.card] || {};
  const title = d.title || '';
  const lvl = diffLevel();
  /* v17.48: خطوات عربيات الطوارئ */
  if (st.vehicle) {
    if (mode !== 'drive') return 'اركب ' + (VEH_NAME[st.vehicle] || 'عربية الطوارئ') + ' الأول';
    if (activeVehicle !== st.vehicle) return 'المهمة دي بـ«' + (VEH_NAME[st.vehicle] || 'عربية الطوارئ') + '» — بدّل المركبة';
  }
  if (!title) return st.label || st.where || 'كمّل الخطوة';
  if (st.sit) {
    if (lvl === 0) return `إنت ${st.where} — ${isGirl() ? 'قولي' : 'قول'} ${title}`;
    return `إنت ${st.where} — إيه الذكر اللي يتقال هنا؟`;
  }
  if (lvl === 0) {
    return isGirl()
      ? `روحي ${st.where} وقولي ${title}`
      : `روح ${st.where} وقول ${title}`;
  }
  return isGirl() ? `روحي ${st.where} — إيه الذكر اللي يتقال هنا؟` : `روح ${st.where} — إيه الذكر اللي يتقال هنا؟`;
}
function mHint(st) { return stepHint(st); }
function stepsWord(n) {
  if (n === 0) return 'مفيش خطوات';
  if (n === 1) return 'خطوة واحدة';
  if (n === 2) return 'خطوتين';
  if (n <= 10) return ar(n) + ' خطوات';
  return ar(n) + ' خطوة';
}
/* ٠ سهل · ١ متوسط · ٢ متقدم */
function diffLevel() { return clamp(save.diff | 0, 0, 2); }
function diffName() { return ['سهل', 'متوسط', 'متقدم'][diffLevel()]; }
function cycleDiff() {
  save.diff = (diffLevel() + 1) % 3;
  persist();
  renderMissions();
  morningHud();
  try { const db = document.getElementById('diffBtn'); if (db) db.textContent = 'الصعوبة: ' + diffName(); } catch (e) {}
  toast('الصعوبة: ' + diffName(), 2200);
  return diffName();
}
function morningState() {
  if (!save.morning) save.morning = { on: false, step: 0, stars: 0 };
  return save.morning;
}
function morningOn() { const m = morningState(); return !!m.on && m.step < missionSteps().length; }
/* v17.43: الطفل بيوصل المكان ووشّه ناحيته — كان بيوصل الكاميرا بضهرها للمبنى */
function orientToPlace(st) {
  try {
    const p = st && stepPlace(st);
    if (!p || p.room) return false;
    const lk = p.look || p;
    const dx = lk.x - walkState.pos.x, dz = lk.z - walkState.pos.z;
    if (Math.hypot(dx, dz) < 1) return false;
    if (Math.hypot(p.x - walkState.pos.x, p.z - walkState.pos.z) > 26) return false;
    walkState.yaw = Math.atan2(dx, dz);
    return true;
  } catch (e) { return false; }
}
function morningStart() {
  const m = morningState();
  m.on = true; m.step = 0;
  try { orientToPlace(missionSteps()[0]); } catch (e) {}
  persist();
  morningHud();
  renderMissions();
  try { emgStart(); } catch (e) { console.warn('emgStart', e && e.message); }
  toast((activeMission().title || 'مهمة') + ' بدأت — ' + mHint(missionSteps()[0]), 4600);
  return 'started';
}
/* لوحة صغيرة بتفضل على الشاشة تقول للطفل هو فين في السلسلة */
function morningHud() {
  let b = document.getElementById('morningPill');
  if (!b) {
    b = document.createElement('div');
    b.id = 'morningPill';
    b.style.cssText = 'position:fixed;bottom:292px;left:50%;transform:translateX(-50%);z-index:38;' +
      'background:rgba(18,33,46,.92);border:2px solid #ffd75e;border-radius:14px;padding:7px 14px;' +
      'color:#fff;font:700 15px/1.5 "Noto Naskh Arabic",system-ui,sans-serif;text-align:center;' +
      'max-width:76vw;pointer-events:none;display:none';
    document.body.appendChild(b);
  }
  const m = morningState();
  /* v17.47: بعد ما المهمة تخلص الـpill كان بيختفي والعدّاد يفضل «٠ من ١» — بقى يقول «١ من ١» ٣ ثواني */
  if (!morningOn()) {
    if (m.flashUntil && performance.now() < m.flashUntil) {
      b.style.display = 'block';
      b.innerHTML = `<span style="color:#ffd75e">${m.flashTitle || 'مهمة'} · ${ar(m.flashStep || 0)} من ${ar(m.flashTotal || 0)}</span><br>خلصت المهمة — خدت نجمة ⭐`;
      morningMarker(false);
      return;
    }
    b.style.display = 'none'; morningMarker(false); return;
  }
  b.style.display = 'block';
  b.innerHTML = `<span style="color:#ffd75e">${activeMission().title || 'مهمة'} · ${ar(m.step)} من ${ar(missionSteps().length)}</span><br>${mHint(missionSteps()[m.step])}`;
  /* v17.42: سهم الملاحة بيوجّه الطفل لمكان الخطوة نفسه (كان بيشاور على مكان تاني) */
  try {
    const st = missionSteps()[m.step];
    const p = st ? stepPlace(st) : null;
    if (p && !p.room) { navPoint = { x: p.x, z: p.z, label: p.where || p.name || 'هنا' }; MM.key = ''; }
  } catch (e) {}
  morningMarker(diffLevel() < 2);
}
/* علامة مكتوبة فوق المكان اللي المفروض يروحه */
let mMarkWorld = null, mMarkRoom = null;
function morningMarker(on) {
  try {
    if (!on) {
      if (mMarkWorld) mMarkWorld.visible = false;
      if (mMarkRoom) mMarkRoom.visible = false;
      return;
    }
    const m = morningState();
    const st = missionSteps()[m.step];
    const mk = (txt) => {
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 140;
      const q = cv.getContext('2d');
      q.fillStyle = 'rgba(18,33,46,.94)'; q.fillRect(0, 0, 512, 140);
      q.strokeStyle = '#ffd75e'; q.lineWidth = 8; q.strokeRect(6, 6, 500, 128);
      q.fillStyle = '#ffd75e'; q.textAlign = 'center'; q.textBaseline = 'middle';
      q.font = 'bold 76px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText(txt, 256, 72);
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace;
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthWrite: false }));
      sp.scale.set(5.2, 1.42, 1);
      return sp;
    };
    const city = (st.card === 'mosque-in' || st.card === 'home-salam');
    const pp = stepPlace(st);
    const placeMark = !!(st.place && PLACE_PTS[st.place] && pp && !pp.room);
    if (city || placeMark) {
      const txt = st.mark || (pp && pp.where) || 'هنا';
      if (!mMarkWorld || mMarkWorld.userData.txt !== txt) {
        if (mMarkWorld) {
          world.remove(mMarkWorld);
          try {
            if (mMarkWorld.material) { if (mMarkWorld.material.map) mMarkWorld.material.map.dispose(); mMarkWorld.material.dispose(); }
            if (mMarkWorld.geometry) mMarkWorld.geometry.dispose();
          } catch (e) {}
        }
        mMarkWorld = mk(txt);
        mMarkWorld.userData.txt = txt;
        world.add(mMarkWorld);
      }
      const pos = city
        ? (st.card === 'mosque-in' ? { x: MOSQUE.x, y: 4.6, z: MOSQUE.doorZ - 1.2 } : { x: HOME.x, y: 4.6, z: HOME.z + 2 })
        : { x: pp.x, y: 5.4, z: pp.z };
      mMarkWorld.position.set(pos.x, pos.y, pos.z);
      mMarkWorld.visible = true;
      if (mMarkRoom) mMarkRoom.visible = false;
    } else {
      if (!mMarkRoom) { mMarkRoom = mk(st.mark); roomGroup.add(mMarkRoom); }
      const pos = st.card === 'wake' ? { x: -9.6, y: 2.4, z: -5.4 } : { x: 0, y: -37.2, z: -1.6 };
      mMarkRoom.position.set(pos.x, pos.y, pos.z);
      mMarkRoom.visible = true;
      if (mMarkWorld) mMarkWorld.visible = false;
    }
  } catch (e) {}
}
/* سؤال اختيار قبل البطاقة: إيه الذكر الصح في المكان ده؟ */
let morningBox = null;
/* v17.16: المستوى المتقدم — ترتيب كلمات الذكر بالضغط بالترتيب */
function ensureBox() {
  if (!morningBox) {
    morningBox = document.createElement('div');
    morningBox.id = 'morningPick';
    morningBox.style.cssText = 'position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;' +
      'background:rgba(6,12,20,.72);padding:18px';
    document.body.appendChild(morningBox);
  }
  morningBox.innerHTML = '';
  return morningBox;
}
function orderPick(step, right, ok) {
  const src = (right.short || right.text || '').trim();
  const words = src.split(/\s+/).filter(Boolean);
  if (words.length < 4) return false;
  const k = Math.ceil(words.length / 3);
  const chunks = [];
  for (let i = 0; i < words.length; i += k) chunks.push(words.slice(i, i + k).join(' '));
  if (chunks.length < 2) return false;
  const box = ensureBox();
  const card = document.createElement('div');
  card.style.cssText = 'background:#12212e;border:2px solid #ffd75e;border-radius:18px;padding:16px;width:100%;max-width:420px;' +
    'color:#fff;font:700 17px/1.6 "Noto Naskh Arabic",system-ui,sans-serif;text-align:center';
  const whereTxtO = step.sit ? `إنت ${step.where}` : `إنت في ${step.where}`;
  card.innerHTML = `<div style="color:#ffd75e;font-size:19px;margin-bottom:6px">${whereTxtO} — رتّب الذكر</div>` +
    '<div id="mHint" style="color:#9fb0c8;font-size:15px;min-height:22px;margin-bottom:8px">دوس على أول جزء، وبعده اللي بعده</div>' +
    '<div id="mDone" style="color:#ffd75e;font-size:16px;min-height:26px;margin-bottom:8px"></div>';
  const hintEl = () => card.querySelector('#mHint');
  const doneEl = () => card.querySelector('#mDone');
  let next = 0;
  shuffle(chunks.map((c, i) => ({ c, i }))).forEach((o) => {
    const btn = document.createElement('button');
    btn.textContent = o.c;
    btn.style.cssText = 'display:block;width:100%;margin:8px 0;padding:12px;border-radius:12px;border:1px solid #4a6a86;' +
      'background:#1b3145;color:#fff;font:700 15px/1.5 "Noto Naskh Arabic",system-ui,sans-serif;text-align:right';
    btn.addEventListener('click', () => {
      if (o.i === next) {
        next += 1;
        btn.style.background = '#1f4d33';
        btn.style.borderColor = '#3f8f6f';
        btn.disabled = true;
        doneEl().textContent = chunks.slice(0, next).join(' ');
        if (next >= chunks.length) {
          box.style.display = 'none';
          try { beep(880, 0.08, 'sine', 0.06); } catch (e) {}
          ok();
        } else {
          hintEl().textContent = 'تمام — كمان الجزء اللي بعده';
        }
      } else {
        hintEl().textContent = 'مش ده الجزء اللي بعده — جرّب تاني';
      }
    });
    card.appendChild(btn);
  });
  const skip = document.createElement('button');
  skip.textContent = 'بعدين';
  skip.style.cssText = 'margin-top:10px;background:none;border:0;color:#9fb0c8;font:700 15px/1.4 "Noto Naskh Arabic",system-ui,sans-serif;text-decoration:underline';
  skip.addEventListener('click', () => { box.style.display = 'none'; });
  card.appendChild(skip);
  box.appendChild(card);
  box.style.display = 'flex';
  return true;
}
function morningPick(step, ok) {
  const right = byId[step.card];
  if (!right) { ok(); return; }
  if (diffLevel() === 2 && orderPick(step, right, ok)) return;
  const nOpt = diffLevel() === 0 ? 2 : 4;   /* سهل ٣ اختيارات · متوسط ومتقدم ٥ */
  const others = shuffle(ADHKAR.adhkar.filter((d) => d.id !== step.card)).slice(0, nOpt);
  const opts = shuffle([right].concat(others));
  const box = ensureBox();
  const card = document.createElement('div');
  card.style.cssText = 'background:#12212e;border:2px solid #ffd75e;border-radius:18px;padding:16px;width:100%;max-width:420px;' +
    'color:#fff;font:700 17px/1.6 "Noto Naskh Arabic",system-ui,sans-serif;text-align:center';
  const whereTxt = step.sit ? `إنت ${step.where}` : `إنت في ${step.where}`;
  /* v17.49: خطوة ممكن تيجي بنص سؤال جاهز مربوط بالمشهد */
  const headTxt = step.prompt || whereTxt;
  card.innerHTML = `<div style="color:#ffd75e;font-size:19px;margin-bottom:6px">${headTxt} — تقول إيه؟</div>` +
    '<div id="mHint" style="color:#9fb0c8;font-size:15px;min-height:22px;margin-bottom:8px"></div>';
  const hint = () => card.querySelector('#mHint');
  opts.forEach((d) => {
    const b = document.createElement('button');
    b.textContent = d.title;
    b.style.cssText = 'display:block;width:100%;margin:8px 0;padding:12px;border-radius:12px;border:1px solid #4a6a86;' +
      'background:#1b3145;color:#fff;font:700 16px/1.4 "Noto Naskh Arabic",system-ui,sans-serif';
    b.addEventListener('click', () => {
      if (d.id === step.card) {
        box.style.display = 'none';
        try { beep(880, 0.08, 'sine', 0.06); } catch (e) {}
        ok();
      } else {
        hint().textContent = 'مش ده — فكّر تاني، ' + whereTxt + '، جرّب تاني';
      }
    });
    card.appendChild(b);
  });
  const skip = document.createElement('button');
  skip.textContent = 'بعدين';
  skip.style.cssText = 'margin-top:10px;background:none;border:0;color:#9fb0c8;font:700 15px/1.4 "Noto Naskh Arabic",system-ui,sans-serif;text-decoration:underline';
  skip.addEventListener('click', () => { box.style.display = 'none'; });
  card.appendChild(skip);
  box.appendChild(card);
  box.style.display = 'flex';
}
let morningPass = false;
function morningGate(id) {
  if (morningPass) return false;
  const m = morningState();
  if (!m.on || m.step >= missionSteps().length) return false;
  if (missionSteps()[m.step].card !== id) return false;
  const step = missionSteps()[m.step];
  pendingAlt = (step.alt && step.alt.length) ? step.alt.slice() : null;
  morningPick(step, () => {
    morningPass = true;
    try { showCard(id); } finally { morningPass = false; }
    morningStepDone();
  });
  return true;
}
function morningStepDone() {
  const m = morningState();
  try { emgStepDone(missionSteps()[m.step]); } catch (e) { console.warn('emgStep', e && e.message); }
  m.step += 1;
  persist();
  if (m.step >= missionSteps().length) { morningFinish(); return; }
  morningHud();
  renderMissions();
  toast('تمام! الخطوة اللي بعدها: ' + mHint(missionSteps()[m.step]), 3600);
}
const EMG_MISSION_IDS = ['ambulance', 'fire', 'police', 'justice'];
function morningFinish() {
  const m = morningState();
  const act0 = activeMission();
  const emgDone = !!(act0 && EMG_MISSION_IDS.indexOf(act0.id) >= 0);
  try { save.done = save.done || {}; const id = activeMission().id; save.done[id] = (save.done[id] || 0) + 1; } catch (e) {}
  /* v17.47: نسجّل عدد الخطوات اللي خلصت قبل ما نصفّرها، عشان الـpill يقول «١ من ١» */
  m.flashTitle = (activeMission() && activeMission().title) || 'مهمة';
  m.flashStep = missionSteps().length;
  m.flashTotal = missionSteps().length;
  m.flashUntil = performance.now() + 3000;
  m.on = false;
  /* v17.72: نجمة «مهمة الصبح» للمهمة العادية بس — مهمة الطوارئ بتحسب في تقدم
     المرحلة بدل ما تدي نجمة صبح تانية لنفس السبب */
  if (!emgDone) m.stars = (m.stars || 0) + 1;
  m.step = 0;
  points += 15;
  try { updateHud(); } catch (e) {}
  try { saveMoney(); } catch (e) {}
  persist();
  morningHud();
  renderMissions();
  if (emgDone) { try { missionEvent('emg'); } catch (e) { console.warn('emg event', e && e.message); } }
  toast(emgDone ? ('خلصت ' + ((act0 && act0.title) || 'مهمة الطوارئ') + '! خدت ١٥ نقطة') : 'خلصت مهمة الصبح! خدت نجمة الصبح و١٥ نقطة', 4600);
  setTimeout(() => { try { morningHud(); } catch (e) {} }, 3100);
  return m.stars;
}
/* ===== نهاية بلوك مهمة الصبح ===== */

function renderMissions() {
  const st = currentStage();
  const c = stageCounts(st.num);
  if (el.stageNum) el.stageNum.textContent = ar(st.num);
  if (el.stageProg) el.stageProg.textContent = `${ar(c.done)}/${ar(c.total)}`;
  if (el.missionBadge) el.missionBadge.textContent = `${ar(c.done)} من ${ar(c.total)}`;
  if (!el.missionList) return;
  el.missionList.innerHTML = '';
  try {
    const ms = morningState();
    const act = activeMission();
    const list = missionList();
    list.forEach((mm) => {
      const isAct = mm.id === act.id;
      const done = !!(save.done && save.done[mm.id]);
      const row = document.createElement('div');
      row.className = 'mRow' + (done ? ' done' : '') + (isAct ? ' cur' : '');
      if (isAct) { row.style.border = '2px solid #ffd75e'; row.style.background = 'rgba(255,215,94,.10)'; }
      const steps = (mm.steps || []).length;
      const prog = '';
      row.innerHTML = `<span class="mCheck" style="margin-left:10px;display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;` +
        (done ? 'background:#ffd75e;color:#0d1f38;' : 'border:2px solid rgba(255,255,255,.22);') + `">${done ? CHECK_SVG : ''}</span>` +
        `<span class="mTxt">${mm.title || 'مهمة'}${prog}</span>` +
        `<span class="mNum">${isAct && morningOn() ? ar(ms.step) + ' من ' + ar(steps) : ''}</span>`;
      row.style.cursor = 'pointer';
      const chip = document.createElement('span');
      chip.textContent = 'الخطوات';
      chip.style.cssText = 'margin-right:8px;font:700 12px "Noto Naskh Arabic",system-ui;color:#9fb0c8;border:1px solid rgba(255,255,255,.18);border-radius:9px;padding:2px 7px;cursor:pointer';
      chip.addEventListener('click', (ev) => { ev.stopPropagation(); openSteps(mm); });
      row.appendChild(chip);
      row.style.textDecoration = 'none';
      row.addEventListener('click', () => {
        if (isAct && morningOn()) { toast(mHint(missionSteps()[ms.step]), 4000); return; }
        save.missionId = mm.id;
        morningStart();
      });
      el.missionList.appendChild(row);
    });
  } catch (e) {}
  const sw = document.getElementById('stageWord');
  if (audienceNow() !== 'kids') { if (sw) sw.style.display = 'none'; if (el.stageNum) el.stageNum.textContent = 'مهام الكبار'; if (el.stageProg) el.stageProg.textContent = ar(morningState().step) + '/' + ar((typeof ADULTS_ADH !== 'undefined' && ADULTS_ADH.length) ? ADULTS_ADH.length : 29); if (el.missionBadge) el.missionBadge.textContent = ''; return; }
  if (sw) sw.style.display = '';
  st.missions.forEach((m) => {
    const need = m.need || 1;
    const cur = Math.min(missionDone(st.num, m.id), need);
    const done = cur >= need;
    const row = document.createElement('div');
    row.className = 'mRow' + (done ? ' done' : '');
    row.innerHTML = `<span class="mCheck">${done ? '✓' : ''}</span><span class="mTxt">${m.title}</span><span class="mNum">${need > 1 ? ar(cur) + ' من ' + ar(need) : ''}</span>`;
    el.missionList.appendChild(row);
  });
}

/* قفل مرسوم SVG بدل الإيموجي (الإيموجي بيطلع مربع فاضي على أجهزة كتير) */
const CHECK_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M4 12.5l5.2 5.2L20 6.5" fill="none" stroke="#0d1f38" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCK_SVG = '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true">' +
  '<path d="M7.2 10.2V7.4a4.8 4.8 0 0 1 9.6 0v2.8" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>' +
  '<rect x="4.6" y="10" width="14.8" height="10.4" rx="2.6" fill="currentColor"/></svg>';
function renderStages() {
  if (!el.stageGrid) return;
  el.stageGrid.innerHTML = '';
  if (save.stage > save.unlockedStage) save.unlockedStage = save.stage; /* المرحلة الحالية مفتوحة دايمًا */
  const top = Math.max(12, Math.min(1000, save.unlockedStage + 8));
  for (let n = 1; n <= top; n++) {
    const cur = n === save.stage;
    const locked = n > save.unlockedStage && !cur;
    const b = document.createElement('button');
    b.className = 'stCell' + (cur ? ' cur' : (locked ? ' locked' : ' open'));
    b.innerHTML = `<span>${ar(n)}</span>` + (locked ? `<i>${LOCK_SVG}</i>` : '');
    if (!locked) b.addEventListener('click', () => {
      save.stage = n;
      persist();
      placeMissionMarker();
      renderMissions();
      renderStages();
      el.stagesScreen.classList.add('hidden');
      toast(`المرحلة ${ar(n)}`, 1600);
    });
    el.stageGrid.appendChild(b);
  }
}

function openMissions() {
  renderMissions();
  el.missionsPanel.classList.remove('hidden');
  try {
    let b = document.getElementById('diffBtn');
    if (!b) {
      b = document.createElement('button');
      b.id = 'diffBtn';
      b.style.cssText = 'position:absolute;top:58px;left:16px;z-index:2;background:#1b3145;color:#ffd75e;' +
        'border:1px solid #4a6a86;border-radius:12px;padding:6px 12px;font:700 14px "Noto Naskh Arabic",system-ui';
      b.addEventListener('click', () => cycleDiff());
      (el.missionsPanel.querySelector('.mpCard') || el.missionsPanel).appendChild(b);
    }
    b.textContent = 'الصعوبة: ' + diffName();
    let ab = document.getElementById('audBtn');
    if (!ab) {
      ab = document.createElement('button');
      ab.id = 'audBtn';
      ab.style.cssText = 'position:absolute;top:58px;left:150px;z-index:2;background:#1b3145;color:#ffd75e;' +
        'border:1px solid #4a6a86;border-radius:12px;padding:6px 12px;font:700 14px "Noto Naskh Arabic",system-ui';
      ab.addEventListener('click', () => { const v = setAudience(audienceNow() === 'adults' ? 'kids' : 'adults'); const el2 = document.getElementById('audBtn'); if (el2) el2.textContent = v === 'adults' ? 'عالم الكبار' : 'عالم الصغار'; });
      (el.missionsPanel.querySelector('.mpCard') || el.missionsPanel).appendChild(ab);
    }
    ab.textContent = audienceNow() === 'adults' ? 'عالم الكبار' : 'عالم الصغار';
  } catch (e) {}
}
function closeMissions() { el.missionsPanel.classList.add('hidden'); }
function openStages() { renderStages(); el.stagesScreen.classList.remove('hidden'); }

/* الأطوار المقفولة */
function modeLocked(modeName) {
  if (modeName === 'quiz') return !save.unlocked.athkar;
  if (modeName === 'race') return !save.unlocked.stars;
  if (modeName === 'chase') return !save.unlocked.chase;
  return false;
}
function lockReason(modeName) {
  if (modeName === 'quiz') return 'مقفول: خلّص المرحلة ٢ الأول عشان يتفتح تحدي الأذكار';
  if (modeName === 'race') return 'مقفول: خلّص المرحلة ٤ عشان يتفتح سباق النجوم';
  return 'مقفول: خلّص المرحلة ٧ عشان تتفتح المطاردة';
}

/* ------------------------------------------------------------------ */
/* adhkar data                                                         */
/* ------------------------------------------------------------------ */
let ADHKAR = { adhkar: [] };
let ADULTS_ADH = [];
const ADULTS_BY_ID = {};
const byId = {};
const learned = new Set((save && Array.isArray(save.learned)) ? save.learned : []);
function saveLearned() { try { save.learned = [...learned]; persist(); } catch (e) {} try { khatmaCheck(); } catch (e) {} }
/* ===== v17.73: شاشة الختمة — لما الطفل يتعلم الـ١١١ ذكر ===== */
function khatmaCheck() {
  const total = (ADHKAR.adhkar || []).length;
  if (!total) return false;
  if (learned.size < total) return false;
  if (save.khatma) return false;
  save.khatma = 1;
  try { persist(); } catch (e) {}
  setTimeout(() => { try { showKhatma(); } catch (e) { console.warn('khatma', e && e.message); } }, 700);
  return true;
}
function showKhatma() {
  if (document.getElementById('khatmaScreen')) return;
  const total = (ADHKAR.adhkar || []).length;
  const d = document.createElement('div');
  d.id = 'khatmaScreen';
  d.style.cssText = 'position:fixed;inset:0;z-index:95;background:linear-gradient(180deg,#0d1f38 0%,#122a46 60%,#0d1f38 100%);' +
    'display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:22px;text-align:center;' +
    'font-family:NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;color:#fff;overflow-y:auto';
  d.innerHTML =
    '<div style="font-size:30px;font-weight:900;color:#ffd75e">ختمت الأذكار!</div>' +
    '<div style="font-size:20px;font-weight:800">اتعلمت <span style="color:#ffd75e">' + ar(total) + '</span> من ' + ar(total) + ' ذكر</div>' +
    '<div style="font-size:16px;color:#cfe0f2;line-height:1.8">ده إنجاز كبير — حفظت أذكار سلام سيتي كلها.<br>خد صورة الإنجاز وورّيها لأهلك.</div>' +
    '<div style="font-size:17px;font-weight:800;color:#ffd75e">نجومك: ' + ar(starsCollected) + ' ⭐ · نقاطك: ' + ar(points) + '</div>' +
    '<div style="font-size:13.5px;color:#9fb6d8">تصميم وبرمجة: محمد حسن — صدى الجمهورية</div>';
  const shot = document.createElement('button');
  shot.textContent = 'نزّل صورة الإنجاز';
  shot.style.cssText = 'padding:15px 26px;border-radius:18px;border:2px solid #f2d472;background:#3b1d4a;color:#ffe9a8;' +
    'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
  shot.addEventListener('click', () => {
    initAudio();
    try {
      const cv = document.createElement('canvas');
      cv.width = 1080; cv.height = 1350;
      const q = cv.getContext('2d');
      const g = q.createLinearGradient(0, 0, 0, 1350);
      g.addColorStop(0, '#0d1f38'); g.addColorStop(0.6, '#16324f'); g.addColorStop(1, '#0d1f38');
      q.fillStyle = g; q.fillRect(0, 0, 1080, 1350);
      q.strokeStyle = '#f2d472'; q.lineWidth = 10; q.strokeRect(26, 26, 1028, 1298);
      q.textAlign = 'center'; q.fillStyle = '#ffd75e';
      q.font = 'bold 96px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText('سلام سيتي', 540, 250);
      q.fillStyle = '#ffffff';
      q.font = 'bold 74px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText('ختمت الأذكار', 540, 420);
      q.fillStyle = '#ffd75e';
      q.font = 'bold 190px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText(ar(total) + ' / ' + ar(total), 540, 700);
      q.fillStyle = '#cfe0f2';
      q.font = 'bold 52px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText('حفظت كل أذكار اللعبة', 540, 830);
      q.fillStyle = '#ffd75e';
      q.font = 'bold 56px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText('⭐ ' + ar(starsCollected) + ' نجمة', 540, 960);
      q.fillStyle = '#9fb6d8';
      q.font = 'bold 40px "Noto Naskh Arabic", system-ui, sans-serif';
      q.fillText('تصميم وبرمجة: محمد حسن — صدى الجمهورية', 540, 1140);
      q.fillText('sada-algomhuriya.github.io/athkar-game', 540, 1210);
      const a = document.createElement('a');
      a.download = 'salam-city-khatma.png';
      a.href = cv.toDataURL('image/png');
      document.body.appendChild(a); a.click(); a.remove();
      toast('الصورة اتنزلت — ورّيها لأهلك', 2600);
    } catch (e) { console.warn('khatma shot', e && e.message); }
  });
  const close = document.createElement('button');
  close.textContent = 'تمام، يلا نلعب';
  close.style.cssText = 'padding:15px 26px;border-radius:18px;border:2px solid #f2d472;background:#1b3145;color:#fff;' +
    'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif';
  close.addEventListener('click', () => { initAudio(); d.remove(); });
  d.appendChild(shot); d.appendChild(close);
  document.body.appendChild(d);
  try { beep(660, 0.12, 'sine', 0.08); setTimeout(() => beep(880, 0.16, 'sine', 0.07), 160); } catch (e) {}
}
let starsCollected = 0;
try { if (save && typeof save.stars === 'number') starsCollected = Math.max(0, save.stars | 0); } catch (e) {}
let points = (save && typeof save.points === 'number') ? Math.max(0, save.points) : 0;
/* ---------- حسناتك: نظام القيم (خير وشر) ---------- */
let hasanat = (save && typeof save.hasanat === 'number') ? save.hasanat : 0;
let dayNum = (save && typeof save.dayNum === 'number') ? save.dayNum : 0;
/* الشخصية: ولد ولا بنت */
const GENDERS = ['boy', 'girl', 'man', 'woman'];
const GENDER_AR = { boy: 'ولد', girl: 'بنت', man: 'راجل', woman: 'ست' };
let gender = (save && GENDERS.indexOf(save.gender) >= 0) ? save.gender : null;
/* v17.72: الست بتحسب بنت في كل النصوص المؤنثة والحركة والتحدي */
const isGirl = () => gender === 'girl' || gender === 'woman';
const isAdult = () => gender === 'man' || gender === 'woman';
const t = (m, f) => (isGirl() ? f : m);
/* أيام الأسبوع: يوم ٠ = الجمعة */
const WEEK_AR = ['الجمعة', 'السبت', 'الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس'];
const weekdayIdx = () => (((dayNum || 0) % 7) + 7) % 7;
const isFriday = () => weekdayIdx() === 0;

/* ---------- رمضان والعيد ---------- */
let ramadan = !!(save && save.ramadan);
let ramadanDay = (save && typeof save.ramadanDay === 'number' && save.ramadanDay > 0) ? save.ramadanDay : 1;
let lastIftarDay = (save && typeof save.iftarDay === 'number') ? save.iftarDay : -1;
function isFasting() {
  if (!ramadan) return false;
  const maghrib = (PRAYERS.find((p) => p.name === 'المغرب') || { at: 1019 }).at;
  return clockMin >= 305 && clockMin < maghrib && lastIftarDay !== ramadanDay;
}
function updateFastHud() {
  if (!el.fastPill) return;
  el.fastPill.style.display = isFasting() ? '' : 'none';
  if (el.ramadanNow) el.ramadanNow.textContent = ramadan ? 'يوم ' + ar(ramadanDay) : 'مقفول';
}
function setRamadan(on) {
  ramadan = !!on;
  save.ramadan = ramadan;
  if (ramadan) { ramadanDay = 1; save.ramadanDay = 1; lastIftarDay = -1; save.iftarDay = -1; }
  persist();
  updateFastHud();
  try { if (ramadanGroup) ramadanGroup.visible = !!ramadan; } catch (e) {}
  toast(ramadan ? 'رمضان كريم! الشهر بدأ — صيام وقيام' : 'رمضان اتقفل', 2600);
}
function iftarNow() {
  if (!ramadan) { toast('مفيش صيام دلوقتي', 1800); return; }
  const maghrib = (PRAYERS.find((p) => p.name === 'المغرب') || { at: 1019 }).at;
  if (clockMin < maghrib) { toast('لسه بدرى على المغرب — استنى الأذان', 2400); return; }
  if (lastIftarDay === ramadanDay) { toast('فطرت النهاردة خلاص — ربنا يتقبل', 2000); return; }
  lastIftarDay = ramadanDay;
  save.iftarDay = ramadanDay;
  hunger = Math.min(100, hunger + 45);
  energy = Math.min(100, energy + 25);
  lifeBars();
  points += 20;
  hasanat += 5;
  updateHud();
  saveScore();
  updateFastHud();
  try { cannonSmoke(); } catch (e) {}
  toast('أفطرت — تقبل الله! ' + ar(20) + ' نقطة زيادة', 3200);
  try { showCard('iftar'); } catch (e) {}
}
let eidDay = !!(save && save.eidDay);
/* v17.10: العيدية — بتتاخد من كبير البيت في يوم العيد وتتحول نقاط في المحفظة */
function takeEidiya() {
  if (!eidDay) { toast('العيدية بتيجي يوم العيد بس', 2400); return; }
  if (save.eidiyaTaken) { toast('خدت العيدية خلاص — كل سنة وانت طيب', 2400); return; }
  save.eidiyaTaken = true;
  wallet += 50;
  updateMoneyHud();
  saveMoney();
  persist();
  score(5, 'صلة الرحم', 'خدت العيدية من جدو — ' + ar(50) + ' جنيه في المحفظة');
  toast('خدت العيدية من جدو — ' + ar(50) + ' جنيه في المحفظة', 3400);
  try { beep(760, 0.12, 'sine', 0.07); beep(1010, 0.16, 'sine', 0.07, 0.12); } catch (e) {}
  try {
    HOME_ACTIONS.living = HOME_ACTIONS.living.filter((x) => x.fn !== takeEidiya);
    const ha = document.getElementById('homeActs');
    if (ha && !ha.classList.contains('hidden')) renderHomeActs('living');
  } catch (e) {}
}
function addEidiyaAction() {
  if (!eidDay || save.eidiyaTaken) return;
  try {
    if (!HOME_ACTIONS.living.some((x) => x.fn === takeEidiya)) {
      HOME_ACTIONS.living.unshift({ label: 'خد العيدية من جدو', fn: takeEidiya });
    }
  } catch (e) {}
}
/* v17.10: لحن العيد — ألحان أصلية بالـWebAudio، مفيش تسجيل ولا أغاني مدفوعة */
function eidMelody() {
  try {
    initAudio();
    [[587, 0], [784, 0.18], [880, 0.36], [784, 0.54], [659, 0.72], [587, 0.9], [523, 1.08], [659, 1.26], [587, 1.5]]
      .forEach(([f, t]) => { beep(f, 0.22, 'triangle', 0.07, t); });
    setTimeout(() => { try { beep(880, 0.3, 'sine', 0.06, 0); beep(1175, 0.3, 'sine', 0.05, 0.12); } catch (e) {} }, 1900);
    toast('لحن العيد', 2000);
  } catch (e) {}
}
function eidPrayer() {
  if (!eidDay) { toast('صلاة العيد بتبقى يوم العيد بس', 2400); return; }
  if (save.eidPrayed) { toast('صليت العيد خلاص — تقبل الله', 2400); return; }
  save.eidPrayed = true;
  persist();
  score(5, 'صلاة العيد', 'صليت العيد في الساحة مع الناس — ' + ar(5) + ' نقاط');
  toast('صليت العيد في الساحة — تقبل الله', 3400);
  try { beep(600, 0.14, 'sine', 0.06); beep(800, 0.18, 'sine', 0.06, 0.16); } catch (e) {}
}
/* v17.11: عادات رمضان والعيد في مصر — كل بند بمصدره */
let CUSTOMS = null;
async function loadCustoms() {
  if (CUSTOMS) return CUSTOMS;
  try {
    const r = await fetchT('ramadan-customs.json?v=17.73', { cache: 'no-cache' }, 6000);
    CUSTOMS = await r.json();
  } catch (e) { CUSTOMS = { items: [] }; }
  return CUSTOMS;
}
function showCustomCard(it) {
  const c = document.getElementById('lmCard');
  if (!c) return;
  let host = 'ويكيبيديا العربية';
  let art = (it.src || '').split('/wiki/')[1] || '';
  try { art = decodeURIComponent(art).replace(/_/g, ' '); } catch (e) { art = art.replace(/%20/g, ' '); }
  c.innerHTML = `<div class="lmName">${it.name}</div>
    <div class="lmGov">عادة مصرية · <b>${it.when === 'eid' ? 'العيد' : 'رمضان'}</b></div>
    <div class="lmNote">${it.note || ''}</div>
    <div class="lmSrc">المصدر: ${host} — ${art}</div>
    <button class="lmClose" onclick="document.getElementById('lmCard').classList.add('hidden')">تمام</button>`;
  c.classList.remove('hidden');
  clearTimeout(showCustomCard._t);
  showCustomCard._t = setTimeout(() => c.classList.add('hidden'), 14000);
}
async function openCustoms() {
  const d = await loadCustoms();
  const when = eidDay && !ramadan ? 'eid' : 'ramadan';
  const items = (d.items || []).filter((x) => x.when === when);
  let html = `<div class="rHead"><button class="rBack" onclick="__game.openRail()">رجوع</button><h2>${when === 'eid' ? 'عادات العيد' : 'عادات رمضان'}</h2></div>
    <div class="rCard"><div class="rLine">عادات مصرية في ${when === 'eid' ? 'العيد' : 'رمضان'} — دوس على أي واحدة تقرا عنها. ${ar(items.length)} عادة.</div></div>`;
  items.forEach((it, i) => {
    html += `<button class="rRow" onclick="__game.showCustom(${i})"><span class="rRowN">${it.name}</span><span class="rRowC">عادة مصرية</span></button>`;
  });
  html += `<button class="rBtn" onclick="__game.railClose()">تمام</button>`;
  window.__customsNow = items;
  railOpen(html);
}
function showCustom(i) {
  const it = (window.__customsNow || [])[i];
  if (it) { try { railClose(); } catch (e) {} showCustomCard(it); }
}
function eidMorning() {
  ramadan = false;
  save.ramadan = false;
  eidDay = true; save.eidDay = true; save.eidiyaTaken = false;
  addEidiyaAction();
  wallet += 50;
  updateMoneyHud();
  saveMoney();
  persist();
  toast('عيد مبارك! العيدية ' + ar(50) + ' جنيه — كل سنة وانت طيب', 4200);
  updateFastHud();
}
setTimeout(() => { try { if (ramadan && !RAIL.cur) buildRamadanDeco(HOME.x, HOME.z); } catch (e) {} }, 1600);
setTimeout(() => { try { Promise.all([loadMissions(), loadAdultMissions()]).then(() => { try { morningHud(); renderMissions(); } catch (e) {} }); } catch (e) {} }, 900);
/* v17.10: زينة رمضان — فوانيس معلّقة وهلال مضيء في الشارع + مدفع الإفطار */
let ramadanGroup = null;
let ramadanDecoKey = '';
let cannonAt = null;
function fanous(x, y, z) {
  const g = new THREE.Group();
  const gold = new THREE.MeshLambertMaterial({ color: 0xd9a03f });
  const lit = new THREE.MeshBasicMaterial({ color: 0xffcf6a });
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.28, 6), gold); top.position.y = 0.5;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.62, 6), lit);
  const bot = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.24, 6), gold);
  bot.position.y = -0.44; bot.rotation.x = Math.PI;
  g.add(top); g.add(body); g.add(bot);
  g.position.set(x, y, z);
  g.scale.setScalar(0.85);
  ramadanGroup.add(g);
}
function buildRamadanDeco(cx, cz) {
  if (typeof THREE === 'undefined' || !world) return;
  if (!ramadanGroup) { ramadanGroup = new THREE.Group(); world.add(ramadanGroup); }
  const key = Math.round(cx) + ':' + Math.round(cz);
  if (ramadanDecoKey !== key) {
    ramadanDecoKey = key;
    while (ramadanGroup.children.length) ramadanGroup.remove(ramadanGroup.children[0]);
    const wire = new THREE.MeshBasicMaterial({ color: 0x3a3a3a });
    for (let i = 0; i < 7; i++) {
      const z = cz + 8 + i * 6.5;
      const w = new THREE.Mesh(new THREE.BoxGeometry(12, 0.05, 0.05), wire);
      w.position.set(cx, 5.4, z); ramadanGroup.add(w);
      fanous(cx - 5.2, 4.9, z); fanous(cx + 5.2, 4.9, z);
    }
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.15, 6.4, 6), new THREE.MeshLambertMaterial({ color: 0x8a8a8a }));
    pole.position.set(cx + 7.4, 3.2, cz + 14); ramadanGroup.add(pole);
    const moon = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.22, 8, 18, Math.PI * 1.4), new THREE.MeshBasicMaterial({ color: 0xffe08a }));
    moon.position.set(cx + 7.4, 6.9, cz + 14); moon.rotation.z = -0.6; ramadanGroup.add(moon);
    const star = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfff3c4 }));
    star.position.set(cx + 8.3, 7.7, cz + 14); ramadanGroup.add(star);
    /* v17.12: موائد الإفطار — سفرة في نص الشارع، ناس قاعدين على دكات، وأكل متنوّع */
    const tblWood = new THREE.MeshLambertMaterial({ color: 0xb07a44 });
    const cloth = new THREE.MeshLambertMaterial({ color: 0xf3ead2 });
    const plateM = new THREE.MeshLambertMaterial({ color: 0xfbf8ee });
    const stoolM = new THREE.MeshLambertMaterial({ color: 0x8a5a34 });
    const skinM = new THREE.MeshLambertMaterial({ color: 0xd9a97a });
    const clothes = [0x2f6fb0, 0xf2f2f2, 0x8a8f98, 0x3f8f6f, 0x9c4a4a, 0x6a4a9c];
    const dateM = new THREE.MeshLambertMaterial({ color: 0x5a3210 });
    const breadM = new THREE.MeshLambertMaterial({ color: 0xd8b87a });
    const soupM = new THREE.MeshLambertMaterial({ color: 0xe8dcc0 });
    const juiceM = new THREE.MeshLambertMaterial({ color: 0xe08a2a });
    const seated = (x, z, col, capWhite, dir) => {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.5), stoolM);
      st.position.set(x, 0.35, z); ramadanGroup.add(st);
      [-0.12, 0.12].forEach((dx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.34, 0.13), new THREE.MeshLambertMaterial({ color: 0x2b3a55 }));
        leg.position.set(x + dx, 0.17, z); ramadanGroup.add(leg);
      });
      const shirt = new THREE.MeshLambertMaterial({ color: col });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.46, 0.28), shirt);
      body.position.set(x, 0.63, z); ramadanGroup.add(body);
      /* v17.13: كم بلون القميص + ساعد وإيد بلون الجلد، مايلين ناحية السفرة والإيد على الطربيزة */
      [-0.2, 0.2].forEach((dz) => {
        const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.2, 0.12), shirt);
        sleeve.position.set(x + dir * 0.05, 0.74, z + dz); sleeve.rotation.z = dir * 0.35; ramadanGroup.add(sleeve);
        const fore = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.24, 0.09), skinM);
        fore.position.set(x + dir * 0.2, 0.76, z + dz); fore.rotation.z = -dir * 0.35; ramadanGroup.add(fore);
        const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 6, 5), skinM);
        hand.position.set(x + dir * 0.36, 0.8, z + dz); ramadanGroup.add(hand);
      });
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 7), skinM);
      head.position.set(x, 1.0, z); ramadanGroup.add(head);
      /* طاقية أو شعر */
      const capM = new THREE.MeshLambertMaterial({ color: capWhite ? 0xf4f1e6 : 0x1f1f24 });
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 8, 6), capM);
      cap.position.set(x, 1.055, z); cap.scale.set(1, 0.62, 1); ramadanGroup.add(cap);
      addCollider(x, z, 0.55, 0.55);
    };
    const dish = (x, y, z, kind) => {
      const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.04, 8), plateM);
      pl.position.set(x, y, z); ramadanGroup.add(pl);
      if (kind === 0) {
        for (let q = 0; q < 3; q++) {
          const d = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), dateM);
          d.position.set(x - 0.08 + q * 0.08, y + 0.05, z + (q % 2 ? 0.05 : -0.05));
          d.scale.set(1.4, 1, 1); ramadanGroup.add(d);
        }
      } else if (kind === 1) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 10), breadM);
        b.position.set(x, y + 0.04, z); ramadanGroup.add(b);
      } else if (kind === 2) {
        const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.1, 8), soupM);
        bowl.position.set(x, y + 0.07, z); ramadanGroup.add(bowl);
        const top2 = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.02, 8), new THREE.MeshLambertMaterial({ color: 0xd9c79a }));
        top2.position.set(x, y + 0.12, z); ramadanGroup.add(top2);
      } else if (kind === 3) {
        const g2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.17, 7), juiceM);
        g2.position.set(x, y + 0.11, z); ramadanGroup.add(g2);
      }
    };
    for (let t2 = 0; t2 < 2; t2++) {
      const tz2 = cz + 12 + t2 * 12;
      const tx2 = cx - 2.6;
      const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.12, 9), tblWood);
      top.position.set(tx2, 0.72, tz2); ramadanGroup.add(top);
      const cl = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.05, 9.2), cloth);
      cl.position.set(tx2, 0.8, tz2); ramadanGroup.add(cl);
      for (const lz2 of [tz2 - 3.6, tz2 + 3.6]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.66, 0.16), tblWood);
        leg.position.set(tx2, 0.33, lz2); ramadanGroup.add(leg);
      }
      addCollider(tx2, tz2, 1.7, 9);
      for (let q2 = 0; q2 < 6; q2++) {
        const pz2 = tz2 - 3.4 + q2 * 1.36;
        dish(tx2 - 0.4, 0.82, pz2, (q2 + t2) % 4);
        dish(tx2 + 0.4, 0.82, pz2 + 0.35, (q2 + t2 + 2) % 4);
        seated(tx2 - 1.15, pz2, clothes[(q2 + t2) % clothes.length], (q2 % 3) === 0, 1);
        seated(tx2 + 1.15, pz2 + 0.3, clothes[(q2 + t2 + 3) % clothes.length], (q2 % 3) === 1, -1);
      }
    }
    /* v17.12: مدفع الإفطار على جنب الشارع */
    const dark = new THREE.MeshLambertMaterial({ color: 0x3b3f45 });
    const cbase = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.05, 0.45, 8), new THREE.MeshLambertMaterial({ color: 0x6b5a3e }));
    cbase.position.set(cx + 3.2, 0.22, cz + 16); ramadanGroup.add(cbase);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 2.4, 8), dark);
    barrel.position.set(cx + 3.2, 1.0, cz + 16); barrel.rotation.z = Math.PI / 2.8; ramadanGroup.add(barrel);
    addCollider(cx + 3.2, cz + 16, 2.2, 2.2);
    cannonAt = { x: cx + 3.2, y: 1.4, z: cz + 16 };
  }
  ramadanGroup.visible = !!ramadan;
}
function cannonSmoke() {
  if (!cannonAt || !ramadanGroup) return;
  const puff = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 }));
  puff.position.set(cannonAt.x + 1.1, cannonAt.y + 0.6, cannonAt.z);
  ramadanGroup.add(puff);
  let t = 0;
  const iv = setInterval(() => {
    t += 1;
    puff.position.y += 0.18; puff.position.x += 0.06;
    puff.scale.setScalar(1 + t * 0.22);
    puff.material.opacity = Math.max(0, 0.85 - t * 0.11);
    if (t > 8) { clearInterval(iv); try { ramadanGroup.remove(puff); } catch (e) {} }
  }, 90);
  try { beep(120, 0.35, 'sine', 0.12); } catch (e) {}
}
/* صياغة مصرية للمؤنث: كلمات الأمر بتتغير للبنت بشكل طبيعي */
const FEM_PAIRS = [
  ['خد بالك', 'خدي بالك'], ['انت شغال', 'انتي شغالة'], ['يا بطل', 'يا بطلة'],
  ['ادخل', 'ادخلي'], ['سلّم', 'سلّمي'], ['اتصدّق', 'اتصدّقي'], ['ارمِ', 'ارمي'], ['اطمن', 'اطمني'], ['اتمرن', 'اتمرني'], ['احجز', 'احجزي'], ['اتفرج', 'اتفرجي'], ['استلف', 'استلفي'], ['اعرف', 'اعرفي'], ['حوّش', 'حوّشي'], ['اسحب', 'اسحبي'], ['ابعت', 'ابعتي'], ['شرب', 'اشربي'], ['اتعشى', 'اتعشي'], ['استحمى', 'استحمي'],
  ['روح', 'روحي'], ['كُل', 'كُلي'], ['خد', 'خدي'], ['اعمل', 'اعملي'], ['اتعلم', 'اتعلمي'],
  ['دوس', 'دوسي'], ['اخرج', 'اخرجي'], ['اقعد', 'اقعدي'], ['استنى', 'استني'],
  ['اجمع', 'اجمعي'], ['اركب', 'اركبي'], ['ارجع', 'ارجعي'], ['ساعد', 'ساعدي'],
  ['بعت', 'بعتي'], ['ادفع', 'ادفعي'], ['ادفعها', 'ادفعيها'], ['لمّ', 'لمّي'], ['هات', 'هاتي'],
  ['شوف', 'شوفي'], ['جرّب', 'جرّبي'], ['كمّل', 'كمّلي'], ['متنساش', 'متتنسيش'],
  ['فوّل', 'فوّلي'], ['وفوّل', 'وفوّلي'], ['نام', 'نامي'], ['اقرا', 'اقري'], ['اقرأ', 'اقري'],
  ['واقرأ', 'واقري'], ['اسمع', 'اسمعي'], ['قول', 'قولي'], ['ذاكر', 'ذاكري'],
  ['جعان', 'جعانة'], ['تعبان', 'تعبانة'], ['محتاج', 'محتاجة'], ['تتصدّق', 'تتصدّقي'], ['افتح', 'افتحي'], ['اقفل', 'اقفلي'],
  ['اسال', 'اسالي'], ['انزل', 'انزلي'], ['ارمي', 'ارمي'], ['يلا بينا', 'يلا بينا'],
];
const FEM_RE = FEM_PAIRS.map(([a, b]) => [
  new RegExp('(?<![\\u0621-\\u064A])(و?)' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\u0621-\\u064A])', 'g'), '$1' + b,
]);
function fem(str) {
  if (!isGirl() || typeof str !== 'string') return str;
  let o = str;
  for (const [re, b] of FEM_RE) o = o.replace(re, b);
  return o;
}
const GENDER_TIP = {
  boy: 'بقى ولد — الشخصية القديمة',
  girl: 'بقت بنت — بنت محجبة محتشمة',
  man: 'بقى راجل — راجل بالجلابية والطاقية',
  woman: 'بقت ست — ست محجبة محتشمة',
};
function setGender(g, quiet) {
  if (GENDERS.indexOf(g) < 0) return gender;
  const changed = gender !== g;
  gender = g;
  AV_GENDER = g;
  save.gender = g;
  persist();
  try { rebuildAvatars(); } catch (e) { console.warn('rebuildAvatars', e && e.message); }
  try { const go = document.getElementById('prayerGo'); if (go) go.textContent = isGirl() ? 'يلا نصلي في أوضتك' : 'فين الجامع؟'; } catch (e) {}
  try { if (el.genderNow) el.genderNow.textContent = GENDER_AR[gender] || 'ولد'; } catch (e) {}
  if (!quiet && changed) toast(GENDER_TIP[gender] || 'اتغيّرت الشخصية', 2400);
  return gender;
}

/* الفلوس: محفظة + فواتير */
let wallet = (save && typeof save.wallet === 'number') ? save.wallet : 120;   /* v17.7: بداية تكفي رحلة طيران قصيرة */
let billsDue = (save && typeof save.billsDue === 'number') ? save.billsDue : 0;
function saveMoney() { save.wallet = wallet; save.billsDue = billsDue; persist(); }
function updateMoneyHud() {
  if (el.moneyVal) el.moneyVal.textContent = ar(Math.max(0, wallet)) + ' جنيه';
  if (el.moneyPill) el.moneyPill.classList.toggle('due', billsDue > 0);
}
function addMoney(n, msg) {
  wallet = Math.max(0, wallet + n);
  updateMoneyHud();
  saveMoney();
  if (msg) toast(msg, 2400);
}
function payBills() {
  if (billsDue <= 0) { toast('مفيش فواتير عليك دلوقتي — تمام', 2200); return; }
  if (wallet < billsDue) { toast('محتاج ' + ar(billsDue) + ' جنيه للفاتورة — معاك ' + ar(wallet), 3000); return; }
  wallet -= billsDue;
  const paid = billsDue;
  billsDue = 0;
  updateMoneyHud();
  saveMoney();
  score(5, 'الأمانة', 'دفعت فاتورة ' + ar(paid) + ' جنيه في وقتها — الأمانة ' + ar(5) + ' نقاط');
}
/* مهمة الزكاة جوه اللعبة: بتفتح لما رصيد اللعبة يوصل حد معيّن — ده شرط مهمة، مش النصاب الشرعي */
const ZAKAT_MISSION_MIN = 100;
const ZAKAT_HELP = 'ده شرط مهمة جوه اللعبة بس';
function zakatDue() { return wallet >= ZAKAT_MISSION_MIN ? Math.max(1, Math.round(wallet * 0.025)) : 0; }
function payZakat() {
  if (wallet < ZAKAT_MISSION_MIN) {
    toast('مهمة الزكاة بتفتح لما رصيدك يوصل ' + ar(ZAKAT_MISSION_MIN) + ' جنيه — معاك ' + ar(Math.max(0, wallet)) + ' · ' + ZAKAT_HELP, 4200);
    return;
  }
  const z = zakatDue();
  if (wallet < z) { toast('مش كفاية', 1800); return; }
  wallet -= z;
  updateMoneyHud();
  saveMoney();
  hasanat += 15;
  points += 5;
  updateHud();
  saveScore();
  toast('خلّصت مهمة الزكاة — ' + ar(z) + ' جنيه من رصيد اللعبة · ' + ZAKAT_HELP, 4000);
  try { beep(720, 0.12, 'sine', 0.08); beep(1080, 0.14, 'sine', 0.08, 0.12); } catch (e) {}
}

function rollDay() {
  dayNum++;
  if (ramadan) {
    ramadanDay++;
    save.ramadanDay = ramadanDay;
    if (ramadanDay > 30) { eidMorning(); }
    else { toast('رمضان يوم ' + ar(ramadanDay), 2400); }
    updateFastHud();
  }
  if (eidDay) { eidDay = false; save.eidDay = false; save.eidPrayed = false; }
  if (billsDue > 0) score(-5, 'المسؤولية', 'فاتورة اليوم اللي فات لسه متدفعتش — خصم ' + ar(5));
  billsDue = 20;
  updateMoneyHud();
  saveMoney();
  toast('فاتورة جديدة ' + ar(20) + ' جنيه — ادفعها من البنك', 3200);
}
function saveScore() {
  save.points = points;
  save.hasanat = hasanat;
  save.dayNum = dayNum;
  persist();
}
function score(delta, label, msg) {
  if (!delta) return points;
  points = Math.max(0, points + delta);
  hasanat = Math.max(-99, hasanat + delta);
  updateHud();
  const text = typeof msg === 'function' ? msg(points)
    : (msg || (label + ' ' + (delta > 0 ? '' : 'خصم ') + ar(Math.abs(delta))));
  if (delta < 0) {
    toastLockUntil = performance.now() + 5200;
    if (el.toast) el.toast.classList.add('bad');
    toast(text, 5200, { force: true });
    setTimeout(() => { if (el.toast) el.toast.classList.remove('bad'); }, 5400);
  } else {
    toast(text, 2600);
  }
  try { beep(delta > 0 ? 900 : 300, 0.11, 'sine', 0.07); } catch (e) {}
  saveScore();
  return points;
}
function giveValue(cost, gain, msg) {
  if (points < cost) { toast('محتاج ' + ar(cost) + ' نقط الأول', 2000); return false; }
  points -= cost;
  hasanat += gain;
  updateHud();
  toast(msg, 2600);
  try { beep(940, 0.12, 'sine', 0.08); } catch (e) {}
  saveScore();
  return true;
}

async function loadAdhkar() {
  try {
    const res = await fetchT('adhkar.json?v=17.73', { cache: 'no-cache' }, 6000);
    ADHKAR = await res.json();
  } catch (e) {
    console.warn('adhkar.json load failed', e);
    ADHKAR = { adhkar: [] };
  }
  ADHKAR.adhkar.forEach((d) => { byId[d.id] = d; });
  try {
    const ar2 = await (await fetchT('adhkar-adults.json?v=17.73', { cache: 'no-cache' }, 6000)).json();
    ADULTS_ADH = (ar2 && ar2.adhkar) || [];
  } catch (e) { ADULTS_ADH = []; }
  ADULTS_ADH.forEach((d) => { ADULTS_BY_ID[d.id] = d; if (!byId[d.id]) byId[d.id] = d; });
  updateHud();
  /* v17.33: مفيش ١١١ طلب HEAD عند التحميل — كل بطاقة ليها ملف من المانيفست،
     ولو ملف ناقص التشغيل بيفشل بهدوء من غير إيرور في الكونسول */
  ADHKAR.adhkar.concat(ADULTS_ADH || []).forEach((d) => { audioReady[d.id] = !!d.audio; });
  try {
    const cfg = await (await fetchT('config.json?v=17.73', { cache: 'no-cache' }, 6000)).json();
    if (cfg && cfg.hasAdhan) {
      audioReady['adhan'] = true;
    } else audioReady['adhan'] = false;
  } catch (e) { audioReady['adhan'] = false; }
}

/* ------------------------------------------------------------------ */
/* audio                                                               */
/* ------------------------------------------------------------------ */
const audioReady = {};
const narrator = new Audio();
narrator.preload = 'auto';

/* ------------------------------------------------------------------ */
/* v16.9.10: الأذان — صوت واحد بس، مرة واحدة، وبيقف لوحده              */
/* ------------------------------------------------------------------ */
const adhanAudio = new Audio();
adhanAudio.preload = 'auto';
const ADHAN_MAX_MS = 240000;     /* v17.10: الأذان الكامل — سقف أمان ٤ دقايق */
const ADHAN_RANGE = 75;          /* أبعد من كده مفيش أذان خالص */
let adhanActive = false;
let adhanTimer = 0;
let adhanStoppedAt = 0;
let adhanPlays = 0;
/* إيقاع الصلوات: كل صلاة بتيجي بعد اللي قبلها بـ١٥ دقيقة حقيقية بالظبط (طلب المستخدم)
   — متحرّر من ساعة اللعبة، وساعة اللعبة بتتزامن مع وقت الصلاة لما الأذان يشتغل */
const PRAYER_CADENCE_MS = 15 * 60 * 1000;
const PRAYER_FIRST_MS = 4 * 60 * 1000;      /* أول صلاة بعد ٤ دقايق لعب */
const PRAYER_BAR_TOP_GAP = 8;               /* مسافة ثابتة بين الهود وشريط الصلاة */
let prayerNextAtMs = 0;
/* شبكة أمان: نفس الفاصل كحد أدنى بين أي أذان والتالي */
const ADHAN_MIN_GAP_MS = PRAYER_CADENCE_MS;
let adhanClockOffset = 0;                 /* للاختبار فقط — بيفتح الساعة قدام */
const adhanNow = () => performance.now() + adhanClockOffset;
let lastAdhanAtMs = -1e9;
let adhanLog = [];
let adhanDeferred = 0;
let adhanWaiting = false;
function adhanGapLeftMs() { return Math.max(0, ADHAN_MIN_GAP_MS - (adhanNow() - lastAdhanAtMs)); }
function adhanPlayerPos() {
  return (mode === 'drive') ? carState.pos : walkState.pos;
}
function nearestMosqueDist() {
  const p = adhanPlayerPos();
  return Math.hypot(p.x - MOSQUE.x, p.z - MOSQUE.z);
}
function stopAdhan() {
  if (adhanTimer) { clearTimeout(adhanTimer); adhanTimer = 0; }
  if (!adhanActive && !adhanAudio.src) return;
  adhanActive = false;
  adhanStoppedAt = performance.now();
  try { adhanAudio.onended = null; adhanAudio.onerror = null; } catch (e) {}
  try { adhanAudio.pause(); adhanAudio.currentTime = 0; } catch (e) {}
  try { adhanAudio.removeAttribute('src'); adhanAudio.load(); } catch (e) {}
}
function adhanStateNow() {
  return {
    active: adhanActive,
    paused: adhanAudio.paused,
    t: +(adhanAudio.currentTime || 0).toFixed(2),
    src: (adhanAudio.src || '').split('/').pop(),
    near: +nearestMosqueDist().toFixed(1),
    audios: document.querySelectorAll('audio').length,
    plays: adhanPlays,
  };
}
let muted = false;
let actx = null, engineOsc = null, engineGain = null, engineFilter = null, engineLfo = null, engineLfoGain = null;
const ENG_CHAR = {
  car:  { type: 'sawtooth', base: 44,  k: 6.2, filt: 380,  max: 0.050 },
  moto: { type: 'square',   base: 92,  k: 12,  filt: 760,  max: 0.038 },
  van:  { type: 'sawtooth', base: 31,  k: 4.2, filt: 250,  max: 0.055 },
  bike: { type: 'triangle', base: 124, k: 9,   filt: 940,  max: 0.034 },
  heli: { type: 'triangle', base: 62,  k: 2.2, filt: 1100, max: 0.050, chop: 26 },
};

function initAudio() {
  try { initAudioInner(); } catch (e) { console.warn('audio init', e && e.message); } }
function initAudioInner() {
  if (actx) { if (actx.state === 'suspended') actx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  actx = new AC();
  engineOsc = actx.createOscillator();
  engineOsc.type = 'sawtooth';
  engineOsc.frequency.value = 48;
  engineFilter = actx.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.frequency.value = 380;
  engineGain = actx.createGain();
  engineGain.gain.value = 0;
  engineOsc.connect(engineFilter); engineFilter.connect(engineGain); engineGain.connect(actx.destination);
  engineOsc.start();
  engineLfo = actx.createOscillator();
  engineLfo.type = 'sine';
  engineLfo.frequency.value = 26;
  engineLfoGain = actx.createGain();
  engineLfoGain.gain.value = 0;
  engineLfo.connect(engineLfoGain); engineLfoGain.connect(engineGain.gain);
  engineLfo.start();
}

function beep(freq = 880, dur = 0.12, type = 'sine', vol = 0.13, when = 0) {
  if (!actx || muted) return;
  const t = actx.currentTime + when;
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(actx.destination);
  o.start(t); o.stop(t + dur + 0.03);
}

let noiseBuf = null;
function noiseBuffer() {
  if (!noiseBuf && actx) {
    const n = Math.floor(actx.sampleRate * 1);
    noiseBuf = actx.createBuffer(1, n, actx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}
function noiseBurst(dur = 0.2, freq = 1800, q = 1.2, vol = 0.07, type = 'bandpass') {
  if (!actx || muted || !noiseBuffer()) return;
  const src = actx.createBufferSource();
  src.buffer = noiseBuf;
  const f = actx.createBiquadFilter();
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = actx.createGain();
  const t = actx.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(actx.destination);
  src.start(t); src.stop(t + dur + 0.03);
}
function hornSound() {
  if (!actx || muted) return;
  const t = actx.currentTime;
  [392, 494].forEach((fq) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'square'; o.frequency.value = fq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.02);
    g.gain.setValueAtTime(0.06, t + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.46);
    o.connect(g); g.connect(actx.destination);
    o.start(t); o.stop(t + 0.5);
  });
}
function doorSound() {
  noiseBurst(0.26, 320, 0.8, 0.09, 'lowpass');
  beep(140, 0.12, 'sine', 0.05);
}

function stopNarration() {
  try { narrator.pause(); narrator.currentTime = 0; } catch (e) {}
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakFallback(text) {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-EG'; u.rate = 0.82; u.pitch = 0.85;
  const voices = window.speechSynthesis.getVoices() || [];
  const v = voices.find((x) => /^ar/i.test(x.lang));
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
}

function playDhikrAudio(d) {
  if (adhanActive) stopAdhan();
  stopNarration();
  if (muted) return;
  if (audioReady[d.id] && d.audio) {
    narrator.src = d.audio;
    const p = narrator.play();
    if (p && p.catch) p.catch(() => {});
  }
  /* مفيش صوت بشري = النص مكتوب بس. ممنوع أي قراءة آلية لذكر أو آية */
}

/* ------------------------------------------------------------------ */
/* state                                                               */
/* ------------------------------------------------------------------ */
let mode = 'menu';           // menu | walk | drive | room | quiz | prayer | paused
let activeVehicle = 'car';
const VEH = {
  car: { radius: 1.35, maxFwd: 12.5, maxRev: 4.5, accel: 9.5, brake: 17, steer: 2.0, dist: 12, height: 4.9 },
  moto: { radius: 0.95, maxFwd: 16.5, maxRev: 3.5, accel: 13, brake: 17, steer: 3.1, dist: 7.8, height: 4.0 },
  van: { radius: 1.3, maxFwd: 10.5, maxRev: 3.2, accel: 6.2, brake: 15, steer: 1.7, dist: 13.5, height: 5.2 },
  heli: { radius: 1.75, maxFwd: 24, maxRev: 6, accel: 13, brake: 11, steer: 2.3, dist: 17.5, height: 8.2, fly: true },
};
const VEH_ORDER = ['car', 'moto', 'van', 'heli'];
const VEH_NAME = { car: 'العربية', moto: 'الموتوسيكل', van: 'الفان', heli: 'الهليكوبتر',
  amb: 'عربية الإسعاف', fire: 'عربية المطافي', police: 'عربية الشرطة' };
const VEH_MESH = {};   /* v17.48: خريطة المركبات — كل مركبة بتسجّل نفسها */
const activeMesh = () => VEH_MESH[activeVehicle] || car;
/* مواقيت الصلاة: حساب فلكي أوفلاين للقاهرة (الهيئة المصرية العامة للمساحة) */
function calcPrayerTimes(lat, lon, tzHours, date) {
  const rad = Math.PI / 180;
  const d = date || new Date();
  const start = new Date(d.getFullYear(), 0, 0);
  const doy = Math.floor((d - start) / 86400000);
  const gamma = (2 * Math.PI / 365) * (doy - 1);
  const eqtime = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
  const decl = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
  const noon = 720 - 4 * lon - eqtime + tzHours * 60;
  const ha = (angleDeg) => {
    const c = (Math.sin(angleDeg * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
    if (c > 1 || c < -1) return null;
    return Math.acos(c) / rad;
  };
  const fajrH = ha(-19.5), ishaH = ha(-17.5), riseH = ha(-0.833);
  const asrAngle = Math.atan(1 / (1 + Math.tan(Math.abs(lat * rad - decl)))) / rad;
  const asrH = ha(asrAngle);
  if (fajrH == null || ishaH == null || riseH == null || asrH == null) return null;
  const wrap = (m) => ((Math.round(m) % 1440) + 1440) % 1440;
  return {
    fajr: wrap(noon - fajrH * 4),
    sunrise: wrap(noon - riseH * 4),
    dhuhr: wrap(noon + 1),
    asr: wrap(noon + asrH * 4),
    maghrib: wrap(noon + riseH * 4),
    isha: wrap(noon + ishaH * 4),
  };
}
const PRAYER_FALLBACK = [
  { name: 'الفجر', at: 5 * 60 + 10 },
  { name: 'الظهر', at: 12 * 60 + 20 },
  { name: 'العصر', at: 15 * 60 + 40 },
  { name: 'المغرب', at: 17 * 60 + 10 },
  { name: 'العشاء', at: 19 * 60 + 30 },
];
let PRAYERS = PRAYER_FALLBACK.map((p) => ({ ...p }));
let prayerTimesReal = null;
(function initPrayerTimes() {
  try {
    const t = calcPrayerTimes(30.0444, 31.2357, 2);
    if (!t) return;
    prayerTimesReal = t;
    PRAYERS = [
      { name: 'الفجر', at: t.fajr },
      { name: 'الظهر', at: t.dhuhr },
      { name: 'العصر', at: t.asr },
      { name: 'المغرب', at: t.maghrib },
      { name: 'العشاء', at: t.isha },
    ];
    window.__prayerTimes = t;
  } catch (e) {
    console.warn('prayer times fallback', e && e.message);
  }
})();
let clockMin = 16 * 60 + 25;
prayerNextAtMs = performance.now() + PRAYER_FIRST_MS;
let nextPrayerIdx = 3;
(function fixNextPrayer() {
  let idx = PRAYERS.findIndex((p) => p.at > clockMin);
  nextPrayerIdx = idx < 0 ? 0 : idx;
})();
let prayerDue = null;
let prayerGrace = 0;
let prayedCount = 0;
const GAME_SEC_PER_REAL = 100;   /* يوم اللعبة الكامل ≈ ١٤ دقيقة */
let cardOpen = false;
let actionFn = null;
const keys = { gas: false, brake: false, left: false, right: false, up: false, down: false };
const carState = { pos: new THREE.Vector3(HOME.x, 0, HOME.z + 9.5), yaw: 0, speed: 0, alt: 0 };
const walkState = { pos: new THREE.Vector3(HOME.x + 2.7, 0, HOME.z + 9.5), yaw: -0.7 };
let walkVel = 0, walkTurnVel = 0;
let walkCamOff = 0;
const CAM_DIST = 5.8;
const CAM_OFFS = [0, 0.34, -0.34, 0.68, -0.68, 1.0, -1.0, 1.3, -1.3, 1.55, -1.55];
const CAR_RADIUS = 1.35;
const MAX_FWD = 12, MAX_REV = 4.5, ACCEL = 9.5, BRAKE = 17, FRICTION = 4.2;

car.position.copy(carState.pos);
function snapWalkCam() {
  if (window.__lmCam) window.__lmCam = null;
  try {
    walkCamOff = 0;
    const pose = walkCamPose(walkState.pos.x, walkState.pos.z, walkState.yaw, 0);
    cam.position.set(pose.x, pose.y, pose.z);
    cam.lookAt(walkState.pos.x, 1.25, walkState.pos.z);
  } catch (e) { console.warn('snapWalkCam', e && e.message); }
}
function snapDriveCam() {
  try {
    const V = VEH[activeVehicle] || VEH.car;
    const bx = carState.pos.x - Math.sin(carState.yaw) * V.dist;
    const bz = carState.pos.z - Math.cos(carState.yaw) * V.dist;
    const minDist = V.radius + 3.6;
    const ct = Math.max(minDist / V.dist, camClearT(carState.pos.x, carState.pos.z, bx, bz) - 0.08);
    cam.position.set(
      carState.pos.x + (bx - carState.pos.x) * ct,
      Math.min(V.height + (1 - ct) * 2.4, V.height + 2.8),
      carState.pos.z + (bz - carState.pos.z) * ct
    );
    cam.lookAt(carState.pos.x, 1.6, carState.pos.z);
  } catch (e) { console.warn('snapDriveCam', e && e.message); }
}
function placeAvatar() {
  const yaw = carState.yaw || 0;
  const sx = Math.cos(yaw), sz = -Math.sin(yaw);   /* جانب العربية */
  const fx = Math.sin(yaw), fz = Math.cos(yaw);
  let spot = null;
  for (const off of [2.6, -2.6, 3.4, -3.4]) {
    for (const fw of [0, 1.6, -1.6]) {
      const x = car.position.x + sx * off + fx * fw;
      const z = car.position.z + sz * off + fz * fw;
      if (!pointInSolid(x, z, 0.6)) { spot = { x, z }; break; }
    }
    if (spot) break;
  }
  if (!spot) spot = { x: car.position.x + 2.7, z: car.position.z + 1.5 };
  walkState.pos.set(spot.x, 0, spot.z);
  /* v17.59: كان اللاعب واقف بضهره للعربية والكاميرا وراه، فالعربية كانت بتاخد نص الشاشة
     وأول خطوة كانت بتتخبط. دلوقتي بيبص في الاتجاه الأفره (موازي للعربية غالبًا) والعربية على جنبه. */
  let bestYaw = yaw, bestClear = -1;
  for (const c of [yaw, yaw + Math.PI, yaw + Math.PI / 2, yaw - Math.PI / 2]) {
    let clear = 0;
    for (let dd = 1; dd <= 7; dd += 0.7) {
      if (pointInSolid(spot.x + Math.sin(c) * dd, spot.z + Math.cos(c) * dd, 0.55)) break;
      clear = dd;
    }
    if (clear > bestClear) { bestClear = clear; bestYaw = c; }
  }
  walkState.yaw = bestYaw;
  avatar.position.copy(walkState.pos);
  avatar.rotation.y = walkState.yaw;

}
placeAvatar();

/* ------------------------------------------------------------------ */
/* ui helpers                                                          */
/* ------------------------------------------------------------------ */
let toastTimer = null;
let lastSqueal = 0;
let lastStep = 0;
let lastPuff = 0, lastHeliDust = 0;
let toastLockUntil = 0;
function placeToastSafe() {
  if (!el.toast) return;
  try { const mp = document.getElementById('missionsPanel'); if (mp && !mp.classList.contains('hidden')) { el.toast.classList.remove('show'); return; } } catch (e) {}
  const vw = window.innerWidth, vh = window.innerHeight;
  el.toast.style.bottom = 'auto';
  /* شاشة البداية: التوست بينزل تحت خالص عشان ميجيش على اسم اللعبة */
  const startScr = document.getElementById('start');
  if (startScr && !startScr.classList.contains('hidden')) {
    el.toast.style.maxWidth = Math.min(300, vw - 24) + 'px';
    el.toast.style.left = Math.round(vw / 2) + 'px';
    el.toast.style.top = 'auto';
    el.toast.style.bottom = Math.round(22) + 'px';
    return;
  }
  const R = (id) => {
    const e = document.getElementById(id);
    if (!e || e.classList.contains('hidden')) return null;
    if (getComputedStyle(e).display === 'none') return null;
    const r = e.getBoundingClientRect();
    return (r.width < 2 || r.height < 2) ? null : r;
  };
  /* v17.7: في مشهد المحافظة التوست تحت شريط المحافظة مباشرة — مش فوق العنوان */
  const rhEl = document.getElementById('railHud');
  if (rhEl && !rhEl.classList.contains('hidden') && getComputedStyle(rhEl).display !== 'none') {
    const rr = rhEl.getBoundingClientRect();
    if (rr.height > 4) {
      el.toast.style.maxWidth = Math.min(320, vw - 24) + 'px';
      el.toast.style.left = Math.round(vw / 2) + 'px';
      el.toast.style.top = 'auto';
      el.toast.style.bottom = '170px';   /* تحت خالص: مش على العنوان ولا على اللافتة */
      return;
    }
  }
  /* المناطق المحجوزة للهود: بندبرها دايماً حتى لو لسه مش ظاهرة، عشان التوست ميتحطش فوقها
     بعدين تظهر فوقه. الأعمدة دي ثابتة في اللعبة (يمين: كارت الحياة + الخريطة، شمال: شريط الأماكن) */
  const reserved = [
    { left: vw - 142, top: 118, right: vw, bottom: Math.round(vh * 0.70) },   /* كارت الحياة + الخريطة */
    { left: 0, top: 186, right: 76, bottom: Math.round(vh * 0.80) },          /* شريط الأماكن */
    { left: 0, top: Math.round(vh - 282), right: vw, bottom: vh },            /* أزرار الفعل + البادات تحت */
    { left: 0, top: 0, right: vw, bottom: 118 },                              /* صف البِيلز */
  ];
  const blockers = reserved.concat(['hud', 'lifeCard', 'miniMapWrap', 'walkPad', 'actionBtn', 'mountBtn', 'litterBtn',
    'exitBtn', 'hornBtn', 'placeBar', 'prayerBar', 'goalBar', 'missionBtn', 'controls', 'card', 'parentCard', 'roomNav', 'railHud', 'lmCard']
    .map(R).filter(Boolean));
  /* شريط الصلاة بنديله ٨ بكسل مسافة زيادة عن أي توست */
  const bar = document.getElementById('prayerBar');
  if (bar && !bar.classList.contains('hidden')) {
    const br = bar.getBoundingClientRect();
    if (br.width > 2 && br.height > 2) {
      blockers.push({ left: br.left - 8, top: br.top - 8, right: br.right + 8, bottom: br.bottom + 8 });
    }
  }
  const hits = (l, t, r, b) => blockers.some((x) => Math.min(r, x.right) - Math.max(l, x.left) > 0
    && Math.min(b, x.bottom) - Math.max(t, x.top) > 0);
  /* الأوضة: مكان ثابت تحت أزرار الأوضة وفوق التابات — التوست ما يغطيش أي زرار */
  if (document.body.classList.contains('roomOn')) {
    el.toast.style.maxWidth = Math.min(300, vw - 24) + 'px';
    const bw = Math.max(140, Math.round(el.toast.offsetWidth || 240));
    const bh = Math.max(40, Math.round(el.toast.offsetHeight || 60));
    el.toast.style.left = Math.round(vw / 2) + 'px';
    el.toast.style.top = Math.round(Math.min(vh - bh - 150, Math.max(330, vh * 0.58))) + 'px';
    return;
  }
  /* أول صف فيه مكان = أعلى مكان آمن، وبعدها الأقرب لنص الشاشة */
  const solve = (bw, bh) => {
    let best = null;
    for (let y = 56; y + bh <= vh - 10; y += 4) {
      for (let x = 8; x + bw <= vw - 8; x += 4) {
        if (hits(x, y, x + bw, y + bh)) continue;
        const score = Math.abs((x + bw / 2) - vw / 2);
        if (!best || score < best.score) best = { x, y, score };
      }
      if (best) break;
    }
    return best;
  };
  const apply = (x, y, w) => {
    el.toast.style.left = Math.round(x + w / 2) + 'px';
    el.toast.style.top = Math.round(y) + 'px';
  };
  /* التوست الطويل محتاج عرض أقل عشان يلاقي فراغ بين البارات — بنجرب عروض من الأوسع للأضيق */
  const widths = [300, 270, 240, 215, 195, 175, 160, 145, 132].filter((w) => w <= vw - 16);
  let done = false;
  for (const w of widths) {
    el.toast.style.maxWidth = w + 'px';
    const bw = Math.max(110, Math.round(el.toast.offsetWidth || w));
    const bh = Math.max(40, Math.round(el.toast.offsetHeight || 70));
    const best = solve(bw, bh);
    if (!best) continue;
    apply(best.x, best.y, bw);
    done = true;
    break;
  }
  if (!done) {
    el.toast.style.maxWidth = Math.min(280, vw - 20) + 'px';
    apply(8, 56, Math.min(280, vw - 20));
  }
  /* تحقق نهائي بالـ rect الحقيقي — لو لسه فيه تقاطع نضيّق ونعيد */
  const rr = el.toast.getBoundingClientRect();
  if (hits(rr.left, rr.top, rr.right, rr.bottom)) {
    for (const w of [175, 160, 145, 132]) {
      if (w > vw - 16) continue;
      el.toast.style.maxWidth = w + 'px';
      const bw = Math.max(110, Math.round(el.toast.offsetWidth || w));
      const bh = Math.max(40, Math.round(el.toast.offsetHeight || 70));
      const best = solve(bw, bh);
      if (!best) continue;
      apply(best.x, best.y, bw);
      const r2 = el.toast.getBoundingClientRect();
      if (!hits(r2.left, r2.top, r2.right, r2.bottom)) break;
    }
  }
}
function layoutToastTop() { try { placeToastSafe(); } catch (e) {} }
/* توقيع هندسي لكل العناصر اللي ممكن تزاحم التوست: بيتغيّر أول ما حاجة تتحرك أو تظهر */
function toastSignature() {
  if (!el.toast) return '';
  const parts = [el.toast.offsetWidth, el.toast.offsetHeight, window.innerWidth, window.innerHeight];
  ['hud', 'lifeCard', 'miniMapWrap', 'walkPad', 'actionBtn', 'mountBtn', 'litterBtn', 'placeBar',
    'prayerBar', 'goalBar', 'controls', 'card'].forEach((id) => {
    const e = document.getElementById(id);
    if (!e) { parts.push(id, 'x'); return; }
    const r = e.getBoundingClientRect();
    parts.push(id, e.classList.contains('hidden') ? 'h' : 'v', Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height));
  });
  return parts.join(',');
}
let toastRAF = 0;
let toastSig = '';
function toastWatchStart() {
  if (toastRAF) cancelAnimationFrame(toastRAF);
  toastSig = '';
  const tick = () => {
    toastRAF = 0;
    if (!el.toast || !el.toast.classList.contains('show')) return;
    const sig = toastSignature();
    if (sig !== toastSig) {
      toastSig = sig;
      try { placeToastSafe(); } catch (e) {}
      toastSig = toastSignature();
    }
    toastRAF = requestAnimationFrame(tick);
  };
  toastRAF = requestAnimationFrame(tick);
}
window.addEventListener('resize', () => { try { placeToastSafe(); } catch (e) {} });
window.addEventListener('orientationchange', () => { try { placeToastSafe(); } catch (e) {} });
let lastToastAt = 0;
/* v17.72: على الشاشات الكاملة التوست بيتحط في أكبر فراغ فاضي —
   مش فوق نص ومش فوق زرار (الناشر قاس تداخل ١٩٨٨px² مع «تحدّي الوقت»). */
function placeToastSmart() {
  const t = el.toast;
  if (!t) return false;
  const scr = ['start', 'quiz', 'result', 'intro', 'gender', 'adultsScreen']
    .map((id) => document.getElementById(id))
    .find((e) => e && !e.classList.contains('hidden'));
  if (!scr) return false;
  const H = window.innerHeight;
  const th = t.getBoundingClientRect().height || 44;
  const blocks = [...scr.querySelectorAll('button, h1, h2, p, .card, .modeBtn, .rCard, .adCatBtn, .genderBtn')]
    .map((e) => e.getBoundingClientRect())
    .filter((r) => r.height > 4 && r.bottom > 0 && r.top < H)
    .sort((a, b) => a.top - b.top);
  let best = { top: 6 + th / 2, size: 6 };
  let cursor = 6;
  for (const r of blocks) {
    const gap = r.top - cursor;
    if (gap > best.size) best = { top: cursor + gap / 2, size: gap };
    cursor = Math.max(cursor, r.bottom);
  }
  const tail = H - cursor - 6;
  if (tail > best.size) best = { top: cursor + tail / 2, size: tail };
  if (best.size < th + 4) return false;
  t.style.top = Math.max(4, Math.round(best.top - th / 2)) + 'px';
  t.style.bottom = 'auto';
  return true;
}
function toastLater(msg, delay, ms) { setTimeout(() => toast(msg, ms), delay); }
function toast(msg, ms = 1800, opts) {
  const now = performance.now();
  /* رسالة الخصم مالهاش حق يتغطى عليها — القفل بيحميها */
  if (!(opts && opts.force) && now < toastLockUntil) return;
  /* الكارت مفتوح: مفيش رسالة تغطي على نصه */
  if (cardOpen && !(opts && opts.force)) return;
  const sp = document.getElementById('storePanel'), pp = document.getElementById('parentPanel');
  if (!(opts && opts.force) && ((sp && !sp.classList.contains('hidden')) || (pp && !pp.classList.contains('hidden')))) return;
  lastToastAt = performance.now();
  /* v17.45: رسالة فاضية = صندوق أسود فاضي على الشاشة — منعرضهوش */
  const tmsg = wordsSmall(arDigits(fem(msg == null ? '' : msg)));
  if (!tmsg || !String(tmsg).trim()) { try { el.toast.classList.remove('show'); } catch (e) {} return; }
  el.toast.textContent = tmsg;
  el.toast.classList.add('show');
  try { placeToastSafe(); } catch (e) {}
  /* الهود/الكارت ممكن يظهروا بعد التوست بلحظة — بنعيد الحساب بعد الرسم */
  /* طول ما التوست ظاهر بنراقب أي عنصر بيتحرك أو يظهر ونعيد الحساب فوراً */
  toastWatchStart();
  setTimeout(() => { try { if (el.toast.classList.contains('show')) placeToastSafe(); } catch (e) {} }, 400);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.toast.classList.remove('show'); }, ms);
  try { if (el.toast.classList.contains('underScreen')) placeToastSmart(); } catch (e) {}
}

/* زرار الفعل: عرضه محسوب من مساحة الأزرار اللي على اليمين — ممنوع يتداخل مع أي زرار */
function fitActionBtn() {
  const btn = el.actionBtn;
  if (!btn || btn.classList.contains('hidden')) return;
  const vw = window.innerWidth;
  let minLeft = vw - 12;
  ['litterBtn', 'mountBtn', 'exitBtn', 'hornBtn'].forEach((id) => {
    const e = document.getElementById(id);
    if (!e || e.classList.contains('hidden')) return;
    const r = e.getBoundingClientRect();
    if (r.width > 2 && r.height > 2 && r.left < minLeft) minLeft = r.left;
  });
  let maxW = Math.min(vw - 24, 2 * (minLeft - 10) - vw);
  const leftCol = document.getElementById('placeBar');
  if (leftCol && !leftCol.classList.contains('hidden')) {
    const lr = leftCol.getBoundingClientRect();
    if (lr.width > 2) maxW = Math.min(maxW, 2 * (vw / 2 - lr.right - 10));
  }
  maxW = Math.max(132, Math.round(maxW));
  btn.style.maxWidth = maxW + 'px';
  btn.style.whiteSpace = 'normal';
}
let actionFitRAF = 0;
let actionFitSig = '';
function actionFitWatch() {
  if (actionFitRAF) cancelAnimationFrame(actionFitRAF);
  actionFitSig = '';
  const tick = () => {
    actionFitRAF = 0;
    if (!el.actionBtn || el.actionBtn.classList.contains('hidden')) return;
    const sig = [window.innerWidth, window.innerHeight].concat(['litterBtn', 'mountBtn', 'exitBtn', 'hornBtn', 'placeBar'].map((id) => {
      const e = document.getElementById(id);
      if (!e) return 'x';
      const r = e.getBoundingClientRect();
      return (e.classList.contains('hidden') ? 'h' : 'v') + Math.round(r.left) + ',' + Math.round(r.width);
    })).join('|');
    if (sig !== actionFitSig) { actionFitSig = sig; try { fitActionBtn(); } catch (e) {} }
    actionFitRAF = requestAnimationFrame(tick);
  };
  actionFitRAF = requestAnimationFrame(tick);
}
let actionFrozen = false;
let lastActionLabel = '';
function setAction(label, fn) {
  if (actionFrozen) return;
  if (!label) { el.actionBtn.classList.add('hidden'); actionFn = null; lastActionLabel = ''; return; }
  lastActionLabel = label;
  el.actionBtn.textContent = arDigits(fem(label));
  el.actionBtn.classList.remove('hidden');
  actionFn = fn;
  try { fitActionBtn(); actionFitWatch(); } catch (e) {}
}
el.actionBtn.addEventListener('click', () => {
  initAudio();
  beep(660, 0.08, 'triangle', 0.1);
  if (actionFn) actionFn();
});

function updateHud() {
  updateFuelHud();
  el.starCount.textContent = ar(starsCollected);
  /* مفيش رقم سالب قدام طفل: الخصم شغال في الحساب الداخلي، واللي يظهر ٠ */
  el.pointCount.textContent = ar(Math.max(0, points));
  const pp = document.getElementById('pointPill');
  if (pp) pp.style.visibility = points > 0 ? '' : 'hidden';
  if (el.hasanatVal) el.hasanatVal.textContent = ar(Math.max(0, hasanat));
  const hp = document.getElementById('hasanatPill');
  if (hp) hp.style.visibility = hasanat > 0 ? '' : 'hidden';
  updateMoneyHud();
  el.dhikrCount.textContent = `${ar(learned.size)}/${ar(ADHKAR.adhkar.length)}`;
}

/* card */
let cardCloseCb = null;
let currentCardId = null;
const sessionSeen = new Set();
let cardTimer = null;
let pendingAlt = null, gatePending = false, altViewing = false;
/* v17.47: سطر المصدر كان مرصوص ومتقريش — فاصل واضح وسطرين */
function srcLine(s) {
  return String(s).replace(/\s*—\s*/g, '\n').replace(/\s*،\s*/g, ' · ').replace(/[ \t]+/g, ' ').trim();
}
function showCard(id, onClose) {
  if (typeof morningGate === 'function' && morningGate(id)) return;
  const force = !!(onClose && onClose.force);
  const altIds = altViewing ? null : pendingAlt;
  pendingAlt = null;
  gatePending = false;
  const d = byId[id];
  const cb = typeof onClose === 'function' ? onClose : (onClose && onClose.after) || null;
  if (!d) { if (cb) cb(); return; }
  if (!force && sessionSeen.has(id)) {
    /* ظهر في الجلسة دي قبل كده: من غير ما يوقف اللعب، بس المهمة والتعلّم يتحسبوا */
    learned.add(id);
    saveLearned();
    updateHud();
    missionEvent('card', id);
    if (cb) cb();
    return;
  }
  sessionSeen.add(id);
  try { el.toast.classList.remove('show'); } catch (e) {}
  const isNew = !learned.has(id);
  learned.add(id);
  saveLearned();
  updateHud();
  missionEvent('card', id);
  cardOpen = true;
  el.cardTitle.textContent = arDigits(d.title);
  el.cardText.textContent = arDigits(d.text);
  try {
    const box = document.querySelector('.cardBox');
    if (box) box.classList.toggle('long', ((d.text || '') + (d.text2 || '')).length > 180);
  } catch (e) {}
  if (el.cardText2) {
    /* الذكر الطويل بيتقسم على فقرتين للعرض بس — النص واحد متواصل */
    const t2 = d.text2 ? arDigits(d.text2) : '';
    el.cardText2.textContent = t2;
    el.cardText2.classList.toggle('hidden', !t2);
  }
  el.cardSource.textContent = arDigits(srcLine(d.source || ''));
  if (el.cardReciter) {
    /* نسبة التسجيل — شرط الترخيص: الراوي + الكتاب + المصدر */
    const credit = d.audio ? 'التسجيل: حمد الدريهم — حصن المسلم — IslamHouse' : '';
    el.cardReciter.textContent = arDigits(credit);
    el.cardReciter.classList.toggle('hidden', !credit);
  }
  el.cardTip.textContent = arDigits(d.tip || '');
  document.querySelector('.cardKicker').textContent = isNew ? 'ذكر جديد' : 'افتكر الذكر';
  el.cardOk.textContent = (onClose && onClose.label) ? onClose.label : 'تمام، يلا بينا';
  /* زرار «اسمع تاني» يظهر بس لو فيه تسجيل بشري */
  if (el.cardReplay) el.cardReplay.classList.toggle('hidden', !(d.audio && audioReady[d.id]));
  if (el.cardAlt) {
    el.cardAlt.classList.toggle('hidden', !(altIds && altIds.length));
    el.cardAlt.dataset.ids = altIds ? altIds.join(',') : '';
  }
  el.card.classList.remove('hidden');
  cardCloseCb = cb;
  currentCardId = id;
  if (cardTimer) clearTimeout(cardTimer);
  /* v17.33: البطاقة بتفضل مفتوحة لحد ما التسجيل يخلص (بسقف ٦٠ ثانية) */
  cardTimer = setTimeout(() => {
    if (!cardOpen) return;
    if (!narrator.paused && narrator.currentTime > 0) { cardTimer = setTimeout(() => { if (cardOpen) closeCard(true); }, 2000); return; }
    closeCard(true);
  }, d.audio ? 60000 : 4000);
  beep(880, 0.14, 'sine', 0.12);
  beep(1320, 0.2, 'sine', 0.1, 0.12);
  playDhikrAudio(d);
}

function closeCard(auto) {
  if (cardTimer) { clearTimeout(cardTimer); cardTimer = null; }
  altViewing = false;
  if (el.cardAlt) el.cardAlt.classList.add('hidden');
  el.card.classList.add('hidden');
  cardOpen = false;
  stopNarration();
  const cb = cardCloseCb;
  cardCloseCb = null;
  if (cb) cb();
}
el.cardOk.addEventListener('click', () => { initAudio(); beep(520, 0.08, 'triangle', 0.1); closeCard(); });
/* v17.59: أي دوسة برّه الكارت تقفله (كان بيفضل مفتوح ويحجب اللعب) */
if (el.card) el.card.addEventListener('pointerdown', (e) => { if (e.target === el.card) { initAudio(); closeCard(); } });
function cardAudioToggle() {
  const d = byId[currentCardId];
  if (!d || !d.audio) return;
  try {
    if (!narrator.paused) { narrator.pause(); return; }
    const file = String(d.audio).split('/').pop();
    if (narrator.src && narrator.src.indexOf(file) >= 0 && narrator.currentTime > 0) {
      const pr = narrator.play();
      if (pr && pr.catch) pr.catch(() => {});
      return;
    }
  } catch (e) {}
  playDhikrAudio(d);
}
function cardAudioLabel(txt) { if (el.cardReplay) el.cardReplay.textContent = txt; }
narrator.addEventListener('playing', () => cardAudioLabel('إيقاف'));
narrator.addEventListener('pause', () => { if (cardOpen) cardAudioLabel('كمّل'); });
narrator.addEventListener('ended', () => cardAudioLabel('اسمع تاني'));
narrator.addEventListener('error', () => {
  /* ملف ناقص لأي سبب: البطاقة تفضل شغالة، الزرار يختفي، ومفيش أي إيرور من كودنا */
  try { if (el.cardReplay) el.cardReplay.classList.add('hidden'); } catch (e) {}
});
el.cardReplay.addEventListener('click', () => {
  initAudio();
  cardAudioToggle();
});

el.exitBtn.addEventListener('click', () => { initAudio(); dismount(); });
el.hornBtn.addEventListener('click', () => { initAudio(); hornSound(); });
if (el.sirenBtn) el.sirenBtn.addEventListener('click', () => { initAudio(); sirenSound(); });
if (el.litterBtn) el.litterBtn.addEventListener('click', () => { initAudio(); dropLitter(); });
el.mountBtn.addEventListener('click', () => {
  initAudio();
  if (mode === 'drive') dismount();
  else if (mode === 'walk') enterVehicle();
});
el.prayerGo.addEventListener('click', () => { el.prayerBar.classList.add('hidden'); document.body.classList.remove('prayerOn'); navMosque = true; MM.key = ''; toast('الجامع قدامك على الخريطة', 2200); });
el.prayerLater.addEventListener('click', () => {
  el.prayerBar.classList.add('hidden');
  document.body.classList.remove('prayerOn');
  if (prayerDue) {
    toast('تمام — هفكّرك تاني قبل ما الوقت يخلص', 2000);
    /* v17.72: النداء كان من غير عدد التذكيرات فالدالة كانت ترجع فورًا —
       يعني «بعدين» مكانش بيفكّر خالص رغم كلام التوست */
    schedulePrayerRemind(35000, 1);
  }
});
el.prayerGoNow.addEventListener('click', () => { initAudio(); goPrayNow(); });
el.prayerDoneOk.addEventListener('click', () => { initAudio(); closePrayerDone(); });
if (el.prayerGive) el.prayerGive.addEventListener('click', () => {
  initAudio();
  if (giveValue(5, 5, 'اتصدقت في سبيل الله — الكرم خمسة')) {
    el.prayerGive.textContent = 'اتصدقت ✓';
    el.prayerGive.disabled = true;
  }
});

const musicBtnEl = document.getElementById('musicBtn');
if (musicBtnEl) musicBtnEl.addEventListener('click', () => { initAudio(); musicToggle(); });
try { setTimeout(musicLabel, 0); } catch (e) {}

el.muteBtn.addEventListener('click', () => {
  muted = !muted;
  el.muteIco.textContent = muted ? '🔇' : '🔊';
  if (muted) { stopNarration(); stopAdhan(); stopSiren(); try { qPause(); } catch (e) {} }
  if (engineGain) engineGain.gain.value = 0;
});

/* ------------------------------------------------------------------ */
/* screens                                                             */
/* ------------------------------------------------------------------ */
const INTRO = {
  free: {
    title: 'الطور الحر',
    lines: [
      'اركب العربية، واقرأ دعاء الركوب معايا.',
      'دوس <b>بنزين</b> ولف بالدركسون، واجمع النجوم ⭐',
      'روح لبيتك وغيّر هدومك، واتعلم دعاء لبس الجديد.',
      'ولما تخرج من البيت، فيه دعاء تاني مستنيك.',
    ],
  },
  quiz: {
    title: 'تحدّي الأذكار',
    lines: [
      'هسألك: إيه الذكر اللي تقوله لما…؟',
      'اختار الإجابة الصح من التلاتة.',
      'كل إجابة صح = ١٠ نقاط، وتسمع الذكر بعدها 🔊',
      '٥ أسئلة، ومفيش عقاب لو غلطت — جرّب تاني.',
    ],
  },
};

function showScreen(name) {
  ['start', 'intro', 'quiz', 'result', 'gender'].forEach((k) => el[k] && el[k].classList.toggle('hidden', k !== name));
  /* v17.59: الـHUD كان بيظهر فوق شاشة البداية واختيار الشخصية ويتداخل مع العنوان */
  const hideHud = name === 'start' || name === 'gender' || name === 'intro';
  if (hideHud) el.hud.classList.add('hidden');
  else if (name) el.hud.classList.remove('hidden');
}

document.querySelectorAll('.modeBtn').forEach((b) => {
  b.addEventListener('click', () => {
    initAudio();
    beep(560, 0.05, 'triangle', 0.06);
    const m = b.dataset.mode;
    if (modeLocked(m)) { toast(lockReason(m), 2600); return; }
    if (b.classList.contains('soon')) { toast('الطور ده جاي قريب', 1600); return; }
    const intro = INTRO[m];
    if (!intro) return;
    el.introTitle.textContent = intro.title;
    el.introList.innerHTML = intro.lines.map((l) => `<li>${l}</li>`).join('');
    el.intro.dataset.mode = m;
    showScreen('intro');
  });
});

el.introStart.addEventListener('click', () => {
  initAudio();
  beep(700, 0.1, 'triangle', 0.11);
  const m = el.intro.dataset.mode;
  if (m === 'free') startFree();
  else if (m === 'quiz') startQuiz();
});
el.introBack.addEventListener('click', () => goMenu());
if (el.playNow) el.playNow.addEventListener('click', () => {
  initAudio(); beep(700, 0.1, 'triangle', 0.11);
  /* v17.72: حدث «يلا نلعب» في عدّاد الزوار — الجارد إلزامي لأن السكربت async
     وممكن يكون لسه ما اتحمّلش أو محجوب بمانع إعلانات */
  try {
    if (window.goatcounter && window.goatcounter.count) {
      window.goatcounter.count({ path: 'start-game', title: 'يلا نلعب', event: true });
    }
  } catch (e) {}
  startFree();
});
if (el.playQuiz) el.playQuiz.addEventListener('click', () => {
  initAudio(); beep(560, 0.05, 'triangle', 0.06);
  el.introTitle.textContent = INTRO.quiz.title;
  el.introList.innerHTML = INTRO.quiz.lines.map((l) => `<li>${l}</li>`).join('');
  el.intro.dataset.mode = 'quiz';
  showScreen('intro');
});
if (el.moreBtn) el.moreBtn.addEventListener('click', () => { initAudio(); beep(520, 0.04, 'triangle', 0.05); el.moreOpts.classList.toggle('hidden'); });
el.quizExit.addEventListener('click', () => goMenu());
el.resHome.addEventListener('click', () => goMenu());
el.resAgain.addEventListener('click', () => startQuiz());
el.homeBtn.addEventListener('click', () => goMenu());
if (el.missionBtn) el.missionBtn.addEventListener('click', () => { initAudio(); openMissions(); });
/* كارت المهام في الهود كان شكله موجود بس من غير ما يفتح حاجة — بقى يفتح لوحة المهام */
try {
  const mp = document.getElementById('missionPill');
  if (mp) { mp.style.cursor = 'pointer'; mp.addEventListener('click', () => { initAudio(); openMissions(); }); }
} catch (e) {}
if (el.mpClose) el.mpClose.addEventListener('click', closeMissions);
if (el.mpStages) el.mpStages.addEventListener('click', () => { closeMissions(); openStages(); });
if (el.stClose) el.stClose.addEventListener('click', () => el.stagesScreen.classList.add('hidden'));
document.querySelectorAll('#roomNav button').forEach((b) => {
  b.addEventListener('click', () => { initAudio(); setRoomView(b.dataset.room); });
});

function refreshMenuLocks() {
  document.querySelectorAll('.modeBtn').forEach((b) => {
    const m = b.dataset.mode;
    const locked = modeLocked(m);
    b.classList.toggle('locked', locked);
    const badge = b.querySelector('.badge');
    if (badge) badge.textContent = locked ? 'مقفول' : (b.classList.contains('soon') ? 'قريب' : badge.textContent);
  });
  if (el.missionBadge) {
    const c = stageCounts(save.stage);
    el.missionBadge.textContent = `${ar(c.done)} من ${ar(c.total)}`;
  }
}

/* v17.59: الخروج من اللعب بقى بيسأل الأول بدل ما يطير على القائمة بدوسة واحدة */
let exitAskEl = null;
function askExitPlay() {
  if (exitAskEl) return;
  const elx = document.createElement('div');
  exitAskEl = elx;
  elx.style.cssText = 'position:fixed;inset:0;z-index:130;display:flex;align-items:center;justify-content:center;background:rgba(4,8,14,.62);padding:20px';
  elx.innerHTML = '<div style="background:#12212e;border:2px solid #f2d472;border-radius:18px;padding:18px 16px;max-width:320px;text-align:center;color:#eaf1fa;font:700 16px/1.8 CairoLocal,Cairo,sans-serif">' +
    '<div style="font-size:19px;margin-bottom:4px">تخرج من اللعبة؟</div>' +
    '<div style="color:#9fb0c8;font-size:14px;font-weight:600;margin-bottom:14px">شغلك محفوظ وهتلاقيه لما ترجع.</div>' +
    '<button id="exitYes" style="border:none;border-radius:14px;padding:11px 18px;margin:0 6px;font:800 15px CairoLocal,Cairo,sans-serif;background:linear-gradient(180deg,#f2d472,#c9a227);color:#221a02">أيوه اخرج</button>' +
    '<button id="exitNo" style="border:1px solid #4a6a86;border-radius:14px;padding:11px 18px;margin:0 6px;font:800 15px CairoLocal,Cairo,sans-serif;background:transparent;color:#dbe6f4">كمّل لعب</button>' +
    '</div>';
  document.body.appendChild(elx);
  const done = (yes) => {
    try { elx.remove(); } catch (e) {}
    if (exitAskEl === elx) exitAskEl = null;
    if (yes) goMenu(true);
  };
  elx.querySelector('#exitYes').addEventListener('click', () => done(true));
  elx.querySelector('#exitNo').addEventListener('click', () => done(false));
  elx.addEventListener('click', (e) => { if (e.target === elx) done(false); });
}
function goMenu(confirmed) {
  if (!confirmed && mode && mode !== 'menu') { askExitPlay(); return; }
  if (exitAskEl) { try { exitAskEl.remove(); } catch (e) {} exitAskEl = null; }
  /* v17.59: التوست القديم كان بيفضل على شاشة البداية بعد الخروج */
  try { if (el.toast) el.toast.classList.remove('show'); } catch (e) {}
  refreshMenuLocks();
  stopAdhan();
  stopNarration();
  if (el.card) el.card.classList.add('hidden');
  cardOpen = false;
  cardCloseCb = null;
  mode = 'menu';
  setAction(null);
  el.controls.classList.add('hidden');
  el.homeLabel.classList.add('hidden');
  showScreen('start');
  el.hud.classList.add('hidden');
  if (engineGain) engineGain.gain.value = 0;
}

/* ------------------------------------------------------------------ */
/* free mode                                                           */
/* ------------------------------------------------------------------ */
function forcePlayable() {
  try {
    el.prayerStop.classList.add('hidden');
    el.prayerDone.classList.add('hidden');
    document.body.classList.remove('prayerOn');
  } catch (e) {}
}

/* ------------------------------------------------------------------ */
/* v16.9.8: أول ٣٠ ثانية — هدف واضح وإيد بتعلّم                       */
/* ------------------------------------------------------------------ */
const onb = { active: false, step: 0, t: 0, stepAt: 0, flash: 0, target: new THREE.Vector3(), spot: null, handTimer: null };
const onbTmp = new THREE.Vector3();
const onbMarker = (() => {
  const g = new THREE.Group();
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0),
    new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0xd39a00, emissiveIntensity: 1.05, roughness: 0.25, metalness: 0.3 }));
  star.position.y = 2.15;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.07, 8, 26),
    new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.9 }));
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.09;
  const arw = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 4),
    new THREE.MeshStandardMaterial({ color: 0xf2d472, emissive: 0x6b5310, emissiveIntensity: 0.7 }));
  arw.rotation.x = Math.PI;
  arw.position.y = 3.05;
  g.add(star, ring, arw);
  g.visible = false;
  world.add(g);
  return { g, star, ring, arw };
})();

function setGoal(txt, ico) {
  if (!el.goalBar) return;
  if (!txt) {
    el.goalBar.innerHTML = '';
    el.goalBar.classList.add('hidden');
    document.body.classList.remove('goalOn');
    if (el.goalArrow) el.goalArrow.classList.add('hidden');
    return;
  }
  el.goalBar.innerHTML = (ico ? `<span class="gi">${ico}</span>` : '') + `<span class="gtext">${arDigits(fem(txt))}</span>`;
  el.goalBar.classList.remove('hidden');
  document.body.classList.add('goalOn');
}
function showHand(sel) {
  const h = el.hintHand;
  if (!h) return;
  const t = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!t || t.classList.contains('hidden')) { hideHand(); return; }
  const r = t.getBoundingClientRect();
  if (!r.width) { hideHand(); return; }
  /* التلميح جنب العنصر (شماله) مش فوقه */
  h.style.left = Math.round(r.left - 8) + 'px';
  h.style.top = Math.round(r.top + r.height / 2) + 'px';
  h.dataset.for = typeof sel === 'string' ? sel : '';
  h.classList.remove('hidden');
}
function hideHand() {
  if (el.hintHand) el.hintHand.classList.add('hidden');
  clearTimeout(onb.handTimer);
}
function onbPickSpot() {
  const px = walkState.pos.x, pz = walkState.pos.z;
  for (const off of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.7, -1.7]) {
    for (const d of [4.2, 3.6, 5.2, 6.0]) {
      const a = walkState.yaw + off;
      const x = px + Math.sin(a) * d, z = pz + Math.cos(a) * d;
      if (pointInSolid(x, z, 0.9)) continue;
      if (camRayT(px, pz, x, z, 0.45) < 0.9) continue;
      return { x, z };
    }
  }
  return { x: px + Math.sin(walkState.yaw) * 4, z: pz + Math.cos(walkState.yaw) * 4 };
}
function onbFaceCamera() {
  /* نختار اتجاه يقف فيه الكاميرا ورا الولد (مش جنبه) عشان أول نظرة تبقى واضحة */
  const px = walkState.pos.x, pz = walkState.pos.z;
  let best = walkState.yaw, bestScore = 1e9;
  for (const dy of [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2, 1.6, -1.6, 2.1, -2.1, 2.7, -2.7]) {
    const y = walkState.yaw + dy;
    const pose = walkCamPose(px, pz, y, 0.016);
    const bx = Math.sin(y), bz = Math.cos(y);
    const vx = pose.x - px, vz = pose.z - pz;
    const L = Math.hypot(vx, vz) || 1;
    const off = Math.acos(clamp(-(vx * bx + vz * bz) / L, -1, 1));
    const sx = px + bx * 4.2, sz = pz + bz * 4.2;
    const free = !pointInSolid(sx, sz, 0.9) && camRayT(px, pz, sx, sz, 0.45) > 0.9;
    const score = off + (free ? 0 : 4) + Math.abs(dy) * 0.35;
    if (score < bestScore) { bestScore = score; best = y; }
  }
  return best;
}
function startOnboard() {
  onb.active = true; onb.step = 1; onb.t = 0; onb.flash = 0; onb.stepAt = performance.now();
  walkState.yaw = onbFaceCamera();
  avatar.rotation.y = walkState.yaw;
  onb.spot = onbPickSpot();
  onb.target.set(onb.spot.x, 0, onb.spot.z);
  onbMarker.g.position.set(onb.spot.x, 0, onb.spot.z);
  onbMarker.star.visible = true;
  onbMarker.ring.visible = true;
  onbMarker.ring.material.opacity = 0.9;
  onbMarker.arw.visible = true;
  onbMarker.g.visible = true;
  if (missionMarker) missionMarker.visible = false;
  setAction(null);
  setGoal('روح للنجمة', '⭐');
  onb.handShown = false;
  onb.handTimer = setTimeout(() => { if (onb.step === 1) hideHand(); }, 16000);
  snapWalkCam();
}
function onbStep1Done() {
  if (onb.step !== 1) return;
  onb.step = 2;
  onb.stepAt = performance.now();
  onb.flash = 0.65;
  hideHand();
  try { beep(1040, 0.09, 'sine', 0.1); setTimeout(() => beep(1340, 0.12, 'sine', 0.09), 110); } catch (e) {}
  score(3, '', 'كسبت ٣ نقاط — أول نجمة');
  toast('كسبت ٣ نقاط — أول نجمة', 4200);
  onbMarker.star.visible = false;
  onbMarker.arw.visible = true;
  onbMarker.g.position.set(car.position.x, 0, car.position.z);
  onb.target.set(car.position.x, 0, car.position.z);
  setGoal('اركب العربية');
  if (el.goalBar) el.goalBar.dataset.txt = 'اركب العربية';
  setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle);
  onb.handShown = false;
  onb.handTimer = setTimeout(() => { if (onb.step === 2) hideHand(); }, 14000);
}
function onbFinish() {
  if (!onb.active) return;
  onb.active = false; onb.step = 0;
  onbMarker.g.visible = false;
  hideHand();
  setGoal(null);
  if (missionMarker) missionMarker.visible = true;
  save.onb = 1;
  persist();
  toast('تمام! دلوقتي امشي في المدينة واتعلم ذكر جديد', 2400);
}
function updateOnboard(dt) {
  if (!onb.active) return;
  onb.t += dt;
  const b = Math.sin(onb.t * 2.4);
  const dCamOnb = Math.hypot(cam.position.x - onbMarker.g.position.x, cam.position.z - onbMarker.g.position.z);
  const onbK = Math.max(0, Math.min(1, (dCamOnb - 3.6) / 3));
  onbMarker.star.scale.setScalar(onbK);
  onbMarker.arw.scale.setScalar(onbK);
  if (onbMarker.ring) onbMarker.ring.material.opacity = 0.9 * onbK;
  onbMarker.star.visible = onbK > 0.03 && onb.step === 1;
  onbMarker.arw.visible = onbK > 0.03 && onb.step === 1;
  onbMarker.star.position.y = 2.15 + b * 0.12;
  onbMarker.star.rotation.y += dt * 1.6;
  onbMarker.arw.position.y = 3.05 + b * 0.18;
  onbMarker.arw.rotation.y += dt * 1.1;
  if (onb.flash > 0) {
    onb.flash = Math.max(0, onb.flash - dt);
    const k = 1 - onb.flash / 0.65;
    onbMarker.ring.visible = true;
    onbMarker.ring.scale.setScalar(1 + k * 2.6);
    onbMarker.ring.material.opacity = 0.9 * (1 - k);
    if (onb.flash === 0) { onbMarker.ring.visible = false; onbMarker.ring.scale.setScalar(1); onbMarker.ring.material.opacity = 0.9; }
  } else {
    onbMarker.ring.scale.setScalar(1 + b * 0.05);
  }
  /* سهم على طرف الشاشة بيودّي على الهدف لو مش باين */
  if (el.goalArrow && mode !== 'room') {
    const v = onbTmp.set(onb.target.x, 1.4, onb.target.z).project(cam);
    const onScreen = v.z < 1 && Math.abs(v.x) < 0.82 && Math.abs(v.y) < 0.72;
    if (onScreen) el.goalArrow.classList.add('hidden');
    else {
      let ax = v.x, ay = v.y;
      if (v.z > 1) { ax = -ax; ay = -ay; }
      const ang = Math.atan2(ax, ay);
      const R = Math.min(window.innerWidth, window.innerHeight);
      let ax2 = window.innerWidth / 2 + Math.sin(ang) * R * 0.36;
      let ay2 = window.innerHeight / 2 - Math.cos(ang) * R * 0.3;
      /* متغطّيش الميني-ماب ولا شريط الأماكن */
      const mmR = el.miniWrap && !el.miniWrap.classList.contains('hidden') ? el.miniWrap.getBoundingClientRect() : null;
      if (mmR && ax2 > mmR.left - 24 && ax2 < mmR.right + 24 && ay2 > mmR.top - 24 && ay2 < mmR.bottom + 24) ay2 = mmR.top - 34;
      const pbR = el.placeBar && !el.placeBar.classList.contains('hidden') ? el.placeBar.getBoundingClientRect() : null;
      if (pbR && ax2 > pbR.left - 24 && ax2 < pbR.right + 24 && ay2 > pbR.top - 24 && ay2 < pbR.bottom + 24) ax2 = pbR.right + 34;
      el.goalArrow.style.left = Math.round(ax2) + 'px';
      el.goalArrow.style.top = Math.round(ay2) + 'px';
      el.goalArrow.style.transform = `translate(-50%,-50%) rotate(${ang}rad)`;
      el.goalArrow.classList.remove('hidden');
    }
  }
  if (onb.step === 1) {
    if (!onb.handShown && !el.walkPad.classList.contains('hidden')) { onb.handShown = true; showHand('#walkPad .up'); }
    if (mode === 'walk' && Math.hypot(walkState.pos.x - onb.target.x, walkState.pos.z - onb.target.z) < 1.6) onbStep1Done();
  } else if (onb.step === 2) {
    const btnOn = !el.actionBtn.classList.contains('hidden');
    if (!onb.handShown && performance.now() - onb.stepAt > 900 && btnOn) { onb.handShown = true; showHand('#actionBtn'); }
    if (!btnOn && el.hintHand && el.hintHand.dataset.for === '#actionBtn') hideHand();
    const far = Math.hypot(walkState.pos.x - car.position.x, walkState.pos.z - car.position.z) > 6;
    const wantGoal = far ? 'ارجع للعربية' : 'اركب العربية';
    if (el.goalBar && el.goalBar.dataset.txt !== wantGoal) { el.goalBar.dataset.txt = wantGoal; setGoal(wantGoal); }
    onbMarker.g.position.set(car.position.x, 0, car.position.z);
    onb.target.set(car.position.x, 0, car.position.z);
    if (performance.now() - onb.stepAt > 100000) onbFinish();
  }
}

function startFree() {
  /* لسه أول مرة؟ (بنحسبها قبل ما المهام تتسجّل في الحفظ) */
  const freshKid = !save.onb && !save.seenPlay;
  save.seenPlay = 1;
  persist();
  forcePlayable();
  renderMissions();
  placeMissionMarker();
  showScreen(null);
  updateHudClock();
  placeSun();
  el.hud.classList.remove('hidden');
  mode = 'walk'; document.body.classList.remove('roomOn');
  cardOpen = false;
  keys.gas = keys.brake = keys.left = keys.right = false;
  carState.pos.set(HOME.x, 0, HOME.z + 9.5);
  carState.yaw = 0;
  carState.speed = 0;
  car.position.copy(carState.pos);
  car.rotation.y = 0;
  avatar.visible = true;
  placeAvatar();
  /* v17.59: باد المشي كان بيفضل مخفي بعد بداية اللعب فمكانش فيه طريقة تمشي */
  try { syncControls(); } catch (e) {}
  if (freshKid) startOnboard();
  else {
    setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle);
    toast('دوس «اركب» واقرأ دعاء الركوب', 2400);
  }
  /* v17.72: مهمة الطوارئ كانت بتتحفظ وهي شغالة، وبعد الـreload الشريط يفضل
     يقول «اركب عربية الإسعاف» ومفيش عربية تظهر. بنستأنفها هنا. */
  try { if (morningOn()) { emgStart(); morningHud(); } } catch (e) { console.warn('emg resume', e && e.message); }
}

function enterHome() {
  doorSound();
  fade(() => {
    mode = 'room';
    document.body.classList.add('roomOn');
    roomView = 'bedroom';
    el.controls.classList.add('hidden');
    el.homeLabel.classList.add('hidden');
    roomAvatar.visible = true;
    setRoomView('bedroom', true);
    setAction('غيّر هدومك', changeClothes);
    showCard('home-salam', { label: 'اتفرج على البيت' });
  });
}

/* ---------- خدمات البيت (كل حاجة بزراير) ---------- */
function chewSound() {
  if (muted) return;
  noiseBurst(0.09, 900, 1.2, 0.09);
  setTimeout(() => noiseBurst(0.08, 700, 1.2, 0.08), 160);
  setTimeout(() => noiseBurst(0.1, 820, 1.2, 0.07), 330);
}
function waterSound(long) {
  if (muted) return;
  noiseBurst(long ? 1.4 : 0.7, 1400, 0.6, 0.05, 'lowpass');
  setTimeout(() => noiseBurst(long ? 1.2 : 0.5, 900, 0.6, 0.045, 'lowpass'), 260);
}

function sleepOnBed() {
  showCard('sleep', { label: 'قُلت الدعاء ونمت', after: doSleepOnBed });
}
function doSleepOnBed() {
  toast('نمت على السرير… الوقت بيعدّي', 1800);
  if (!muted) { beep(420, 0.2, 'sine', 0.07); }
  el.fade.classList.add('on');
  setTimeout(() => {
    clockMin = (clockMin + 480) % 1440;
    if (clockMin < 480) rollDay();
    updateHudClock();
    updateDayNight();
    points += 6;
    energy = 100;
    hunger = Math.max(0, hunger - 8);
    lifeBars();
    saveScore();
    updateHud();
    el.fade.classList.remove('on');
    showCard('wake', { after: () => toast('قمت بعد ٨ ساعات — صباح الخير', 2600) });
  }, 900);
}
function sitSofa() {
  roomAvatar.position.set(0.1, 0.28, -1.5);
  roomAvatar.rotation.y = Math.PI;
  points += 2;
  updateHud();
  toast('قعدت على الكنبة شوية', 1600);
  beep(520, 0.1, 'triangle', 0.06);
}
let tvChannel = 0;
function tvRemote() {
  const chans = roomGroup.userData.tvChannels || [];
  if (!chans.length) return;
  tvChannel = (tvChannel + 1) % chans.length;
  const ch = chans[tvChannel];
  const scr = roomGroup.userData.tvScreen;
  if (scr) {
    scr.material.color.setHex(ch.c);
    scr.material.emissive.setHex(ch.e);
    scr.material.emissiveIntensity = 1.1;
  }
  if (roomView !== 'living') setRoomView('living');
  toast(`التلفزيون: ${ch.name}`, 1800);
  beep(ch.sound, 0.08, 'square', 0.05);
}
function openFridge() {
  chewSound();
  points += 3;
  updateHud();
  eatFood(35, 'أكلت من الثلاجة — بالهنا والشفا');
}
function washHands() {
  waterSound(false);
  points += 1;
  updateHud();
  toast('غسلت إيدك', 1600);
}
function takeShower() {
  waterSound(true);
  el.fade.classList.add('on');
  setTimeout(() => {
    el.fade.classList.remove('on');
    points += 4;
    updateHud();
    toast('استحميت ونضفت', 2000);
  }, 1200);
}

const HOME_ACTIONS = {
  bedroom: [
    { label: 'اعمل الواجب', fn: doHomework },
    { label: 'نام على السرير', fn: sleepOnBed },
    { label: 'غيّر هدومك', fn: changeClothes },
    { label: 'اخرج من البيت', fn: leaveHome },
  ],
  living: [
    { label: 'اقعد على الكنبة', fn: sitSofa },
    { label: 'ريموت التلفزيون', fn: tvRemote },
    { label: 'اخرج من البيت', fn: leaveHome },
  ],
  kitchen: [
    { label: 'افتح الثلاجة وكل', fn: openFridge },
    { label: 'اغسل إيدك', fn: washHands },
    { label: 'اتعشى مع العيلة', fn: eatDinner },
    { label: 'اخرج من البيت', fn: leaveHome },
  ],
  bath: [
    { label: 'دخلت الحمام', fn: () => showCard('toilet-in') },
    { label: 'خلصت وغسلت', fn: () => showCard('toilet-out') },
    { label: 'اتوضيت', fn: () => showCard('wudu') },
    { label: 'استحمى', fn: takeShower },
    { label: 'اغسل إيدك', fn: washHands },
    { label: 'اخرج من البيت', fn: leaveHome },
  ],
};
function renderHomeActs(view) {
  if (!el.homeActs) return;
  const acts = HOME_ACTIONS[view] || [];
  el.homeActs.innerHTML = '';
  acts.forEach((a) => {
    const b = document.createElement('button');
    b.textContent = a.label;
    b.addEventListener('click', () => { initAudio(); if (a.fn !== leaveHome) parentChoreDone(); a.fn(); });
    el.homeActs.appendChild(b);
  });
  el.homeActs.classList.toggle('hidden', acts.length === 0);
}

/* ---------- التنقل جوه البيت ---------- */
const ROOM_AVATAR = {
  living: [-0.55, 0.9],
  bedroom: [-9.0, -4.6],
  kitchen: [9.2, -0.6],
  bath: [1.35, 2.3],
};
function setRoomView(v, glide) {
  if (v !== 'roof' && !ROOM_VIEWS[v]) v = 'living';
  roomView = v;
  document.querySelectorAll('#roomNav button').forEach((b) => {
    b.classList.toggle('on', b.dataset.room === v);
  });
  if (v === 'roof') {
    try {
      document.getElementById('card')?.classList.add('hidden');
      document.getElementById('parentCard')?.classList.add('hidden');
      document.querySelectorAll('.cardBox').forEach((e) => e.classList.add('hidden'));
      cardOpen = false;
    } catch (e) {}
    missionEvent('roof');
    if (el.homeActs) el.homeActs.classList.add('hidden');
    roomAvatar.visible = false;
    setAction('اركب الهليكوبتر', () => airPick('heli'));
    beep(620, 0.08, 'sine', 0.08);
    return;
  }
  const c = ROOM_VIEWS[v];
  roomTarget.pos.set(c.pos[0], c.pos[1], c.pos[2]);
  roomTarget.look.set(c.look[0], c.look[1], c.look[2]);
  roomCam.fov = (v === 'bath') ? 68 : 60;
  roomCam.updateProjectionMatrix();
  if (glide) {
    roomCam.position.set(c.pos[0] * 0.92, c.pos[1] + 1.15, c.pos[2] + 2.9);
    if (typeof roomLookNow !== 'undefined') { roomLookNow.set(c.look[0], c.look[1] + 0.35, c.look[2]); roomCam.lookAt(roomLookNow); }
  } else {
    roomCam.position.copy(roomTarget.pos);
    if (typeof roomLookNow !== 'undefined') { roomLookNow.copy(roomTarget.look); roomCam.lookAt(roomLookNow); }
  }
  roomAvatar.visible = true;
  const av = ROOM_AVATAR[v] || [0, 0];
  roomAvatar.position.set(av[0], v === 'bath' ? -40 : 0, av[1]);
  roomAvatar.rotation.y = v === 'bedroom' ? Math.PI - 0.15 : Math.PI + 0.1;
  if (v === 'living') setAction('اطلع السطح', () => setRoomView('roof'));
  else setAction(null);
  renderHomeActs(v);
  beep(760, 0.07, 'sine', 0.07);
}

function eatDinner() {
  if (window.__ateDinner) { toast('خلصتوا العشا، يلا بينا', 1600); return; }
  window.__ateDinner = true;
  missionEvent('kitchen');
  points += 4;
  updateHud();
  eatFood(45, 'العشا مع العيلة أربعة نقط');
  beep(660, 0.1, 'triangle', 0.09);
  beep(990, 0.12, 'triangle', 0.08, 0.1);
}

function changeClothes() {
  roomAvatar.userData.body.material = mat(0xd8452f);
  points += 5;
  updateHud();
  beep(700, 0.1, 'triangle', 0.1);
  beep(1050, 0.14, 'triangle', 0.09, 0.1);
  showCard('new-clothes', {
    label: 'اخرج من البيت',
    after: () => setAction('اخرج من البيت', leaveHome),
  });
}

function leaveHome() {
  doorSound();
  showCard('leave-home', {
    label: `اركب ${VEH_NAME[activeVehicle]}`,
    after: () => {
      fade(() => {
        mode = 'walk'; document.body.classList.remove('roomOn');
        avatar.visible = true;
        placeAvatar();
        setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle);
      });
    },
  });
}

let fadeGuard = 0;
function fade(fn) {
  el.fade.classList.add('on');
  fadeGuard = performance.now();
  setTimeout(() => {
    try { if (typeof fn === 'function') fn(); }
    catch (e) { console.warn('fade callback error', e && e.message); }
    finally {
      setTimeout(() => { el.fade.classList.remove('on'); fadeGuard = 0; }, 120);
    }
  }, 320);
}

/* ------------------------------------------------------------------ */
/* vehicles                                                            */
/* ------------------------------------------------------------------ */
/* ---------------- حوادث (بدون دم ولا إصابات) ---------------- */
const accident = { on: false, phase: '', t: 0, saved: null };
const amb = new THREE.Group();
(function buildAmbulance() {
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.5, 4.0), mat(0xf4f7fa, { roughness: 0.5 }));
  body.position.y = 1.15; amb.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.34, 3.4), mat(0xd94a4a));
  stripe.position.y = 1.25; amb.add(stripe);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.9, 1.2), mat(0xe8eef4));
  cab.position.set(0, 1.95, 1.2); amb.add(cab);
  const beacon = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.3),
    new THREE.MeshStandardMaterial({ color: 0xff5555, emissive: 0xff2222, emissiveIntensity: 1.4 }));
  beacon.position.set(0, 2.05, 0.1); amb.add(beacon);
  amb.userData.beacon = beacon;
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 10);
  [[-0.92, 1.3], [0.92, 1.3], [-0.92, -1.3], [0.92, -1.3]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, mat(0x1d2024));
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); amb.add(w);
  });
})();
amb.visible = false;
world.add(amb);

function damageMesh(v) {
  if (v.userData.damage) return v.userData.damage;
  const g = new THREE.Group();
  [[0.5, 0.95, 1.55, 0.5, 0.12], [-0.62, 0.86, 1.4, 0.34, -0.2], [0.15, 1.2, -1.5, 0.42, 0.1]].forEach(([x, y, z, w, rz]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, 0.42), mat(0x2a2a2a, { roughness: 1 }));
    m.position.set(x, y, z); m.rotation.z = rz; m.rotation.x = 0.2; g.add(m);
  });
  const broken = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.06), mat(0x6b6b6b, { roughness: 0.9 }));
  broken.position.set(-0.65, 1.0, 2.08); g.add(broken);
  g.visible = false;
  v.add(g);
  v.userData.damage = g;
  return g;
}

function nearestSafeSpot(x, z) {
  /* v17.56: جوه محافظة مفيش شوارع البيت — نرجّع شارع البلد نفسه مش نرمي اللاعب على z=90 */
  try {
    const zid = (typeof zoneAt === 'function') ? zoneAt(x, z) : null;
    if (zid && ZONE_SPOTS[zid]) { const s = ZONE_SPOTS[zid]; return { x: s.cx + 5, z: s.cz }; }
  } catch (e) {}
  const road = ROADS.reduce((a, b) => (Math.abs(b - z) < Math.abs(a - z) ? b : a), ROADS[0]);
  for (const off of [0, 6, -6, 12, -12, 18, -18]) {
    const px = x + off, pz = road;
    let ok = true;
    for (const c of colliders) {
      if (px > c.minX - 4 && px < c.maxX + 4 && pz > c.minZ - 4 && pz < c.maxZ + 4) { ok = false; break; }
    }
    if (ok) return { x: px, z: pz };
  }
  return { x: 0, z: 0 };
}

function triggerAccident() {
  if (accident.on) return;
  accident.on = true;
  accident.phase = 'crash';
  accident.t = 0;
  accident.startedAt = performance.now();
  accident.saved = { x: carState.pos.x, z: carState.pos.z };
  damageMesh(activeMesh()).visible = true;
  noiseBurst(0.5, 140, 0.7, 0.16, 'lowpass');
  beep(120, 0.4, 'square', 0.1);
  shakeT = 0.7;
  if (starsCollected > 0) starsCollected--;
  points = Math.max(0, points - 8);
  updateHud();
  el.controls.classList.add('hidden');
  el.exitBtn.classList.add('hidden');
  setAction(null);
  /* الإسعاف تيجي من قدام العربية عشان تبان */
  const fx = Math.sin(carState.yaw), fz = Math.cos(carState.yaw);
  amb.position.set(carState.pos.x + fx * 24, 0, carState.pos.z + fz * 24);
  amb.rotation.y = carState.yaw + Math.PI;
  amb.visible = true;
}

function updateAccident(dt) {
  if (!accident.on) return;
  accident.t = (performance.now() - (accident.startedAt || performance.now())) / 1000;
  const beacon = amb.userData.beacon;
  if (beacon) beacon.material.emissiveIntensity = 0.6 + Math.abs(Math.sin(performance.now() / 130)) * 1.6;
  if (accident.phase === 'crash') {
    carState.speed = 0;
    if (accident.t > 0.9) {
      accident.phase = 'ambulance';
      accident.t = 0;
      accident.startedAt = performance.now();
      if (!muted) noiseBurst(0.6, 900, 3, 0.05);
    }
  } else if (accident.phase === 'ambulance') {
    const dx = carState.pos.x - amb.position.x, dz = carState.pos.z - amb.position.z;
    const d = Math.hypot(dx, dz);
    if (d > 4 && accident.t < 3.2) {
      amb.position.x += (dx / d) * dt * 15;
      amb.position.z += (dz / d) * dt * 15;
      amb.rotation.y = Math.atan2(dx, dz);
    } else if (accident.t > 2.4) {
      accident.phase = 'hospital';
      accident.t = 0;
      accident.startedAt = performance.now();
      el.fade.classList.add('on');
      el.hospital.classList.remove('hidden');
      if (!muted) { beep(660, 0.18, 'sine', 0.1); beep(880, 0.2, 'sine', 0.09, 0.18); }
    }
  } else if (accident.phase === 'hospital') {
    if (accident.t > 2.6) {
      const sp = nearestSafeSpot(carState.pos.x, carState.pos.z);
      /* v17.72: العربية كانت بترجع على نقطة مش فاضية فتفضل واقفة مكان الحادثة.
         بنتأكد إن النقطة فاضية، ولو مش فاضية بندور حوالينها. */
      let px = sp.x, pz = sp.z;
      const freeAt = (x, zz) => { try { return !collidersAt(x, zz, 2.0).length; } catch (e) { return true; } };
      if (!freeAt(px, pz)) {
        outer2: for (const rr of [6, 10, 14, 20, 28]) {
          for (let a = 0; a < 12; a++) {
            const ax2 = sp.x + Math.cos(a / 12 * Math.PI * 2) * rr;
            const az2 = sp.z + Math.sin(a / 12 * Math.PI * 2) * rr;
            if (freeAt(ax2, az2)) { px = ax2; pz = az2; break outer2; }
          }
        }
      }
      carState.pos.set(px, 0, pz);
      carState.speed = 0;
      carState.alt = 0;
      carState.yaw = 0;
      try { const am2 = activeMesh(); if (am2) { am2.position.copy(carState.pos); am2.rotation.y = 0; } } catch (e) {}
      try { const c2 = car; if (c2 && activeVehicle === 'car') { c2.position.copy(carState.pos); c2.rotation.y = 0; } } catch (e) {}
      damageMesh(activeMesh()).visible = false;
      amb.visible = false;
      accident.on = false;
      accident.phase = '';
      el.hospital.classList.add('hidden');
      el.fade.classList.remove('on');
      mode = 'drive';
      el.controls.classList.remove('hidden');
      el.exitBtn.classList.remove('hidden');
      try { syncControls(); snapDriveCam(); } catch (e) {}
      toast('الحمد لله على السلامة — كمّل مهمتك', 2600);
    }
  }
}

/* ---------------- باب العربية ---------------- */
let doorTarget = 0;
function animateDoor(open) {
  doorTarget = open ? 1 : 0;
  beep(open ? 430 : 360, 0.09, 'square', 0.07);
  beep(open ? 300 : 520, 0.12, 'square', 0.05, 0.1);
}
function updateDoor(dt) {
  const d = car.userData;
  if (!d || !d.door) return;
  d.doorOpen += (doorTarget - d.doorOpen) * Math.min(1, dt * 7);
  d.door.rotation.y = d.doorOpen * 1.15;
}
function openCarDoor() {
  animateDoor(true);
  setAction(`اركب ${VEH_NAME[activeVehicle]}`, enterVehicle);
  toast('الباب اتفتح — اركب', 1600);
}

function swapVehicle() {
  const other = VEH_ORDER[(VEH_ORDER.indexOf(activeVehicle) + 1) % VEH_ORDER.length];
  fade(() => {
    setVehicleType(other);
    beep(520, 0.1, 'triangle', 0.1);
    beep(780, 0.12, 'triangle', 0.09, 0.1);
    toast('ركبت ' + (VEH_NAME[other] || 'مركبة'), 1600);
  });
}

function enterVehicle() {
  if (onb.active && onb.step === 2) onbFinish();
  avatar.visible = false;
  animateDoor(false);
  mode = 'drive';
  el.controls.classList.remove('hidden');
  el.walkPad.classList.add('hidden');
  el.exitBtn.classList.remove('hidden');
  el.mountBtn.classList.remove('hidden');
  el.hornBtn.classList.remove('hidden');
  if (el.litterBtn) el.litterBtn.classList.add('hidden');
  document.body.classList.remove('walking');
  snapDriveCam();
  setAction(null);
  carState.pos.copy(car.position);
  if (activeVehicle === 'car' && !learned.has('ride')) showCard('ride', { label: 'يلا بينا' });
  else if (activeVehicle === 'car') toast('متنساش: سبحان الذي سخر لنا هذا…', 2200);
  else if (activeVehicle === 'heli') toast('الهليكوبتر — دوس طلع فوق عشان تطير', 2400);
  else toast('خد بالك في السواقة', 1800);
  try { quranFirstRideTip(); } catch (e) {}
  /* v17.72: نص المهمة بيتحدّث بعد الركوب (كان بيفضل «اركب عربية الإسعاف الأول») */
  try { morningHud(); } catch (e) {}
}

function dismount() {
  if (mode !== 'drive') return;
  /* v17.54: أي نزول يوقف مشوار التاكسي */
  if (typeof TAXI !== 'undefined') {
    TAXI.phase = ''; TAXI.dest = null; TAXI.label = ''; TAXI.path = [];
    if (TAXI.mesh) TAXI.mesh.visible = false;
  }
  carState.speed = 0;
  carState.alt = 0;
  /* v17.59: كارت دعاء الركوب كان بيفضل مفتوح بعد النزول */
  try { if (el.card && !el.card.classList.contains('hidden')) closeCard(true); } catch (e) {}
  mode = 'walk'; document.body.classList.remove('roomOn');
  avatar.visible = true;
  placeAvatar();
  setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle);
  el.controls.classList.add('hidden');
  el.walkPad.classList.remove('hidden');
  el.exitBtn.classList.add('hidden');
  el.hornBtn.classList.add('hidden');
  if (el.litterBtn) el.litterBtn.classList.remove('hidden');
  try { morningHud(); } catch (e) {}
  document.body.classList.add('walking');
  syncControls();
}

/* ------------------------------------------------------------------ */
/* prayer                                                              */
/* ------------------------------------------------------------------ */
function two(n) { return String(n).padStart(2, '0'); }
function clockLabel(mins) {
  const m = ((Math.floor(mins) % 1440) + 1440) % 1440;
  let h = Math.floor(m / 60);
  const mm = m % 60;
  const suffix = h < 12 ? 'ص' : 'م';
  h = h % 12; if (h === 0) h = 12;
  return `${ar(h)}:${ar(two(mm))} ${suffix}`;
}
function updateHudClock() {
  el.clockText.textContent = clockLabel(clockMin);
  el.clockPill.classList.toggle('due', !!prayerDue);
  if (el.prayerPill) {
    el.prayerPill.style.display = prayerDue ? '' : 'none';
    if (prayerDue && el.prayerLeft) {
      const mins = Math.max(0, Math.ceil(prayerGrace));
      el.prayerLeft.textContent = mins >= 60 ? ar(Math.round(mins / 60)) + ' س' : ar(mins) + ' د';
    }
  }
}

function firePrayer() {
  try { firePrayerInner(); } catch (e) { console.warn('prayer error', e && e.message); }
}
function showPrayerBar() {
  try {
    const go = document.getElementById('prayerGo');
    if (go) go.textContent = isGirl() ? 'يلا نصلي في أوضتك' : 'فين الجامع؟';
  } catch (e) {}
  if (!prayerDue) return;
  el.prayerText.textContent = `حان وقت صلاة ${prayerDue.name}`;
  el.prayerBar.classList.remove('hidden');
  document.body.classList.add('prayerOn');
  const placeBar = () => {
    try {
      const hudB = el.hud ? el.hud.getBoundingClientRect().bottom : 0;
      el.prayerBar.style.top = Math.round(hudB + PRAYER_BAR_TOP_GAP) + 'px';
    } catch (e) {}
  };
  placeBar();
  requestAnimationFrame(placeBar);
  setTimeout(placeBar, 120);
  layoutToastTop();
  /* v17.72: أي ظهور للشريط بيختفي لوحده بعد ١٨ ثانية — الظهور اللي بعد
     «بعدين» كان بيفضل مفتوح على الشاشة لحد ما اللاعب يدوس */
  if (window.__prayerFadeT) clearTimeout(window.__prayerFadeT);
  window.__prayerFadeT = setTimeout(() => {
    try { el.prayerBar.classList.add('hidden'); document.body.classList.remove('prayerOn'); } catch (e) {}
  }, 18000);
}
/* التذكير فضل شغّال لحد ما يصلي — البار يختفي ويرجع لوحده، من غير أي قفل */
/* v17.72: الشريط كان يفضل يظهر ويرجع كل ٤٥ ثانية (١٨ ظاهر / ٤٠ مخفي) طول ما
   اللاعب ما صلّاش — يعني بلوك بيفضل يغطّي أعلى الشاشة دقايق. بقى مرة تذكير
   واحدة بس، وبعدها المؤشّر الصغير في الهود هو اللي بيفضّل يعدّ. */
function schedulePrayerRemind(ms, left) {
  if (window.__prayerRemindT) { clearTimeout(window.__prayerRemindT); window.__prayerRemindT = null; }
  const n = (typeof left === 'number') ? left : 0;
  if (n <= 0) return;
  window.__prayerRemindT = setTimeout(() => {
    window.__prayerRemindT = null;
    if (!prayerDue) return;
    showPrayerBar();
    try { beep(660, 0.16, 'sine', 0.09); } catch (e) {}
    updateHudClock();
    schedulePrayerRemind(45000, n - 1);
  }, ms);
}
function firePrayerInner() {
  let p = PRAYERS[nextPrayerIdx];
  save.missed = save.missed || {};
  let guard = 0;
  while (p && save.missed[dayNum + '|' + p.name] && guard++ < PRAYERS.length) {
    nextPrayerIdx = (nextPrayerIdx + 1) % PRAYERS.length;
    p = PRAYERS[nextPrayerIdx];
  }
  const jumu = !isGirl() && isFriday() && p.name === 'الظهر';
  prayerDue = jumu ? Object.assign({}, p, { name: 'الجمعة', jumu: true }) : p;
  /* الفاصل الزمني: بنسجّل لحظة الأذان الحقيقية، وبنسجّل لو كان اتأجّل */
  lastAdhanAtMs = adhanNow();
  prayerNextAtMs = adhanNow() + PRAYER_CADENCE_MS;
  /* ساعة اللعبة تتزامن مع وقت الصلاة عشان الاسم يطابق وقت اليوم */
  try { if (typeof prayerDue.at === 'number') { clockMin = prayerDue.at; updateHudClock(); updateDayNight(); } } catch (e) {}
  adhanLog.push({ t: +(adhanNow() / 1000).toFixed(1), name: prayerDue.name, clock: +clockMin.toFixed(1), deferred: adhanWaiting });
  if (adhanLog.length > 60) adhanLog.shift();
  adhanWaiting = false;
  prayerGrace = 35;                      /* 35 دقيقة داخل اللعبة = ~١٠٥ ثانية */
  showPrayerBar();
  if (window.__prayerFadeT) clearTimeout(window.__prayerFadeT);
  window.__prayerFadeT = setTimeout(() => {
    try { el.prayerBar.classList.add('hidden'); document.body.classList.remove('prayerOn'); } catch (e) {}
    if (prayerDue) schedulePrayerRemind(40000, 1);
  }, 18000);
  try { playAdhan(p.name); } catch (e) { console.warn('adhan error', e && e.message); }
  beep(660, 0.2, 'sine', 0.12);
  beep(990, 0.3, 'sine', 0.12, 0.22);
  updateHudClock();
  /* شريط الصلاة بيقول نفس الكلام — مفيش توست يكرّره فوقه */
}

function playAdhan(name) {
  if (adhanActive) return;
  if (muted) return;
  if (nearestMosqueDist() > ADHAN_RANGE) return;
  if (performance.now() - adhanStoppedAt < 1500) return;
  stopNarration();
  if (!audioReady['adhan']) {
    if (!(document.body.classList.contains('prayerOn'))) toast('حان الآن وقت صلاة ' + name, 3200);
    return;
  }
  adhanActive = true;
  adhanPlays++;
  adhanAudio.volume = 0.85;
  adhanAudio.src = 'audio/game-adhan-full.mp3';
  try { adhanAudio.currentTime = 0; } catch (e) {}
  adhanAudio.onended = () => stopAdhan();
  adhanAudio.onerror = () => stopAdhan();
  const pr = adhanAudio.play();
  if (pr && pr.catch) pr.catch(() => stopAdhan());
  if (adhanTimer) clearTimeout(adhanTimer);
  adhanTimer = setTimeout(() => stopAdhan(), ADHAN_MAX_MS);
  /* الشريط ظاهر = مفيش توست مكرر */
  if (!document.body.classList.contains('prayerOn')) toast('حان الآن وقت صلاة ' + name, 3200);
}

function enterMosque() {
  stopAdhan();
  navMosque = false; navPoint = null; MM.key = '';
  window.__prayerPrevMode = (mode === 'walk' || mode === 'drive') ? mode : 'walk';
  fade(() => completePrayer('mosque'));
}

/* صلاة البنت في أوضتها: نفس الثواب بالظبط */
function prayAtHome() {
  window.__prayerPrevMode = (mode === 'walk' || mode === 'drive') ? mode : 'walk';
  el.prayerStop.classList.add('hidden');
  fade(() => {
    try { setRoomView('bedroom'); } catch (e) {}
    completePrayer('home');
  });
}

/* ===== v17.49: وضع الصلاة — حركة بسيطة جوه الجامع (وقوف، ركوع، سجود) ===== */
const PRAY = { on: false, t: 0, place: 'mosque', mat: null };
function buildPrayerMat() {
  /* v17.49: السجادة أوضح وأكبر وممدودة لقدام عشان تبان تحت الطفل وهو ساجد */
  const g = new THREE.Group();
  const rug = new THREE.MeshStandardMaterial({ color: 0x4a9c74, roughness: 0.9, emissive: 0x0e2a1c, emissiveIntensity: 0.5 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xf0d98f, roughness: 0.7, emissive: 0x3a2f10, emissiveIntensity: 0.5 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 3.1), rug);
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.05, 0.55); g.add(m);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.3), gold);
  b.rotation.x = -Math.PI / 2; b.position.set(0, 0.06, 1.95); g.add(b);
  const b2 = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.3), gold);
  b2.rotation.x = -Math.PI / 2; b2.position.set(0, 0.06, -0.85); g.add(b2);
  [-0.9, 0.9].forEach((x) => {
    const s2 = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 3.1), gold);
    s2.rotation.x = -Math.PI / 2; s2.position.set(x, 0.06, 0.55); g.add(s2);
  });
  return g;
}
function startPrayerPose(place) {
  PRAY.on = true; PRAY.t = 0; PRAY.startAt = performance.now(); PRAY.place = place;
  window.__prayAnimOn = true;
  mode = 'prayer';
  el.controls.classList.add('hidden'); el.walkPad.classList.add('hidden');
  el.exitBtn.classList.add('hidden'); el.hornBtn.classList.add('hidden');
  if (el.sirenBtn) el.sirenBtn.classList.add('hidden');
  if (el.mountBtn) el.mountBtn.classList.add('hidden');
  setAction(null);
  el.prayerBar.classList.add('hidden');
  document.body.classList.remove('prayerOn', 'walking');
  if (!PRAY.mat) { PRAY.mat = buildPrayerMat(); world.add(PRAY.mat); }
  PRAY.mat.visible = true;
  /* v17.49: السجادة كانت مدفونة تحت رصيف الجامع — بنرفعها على سطح الأرض */
  const sy = (typeof surfaceY === 'function') ? surfaceY(avatar.position.x, avatar.position.z) : 0;
  PRAY.mat.position.y = sy + 0.03;
  avatar.visible = true;
  avatar.rotation.x = 0; avatar.position.y = 0;
  if (place === 'mosque') {
    avatar.position.set(MOSQUE.x, 0, MOSQUE.doorZ - 6.6);
    avatar.rotation.y = 0;
    PRAY.mat.position.set(MOSQUE.x, 0, MOSQUE.doorZ - 6.6);
    window.__lmCam = { px: MOSQUE.x + 3.2, py: 2.4, pz: MOSQUE.doorZ - 11.2, tx: MOSQUE.x, ty: 0.9, tz: MOSQUE.doorZ - 6.6 };
  } else {
    avatar.position.set(HOME.x + 1.3, 0, HOME.z - 2.6);
    avatar.rotation.y = Math.PI;
    PRAY.mat.position.set(HOME.x + 1.3, 0, HOME.z - 2.6);
    window.__lmCam = { px: HOME.x + 3.6, py: 2.0, pz: HOME.z - 5.6, tx: HOME.x + 1.3, ty: 1.0, tz: HOME.z - 2.6 };
  }
  beep(520, 0.14, 'sine', 0.07);
}
function prayerPoseTick(dt) {
  if (!PRAY.on) return;
  /* v17.49: التوقيت بالساعة مش بعدّ الإطارات — على الموبايل البطيء الحركة ما تتمطش */
  PRAY.t = (performance.now() - (PRAY.startAt || performance.now())) / 1000;
  const t = PRAY.t;
  const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  const seg = (t0, t1) => Math.max(0, Math.min(1, (t - t0) / (t1 - t0)));
  let rx = 0, y = 0;
  if (t < 1.2) { rx = 0; y = 0; }
  else if (t < 2.4) { const k = seg(1.2, 2.4); rx = lerp(0, -1.0, k); y = lerp(0, 0.06, k); }
  else if (t < 3.4) { const k = seg(2.4, 3.4); rx = lerp(-1.0, 0, k); y = lerp(0.06, 0, k); }
  else if (t < 5.2) { const k = seg(3.4, 5.2); rx = lerp(0, -1.45, k); y = lerp(0, 0.4, k); }
  else if (t < 6.2) { const k = seg(5.2, 6.2); rx = lerp(-1.45, 0, k); y = lerp(0.4, 0, k); }
  else { rx = 0; y = 0; }
  avatar.rotation.x = rx;
  avatar.position.y = y;
  const arms = avatar.userData.arms || [];
  if (t < 1.2) arms.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * lerp(0.16, 0.85, Math.min(1, t / 0.5)); });
  else arms.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * 0.16; });
  if (t > 6.6) {
    PRAY.on = false;
    window.__prayAnimOn = false;
    avatar.rotation.x = 0; avatar.position.y = 0;
    arms.forEach((a, i) => { a.rotation.z = (i ? -1 : 1) * 0.16; });
    if (PRAY.mat) PRAY.mat.visible = false;
    window.__lmCam = null;
    window.__prayerAnimDone = true;
    completePrayer(PRAY.place);
  }
}
function completePrayer(place) {
  /* v17.49: الأول الطفل بيصلي (وقوف/ركوع/سجود) وبعدين شاشة «صليت» */
  if (!window.__prayerAnimDone) { try { startPrayerPose(place); } catch (e) { console.warn('prayPose', e && e.message); window.__prayerAnimDone = true; completePrayer(place); } return; }
  window.__prayerAnimDone = false;
  {
    mode = 'prayer';
    el.controls.classList.add('hidden');
    el.exitBtn.classList.add('hidden');
    setAction(null);
    el.prayerBar.classList.add('hidden');
    document.body.classList.remove('prayerOn');
    if (el.prayerGive) { el.prayerGive.textContent = fem('اتصدّق ٥ نقط'); el.prayerGive.disabled = false; }
    const name = prayerDue ? prayerDue.name : 'السنة';
    el.prayerDoneTitle.textContent = prayerDue ? `صليت ${name}` : (place === 'home' ? 'صليت في أوضتك' : 'صليت في الجامع');
    const reward = prayerDue ? (prayerDue.jumu ? 30 : 20) : 8;
    const starReward = prayerDue ? (prayerDue.jumu ? 5 : 3) : 1;
    points += reward;
    starsCollected = Math.min(stars.length, starsCollected + starReward);
    if (prayerDue) {
      prayedCount++;
      missionEvent('pray');
      clockMin = prayerDue.at + 20;
      nextPrayerIdx = (nextPrayerIdx + 1) % PRAYERS.length;
      prayerDue = null;
      prayerGrace = 0;
    }
    updateHud();
    updateHudClock();
    el.prayerDoneText.innerHTML = `تقبل الله<br>${starWord(starReward)} و${wordsFusha(ar(reward))} نقطة`;
    el.prayerDone.classList.remove('hidden');
    window.__prayerDoneAt = performance.now();
    beep(660, 0.14, 'sine', 0.12);
    beep(880, 0.14, 'sine', 0.12, 0.14);
    beep(1170, 0.24, 'sine', 0.12, 0.28);
    window.__lastPrayerPlace = place;
  }
}

function closePrayerDone() {
  try {
    el.prayerDone.classList.add('hidden');
    if (window.__lastPrayerPlace === 'mosque') { window.__lastPrayerPlace = null; stopAdhan(); setTimeout(() => { try { showCard('mosque-in'); } catch (e) {} }, 400); }
    window.__prayerDoneAt = 0;
    if (mode !== 'walk' && mode !== 'drive') mode = window.__prayerPrevMode === 'drive' ? 'drive' : 'walk';
    if (mode === 'drive') {
      el.controls.classList.remove('hidden');
      el.walkPad.classList.add('hidden');
      el.exitBtn.classList.remove('hidden');
      el.hornBtn.classList.remove('hidden');
      document.body.classList.remove('walking');
    } else {
      el.controls.classList.add('hidden');
      el.walkPad.classList.remove('hidden');
      el.exitBtn.classList.add('hidden');
      el.hornBtn.classList.add('hidden');
      document.body.classList.add('walking');
    }
    if (typeof syncControls === 'function') syncControls();
    toast('يلا كمّل، ربنا يوفقك', 1800);
  } catch (e) { console.warn('closePrayerDone', e && e.message); }
}

function prayerTimeUp() {
  /* الصلاة واجبة: الوقت لو عدّى من غير صلاة، خصم نقطة واضح — من غير أي قفل للعبة */
  try {
    const nm = prayerDue ? prayerDue.name : '';
    prayerDue = null;
    prayerGrace = 0;
    if (window.__prayerRemindT) { clearTimeout(window.__prayerRemindT); window.__prayerRemindT = null; }
    el.prayerBar.classList.add('hidden');
    document.body.classList.remove('prayerOn');
    const wasIdx = nextPrayerIdx;
    if (nm) {
      save.missed = save.missed || {};
      const key = dayNum + '|' + nm;
      nextPrayerIdx = (nextPrayerIdx + 1) % PRAYERS.length;
      clockMin = Math.max(clockMin, PRAYERS[wasIdx].at + 6);
      if (!save.missed[key]) {
        save.missed[key] = 1;
        score(-10, 'الصلاة', (np) => 'فوتت صلاة ' + nm + ' — خصم ' + ar(10) + ' نقاط · الصلاة فريضة، ولسه تقدر تصليها دلوقتي');
      } else {
        toast('صلاة ' + nm + ' مستنياك — ' + (isGirl() ? 'صلي في أوضتك' : 'فين الجامع؟'), 2200);
      }
      saveScore();
    }
    updateHudClock();
  } catch (e) { console.warn('prayerTimeUp', e && e.message); }
}

let mosquePriorityUntil = 0;
function goPrayNow() {
  if (isGirl()) { prayAtHome(); return; }
  try {
    const wasWalk = mode === 'walk';
    mosquePriorityUntil = performance.now() + 12000;
    el.prayerStop.classList.add('hidden');
    /* نوقف العربية بعيد عن باب الجامع شوية عشان زرار الجامع يبان على طول */
    carState.pos.set(MOSQUE.x - 10, 0, MOSQUE.doorZ - 7);
    carState.yaw = 0;
    carState.speed = 0;
    const vm = activeMesh();
    if (vm) { vm.position.copy(carState.pos); vm.rotation.y = carState.yaw; }
    mode = wasWalk ? 'walk' : 'drive';
    if (wasWalk) {
      avatar.visible = true;
      placeAvatar();
      walkState.pos.set(MOSQUE.x, 0, MOSQUE.doorZ - 9.5);
      walkState.yaw = 0;
      avatar.position.copy(walkState.pos);
      avatar.rotation.y = walkState.yaw;
      el.controls.classList.add('hidden');
      el.walkPad.classList.remove('hidden');
      el.exitBtn.classList.add('hidden');
      el.hornBtn.classList.add('hidden');
      document.body.classList.add('walking');
    } else {
      el.controls.classList.remove('hidden');
      el.walkPad.classList.add('hidden');
      el.exitBtn.classList.remove('hidden');
      document.body.classList.remove('walking');
    }
    if (wasWalk) {
      snapWalkCam();
      /* كاميرا وصول أوسع شوية عشان الجامع واللاعب يبانوا مع بعض */
      cam.position.set(walkState.pos.x, 5.0, walkState.pos.z - 8.2);
      cam.lookAt(walkState.pos.x, 3.4, walkState.pos.z + 10);
    } else snapDriveCam();
    setAction('ادخل الجامع وصلّي', enterMosque);
    toast('وصلت الجامع — دوس «ادخل الجامع وصلّي»', 2200);
  } catch (e) {
    console.warn('goPrayNow', e && e.message);
    try { mode = 'walk'; el.walkPad.classList.remove('hidden'); el.controls.classList.add('hidden'); } catch (e2) {}
  }
}

/* ---------------- ليل ونهار ---------------- */
const SKY_DAY = new THREE.Color(0x9ed4f2);
const SKY_NIGHT = new THREE.Color(0x0b1226);
const SKY_DUSK = new THREE.Color(0xff8a3d);
const WHITE_SUN = new THREE.Color(0xfff2d8);
const skyNow = new THREE.Color(0x9ed4f2);
const fogNow = new THREE.Color(0x9ed4f2);
function updateDayNight() {
  const t = ((clockMin % 1440) / 1440) * Math.PI * 2 - Math.PI / 2;
  const sunY = Math.sin(t);
  const dayness = clamp((sunY + 0.18) * 2.6, 0, 1);
  const night = 1 - dayness;
  const dusk = clamp(1 - Math.abs(sunY) * 1.35, 0, 1);   /* قريب من الأفق */
  skyNow.copy(SKY_NIGHT).lerp(SKY_DAY, dayness);
  if (dusk > 0) skyNow.lerp(SKY_DUSK, dusk * 0.85);
  sun.color.copy(WHITE_SUN).lerp(SKY_DUSK, dusk * 0.7);
  /* v17.18: القبة المتدرجة بتاخد لون السما الحالي — فوق أغمق وعند الأفق أفتح */
  try {
    const topC = skyDomeMat.uniforms.top.value.copy(SKY_NIGHT).lerp(SKY_DAY_TOP, dayness).lerp(SKY_DUSK_TOP, dusk * 0.55);
    const botC = skyDomeMat.uniforms.bot.value.copy(SKY_NIGHT).lerp(SKY_DAY_BOT, dayness).lerp(SKY_DUSK_BOT, dusk * 0.75);
    if (world.background && typeof world.background === 'object' && world.background.isTexture) world.background = null;
    renderer.setClearColor(botC, 1);
    skyDome.position.copy(cam.position);
  } catch (e) { renderer.setClearColor(skyNow, 1); }
  world.fog.color.copy(skyNow);
  world.fog.near = 110 - night * 45;
  world.fog.far = 260 - night * 90;
  glowMat.emissiveIntensity = 0.12 + night * 1.9;
  sun.intensity = 0.24 + dayness * 1.85;
  hemi.intensity = 0.62 + dayness * 0.7;
  if (fill) fill.intensity = 0.3 + night * 0.38;
  /* القمر والنجوم */
  if (moonDisc) {
    moonDisc.position.set(Math.cos(t) * 340, Math.max(-Math.sin(t) * 280, -40), -110);
    moonDisc.material.opacity = clamp(night * 1.25, 0, 1);
  }
  if (skyStarMat) {
    skyStarMat.opacity = clamp((night - 0.2) * 1.35, 0, 1);
    if (skyStars) skyStars.position.copy(cam.position);
  }
  if (lampPools) lampPools.material.opacity = night * 0.55;
  if (typeof placeSun === 'function') placeSun();
  if (sunDisc) sunDisc.visible = dayness > 0.04;
  nightNow = night > 0.55;
  const ch = car.userData.headLight, mh = moto.userData.headLight;
  if (ch) ch.intensity = night * 2.6;
  if (mh) mh.intensity = night * 2.2;
}

function updatePrayerClock(dt) {
  if (mode !== 'drive' && mode !== 'walk') return;
  clockMin += (dt * GAME_SEC_PER_REAL) / 60;
  if (clockMin >= 1440) { clockMin -= 1440; rollDay(); saveScore(); }
  if (!prayerDue && nextPrayerIdx >= 0) {
    /* الإيقاع على الوقت الحقيقي: كل صلاة بعد اللي قبلها بـ١٥ دقيقة بالظبط */
    if (adhanNow() >= prayerNextAtMs) {
      if (adhanGapLeftMs() > 0) {
        if (!adhanWaiting) { adhanWaiting = true; adhanDeferred++; }
      } else firePrayer();
    }
  }
  if (prayerDue) {
    prayerGrace -= (dt * GAME_SEC_PER_REAL) / 60;
    if (prayerGrace <= 0) prayerTimeUp();
  }
  if (Math.floor(clockMin * 4) % 4 === 0) updateHudClock();
}

let exploreFired = false;
let nightFired = false;
let nightNow = false;
let shakeT = 0;
let lastBumpAt = 0;
let bumpCount = 0;
let lastSalamDay = -1;
function greetPed() {
  if (lastSalamDay === dayNum) { toast('سلّمت على الجيران النهاردة — السلام عليكم', 2000); return; }
  lastSalamDay = dayNum;
  score(2, 'السلام', 'سلّمت على جارك — السلام نقطتين');
}
function updatePeds(dt) {
  const cpos = carState.pos, cspeed = Math.abs(carState.speed);
  const ppos = (mode === 'walk') ? walkState.pos : cpos;
  for (const p of peds) {
    const m = p.mesh;
    /* v17.42: المشاة البعيدين بيتخفوا (توفير أداء) — بيرجعوا يظهروا على ٦٠ متر */
    const dPl = Math.hypot(m.position.x - ppos.x, m.position.z - ppos.z);
    if (dPl > 65) { if (m.visible) m.visible = false; continue; }
    if (!m.visible) m.visible = true;
    if (mode === 'drive' && cspeed > 2.5 && !(typeof TAXI !== 'undefined' && (TAXI.phase === 'ride' || TAXI.phase === 'arrived'))) {
      const dx = m.position.x - cpos.x, dz = m.position.z - cpos.z;
      const dd = Math.hypot(dx, dz);
      if (dd < 2.6 && performance.now() - lastBumpAt > 2600) {
        lastBumpAt = performance.now();
        bumpCount++;
        if (starsCollected > 0) { starsCollected--; updateHud(); }
        points = Math.max(0, points - 5);
        updateHud();
        toast('خد بالك من الناس! اهدى شوية — خسرت نجمة', 2400);
        beep(220, 0.18, 'sine', 0.1);
        m.position.x += (dx / (dd || 1)) * 1.4;
        m.position.z += (dz / (dd || 1)) * 1.4;
      } else if (dd < 6) {
        const push = (1 - dd / 6) * dt * 5.5;
        m.position.x += (dx / (dd || 1)) * push;
        m.position.z += (dz / (dd || 1)) * push;
        p.flee = 0.9;
      }
    }
    if (p.flee > 0) { p.flee -= dt; continue; }
    const span = Math.abs(p.to - p.from);
    p.t += (p.speed * dt) / span;
    if (p.t > 1) { p.t = 1; p.dir = -1; }
    if (p.t < 0) { p.t = 0; p.dir = 1; }
    const v = p.from + (p.to - p.from) * p.t;
    if (p.axis === 'x') {
      p.mesh.position.set(v, Math.abs(Math.sin(performance.now() / 260 + p.from)) * 0.05, p.fixed);
      p.mesh.rotation.y = (p.to > p.from ? 1 : -1) * p.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else {
      p.mesh.position.set(p.fixed, Math.abs(Math.sin(performance.now() / 260 + p.from)) * 0.05, v);
      p.mesh.rotation.y = (p.to > p.from ? 1 : -1) * p.dir > 0 ? 0 : Math.PI;
    }
  }
}

/* ------------------------------------------------------------------ */
/* quiz mode                                                           */
/* ------------------------------------------------------------------ */
const QUIZ_LEN = 5;
const quizState = { qs: [], i: 0, correct: 0, locked: false };

function startQuiz() {
  showScreen('quiz');
  el.hud.classList.remove('hidden');
  mode = 'quiz';
  setAction(null);
  el.controls.classList.add('hidden');
  el.homeLabel.classList.add('hidden');
  if (engineGain) engineGain.gain.value = 0;
  const ids = ADHKAR.adhkar.map((d) => d.id);
  const qs = [];
  while (qs.length < QUIZ_LEN) qs.push(...shuffle(ids));
  quizState.qs = qs.slice(0, QUIZ_LEN);
  quizState.i = 0;
  quizState.correct = 0;
  renderQuestion();
}

/* v17.59: السؤال لازم يقرا صح مع الحالتين — جملة ("لما تركب العربية") أو اسم مكان
   مجرد ("مسجد"). قبل كده كان بيطلع "إيه الذكر اللي تقوله مسجد؟". */
const SIT_PHRASE = {
  'مسجد': 'في المسجد', 'بيت': 'في البيت', 'أوضة': 'في الأوضة', 'مدرسة': 'في المدرسة',
  'حديقة': 'في الحديقة', 'مستشفى': 'في المستشفى', 'سوق': 'في السوق', 'مطار': 'في المطار',
  'بحر': 'على البحر', 'محطة قطر': 'في محطة القطر', 'صحراء': 'في الصحرا'
};
const SIT_CLAUSE = /^(لما|قبل|بعد|وقت|عند|أثناء|إذا|لو|مع)\s/;
function quizQuestionText(d) {
  const sit = String((d && d.situation) || '').trim();
  if (!sit) return 'إيه الذكر المناسب هنا؟';
  if (SIT_CLAUSE.test(sit)) return `إيه الذكر اللي تقوله ${sit}؟`;
  const ph = SIT_PHRASE[sit] || `في ${sit}`;
  return `${isGirl() ? 'إنتي' : 'إنت'} ${ph} — إيه الذكر اللي يتقال؟`;
}

function renderQuestion() {
  const id = quizState.qs[quizState.i];
  const d = byId[id];
  quizState.locked = false;
  el.qProgress.textContent = `سؤال ${ar(quizState.i + 1)} من ${ar(QUIZ_LEN)}`;
  el.qScore.textContent = `🏆 ${ar(points)}`;
  el.qBarFill.style.width = `${(quizState.i / QUIZ_LEN) * 100}%`;
  el.qText.textContent = quizQuestionText(d);
  document.querySelector('.qSub').textContent = 'اختار الإجابة الصح';
  /* v17.59: الاختيارات الغلط من حالة تانية عشان السؤال يبقى له إجابة واحدة صح */
  const others = shuffle(ADHKAR.adhkar.filter((x) => x.id !== id && x.situation !== d.situation)).slice(0, 2);
  const opts = shuffle([d, ...others]);
  el.qOptions.innerHTML = '';
  opts.forEach((o) => {
    const b = document.createElement('button');
    b.className = 'qOpt';
    /* v17.60: الاختيارات باسم الذكر (title) — قصير وكامل ومفيش قطع.
       النص الكامل بيظهر في الكارت بعد الإجابة. (النص الكامل في الزرار كان بيوصل ٥١٦px لذكر واحد) */
    b.textContent = o.title || o.short;
    b.dataset.id = o.id;
    b.addEventListener('click', () => answer(b, o.id, id));
    el.qOptions.appendChild(b);
  });
}

function answer(btn, chosenId, correctId) {
  if (quizState.locked) return;
  initAudio();
  if (chosenId === correctId) {
    quizState.locked = true;
    btn.classList.add('right');
    [...el.qOptions.children].forEach((c) => { c.disabled = true; });
    points += 10;
    try { addMoney(3); } catch (e) {}
    quizState.correct++;
    updateHud();
    missionEvent('quiz');
    el.qScore.textContent = `🏆 ${ar(points)}`;
    document.querySelector('.qSub').textContent = 'برافو! إجابة صح';
    beep(880, 0.1, 'sine', 0.13);
    beep(1320, 0.16, 'sine', 0.11, 0.09);
    setTimeout(() => {
      showCard(correctId, { label: quizState.i + 1 >= QUIZ_LEN ? 'شوف نتيجتك' : 'السؤال اللي بعده', after: nextQuestion });
    }, 600);
  } else {
    btn.classList.add('wrong');
    btn.disabled = true;
    document.querySelector('.qSub').textContent = 'مش مشكلة، جرّب تاني';
    beep(300, 0.18, 'sine', 0.09);
  }
}

function nextQuestion() {
  quizState.i++;
  if (quizState.i >= QUIZ_LEN) return showResult();
  renderQuestion();
}


/* أرقام بالكلمات — أوضح للطفل من ٥/٠ اللي بيتلخبطوا في الخط */
const NW_ONES = ['صفر', 'واحد', 'اتنين', 'تلاتة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'تمانية', 'تسعة'];
const NW_TEENS = ['عشرة', 'حداشر', 'اتناشر', 'تلاتاشر', 'أربعتاشر', 'خمسة عشر', 'ستة عشر', 'سبعة عشر', 'تمانية عشر', 'تسعة عشر'];
const NW_TENS = ['', '', 'عشرين', 'تلاتين', 'أربعين', 'خمسين', 'ستين', 'سبعين', 'تمانين', 'تسعين'];
function numWordsAr(n) {
  n = Math.max(0, Math.round(Number(n) || 0));
  if (n < 10) return NW_ONES[n];
  if (n < 20) return NW_TEENS[n - 10];
  if (n < 100) {
    const t = Math.floor(n / 10), u = n % 10;
    return u ? NW_ONES[u] + ' و' + NW_TENS[t] : NW_TENS[t];
  }
  if (n < 1000) {
    const h = Math.floor(n / 100), r = n % 100;
    const hw = h === 1 ? 'مية' : h === 2 ? 'ميتين' : NW_ONES[h] + ' مية';
    return r ? hw + ' و' + numWordsAr(r) : hw;
  }
  return ar(n);
}

function showResult() {
  showScreen('result');
  const pct = quizState.correct / QUIZ_LEN;
  el.resTitle.textContent = pct >= 0.8 ? 'برافو!' : pct >= 0.5 ? 'حلو أوي' : 'كمّل، هتتعلمها';
  const setT = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  setT('resCorrect', numWordsAr(quizState.correct) + ' من ' + numWordsAr(QUIZ_LEN));
  setT('resPoints', numWordsAr(Math.max(0, points)));
  setT('resLearned', numWordsAr(learned.size) + ' من ' + numWordsAr(ADHKAR.adhkar.length));
  if (el.resText) el.resText.textContent = '';
  beep(660, 0.12, 'sine', 0.12);
  beep(880, 0.12, 'sine', 0.12, 0.12);
  beep(1320, 0.2, 'sine', 0.12, 0.24);
  mode = 'menu';
}

/* ------------------------------------------------------------------ */
/* input                                                               */
/* ------------------------------------------------------------------ */
const runArm = {}, runAt = {};
let running = false, runToastAt = 0;
function notePress(k) {
  const t = performance.now();
  if (runArm[k] && t - runArm[k] < 430) { runAt[k] = t; runArm[k] = 0; }
  else runArm[k] = t;
}
document.querySelectorAll('#controls .btn, #walkPad .btn').forEach((btn) => {
  const k = btn.dataset.k;
  const on = (e) => { if (e && e.cancelable) e.preventDefault(); initAudio(); keys[k] = true; btn.classList.add('on'); notePress(k); if (onb.active) hideHand(); };
  const off = (e) => { if (e && e.cancelable) e.preventDefault(); keys[k] = false; btn.classList.remove('on'); runAt[k] = 0; };
  btn.addEventListener('touchstart', on, { passive: false });
  btn.addEventListener('touchend', off, { passive: false });
  btn.addEventListener('touchcancel', off, { passive: false });
  btn.addEventListener('mousedown', on);
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
  btn.addEventListener('pointercancel', () => { keys[k] = false; btn.classList.remove('on'); });
});
window.addEventListener('mouseup', () => {
  ['gas', 'brake', 'left', 'right', 'up', 'down'].forEach((k) => { keys[k] = false; });
  document.querySelectorAll('#controls .btn.on').forEach((b) => b.classList.remove('on'));
});
window.addEventListener('resize', () => {
  try { fitActionBtn(); } catch (e) {}
  try {
    if (!el.prayerBar.classList.contains('hidden')) {
      const hudB = el.hud ? el.hud.getBoundingClientRect().bottom : 0;
      el.prayerBar.style.top = Math.round(hudB + PRAYER_BAR_TOP_GAP) + 'px';
    }
  } catch (e) {}
  layoutToastTop();
});
window.addEventListener('blur', () => {
  ['gas', 'brake', 'left', 'right', 'up', 'down'].forEach((k) => { keys[k] = false; });
  document.querySelectorAll('#controls .btn.on').forEach((b) => b.classList.remove('on'));
});

const KEYMAP = { ArrowUp: 'gas', KeyW: 'gas', ArrowDown: 'brake', KeyS: 'brake', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
window.addEventListener('keydown', (e) => { if (e.key === 'Shift') keys.run = true; });
window.addEventListener('keyup', (e) => { if (e.key === 'Shift') keys.run = false; });
window.addEventListener('keydown', (e) => { const k = KEYMAP[e.code]; if (k) { e.preventDefault(); initAudio(); keys[k] = true; } });
window.addEventListener('keyup', (e) => { const k = KEYMAP[e.code]; if (k) { e.preventDefault(); keys[k] = false; } });
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  cam.aspect = w / h; cam.updateProjectionMatrix();
  roomCam.aspect = w / h; roomCam.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 250));
resize();

/* ------------------------------------------------------------------ */
/* physics + loop                                                      */
/* ------------------------------------------------------------------ */
const tmpV = new THREE.Vector3();
const camTarget = new THREE.Vector3();
const clock = new THREE.Clock();
let lastFps = 60, fpsAcc = 0, fpsFrames = 0, qualityChecked = HQ;

function resolveCollisions(p, radius) {
  for (const c of colliders) {
    const cx = clamp(p.x, c.minX, c.maxX);
    const cz = clamp(p.z, c.minZ, c.maxZ);
    const dx = p.x - cx, dz = p.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 < radius * radius) {
      if (d2 > 1e-6) {
        const d = Math.sqrt(d2);
        p.x = cx + (dx / d) * radius;
        p.z = cz + (dz / d) * radius;
      } else {
        const dl = p.x - c.minX, dr = c.maxX - p.x, db = p.z - c.minZ, dt = c.maxZ - p.z;
        const m = Math.min(dl, dr, db, dt);
        if (m === dl) p.x = c.minX - radius;
        else if (m === dr) p.x = c.maxX + radius;
        else if (m === db) p.z = c.minZ - radius;
        else p.z = c.maxZ + radius;
      }
      if (mode === 'drive' && !accident.on && Math.abs(carState.speed) > 8) {
        triggerAccident();
      }
      carState.speed *= 0.3;
    }
  }
  p.x = clamp(p.x, -WORLD_R, WORLD_R);
  p.z = clamp(p.z, -WORLD_R, WORLD_R);
}

const camFromX = 0;
function pointInSolid(x, z, pad) {
  const p = pad || 0.4;
  for (const c of colliders) {
    if (x > c.minX - p && x < c.maxX + p && z > c.minZ - p && z < c.maxZ + p) return true;
  }
  return false;
}
function camClearT(ax, az, bx, bz) {
  /* عيّنات أكتر على الخط بين اللاعب والكاميرا — أول نقطة تخبط في مبنى */
  for (let i = 1; i <= 24; i++) {
    const t = i / 24, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    for (const c of colliders) {
      if (x > c.minX - 0.7 && x < c.maxX + 0.7 && z > c.minZ - 0.7 && z < c.maxZ + 0.7) return t;
    }
  }
  return 1;
}
/* أقل منسوب سطح فوق النقطة (أو null) */
function slabAbove(x, z, y) {
  let best = null;
  for (const s of slabs) {
    if (x > s.minX - 0.3 && x < s.maxX + 0.3 && z > s.minZ - 0.3 && z < s.maxZ + 0.3) {
      if (s.y > y + 0.02 && (best === null || s.y < best)) best = s.y;
    }
  }
  return best;
}
/* نقطة تحت سقف/مظلة قريبة = مش مكان مناسب للكاميرا */
function slabBlocked(x, z, y) {
  for (const s of slabs) {
    if (x > s.minX - 0.3 && x < s.maxX + 0.3 && z > s.minZ - 0.3 && z < s.maxZ + 0.3) {
      if (y > s.y - 1.7) return true;
    }
  }
  return false;
}
/* الكاميرا تفضل تحت أي سقف/مظلة بمسافة كافية عشان السطح ما يقطعش الشاشة */
function clearOfSlabs(x, z, y, minY) {
  let cy = y;
  for (let pass = 0; pass < 2; pass++) {
    for (const s of slabs) {
      if (x > s.minX - 0.3 && x < s.maxX + 0.3 && z > s.minZ - 0.3 && z < s.maxZ + 0.3) {
        if (cy > s.y - 1.0) cy = Math.max(minY, s.y - 1.0);
      }
    }
  }
  return cy;
}
/* أول حيطة على الخط بين اللاعب والكاميرا (بيتجاهل أول ٧٠ سم جنب اللاعب) */
function camRayT(ax, az, bx, bz, pad) {
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz) || 1;
  for (let i = 1; i <= 28; i++) {
    const t = i / 28;
    if (t * len < 0.7) continue;
    const x = ax + dx * t, z = az + dz * t;
    for (const c of colliders) {
      if (c.water) continue;
      if (x > c.minX - pad && x < c.maxX + pad && z > c.minZ - pad && z < c.maxZ + pad) return t;
    }
  }
  return 1;
}
/* كاميرا المشي: تلف حوالين اللاعب لحد ما تلاقي مكان مفتوح وراه، وميلها ثابت */
function walkCamPose(px, pz, yaw, dt) {
  const CD = RAIL.cur ? 8.2 : CAM_DIST;
  let bestOff = 0, bestD = -1, clearOff = 0, clearD = -1;
  for (const off of CAM_OFFS) {
    const y2 = yaw + off;
    const bx = px - Math.sin(y2) * CD, bz = pz - Math.cos(y2) * CD;
    const d = CD * camRayT(px, pz, bx, bz, 0.5);
    const fx = d / CD;
    const cx = px + (bx - px) * fx, cz = pz + (bz - pz) * fx;
    if (!slabBlocked(cx, cz, 1.25 + 0.35 * d)) {
      if (d > clearD) { clearD = d; clearOff = off; }
      if (d >= CD * 0.8) { clearOff = off; clearD = d; break; }
    }
    if (d > bestD) { bestD = d; bestOff = off; }
  }
  if (clearD >= 0) { bestOff = clearOff; bestD = clearD; }
  const k = dt ? Math.min(1, dt * 4.5) : 1;
  walkCamOff += (bestOff - walkCamOff) * k;
  const y2 = yaw + walkCamOff;
  const bx = px - Math.sin(y2) * CD, bz = pz - Math.cos(y2) * CD;
  let d = CAM_DIST * camRayT(px, pz, bx, bz, 0.5);
  const safe = safeCamPoint(px, pz, bx, bz, Math.max(d, 1.6) / CAM_DIST);
  d = Math.min(d, CAM_DIST * safe.t);
  d = clamp(d, 1.6, CAM_DIST);
  const f = d / CAM_DIST;
  let x = px + (bx - px) * f, z = pz + (bz - pz) * f;
  let camY = 1.25 + 0.35 * d + Math.max(0, 2.8 - d) * 0.4;
  camY = clamp(camY, 1.5, 4.1);
  /* لو ورا اللاعب مفيش مكان (حيطة لازقة أو جوه مبنى): دوّر حواليه */
  if (d < 1.75 || pointInSolid(x, z, 0.3)) {
    let found = null;
    for (let k = 0; k < 12 && !found; k++) {
      const a = y2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 6);
      for (const r of [4.6, 3.4, 2.3]) {
        const qx = px - Math.sin(a) * r, qz = pz - Math.cos(a) * r;
        if (!pointInSolid(qx, qz, 0.35) && camRayT(px, pz, qx, qz, 0.45) > 0.92) { found = { x: qx, z: qz, d: r }; break; }
      }
    }
    if (found) {
      x = found.x; z = found.z; d = found.d;
      camY = clamp(1.25 + 0.35 * d + Math.max(0, 2.8 - d) * 0.4, 1.5, 4.1);
    } else {
      /* آخر حل: من فوق اللاعب بالظبط — اللاعب يبان والشاشة ما تبقاش جوه حيطة */
      x = px; z = pz; camY = 5.6;
    }
  }
  camY = clearOfSlabs(x, z, camY, 1.55);
  return { x, y: camY, z };
}
/* مكان آمن للكاميرا: يقرّب من اللاعب لحد ما يخرج من أي مبنى */
function safeCamPoint(ax, az, bx, bz, t) {
  let ct = t;
  for (let k = 0; k < 10; k++) {
    const x = ax + (bx - ax) * ct, z = az + (bz - az) * ct;
    if (!pointInSolid(x, z, 0.45)) return { x, z, t: ct };
    ct *= 0.78;
  }
  return { x: ax + (bx - ax) * 0.06, z: az + (bz - az) * 0.06, t: 0.06 };
}

function updateDrive(dt) {
  const V = VEH[activeVehicle];
  if (mode === 'drive') {
    const throttle = (keys.gas ? 1 : 0) - (keys.brake ? 1 : 0);
    if (throttle > 0) carState.speed += V.accel * dt;
    else if (throttle < 0) carState.speed -= V.brake * dt;
    else {
      const f = FRICTION * dt;
      carState.speed = Math.abs(carState.speed) <= f ? 0 : carState.speed - Math.sign(carState.speed) * f;
    }
    if (Math.abs(carState.speed) > 0.35) {
      fuel = Math.max(0, fuel - dt * (V.fly ? 0.5 : 0.32));
      updateFuelHud();
    }
    if (fuel <= 0) {
      carState.speed = Math.min(carState.speed, 0);
      if (!fuelWarned) { fuelWarned = true; toast('خلص البنزين — روح لمحطة البنزين وفوّل', 2600); }
    }
    carState.speed = clamp(carState.speed, -V.maxRev, V.maxFwd);
    const steer = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
    if (steer !== 0) {
      const grip = clamp(Math.abs(carState.speed) / 4, 0, 1);
      const dir = carState.speed >= 0 ? 1 : -1;
      carState.yaw += steer * V.steer * grip * dir * dt;
    }
    carState.pos.x += Math.sin(carState.yaw) * carState.speed * dt;
    carState.pos.z += Math.cos(carState.yaw) * carState.speed * dt;
    if (V.fly) {
      const lift = (keys.up ? 1 : 0) - (keys.down ? 1 : 0);
      if (lift !== 0) carState.alt = clamp(carState.alt + lift * 9 * dt, 0, 42);
      else if (carState.alt > 0.02) carState.alt = Math.max(0, carState.alt - 1.4 * dt);
    }
    const airborne = V.fly && carState.alt > 2.2;
    if (!airborne) {
      const px0 = carState.pos.x, pz0 = carState.pos.z;
      resolveCollisions(carState.pos, V.radius);
      bridgeClamp(carState.pos, px0, pz0);
    }
    for (const b of BUMPS) {
      if (airborne) break;
      if (b.cool > 0) b.cool -= dt;
      const dx = Math.abs(carState.pos.x - b.x), dz = Math.abs(carState.pos.z - b.z);
      const onIt = b.axis === 'z' ? (dx < ROAD_HALF - 0.4 && dz < 1.25) : (dz < ROAD_HALF - 0.4 && dx < 1.25);
      if (onIt && b.cool <= 0 && Math.abs(carState.speed) > 1.2) {
        b.cool = 0.9;
        const wasFast = Math.abs(carState.speed) > 6;
        carState.speed *= 0.55;
        carBounce = activeVehicle === 'moto' ? 0.26 : 0.15;
        bumpCount++;
        if (!muted) { beep(110, 0.1, 'sine', 0.07); noiseBurst(0.12, 260, 0.9, 0.05, 'lowpass'); }
        if (wasFast) toast('مطب! اهدى شوية', 1400);
        else if (performance.now() - (b.rewarded || 0) > 15000) {
          b.rewarded = performance.now();
          score(3, 'سلامة الطريق', 'هدّيت عند المطب — سلامة الطريق ثلاثة');
        }
      }
    }
  }

  const vm = activeMesh();
  vm.position.copy(carState.pos);
  vm.position.y = surfaceY(carState.pos.x, carState.pos.z) + (carState.alt || 0);
  if (vm.userData.rotor) {
    const spin = 7 + Math.abs(carState.speed) * 1.3;
    vm.userData.rotor.rotation.y += dt * spin;
    if (vm.userData.tailRotor) vm.userData.tailRotor.rotation.x += dt * 24;
    if (vm.userData.blur) vm.userData.blur.material.opacity = 0.1 + Math.min(0.22, Math.abs(carState.speed) * 0.012);
    /* الهليكوبتر بتترعش خفيف وهي طايرة */
    if (carState.alt > 0.5) {
      vm.position.y += Math.sin(performance.now() / 320) * 0.06;
      if (carState.alt < 6 && performance.now() - (lastHeliDust || 0) > 110) {
        lastHeliDust = performance.now();
        puff(carState.pos.x + (Math.random() - 0.5) * 2.4, 0.4, carState.pos.z + (Math.random() - 0.5) * 2.4);
      }
    }
  }
  if (carBounce > 0.002) { vm.position.y = carState.pos.y + carBounce; carBounce = Math.max(0, carBounce - dt * 1.4); }
  else carBounce = 0;
  vm.rotation.y = carState.yaw;
  const steerIn = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
  const leanMax = activeVehicle === 'moto' ? 0.34 : 0.07;
  vm.rotation.z = -steerIn * clamp(carState.speed / V.maxFwd, 0, 1) * leanMax;
  if (vm.userData.steerGroup) {
    vm.userData.steerGroup.rotation.y = -steerIn * 0.42;
  }
  if (vm.userData.frontWheels) {
    vm.userData.frontWheels.forEach((w) => { w.rotation.y = -steerIn * 0.42; });
  }
  (vm.userData.wheels || []).forEach((w) => { w.rotation.x -= carState.speed * dt * 1.6; });

  const dist = Math.min(V.dist + carState.alt * 0.42, 34), height = V.height + carState.alt * 0.8;
  const bx = carState.pos.x - Math.sin(carState.yaw) * dist;
  const bz = carState.pos.z - Math.cos(carState.yaw) * dist;
  let cx2 = bx, cy2 = height, cz2 = bz;
  const clearT = V.fly && carState.alt > 3 ? 1 : camClearT(carState.pos.x, carState.pos.z, bx, bz);
  if (clearT < 1) {
    cy2 = height + 2.6;
    if (camClearT(carState.pos.x, carState.pos.z, bx, bz) < 1) {
      /* أدنى مسافة مسموحة خلف العربية عشان الكاميرا ما تدخلش جوه الهيكل */
      const minDist = V.radius + 3.6;
      const ct = Math.max(minDist / dist, clearT - 0.08);
      cx2 = carState.pos.x + (bx - carState.pos.x) * ct;
      cz2 = carState.pos.z + (bz - carState.pos.z) * ct;
      cy2 = Math.min(height + (1 - ct) * 2.4, height + 2.8);
    }
  }
  cy2 = clearOfSlabs(cx2, cz2, cy2, 2.4);
  tmpV.set(cx2, cy2, cz2);
  cam.position.lerp(tmpV, 1 - Math.pow(0.0015, dt));
  if (pointInSolid(cam.position.x, cam.position.z, 0.35)) cam.position.set(cx2, cy2, cz2);
  let shake = clamp(Math.abs(carState.speed) / V.maxFwd, 0, 1) * 0.11;
  if (shakeT > 0) { shakeT -= dt; shake = Math.max(shake, 0.28); }
  if (shake > 0.01) {
    cam.position.x += (Math.random() - 0.5) * shake;
    cam.position.y += (Math.random() - 0.5) * shake * 0.6;
  }
  /* دخان الشكمان */
  const nowP = performance.now();
  if ((keys.gas || Math.abs(carState.speed) > 1.5) && nowP - lastPuff > 150) {
    lastPuff = nowP;
    puff(carState.pos.x - Math.sin(carState.yaw) * 2.1, 0.55, carState.pos.z - Math.cos(carState.yaw) * 2.1);
  }
  camTarget.set(carState.pos.x + Math.sin(carState.yaw) * 2.2, 1.5 + carState.alt * 0.95, carState.pos.z + Math.cos(carState.yaw) * 2.2);
  cam.lookAt(camTarget);

  if (engineGain && !muted) {
    const s = Math.abs(carState.speed);
    const eng = ENG_CHAR[activeVehicle] || ENG_CHAR.car;
    if (engineOsc.type !== eng.type) engineOsc.type = eng.type;
    engineOsc.frequency.value = eng.base + s * eng.k;
    engineFilter.frequency.value = eng.filt + s * 22;
    engineGain.gain.value = cardOpen ? 0 : clamp(0.01 + s * 0.0035, 0, eng.max);
    if (engineLfoGain) engineLfoGain.gain.value = (eng.chop && !cardOpen) ? eng.max * 0.55 : 0;
  }
  /* فرامل قوية → تزييق */
  const nowMs = performance.now();
  if (keys.brake && Math.abs(carState.speed) > 5 && nowMs - lastSqueal > 480) {
    lastSqueal = nowMs;
    noiseBurst(0.28, 2300, 2.4, 0.045);
  }

  for (const s of stars) {
    if (s.userData.taken) continue;
    s.rotation.y += s.userData.spin * dt;
    s.position.y = s.userData.base + Math.sin(performance.now() / 500 + s.position.x) * 0.14;
    const dx = s.position.x - carState.pos.x, dz = s.position.z - carState.pos.z;
    if (dx * dx + dz * dz < 2.6 * 2.6) {
      s.userData.taken = true;
      s.visible = false;
      if (s.userData.key) collectedStars.add(s.userData.key);
      starsCollected++;
      points += 5;
      missionEvent('stars');
      updateHud();
      beep(880, 0.1, 'sine', 0.13);
      beep(1320, 0.16, 'sine', 0.11, 0.09);
    }
  }

  updatePrompts(carState.pos, Math.abs(carState.speed) < 1.6);

  const p = tmpV.set(HOME.x, 6.4, HOME.doorZ).project(cam);
  const show = p.z < 1 && mode === 'drive';
  el.homeLabel.classList.toggle('hidden', !show);
  if (show) {
    el.homeLabel.style.left = `${(p.x * 0.5 + 0.5) * window.innerWidth}px`;
    el.homeLabel.style.top = `${(-p.y * 0.5 + 0.5) * window.innerHeight}px`;
  }
}

function updateWalk(dt) {
  const nowT = performance.now();
  const wantRun = (keys.gas && runAt.gas && nowT - runAt.gas > 240) || (keys.brake && runAt.brake && nowT - runAt.brake > 240) || keys.run;
  if (wantRun && !running && nowT - runToastAt > 1200) { runToastAt = nowT; toast('جري! اسيب إيدك ترجع مشي', 1500); beep(760, 0.08, 'triangle', 0.06); }
  running = !!wantRun;
  const tired = (hunger < 20 || energy < 15) ? 0.78 : 1;
  const SPEED = (running ? 6.8 : 3.6) * tired, TURN = running ? 3.1 : 2.5;
  const fwd = (keys.gas ? 1 : 0) - (keys.brake ? 1 : 0);
  const turn = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
  /* v16.9.8: مشي ولف ناعمين — سرعة ولف بيتدرّجوا بدل ما يبدأوا فجأة */
  walkVel += (fwd * SPEED - walkVel) * Math.min(1, dt * 9);
  walkTurnVel += (turn * TURN - walkTurnVel) * Math.min(1, dt * 11);
  if (Math.abs(walkVel) < 0.03) walkVel = 0;
  if (Math.abs(walkTurnVel) < 0.02) walkTurnVel = 0;
  if (walkTurnVel !== 0) walkState.yaw += walkTurnVel * dt;
  if (walkVel !== 0) {
    const prevX = walkState.pos.x, prevZ = walkState.pos.z;
    walkState.pos.x += Math.sin(walkState.yaw) * walkVel * dt;
    walkState.pos.z += Math.cos(walkState.yaw) * walkVel * dt;
    resolveCollisions(walkState.pos, 0.55);
    bridgeClamp(walkState.pos, prevX, prevZ);
  }
  const walkY = surfaceY(walkState.pos.x, walkState.pos.z);
  const moving = Math.abs(walkVel) > 0.25;
  const nowMs = performance.now();
  if (moving && nowMs - lastStep > (running ? 170 : 340)) { lastStep = nowMs; noiseBurst(0.07, running ? 820 : 620, 1.6, 0.03); }
  const bobAmp = (running ? 0.11 : 0.06) * Math.min(1, Math.abs(walkVel) / SPEED);
  const bob = moving ? Math.abs(Math.sin(nowMs / (running ? 105 : 170))) * bobAmp : 0.01;
  avatar.position.set(walkState.pos.x, bob + walkY, walkState.pos.z);
  avatar.rotation.y = walkState.yaw;
  if (avatar.userData.arms && avatar.userData.arms[1]) {
    const wv = Math.max(0, waveUntil - performance.now()) / 1300;
    avatar.userData.arms[1].rotation.z = -0.16 - (wv > 0 ? (1.45 + Math.sin(performance.now() / 85) * 0.42) * Math.min(1, wv * 3) : 0);
  }
  avatar.rotation.z = -walkTurnVel * 0.035;

  if (window.__photoCam) {
    const P = window.__photoCam;
    cam.position.set(P.x, P.y, P.z);
    cam.lookAt(P.tx, P.ty, P.tz);
  } else {
  const pose = walkCamPose(walkState.pos.x, walkState.pos.z, walkState.yaw, dt);
  cam.position.lerp(tmpV.set(pose.x, pose.y + walkY, pose.z), 1 - Math.pow(0.0008, dt));
  if (pointInSolid(cam.position.x, cam.position.z, 0.3)) cam.position.set(pose.x, pose.y, pose.z);
  if (cam.position.y < 1.4) cam.position.y = 1.4;
  cam.lookAt(walkState.pos.x, 1.25 + walkY, walkState.pos.z);
  }
  /* كاميرا فوق الراس بالظبط (مفيش مكان ورا اللاعب): نخفي الشعر/الوش عشان ما يغطّيش الشاشة */
  if (avatar.userData.headParts) {
    const hd = Math.hypot(cam.position.x - walkState.pos.x, cam.position.z - walkState.pos.z);
    const near = hd < 1.3 || (hd < 1.9 && cam.position.y > 2.9);
    for (const hp of avatar.userData.headParts) hp.visible = !near;
  }
  if (engineGain) engineGain.gain.value = 0;
  updatePrompts(walkState.pos, true);
}

function nearestService(p) {
  let best = null, bd = 7.2;
  for (const s of SERVICES) {
    if (!s.door) continue;
    const d = Math.hypot(p.x - s.door.x, p.z - s.door.z);
    if (d < bd) { bd = d; best = s; }
  }
  return best;
}
function nearestPed(p) {
  let best = null, bd = 2.8;
  for (const q of peds) {
    const d = Math.hypot(q.mesh.position.x - p.x, q.mesh.position.z - p.z);
    if (d < bd) { bd = d; best = q; }
  }
  return best;
}

/* ------------------------------------------------------------------ */
/* مهام القيم — كل مكان فيه مهام صغيرة بتعلّم قيمة، وبطاقة قصيرة بعدها */
const VALUE_MISSIONS = [
  { id: 'v_home_help', place: 'البيت', x: HOME.x + 3.6, z: HOME.z + 1.6, r: 9, label: 'ساعد ماما في البيت', points: 3,
    title: 'بر الوالدين', text: 'لما تساعد ماما من غير ما تطلب منك حاجة، بتبقى بار بأمك. المساعدة الصغيرة بتفرق.' },
  { id: 'v_home_salam', place: 'البيت', x: HOME.x + 3, z: HOME.z + 4.6, r: 9, label: 'سلّم على أهلك', points: 2,
    title: 'السلام في البيت', text: 'لما تدخل البيت وتسلّم، بتحسّ أهلك إنك جاي بحب. السلام بيفتح القلوب.' },
  { id: 'v_market_amanah', place: 'السوبر ماركت', x: 10.5, z: -7.6, r: 9, label: 'رجّع الباقي الزيادة', points: 3,
    title: 'الأمانة', text: 'لو البايع رجّعلك فلوس زيادة، رجّعها. الأمانة إنك تعمل الصح وانت لوحدك.' },
  { id: 'v_market_esraf', place: 'السوبر ماركت', x: 19.5, z: -7.6, r: 9, label: 'اختار اللي تحتاجه بس', points: 2,
    title: 'عدم الإسراف', text: 'خد اللي انت محتاجه بس. اللي زيادة بيتوه، واللي محتاج يستفيد بيه.' },
  { id: 'v_mosque_quiet', place: 'المسجد', x: MOSQUE.x + 5, z: MOSQUE.doorZ - 1.4, r: 9, label: 'ادخل الجامع بهدوء', points: 3,
    title: 'آداب المسجد', text: 'الجامع بيت الله، بنتكلم بصوت واطي وبنسيب المكان نضيف عشان كل الناس تصلي مرتاحين.' },
  { id: 'v_mosque_tahiya', place: 'المسجد', x: MOSQUE.x + 2, z: MOSQUE.doorZ - 1.4, r: 9, label: 'صلّي تحية المسجد', points: 3,
    title: 'تحية المسجد', text: 'لما تدخل الجامع، بتصلّي ركعتين قبل ما تقعد. ده احترام للمكان.' },
  { id: 'v_school_teacher', place: 'المدرسة', x: 75, z: 51.5, r: 9, label: 'احترم المعلم', points: 3,
    title: 'احترام المعلم', text: 'المعلم بيتعب عشان تتعلم. لما تسمع كلامه وتشكره، بتحترمه وبتحترم نفسك.' },
  { id: 'v_school_study', place: 'المدرسة', x: 77, z: 47.6, r: 9, label: 'ذاكر درسك', points: 2,
    title: 'المذاكرة', text: 'المذاكرة شوية كل يوم أحسن من كتير في آخر يوم. اللي بيتعلم النهاردة بيبقى أقوى بكرة.' },
  { id: 'v_park_clean', place: 'الحديقة', x: 66, z: -5.5, r: 9, label: 'ارمِ الزبالة في السلة', points: 3,
    title: 'النظافة', text: 'الحديقة بتاعتنا كلنا. لما ترمي الزبالة في السلة، بتخليها حلوة ليك وللناس.' },
  { id: 'v_park_kind', place: 'الحديقة', x: 72, z: -8.2, r: 9, label: 'ارفق بالحيوان', points: 2,
    title: 'الرفق بالحيوان', text: 'القطة والكلب بيفهموا الطيبة. قرّب لهم أكل وهدوء بدل ما تخضّهم.' },
  { id: 'v_street_salam', place: 'الشارع', x: 0, z: 12, r: 8, label: 'سلّم على اللي في الشارع', points: 2,
    title: 'السلام', text: 'السلام عليكم بتبدأ بيها صحبة حلوة، حتى لو مش عارف اللي قدامك.' },
  { id: 'v_street_elder', place: 'الشارع', x: -6, z: 12, r: 8, label: 'احترم الكبير', points: 3,
    title: 'احترام الكبير', text: 'لما تشوف حد كبير، سيب له الطريق وسلّم عليه. ده أدب بيخلّي الناس تحبك.' },
  { id: 'v_street_harm', place: 'الشارع', x: 6, z: 12, r: 8, label: 'شيل الأذى من الطريق', points: 3,
    title: 'إماطة الأذى', text: 'لو لقيت حاجة بتأذي الناس في الطريق (زجاج، حجر، قشرة موز)، شيلها. حاجة صغيرة بتحمي ناس كتير.' },
  { id: 'v_sea_clean', place: 'البحر', x: 139.5, z: 0, r: 12, label: 'سيب البحر نضيف', points: 3,
    title: 'نظافة البحر', text: 'البحر نعمة. لما تسيب مكانك نضيف، اللي بعدك هيستمتع زيك.' },
  { id: 'v_sea_esraf', place: 'البحر', x: 136, z: 3, r: 12, label: 'متسرفش في الأكل', points: 2,
    title: 'عدم الإسراف', text: 'خد قد ما تحتاج، وسيب الباقي لحد محتاج. الإسراف بيضيّع النعمة.' },
  /* v17.4.5 — البنود الناقصة من الورقة */
  { id: 'v_home_fetch', place: 'البيت', x: HOME.x - 5, z: HOME.z + 8.6, r: 9, label: 'هات حاجة لماما', points: 2,
    title: 'بر الوالدين', text: 'لما ماما تطلب منك حاجة وتجيبها بسرعة، بتكون ساعدتها وبرّيت بيها.' },
  { id: 'v_home_tidy', place: 'البيت', x: HOME.x + 6, z: HOME.z + 8.6, r: 9, label: 'رتّب أوضتك', points: 2,
    title: 'الترتيب', text: 'الأوضة المرتّبة بتخليك تلاقي حاجتك بسرعة، وبتفرّح ماما من غير ما تطلب.' },
  { id: 'v_market_truth', place: 'السوبر ماركت', x: 15, z: -4.2, r: 9, label: 'قول الحقيقة للبايع', points: 3,
    title: 'الصدق', text: 'الصدق إنك تقول الحقيقة حتى لو حد مش هيعرف. الكلمة الصادقة أمانة.' },
  { id: 'v_school_truth', place: 'المدرسة', x: 79, z: 45, r: 9, label: 'قول الحق لو غلطت', points: 3,
    title: 'الصدق', text: 'لو غلطت وقولت الحقيقة، الناس بتثق فيك أكتر. الغلط بيتصلّح، والكذب بيكبر.' },
  { id: 'v_park_share', place: 'الحديقة', x: 79, z: -11, r: 9, label: 'شارك اللعبة مع صاحبك', points: 2,
    title: 'المشاركة', text: 'لما تشارك صاحبك في لعبتك، اللعب بيبقى أحلى مرتين. المشاركة مش بتقلل، بتزيد.' },
  { id: 'v_street_way', place: 'الشارع', x: -4, z: 15, r: 8, label: 'سيب الطريق للكبير', points: 2,
    title: 'إفساح الطريق', text: 'لما تسيب الطريق لحد كبير أو حد مستعجل، بتحترمه وبتحمي نفسك.' },
  /* عادات مصرية بسيطة — من غير أي نص ديني */
  { id: 'v_home_guest', place: 'البيت', x: HOME.x + 1.5, z: HOME.z + 12.4, r: 9, label: 'استقبل الضيف وسلّم عليه', points: 3,
    title: 'إكرام الضيف', text: 'الضيف لما يدخل بيتك، سلّم عليه وقوله اتفضل. ده أدب مصري بنكبر عليه كلنا.' },
  { id: 'v_home_help_table', place: 'البيت', x: HOME.x - 8.5, z: HOME.z + 11.2, r: 9, label: 'ساعد في تجهيز السفرة', points: 2,
    title: 'التعاون', text: 'لما تحط الأطباق وتساعد قبل الأكل، السفرة بتجهز بسرعة وكلنا بنقعد نضحك بدل ما نتعب.' },
  { id: 'v_market_thanks', place: 'السوبر ماركت', x: 23.5, z: -7.6, r: 9, label: 'اشكر البايع', points: 2,
    title: 'الشكر', text: 'كلمة «شكرًا» صغيرة بس بتفرّح اللي تعب عشانك. الشكر بيعمل صحبة حلوة.' },
  { id: 'v_school_library', place: 'المدرسة', x: 71, z: 45, r: 9, label: 'اقرا كتاب قبل ما تنام', points: 2,
    title: 'القراءة', text: 'كتاب صغير كل يوم بيفتح لك دنيا جديدة. اللي بيقرا بيعرف يحكي ويحل أحسن.' },
];
let valuesDone = new Set((save && Array.isArray(save.values)) ? save.values : []);
function saveValues() { try { save.values = [...valuesDone]; persist(); } catch (e) {} }
function valueLeft() { return VALUE_MISSIONS.filter((m) => !valuesDone.has(m.id)); }
function nearestValueMission(p, maxD) {
  let best = null, bd = 1e9;
  const cap = typeof maxD === 'number' ? maxD : 1e9;
  for (const m of VALUE_MISSIONS) {
    if (valuesDone.has(m.id)) continue;
    const d = Math.hypot(p.x - m.x, p.z - m.z);
    if (d < Math.min(m.r, cap) && d < bd) { bd = d; best = m; }
  }
  return best;
}
function showValueCard(m) {
  try { dayValue(m && m.title); } catch (e) {}
  if (!m) return;
  cardOpen = true;
  el.cardTitle.textContent = arDigits(m.title);
  el.cardText.textContent = arDigits(m.text);
  if (el.cardText2) { el.cardText2.textContent = ''; el.cardText2.classList.add('hidden'); }
  el.cardSource.textContent = 'قيمة من سلام سيتي — ' + m.place;
  if (el.cardReciter) el.cardReciter.classList.add('hidden');
  el.cardTip.textContent = '';
  try { document.querySelector('.cardKicker').textContent = 'قيمة حلوة'; } catch (e) {}
  el.cardOk.textContent = 'تمام، فهمت';
  if (el.cardReplay) el.cardReplay.classList.add('hidden');
  try { const box = document.querySelector('.cardBox'); if (box) box.classList.remove('long'); } catch (e) {}
  el.card.classList.remove('hidden');
  cardCloseCb = () => {
    if (!valuesDone.has(m.id)) {
      valuesDone.add(m.id);
      saveValues();
      points += m.points;
      updateHud();
      saveScore();
      toast('+ ' + ar(m.points) + ' نقاط — ' + m.title, 2600);
      beep(880, 0.12, 'sine', 0.1);
    }
  };
  if (cardTimer) clearTimeout(cardTimer);
  cardTimer = setTimeout(() => { if (cardOpen) closeCard(true); }, 9000);
  beep(760, 0.12, 'sine', 0.1);
}

/* v17.72: مهمة كل محافظة — سلام على أهل البلد، مرة واحدة لكل محافظة */
function doZoneTask() {
  const g = GOV_BY_ID[RAIL.cur];
  if (!g) return;
  showValueCard({
    id: 'zone:' + g.id,
    title: 'السلام على الناس',
    place: g.name,
    text: 'لما توصل بلد جديدة، سلّم على أهلها وابتسم في وشهم. السلام بيفتح القلوب وبيخلّي الغريب يبقى صاحب.',
    points: 3,
  });
}
function updatePrompts(p, slow) {
  /* v17.7: جوه البيت/السطح الزرار بيتحكم فيه setRoomView — البرومبتات بره بس */
  if (mode === 'room') return;
  if (cardOpen || mode === 'paused' || mode === 'prayer' || mode === 'room') return;
  if (onb.active) {
    if (onb.step === 1) { if (actionFn) setAction(null); return; }
    const dCar = Math.hypot(p.x - carState.pos.x, p.z - carState.pos.z);
    if (dCar < 4.6) {
      if (actionFn !== enterVehicle) setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle);
    } else if (actionFn) setAction(null);
    return;
  }
  if (mode === 'drive') {
    /* وانت سايق مفيش أزرار مشي تبان — بس زرار انزل */
    if (actionFn) setAction(null);
    return;
  }
  const dHome = Math.hypot(p.x - HOME.x, p.z - (HOME.z + 4.6));
  const dMosque = Math.hypot(p.x - MOSQUE.x, p.z - (MOSQUE.doorZ - 1.4));
  const dStation = Math.hypot(p.x - STATION.x, p.z - (STATION.z + 2));
  const dVehicle = Math.hypot(p.x - carState.pos.x, p.z - carState.pos.z);
  /* v17.72: مهمة طوارئ شغالة وعربية الطوارئ جانب اللاعب — الزرار بيقول اسمها
     ويسبق أي زرار تاني. قبل كده كان ممكن يبان «اركب العربية» أو «ادخل البيت»
     وعربية الإسعاف واقفة جنبه، فاللاعب يحسب المهمة بايظة. */
  const emgNow = emgMission();
  if (slow && emgNow && emgNow.vehicle && activeVehicle === emgNow.vehicle && morningOn() && dVehicle < 7.2) {
    const eLbl = 'اركب ' + (VEH_NAME[emgNow.vehicle] || 'عربية الطوارئ');
    if (actionFn !== enterVehicle || lastActionLabel !== eLbl) setAction(eLbl, enterVehicle);
    return;
  }
  /* v17.72: زرار الركوب (عجلة دريم بارك / مركب / جمل) بيسبق زرار مهمة القيمة.
     كان زرار المهمة بياخد المكان في دريم بارك والميناء فاللاعب يحسب مفيش ركوب. */
  const rideNear = (typeof PARK !== 'undefined' && PARK.built && Math.hypot(p.x - PARK.x, p.z - PARK.z) < 14)
    || (typeof BOAT !== 'undefined' && Math.hypot(p.x - BOAT.x, p.z - BOAT.z) < 8)
    || (typeof CAMEL_AREA !== 'undefined' && CAMEL_AREA.built && Math.hypot(p.x - CAMEL_AREA.x, p.z - CAMEL_AREA.z) < 22);
  /* v17.4.5: مهمة القيمة بتاخد الزرار لو الطفل واقف عليها وهي أقرب من أي زرار مكان */
  if (slow && el.card.classList.contains('hidden') && !rideNear) {
    const vm = nearestValueMission(p, 5.2);
    if (vm) {
      const dv = Math.hypot(p.x - vm.x, p.z - vm.z);
      const svc = nearestService(p);
      const dPlace = Math.min(
        dHome, dMosque, dStation, dVehicle,
        SCHOOL.door ? Math.hypot(p.x - SCHOOL.door.x, p.z - SCHOOL.door.z) : 99,
        svc ? Math.hypot(p.x - svc.door.x, p.z - svc.door.z) : 99,
        Math.hypot(p.x - elder.position.x, p.z - elder.position.z),
        Math.hypot(p.x - sadaqahGroup.position.x, p.z - sadaqahGroup.position.z),
        Math.hypot(p.x - granny.position.x, p.z - granny.position.z)
      );
      if (dv + 1.2 < dPlace) {
        if (actionFn !== showValueCard) setAction(vm.label, () => showValueCard(vm));
        return;
      }
    }
  }
  /* v17.72: نقطة المحافظة — زرار «سلّم على أهل …» */
  if (slow && RAIL.cur && RAIL.zones[RAIL.cur] && RAIL.zones[RAIL.cur].task) {
    const zt = RAIL.zones[RAIL.cur].task;
    if (!valuesDone.has(zt.id) && Math.hypot(p.x - zt.x, p.z - zt.z) < 4.8) {
      const zg = GOV_BY_ID[RAIL.cur];
      if (actionFn !== doZoneTask) setAction('سلّم على أهل ' + (zg ? zg.name : 'البلد'), doZoneTask);
      return;
    }
  }
  if (slow && Math.hypot(p.x - elder.position.x, p.z - elder.position.z) < 3.6) {
    if (actionFn !== greetElder) setAction('سلّم على العم', greetElder);
    return;
  }
  if (slow && Math.hypot(p.x - sadaqahGroup.position.x, p.z - sadaqahGroup.position.z) < 3.4) {
    if (actionFn !== sadaqahGive) setAction('اتصدّق ' + ar(5) + ' نقط', sadaqahGive);
    return;
  }
  if (slow && Math.hypot(p.x - granny.position.x, p.z - granny.position.z) < 3.6) {
    if (actionFn !== greetGranny) setAction('سلّم على ست الكل', greetGranny);
    return;
  }
  if (slow && SCHOOL.door && Math.hypot(p.x - SCHOOL.door.x, p.z - SCHOOL.door.z) < 7.5) {
    if (actionFn !== schoolLesson) setAction(schoolOpenTime() ? 'ادخل المدرسة' : 'المدرسة مقفولة', schoolLesson);
    return;
  }
  if (slow && mode === 'walk' && nearestPed(p) && !nearestPed(p).flee) {
    if (actionFn !== greetPed) setAction('سلّم على الجار', greetPed);
    return;
  }
  if (slow && dMosque < 15 && performance.now() < mosquePriorityUntil) {
    if (actionFn !== enterMosque) setAction(prayerDue ? 'ادخل الجامع وصلّي' : 'ادخل الجامع', enterMosque);
    return;
  }
  if (slow && mode === 'walk' && dVehicle < 4.6) {
    if (activeVehicle === 'car') {
      if (!doorTarget) {
        if (actionFn !== openCarDoor) setAction('افتح الباب', openCarDoor);
      } else if (actionFn !== enterVehicle) {
        setAction(`اركب ${VEH_NAME[activeVehicle]}`, enterVehicle);
      }
    } else if (actionFn !== enterVehicle) {
      setAction(`اركب ${VEH_NAME[activeVehicle]}`, enterVehicle);
    }
  } else if (slow && dMosque < 9 && !nearestService(p)) {
    /* لو فيه محل أقرب من الجامع، الزرار يخص المحل مش الجامع */
    if (actionFn !== enterMosque) setAction(prayerDue ? 'ادخل الجامع وصلّي' : 'ادخل الجامع', enterMosque);
  } else if (slow && dStation < 10) {
    if (actionFn !== openStation) setAction('محطة البنزين', openStation);
  } else if (slow && nearestLitter(p)) {
    const l = nearestLitter(p);
    setAction('لمّ الزبالة', () => pickupLitter(l));
  } else if (slow && nearestBin(p)) {
    setAction(carried > 0 ? 'ارمِ في السلة' : 'سلة زبالة', binDeposit);
  } else if (slow && nearestService(p) && el.shopPanel.classList.contains('hidden')) {
    const svc = nearestService(p);
    if (actionFn !== svc.act) setAction('ادخل ' + svc.name, svc.act);
  } else if (slow && dHome < 7) {
    if (actionFn !== enterHome) setAction('ادخل البيت', enterHome);
  } else if (actionFn) {
    setAction(null);   /* مفيش حاجة قريبة: الزرار القديم يتشال */
  }
}

function updateRoom() {
  const t = performance.now() / 1000;
  /* v17.7: زرار السطح/الهليكوبتر ما يتشالش من تحت إيد اللاعب */
  if (roomView === 'roof' && el.actionBtn.classList.contains('hidden')) setAction('اركب الهليكوبتر', () => airPick('heli'));
  else if (roomView === 'living' && el.actionBtn.classList.contains('hidden')) setAction('اطلع السطح', () => setRoomView('roof'));
  const glow = roomGroup.userData.wardrobe.userData.glow;
  glow.scale.setScalar(1 + Math.sin(t * 2.4) * 0.06);
  glow.material.emissiveIntensity = 0.9 + Math.sin(t * 2.4) * 0.35;
  if (roomView !== 'roof') {
    roomAvatar.position.y = Math.abs(Math.sin(t * 1.6)) * 0.035;
    roomAvatar.rotation.y += Math.sin(t * 0.5) * 0.0006;
    if (window.__roomPhoto) {
      const P = window.__roomPhoto;
      roomCam.position.set(P.x, P.y, P.z);
      roomCam.lookAt(P.tx, P.ty, P.tz);
    } else {
      roomCam.position.lerp(roomTarget.pos, 0.08);
      roomLookNow.lerp(roomTarget.look, 0.08);
      roomCam.lookAt(roomLookNow);
    }
  }
}
const roomLookNow = roomTarget.look.clone();


/* ------------------------------------------------------------------ */
/* الخريطة الصغيرة + وضع الـ GPS                                        */
/* ------------------------------------------------------------------ */
const MM = {
  px: 4,          /* بيكسل لكل متر في الخريطة الأساسية */
  win: 96,        /* عرض النافذة المعروضة بالمتر */
  base: null,
  timer: 0,
  route: null,
  key: '',
  target: null,
  dist: 0,
  turn: '',
  collapsed: false,
};
let navMosque = false;    /* «فين الجامع؟» */
let navPoint = null;      /* نقطة ملاحة يدوية */

/* ---------------- v16.9.11: أماكن المدينة على الجنب ---------------- */
const PLACES = [
  { id: 'mosque', name: 'المسجد', short: 'المسجد', x: MOSQUE.x, z: MOSQUE.doorZ - 1, c: '#f2d472' },
  { id: 'home', name: 'البيت', short: 'البيت', x: HOME.x, z: HOME.z + 4.6, c: '#7cb8ff' },
  { id: 'market', name: 'السوبر ماركت', short: 'ماركت', x: 15, z: -8.2, c: '#59bfae' },
  { id: 'school', name: 'المدرسة', short: 'المدرسة', x: 75, z: 47.6, c: '#e8a06f' },
  { id: 'park', name: 'الحديقة', short: 'الحديقة', x: 75, z: -8.2, c: '#c98dff' },
  { id: 'sea', name: 'البحر', short: 'البحر', x: 139.5, z: 0, c: '#4fb3ff' },
  { id: 'desert', name: 'الصحرا', short: 'الصحرا', x: -150, z: 20, c: '#e8c76a' },
  { id: 'pharmacy', name: 'الصيدلية', short: 'الصيدلية', x: 45, z: -15, c: '#5b9ecb' },
];
function placeGo(id) {
  const pl = PLACES.find((q) => q.id === id);
  if (!pl) return;
  navMosque = false;
  navPoint = { x: pl.x, z: pl.z, label: pl.name };
  MM.key = '';
  initAudio();
  try { beep(720, 0.08, 'triangle', 0.09); } catch (e) {}
  document.querySelectorAll('.placeBtn').forEach((b) => b.classList.toggle('on', b.dataset.place === id));
  toast('يلا بينا — ' + pl.name, 1800);
}
function clearNav() {
  navPoint = null; navMosque = false; MM.key = '';
  MM.route = null; MM.target = null; MM.dist = 0; MM.turn = '';
  try { el.miniDist.textContent = ''; el.miniTurn.classList.add('hidden'); } catch (e) {}
  document.querySelectorAll('.placeBtn').forEach((b) => b.classList.remove('on'));
}
document.querySelectorAll('.placeBtn').forEach((b) => {
  b.addEventListener('click', (e) => { if (e && e.cancelable) e.preventDefault(); placeGo(b.dataset.place); });
});

/* علامة فوق المكان + سهم على الأرض */
const navMark = new THREE.Group();
(function buildNavMark() {
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0xd39a00, emissiveIntensity: 0.9, roughness: 0.35 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.6, 7), gold);
  pole.position.y = 2.3;
  const head = new THREE.Mesh(new THREE.OctahedronGeometry(0.4, 0), gold);
  head.position.y = 4.75;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.11, 8, 26), new THREE.MeshBasicMaterial({ color: 0xffe08a, transparent: true, opacity: 0.85 }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.1;
  navMark.add(pole, head, ring);
  navMark.userData.head = head;
  navMark.userData.ring = ring;
  navMark.visible = false;
  world.add(navMark);
})();
const navArrows = [];
(function buildNavArrows() {
  const m = new THREE.MeshBasicMaterial({ color: 0xffd54a, transparent: true, opacity: 0.85 });
  for (let i = 0; i < 5; i++) {
    const g2 = new THREE.PlaneGeometry(0.34, 0.85);   /* شرطة طويلة في اتجاه الطريق */
    const a = new THREE.Mesh(g2, m.clone());
    a.rotation.x = -Math.PI / 2;
    a.visible = false;
    world.add(a);
    navArrows.push(a);
  }
})();
let navArrivedAt = 0;
function updateNavGuide(dt) {
  if (RAIL.cur) {
    navMark.visible = false;
    navArrows.forEach((a) => { a.visible = false; });
    if (el.placeBar) el.placeBar.classList.add('hidden');
    return;
  }
  if (el.placeBar) el.placeBar.classList.toggle('hidden', !(mode === 'walk' || mode === 'drive'));
  const t = (mode === 'walk' || mode === 'drive') ? mmTargetNow() : null;
  if (!t) {
    navMark.visible = false;
    navArrows.forEach((a) => { a.visible = false; });
    return;
  }
  const p = mmPos();
  const d = Math.hypot(t.x - p.x, t.z - p.z);
  const manual = !!(navPoint || navMosque);
  if (d < 6.5 && manual) {
    if (performance.now() - navArrivedAt > 4000) {
      navArrivedAt = performance.now();
      clearNav();
      toast('وصلت — برافو!', 2200);
      try { beep(880, 0.12, 'sine', 0.1); beep(1180, 0.16, 'sine', 0.09, 0.12); } catch (e) {}
    }
    navMark.visible = false;
    navArrows.forEach((a) => { a.visible = false; });
    return;
  }
  navMark.visible = true;
  navMark.position.set(t.x, 0, t.z);
  const b = Math.sin(performance.now() / 420);
  const dCamNav = Math.hypot(cam.position.x - t.x, cam.position.z - t.z);
  const nearK = Math.max(0, Math.min(1, (dCamNav - 4) / 4));   /* قريب من الكاميرا = يصغر ويختفي */
  navMark.userData.head.position.y = 4.75 + b * 0.18;
  navMark.userData.head.rotation.y += dt * 1.1;
  navMark.userData.head.scale.setScalar(nearK);
  if (navMark.userData.ring) navMark.userData.ring.material.opacity = 0.85 * nearK;
  navMark.visible = nearK > 0.02;
  /* سهم على الأرض ناحية أول نقطة في المسار */
  let wp = t;
  if (MM.route && MM.route.length > 1) {
    for (const q of MM.route) { if (Math.hypot(q.x - p.x, q.z - p.z) > 7) { wp = q; break; } }
  }
  const ang = Math.atan2(wp.x - p.x, wp.z - p.z);
  for (let i = 0; i < navArrows.length; i++) {
    const a = navArrows[i];
    const step = 4.6 + i * 2.4;
    if (step > d - 1.2) { a.visible = false; continue; }
    const ax = p.x + Math.sin(ang) * step, az = p.z + Math.cos(ang) * step;
    if (pointInSolid(ax, az, 0.1)) { a.visible = false; continue; }
    a.position.set(ax, 0.3, az);   /* فوق سطح الأرض والرصيف، وواطية أوي عن الكاميرا */
    a.rotation.set(-Math.PI / 2, 0, ang + Math.PI);
    a.material.opacity = 0.8 - i * 0.12;
    a.visible = true;
  }
}

const MAP_HALF = 180;
function mmBase() {
  const px = MM.px, S = Math.round(MAP_HALF * 2 * px);
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#c9d3ba'; g.fillRect(0, 0, S, S);
  /* v17.0: البحر والصحرا */
  g.fillStyle = '#7fc6e8';
  g.fillRect((144 + MAP_HALF) * px, 0, S - (144 + MAP_HALF) * px, S);
  g.fillStyle = '#2f86c4';
  g.fillRect((160 + MAP_HALF) * px, 0, S - (160 + MAP_HALF) * px, S);
  g.fillStyle = '#e3cf9d';
  g.fillRect(0, 0, (-140 + MAP_HALF) * px, S);
  /* أرصفة */
  g.fillStyle = '#b9c1ae';
  ROADS.forEach((v) => {
    g.fillRect((v + MAP_HALF - 7) * px, 0, 14 * px, S);
    g.fillRect(0, (v + MAP_HALF - 7) * px, S, 14 * px);
  });
  /* شوارع */
  g.fillStyle = '#4b5158';
  ROADS.forEach((v) => {
    g.fillRect((v + MAP_HALF - 5) * px, 0, 10 * px, S);
    g.fillRect(0, (v + MAP_HALF - 5) * px, S, 10 * px);
  });
  /* خط منتصف الشارع */
  g.strokeStyle = 'rgba(255,255,255,.30)'; g.lineWidth = 1; g.setLineDash([7, 7]);
  ROADS.forEach((v) => {
    g.beginPath(); g.moveTo((v + MAP_HALF) * px, 0); g.lineTo((v + MAP_HALF) * px, S); g.stroke();
    g.beginPath(); g.moveTo(0, (v + MAP_HALF) * px); g.lineTo(S, (v + MAP_HALF) * px); g.stroke();
  });
  g.setLineDash([]);
  /* مباني المدينة من الـ colliders */
  g.fillStyle = '#eae4d6';
  for (const c2 of colliders) {
    const w = c2.maxX - c2.minX, d = c2.maxZ - c2.minZ;
    if (w > 80 || d > 80 || w < 1.2 || d < 1.2) continue;
    g.fillRect((c2.minX + MAP_HALF) * px, (c2.minZ + MAP_HALF) * px, w * px, d * px);
  }
  MM.base = c;
  return c;
}

const MM_MARKS = () => {
  const out = [
    { x: MOSQUE.x, z: MOSQUE.z, c: '#f2d472', r: 9 },
    { x: HOME.x, z: HOME.z, c: '#7cb8ff', r: 8 },
    { x: STATION.x, z: STATION.z, c: '#e8806f', r: 7 },
  ];
  for (const s2 of SERVICES) out.push({ x: s2.x, z: s2.z, c: '#59bfae', r: 6 });
  return out;
};

function mmPos() {
  return mode === 'walk'
    ? { x: walkState.pos.x, z: walkState.pos.z, yaw: walkState.yaw }
    : { x: carState.pos.x, z: carState.pos.z, yaw: carState.yaw };
}

function mmTargetNow() {
  if (navPoint) return navPoint;
  if (job.active && job.target) return { x: job.target.x, z: job.target.z, label: 'التوصيلة' };
  if (navMosque) return { x: MOSQUE.x, z: MOSQUE.doorZ - 1, label: 'الجامع' };
  return null;
}

function mmNearestRoad(v) {
  let bi = 0;
  for (let i = 1; i < ROADS.length; i++) if (Math.abs(ROADS[i] - v) < Math.abs(ROADS[bi] - v)) bi = i;
  return bi;
}
/* مسار على شبكة الشوارع: من اللاعب لأقرب تقاطع، مشي على الشوارع، وبعدها للهدف */
function mmRoute(from, to) {
  const i0 = mmNearestRoad(from.x), j0 = mmNearestRoad(from.z);
  const i1 = mmNearestRoad(to.x), j1 = mmNearestRoad(to.z);
  const n = (i, j) => ({ x: ROADS[i], z: ROADS[j] });
  const pts = [{ x: from.x, z: from.z }, n(i0, j0)];
  if (Math.abs(from.x - ROADS[i0]) <= Math.abs(from.z - ROADS[j0])) {
    pts.push(n(i1, j0), n(i1, j1));
  } else {
    pts.push(n(i0, j1), n(i1, j1));
  }
  pts.push({ x: to.x, z: to.z });
  /* شيل النقط المكررة */
  const out = [];
  for (const q of pts) {
    const last = out[out.length - 1];
    if (!last || Math.hypot(q.x - last.x, q.z - last.z) > 0.6) out.push(q);
  }
  return out;
}

function mmDraw() {
  const cv = el.miniCanvas;
  if (!cv) return;
  const g = cv.getContext('2d');
  const W = cv.width, H = cv.height;
  const px = MM.px;
  const base = MM.base || mmBase();
  const S = base.width;
  const p = mmPos();
  const pbx = (p.x + MAP_HALF) * px, pbz = (p.z + MAP_HALF) * px;
  const src = Math.min(MM.win * px, S);
  let sx = pbx - src / 2, sy = pbz - src / 2;
  sx = Math.max(0, Math.min(S - src, sx));
  sy = Math.max(0, Math.min(S - src, sy));
  const k = W / src;
  const toScr = (x, z) => ({ x: ((x + MAP_HALF) * px - sx) * k, y: ((z + MAP_HALF) * px - sy) * k });

  g.fillStyle = '#16202b'; g.fillRect(0, 0, W, H);
  /* v17.7.2: في المحافظة الميني-ماب بيرسم المحافظة نفسها (مش خريطة المدينة) */
  if (RAIL.cur && RAIL.zones[RAIL.cur]) {
    const z = RAIL.zones[RAIL.cur];
    const sc = 0.42;
    const T = (x, zz) => ({ x: W / 2 + (x - p.x) * sc, y: H / 2 + (zz - p.z) * sc });
    const c0 = T(z.cx, z.cz);
    g.beginPath(); g.arc(c0.x, c0.y, 112 * sc, 0, Math.PI * 2);
    g.fillStyle = '#4a5a44'; g.fill();
    g.strokeStyle = '#8b8778'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(c0.x - 59 * sc, c0.y); g.lineTo(c0.x + 59 * sc, c0.y);
    g.moveTo(c0.x, c0.y - 59 * sc); g.lineTo(c0.x, c0.y + 59 * sc); g.stroke();
    if (z.air) {
      const a = T(z.air.x, z.air.z);
      g.fillStyle = '#c9a227'; g.fillRect(a.x - 6, a.y - 6, 12, 12);
      g.fillStyle = '#12212e'; g.font = 'bold 11px system-ui'; g.textAlign = 'center';
      g.fillText('✈', a.x, a.y + 4);
    }
    const h0 = T(z.home.x, z.home.z);
    g.fillStyle = '#e94f4f'; g.beginPath(); g.arc(h0.x, h0.y, 4, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(W / 2, H / 2, 4.5, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#0b1018'; g.lineWidth = 2; g.stroke();
    return;
  }
  g.drawImage(base, sx, sy, src, src, 0, 0, W, H);

  /* الأماكن المهمة */
  for (const m of MM_MARKS()) {
    const q = toScr(m.x, m.z);
    if (q.x < -12 || q.y < -12 || q.x > W + 12 || q.y > H + 12) continue;
    g.beginPath(); g.arc(q.x, q.y, m.r, 0, Math.PI * 2);
    g.fillStyle = m.c; g.fill();
    g.lineWidth = 2; g.strokeStyle = 'rgba(10,14,24,.75)'; g.stroke();
  }
  /* v16.9.11: أماكن المدينة الكبيرة بأسمائها */
  for (const k of PLACES) {
    const q = toScr(k.x, k.z);
    if (q.x < -30 || q.y < -30 || q.x > W + 30 || q.y > H + 30) continue;
    g.beginPath(); g.arc(q.x, q.y, 7.5, 0, Math.PI * 2);
    g.fillStyle = k.c; g.fill();
    g.lineWidth = 2.5; g.strokeStyle = '#16202b'; g.stroke();
    g.font = 'bold 11px system-ui, "Segoe UI", Arial';
    g.textAlign = 'center'; g.textBaseline = 'top'; g.direction = 'rtl';
    g.lineWidth = 3.5; g.strokeStyle = 'rgba(8,12,20,.9)';
    g.strokeText(k.short || k.name, q.x, q.y + 9);
    g.fillStyle = '#ffffff';
    g.fillText(k.short || k.name, q.x, q.y + 9);
  }

  /* المسار */
  const t = MM.target;
  if (t && MM.route && MM.route.length > 1) {
    g.beginPath();
    const s0 = toScr(MM.route[0].x, MM.route[0].z);
    g.moveTo(s0.x, s0.y);
    for (let i = 1; i < MM.route.length; i++) {
      const q = toScr(MM.route[i].x, MM.route[i].z);
      g.lineTo(q.x, q.y);
    }
    g.lineWidth = 5; g.strokeStyle = 'rgba(10,14,24,.55)'; g.setLineDash([]); g.stroke();
    g.lineWidth = 3; g.strokeStyle = '#f2d472'; g.setLineDash([7, 5]); g.stroke();
    g.setLineDash([]);
    /* علامة الهدف */
    const tg = toScr(t.x, t.z);
    const inside = tg.x > 2 && tg.y > 2 && tg.x < W - 2 && tg.y < H - 2;
    if (inside) {
      g.beginPath(); g.arc(tg.x, tg.y, 8, 0, Math.PI * 2);
      g.fillStyle = '#f2d472'; g.fill();
      g.lineWidth = 2.5; g.strokeStyle = '#3a2b06'; g.stroke();
    } else {
      /* سهم على حرف الخريطة ناحية الهدف */
      const cx = W / 2, cy = H / 2;
      const dx = tg.x - cx, dy = tg.y - cy;
      const m2 = Math.max(Math.abs(dx) / (W / 2 - 10), Math.abs(dy) / (H / 2 - 10));
      const ex = cx + dx / m2, ey = cy + dy / m2;
      const a2 = Math.atan2(dy, dx);
      g.save(); g.translate(ex, ey); g.rotate(a2);
      g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, 6); g.lineTo(-6, -6); g.closePath();
      g.fillStyle = '#f2d472'; g.fill();
      g.lineWidth = 1.5; g.strokeStyle = '#3a2b06'; g.stroke();
      g.restore();
    }
  }

  /* سهم اللاعب */
  const c2 = toScr(p.x, p.z);
  const ang = Math.atan2(Math.sin(p.yaw), -Math.cos(p.yaw));
  g.save(); g.translate(c2.x, c2.y); g.rotate(ang);
  g.beginPath(); g.moveTo(11, 0); g.lineTo(-7, 7.5); g.lineTo(-3.5, 0); g.lineTo(-7, -7.5); g.closePath();
  g.fillStyle = '#ffffff'; g.fill();
  g.lineWidth = 2; g.strokeStyle = '#16202b'; g.stroke();
  g.restore();
  g.beginPath(); g.arc(c2.x, c2.y, 2.2, 0, Math.PI * 2); g.fillStyle = '#16202b'; g.fill();
}

function mmNav() {
  const p = mmPos();
  const t = mmTargetNow();
  MM.target = t;
  if (!t) {
    MM.route = null; MM.key = '';
    el.miniTurn.classList.add('hidden');
    el.miniDist.textContent = '';
    return;
  }
  const key = Math.round(t.x) + ':' + Math.round(t.z) + ':' + Math.round(p.x / 6) + ':' + Math.round(p.z / 6);
  if (key !== MM.key) { MM.key = key; MM.route = mmRoute(p, t); }
  const d = Math.hypot(t.x - p.x, t.z - p.z);
  MM.dist = d;
  el.miniDist.textContent = ar(Math.round(d)) + 'م';
  /* أول نقطة في المسار لسه بعيدة = الاتجاه اللي أمشي فيه */
  let wp = t;
  if (MM.route) {
    for (const q of MM.route) {
      if (Math.hypot(q.x - p.x, q.z - p.z) > 8) { wp = q; break; }
    }
  }
  const bearing = Math.atan2(wp.x - p.x, wp.z - p.z);
  let dd = bearing - p.yaw;
  while (dd > Math.PI) dd -= Math.PI * 2;
  while (dd < -Math.PI) dd += Math.PI * 2;
  let txt;
  if (d < 7) txt = 'وصلت';
  else if (Math.abs(dd) > 2.7) txt = 'لف ورا';
  else if (Math.abs(dd) < 0.34) txt = 'على طول';
  else if (dd > 0) txt = 'روح شمال';
  else txt = 'روح يمين';
  MM.turn = txt;
  el.miniTurn.textContent = txt;
  el.miniTurn.classList.remove('hidden');
}


/* ---------- سلامة الطريق (قيم) ---------- */
let lastCrossAt = -1e9, lastPaveAt = -1e9;
const ZEBRAS = (window.__ZEBRAS = window.__ZEBRAS || []);
function zebraAt(p) {
  for (const zb of ZEBRAS) {
    if (zb.axis === 'z') {
      if (Math.abs(p.x - zb.x) <= zb.half && Math.abs(p.z - zb.z) <= zb.band) return zb;
    } else if (Math.abs(p.z - zb.z) <= zb.half && Math.abs(p.x - zb.x) <= zb.band) return zb;
  }
  return null;
}
/* الطفل واقف على الأسفلت نفسه (مش على الرصيف) */
function onRoadway(p) {
  return ROADS.some((v) => Math.abs(p.x - v) < 5) || ROADS.some((v) => Math.abs(p.z - v) < 5);
}
function offRoad(p) {
  return !ROADS.some((v) => Math.abs(p.x - v) < 7.5 || Math.abs(p.z - v) < 7.5);
}
let zebraState = null;        /* {band, side} — عشان نعرف إنه عدّى من ناحية لناحية */
let lastJayAt = -1e9;
function roadSafety() {
  const now = performance.now();
  if (mode === 'walk') {
    const p = walkState.pos;
    const zb = zebraAt(p);
    const axisVal = (q, b) => (b.axis === 'z' ? q.z : q.x);
    if (zb) {
      const side = Math.sign(axisVal(p, zb) - zb.roadAt);
      if (!zebraState || zebraState.band !== zb) zebraState = { band: zb, side, t: now };
      else if (side) zebraState.side = side;
      return;
    }
    if (zebraState) {
      const b = zebraState.band;
      const s2 = Math.sign(axisVal(p, b) - b.roadAt);
      if (s2 && zebraState.side && s2 !== zebraState.side && now - zebraState.t < 9000) {
        zebraState = null;
        if (now - lastCrossAt > 14000) {
          lastCrossAt = now;
          score(3, 'سلامتك', 'عدّيت من الخطوط البيضا — برافو');
          try { beep(660, 0.09, 'sine', 0.06); } catch (e) {}
        }
        return;
      }
      if (now - zebraState.t < 9000) return;   /* لسه بيعدّي — منغير تنبيه */
      zebraState = null;
    }
    /* عبور من نص الشارع بره الخطوط: تنبيه هادي، من غير أي خصم */
    if (onRoadway(p) && now - lastJayAt > 45000) {
      lastJayAt = now;
      toast('الأحسن تعدّي من الخطوط البيضا', 2200);
    }
  } else if (mode === 'drive') {
    if ((typeof TAXI === 'undefined' || TAXI.phase !== 'ride') && !(VEH[activeVehicle].fly && carState.alt > 2) && offRoad(carState.pos) && Math.abs(carState.speed) > 2.2 && now - lastPaveAt > 10000) {
      lastPaveAt = now;
      score(-5, 'سلامة الطريق', 'سواقة على الرصيف — ارجع للشارع');
    }
  }
}

/* ---------- احترام الكبير: العم واقف عند الجامع ---------- */
const elder = new THREE.Mesh(personGeo('man'), pedMat);
elder.position.set(MOSQUE.x - 5.5, 0, MOSQUE.doorZ - 2);
elder.rotation.y = -0.6;
elder.scale.setScalar(0.97);
world.add(elder);
let lastElderAt = -1e9;
function greetElder() {
  const now = performance.now();
  if (now - lastElderAt < 30000) { toast('سلّمت عليه خلاص', 1600); return; }
  lastElderAt = now;
  score(5, 'احترام الكبير', 'سلّمت على العم — احترام الكبير خمسة');
  try { beep(520, 0.1, 'sine', 0.07); } catch (e) {}
}

/* ---------- v17.1 / v17.34: أصوات المدينة (توليد بـ Web Audio — مفيش ملفات ولا حقوق) ---------- */
let sndAmb = null;
let ambLast = 0;
let ambHornCount = 0, ambKidCount = 0;
function dhikrAudioOn() {
  try {
    if (typeof narrator !== 'undefined' && narrator && narrator.src && !narrator.paused && !narrator.ended) return true;
    if (typeof adhanAudio !== 'undefined' && adhanAudio && adhanAudio.src && !adhanAudio.paused && !adhanAudio.ended) return true;
    if (typeof adAudio !== 'undefined' && adAudio && adAudio.src && !adAudio.paused && !adAudio.ended) return true;
    if (typeof qAudio !== 'undefined' && qAudio && qAudio.src && !qAudio.paused && !qAudio.ended) return true;
  } catch (e) {}
  return false;
}
function ambInit() {
  if (sndAmb || !actx || muted) return;
  const buf = actx.createBuffer(1, Math.floor(actx.sampleRate * 2), actx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const master = actx.createGain();
  master.gain.value = 1;
  master.connect(actx.destination);
  const layer = (type, freq, q) => {
    const src = actx.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = actx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = actx.createGain(); g.gain.value = 0.0001;
    src.connect(f); f.connect(g); g.connect(master);
    try { src.start(); } catch (e) {}
    return g;
  };
  sndAmb = {
    master,
    wave: layer('lowpass', 480, 0.7),
    chatter: layer('bandpass', 950, 0.8),
    cafe: layer('bandpass', 1600, 1.1),
    hum: layer('bandpass', 330, 0.55),
    traffic: layer('lowpass', 150, 0.6),
    birdT: 0, hornT: 0, kidT: 0,
  };
}
function ambOut(pan) {
  if (!sndAmb) return actx ? actx.destination : null;
  if (pan && actx && actx.createStereoPanner) {
    try {
      const pn = actx.createStereoPanner();
      pn.pan.value = Math.max(-1, Math.min(1, pan));
      pn.connect(sndAmb.master);
      return pn;
    } catch (e) {}
  }
  return sndAmb.master;
}
function ambChirp(vol) {
  if (!actx || muted) return;
  const out = ambOut(0.3);
  const base = 1700 + Math.random() * 900;
  for (let k = 0; k < 3; k++) {
    const t = actx.currentTime + k * 0.075;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(base + k * 140, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + 0.08);
  }
}
function ambHorn(vol, pan) {
  if (!actx || muted) return;
  ambHornCount++;
  const out = ambOut(pan);
  const t0 = actx.currentTime;
  const f1 = 280 + Math.random() * 70, f2 = 400 + Math.random() * 90;
  [[0, f1], [0.17, f2]].forEach(([off, fq], i) => {
    const t = t0 + off;
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'square'; o.frequency.value = fq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (i ? 0.19 : 0.13));
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + 0.24);
  });
}
function ambKids(vol, pan) {
  if (!actx || muted) return;
  ambKidCount++;
  const out = ambOut(pan);
  const t0 = actx.currentTime;
  const n = 2 + Math.floor(Math.random() * 3);
  for (let k = 0; k < n; k++) {
    const t = t0 + k * (0.13 + Math.random() * 0.1);
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(620 + Math.random() * 420, t);
    o.frequency.linearRampToValueAtTime(520 + Math.random() * 300, t + 0.09);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(g); g.connect(out);
    o.start(t); o.stop(t + 0.13);
  }
}
/* ===== v17.42: موسيقى خلفية هادية (تحت الأذكار والبيئة بكتير) ===== */
const MUSIC_VOL = 0.085;
const musicAudio = new Audio('audio/music/city-calm.mp3?v=17.73');
musicAudio.loop = true;
musicAudio.preload = 'auto';
musicAudio.volume = 0;
let musicWanted = (save.music !== 0);
let musicPlaying = false;
function musicLabel() {
  const b = document.getElementById('musicBtn');
  if (b) b.textContent = 'الموسيقى: ' + (musicWanted ? 'شغالة' : 'مقفولة');
}
function musicPlay() {
  if (!musicWanted || muted) return;
  if (musicPlaying) return;
  try { const p = musicAudio.play(); if (p && p.catch) p.catch(() => {}); musicPlaying = true; } catch (e) {}
}
function musicPause() { try { musicAudio.pause(); } catch (e) {} musicPlaying = false; }
function musicToggle() {
  musicWanted = !musicWanted;
  save.music = musicWanted ? 1 : 0;
  persist();
  if (musicWanted) musicPlay(); else { musicAudio.volume = 0; musicPause(); }
  musicLabel();
  toast(musicWanted ? 'الموسيقى شغالة' : 'الموسيقى مقفولة', 1800);
  return musicWanted;
}
function musicTick(dt) {
  const want = musicWanted && !muted && !document.hidden && (mode === 'walk' || mode === 'drive' || mode === 'room');
  if (want && !musicPlaying) musicPlay();
  if (!want && musicPlaying) musicPause();
  const target = (want ? MUSIC_VOL : 0) * (dhikrAudioOn() ? 0.18 : 1);
  const k = Math.min(1, (dt || 0.016) * 3.2);
  musicAudio.volume = Math.max(0, Math.min(1, musicAudio.volume + (target - musicAudio.volume) * k));
}
function updateCityAmbience(dt) {
  const now = performance.now();
  if (now - ambLast < 250) return;
  const step = (now - ambLast) / 1000;
  ambLast = now;
  if (muted) {
    if (sndAmb) {
      sndAmb.wave.gain.value = 0.0001; sndAmb.chatter.gain.value = 0.0001;
      sndAmb.cafe.gain.value = 0.0001; sndAmb.hum.gain.value = 0.0001;
      sndAmb.traffic.gain.value = 0.0001; sndAmb.master.gain.value = 1;
    }
    return;
  }
  if (!sndAmb) ambInit();
  if (!sndAmb || !actx) return;
  const p = (mode === 'walk' || mode === 'drive') ? (mode === 'walk' ? walkState.pos : carState.pos) : null;
  if (!p) return;
  const T = actx.currentTime;
  const ramp = (g, v, tc) => g.gain.setTargetAtTime(Math.max(0.0001, v), T, tc || 0.5);
  /* الركوب على الذكر: كل أصوات المدينة توطى (ducking) والذكر يفضل أعلى */
  const duck = dhikrAudioOn() ? 0.1 : 1;
  ramp(sndAmb.master, duck, duck < 1 ? 0.12 : 0.45);
  /* موج البحر */
  const dSea = Math.max(0, 152 - p.x);
  ramp(sndAmb.wave, clamp(1 - dSea / 60, 0, 1) * 0.045);
  /* كلام ناس */
  const near = pedsNear(14);
  const nearV = near.length ? clamp(0.035 - near[0].d * 0.0018, 0, 0.035) : 0;
  ramp(sndAmb.chatter, nearV);
  /* همهمة الزحمة: طبقة واطية بتتنفس ببطء */
  const humBase = 0.012 + (near.length ? clamp(0.02 - near[0].d * 0.001, 0, 0.02) : 0);
  const humMod = 0.62 + 0.38 * Math.sin(T * 0.55) * Math.sin(T * 0.21 + 1.3);
  ramp(sndAmb.hum, humBase * (0.5 + humMod), 0.6);
  /* المقهى والكشك وعربية الفاكهة */
  const dCafe = Math.min(
    Math.hypot(p.x - 15, p.z - 45),
    Math.hypot(p.x + 7.2, p.z + 30),
    Math.hypot(p.x - 7.1, p.z + 46)
  );
  ramp(sndAmb.cafe, clamp(1 - dCafe / 22, 0, 1) * 0.03);
  /* v17.50: صوت السوق — كلام باعة وزباين على أد ما تقرب من السوق */
  let mktV = 0;
  for (const zid in ZONE_SPOTS) {
    const zs = ZONE_SPOTS[zid];
    const dz2 = Math.hypot(p.x - zs.market.x, p.z - zs.market.z);
    if (dz2 < 34) mktV = Math.max(mktV, clamp(1 - dz2 / 34, 0, 1) * 0.055);
  }
  if (mktV > 0.002) {
    ramp(sndAmb.cafe, mktV, 0.4);
    ramp(sndAmb.chatter, Math.max(nearV, mktV * 0.7), 0.4);
  }
  /* رومبل عربيات: بيزيد على الشارع */
  const onStreet = ROADS.some((v) => Math.abs(p.x - v) < 9 || Math.abs(p.z - v) < 9);
  const mainRoad = Math.abs(p.x) < 9 || Math.abs(p.z) < 9;
  ramp(sndAmb.traffic, mainRoad ? 0.04 : onStreet ? 0.028 : 0.014, 0.7);
  /* عصافير بالنهار */
  if (nightNow < 0.45) {
    sndAmb.birdT -= step;
    if (sndAmb.birdT <= 0) { sndAmb.birdT = 7 + Math.random() * 11; ambChirp(0.012 + Math.random() * 0.008); }
  }
  /* كلاكسات: كل ٦–٢٠ ثانية، من ناحية أقرب عربية، وبعيد عن وش اللاعب */
  let nearCar = null, nearD = 1e9;
  for (const t of TRAFFIC) {
    const cx = t.axis === 'z' ? t.lane : t.p;
    const cz = t.axis === 'z' ? t.p : t.lane;
    const dd = Math.hypot(cx - p.x, cz - p.z);
    if (dd < nearD) { nearD = dd; nearCar = { cx, cz }; }
  }
  sndAmb.hornT -= step;
  if (sndAmb.hornT <= 0) {
    sndAmb.hornT = 6 + Math.random() * 14;
    if (onStreet) {
      const pan = nearCar ? clamp((nearCar.cx - p.x) / 26, -0.9, 0.9) : (Math.random() * 1.4 - 0.7);
      const vol = nearCar ? clamp(0.014 - nearD * 0.00025, 0.004, 0.014) : 0.008;
      ambHorn(vol, pan);
    }
  }
  /* أطفال بيلعبوا: قريب من الحديقة */
  const dPark = Math.hypot(p.x - 66, p.z + 5.5);
  sndAmb.kidT -= step;
  if (sndAmb.kidT <= 0) {
    sndAmb.kidT = 2.5 + Math.random() * 4;
    if (dPark < 30) ambKids(clamp(0.02 - dPark * 0.0004, 0.004, 0.02), clamp((66 - p.x) / 30, -0.9, 0.9));
  }
}
try { if (typeof window !== 'undefined') window.addEventListener('pointerdown', () => { try { initAudio(); ambInit(); } catch (e) {} }, { once: true }); } catch (e) {}

/* ---------- v17.1: حركة السلام ---------- */
const bubbleTexCache = {};
function bubbleTexture(t) {
  if (bubbleTexCache[t]) return bubbleTexCache[t];
  const c = document.createElement('canvas'); c.width = 512; c.height = 144;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(255,255,255,0.97)';
  const r = 44;
  g.beginPath();
  g.moveTo(r, 2); g.lineTo(512 - r, 2); g.quadraticCurveTo(510, 2, 510, r);
  g.lineTo(510, 144 - r); g.quadraticCurveTo(510, 142, 510 - r, 142);
  g.lineTo(r, 142); g.quadraticCurveTo(2, 142, 2, 144 - r);
  g.lineTo(2, r); g.quadraticCurveTo(2, 2, r, 2); g.closePath(); g.fill();
  g.fillStyle = '#16202c'; g.font = 'bold 72px system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(t, 256, 74);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  bubbleTexCache[t] = tex;
  return tex;
}
const bubbles = [];
function showBubble(obj, text, ms) {
  try {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bubbleTexture(text), transparent: true, depthTest: false }));
    sp.scale.set(1.55, 0.44, 1);
    sp.renderOrder = 999;
    sp.position.set(obj.position.x, 2.85, obj.position.z);
    world.add(sp);
    bubbles.push({ sp, obj, until: performance.now() + (ms || 1800) });
  } catch (e) {}
}
const _bv = new THREE.Vector3(), _br = new THREE.Vector3(), _bf = new THREE.Vector3(), _bd = new THREE.Vector3();
function clampBubbleScreen(sp) {
  try {
    for (let k = 0; k < 3; k++) {
      _bv.copy(sp.position).project(cam);
      if (!isFinite(_bv.x) || _bv.z > 1) return;
      _bf.setFromMatrixColumn(cam.matrixWorld, 2).normalize();
      _bd.subVectors(sp.position, cam.position);
      const depth = -_bd.dot(_bf);
      if (!(depth > 0.2)) return;
      const halfW = depth * Math.tan((cam.fov * Math.PI / 180) / 2) * cam.aspect;
      /* عرض الفقاعة نفسه لازم يبقى جوه الشاشة — بنحسب الحد من مقاس السبرايت */
      const lim = Math.max(0.25, Math.min(0.9, 1 - (sp.scale.x / 2) / halfW - 0.02));
      if (Math.abs(_bv.x) <= lim) return;
      const need = (Math.sign(_bv.x) * lim - _bv.x) * halfW;
      if (!isFinite(need)) return;
      _br.setFromMatrixColumn(cam.matrixWorld, 0).normalize();
      sp.position.addScaledVector(_br, need);
    }
  } catch (e) {}
}
function updateBubbles() {
  const now = performance.now();
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.sp.position.x = b.obj.position.x;
    b.sp.position.z = b.obj.position.z;
    b.sp.position.y = (b.obj === avatar ? 2.95 : 2.8);
    clampBubbleScreen(b.sp);
    if (now > b.until) { world.remove(b.sp); b.sp.material.dispose(); bubbles.splice(i, 1); }
  }
}
function speakAr(t) {
  return false;   /* ممنوع أي صوت آلي للأذكار أو السلام — الفقاعة المكتوبة بتكفي */
  if (muted) return false;
  try {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = 'ar-SA'; u.rate = 0.9; u.pitch = 1.15; u.volume = 0.9;
    const vs = speechSynthesis.getVoices() || [];
    const v = vs.find((x) => /^ar/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    return true;
  } catch (e) { return false; }
}
function salaamChime() { try { beep(700, 0.08, 'sine', 0.05); beep(880, 0.1, 'sine', 0.045, 0.09); } catch (e) {} }
let waveUntil = 0;
let lastSalaamAt = -1e9;
let lastSalaamGainAt = -1e9;
let nextGreetAt = performance.now() + 28000;
let salamState = null;
function pedsNear(r) {
  const p = walkState.pos, out = [];
  for (const q of peds) {
    const d = Math.hypot(q.mesh.position.x - p.x, q.mesh.position.z - p.z);
    if (d < r) out.push({ q, d });
  }
  return out.sort((a, b) => a.d - b.d);
}
function salaamSay() {
  const now = performance.now();
  if (now - lastSalaamAt < 1700) return;
  lastSalaamAt = now;
  waveUntil = now + 1300;
  showBubble(avatar, 'السلام عليكم', 1700);
  if (!speakAr('السلام عليكم')) salaamChime();
  const near = pedsNear(9).slice(0, 3);
  if (!near.length) return;
  near.forEach(({ q }, i) => {
    setTimeout(() => { showBubble(q.mesh, 'وعليكم السلام', 1900); }, 260 + i * 200);
  });
  if (now - lastSalaamGainAt > 9000) {
    lastSalaamGainAt = now;
    score(2, 'السلام', 'سلّمت على الناس — السلام يزيد البركة');
  }
}
function salaamReply() {
  if (!salamState) { salaamSay(); return; }
  const ped = salamState.ped;
  salamState = null;
  if (el.salaamBtn) el.salaamBtn.classList.remove('waiting');
  waveUntil = performance.now() + 1000;
  showBubble(avatar, 'وعليكم السلام', 1700);
  if (!speakAr('وعليكم السلام ورحمة الله')) salaamChime();
  if (ped) showBubble(ped.mesh, 'الله يسعدك', 1500);
  score(2, 'السلام', 'ردّيت السلام — ربنا يكرمك');
}
function salaamIncoming() {
  const near = pedsNear(12);
  if (!near.length) return;
  const ped = near[0].q;
  showBubble(ped.mesh, 'السلام عليكم', 2400);
  try { beep(600, 0.1, 'sine', 0.05); } catch (e) {}
  salamState = { until: performance.now() + 6000, ped };
  toast('حد سلّم عليك — ردّ السلام', 6000);
  if (el.salaamBtn) el.salaamBtn.classList.add('waiting');
}
function updateSalaam() {
  const now = performance.now();
  const playing = mode === 'walk' && !cardOpen && !onb.active;
  if (el.salaamBtn) el.salaamBtn.classList.toggle('hidden', !playing);
  updateBubbles();
  if (salamState) {
    const left = salamState.until - now;
    if (el.salamBar) el.salamBar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, left / 6000)) + ')';
    if (left <= 0) {
      salamState = null;
      if (el.salaamBtn) el.salaamBtn.classList.remove('waiting');
      toast('السلام بيرد — خليك جاهز المرة الجاية', 2400);
    }
    return;
  }
  if (playing && !parentState.open && now > nextGreetAt) {
    nextGreetAt = now + 24000 + Math.random() * 12000;
    salaamIncoming();
  }
}
if (el.salaamBtn) el.salaamBtn.addEventListener('click', (e) => { e.preventDefault(); salaamReply(); });

/* ---------- صندوق الصدقة ---------- */
const sadaqahGroup = new THREE.Group();
{
  const bodyM = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.15, 1.15), mat(0x2f8f6f));
  bodyM.position.y = 0.58; bodyM.castShadow = true; sadaqahGroup.add(bodyM);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.16, 1.25), mat(0xc9a227));
  lid.position.y = 1.2; sadaqahGroup.add(lid);
  const slot = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.14), mat(0x1b2a24));
  slot.position.set(0, 1.2, 0.58); sadaqahGroup.add(slot);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.5),
    new THREE.MeshBasicMaterial({ color: 0xf2d472 }));
  sign.position.set(0, 1.85, 0); sadaqahGroup.add(sign);
}
sadaqahGroup.position.set(MOSQUE.x + 4.6, 0, MOSQUE.doorZ - 3.4);
world.add(sadaqahGroup);
addCollider(MOSQUE.x + 4.6, MOSQUE.doorZ - 3.4, 1.4, 1.4);
let lastSadaqahDay = (save && typeof save.sadaqahDay === 'number') ? save.sadaqahDay : -1;
function sadaqahGive() {
  if (lastSadaqahDay === dayNum) { toast('تصدّقت النهاردة خلاص — ربنا يتقبل', 2000); return; }
  if (points < 5) { toast('محتاج ' + ar(5) + ' نقط عشان تتصدّق — اجمع نقط الأول', 2400); return; }
  lastSadaqahDay = dayNum;
  save.sadaqahDay = dayNum;
  giveValue(5, 8, 'تصدّقت النهاردة — الصدقة ' + ar(8) + ' نقاط');
  saveScore();
}

/* ---------- صلة الرحم: ست الكل (الجدة) ---------- */
const granny = new THREE.Mesh(personGeo('woman'), pedMat);
granny.position.set(HOME.x + 6.2, 0, HOME.z + 6.4);
granny.rotation.y = 2.4;
granny.scale.setScalar(0.95);
world.add(granny);
addCollider(HOME.x + 6.2, HOME.z + 6.4, 1.0, 1.0);
let lastRahmDay = (save && typeof save.rahmDay === 'number') ? save.rahmDay : -1;
function greetGranny() {
  if (lastRahmDay === dayNum) { toast('سلّمت على ست الكل النهاردة — تاني بكرة', 2000); return; }
  lastRahmDay = dayNum;
  save.rahmDay = dayNum;
  score(10, 'صلة الرحم', 'وصلت ست الكل وسلّمت عليها — صلة الرحم ' + ar(10) + ' نقاط');
  try { beep(560, 0.1, 'sine', 0.07); beep(840, 0.12, 'sine', 0.07, 0.1); } catch (e) {}
}




/* ---------- الأكل والطاقة ---------- */
let hunger = 80, energy = 80;
/* هدف الصيدلية: لما الطاقة تقل، الطفل يلاقي هدف واضح */
let pharmGoalOn = false;
function updateGoalHint() {
  try {
    if (energy < 30 && !pharmGoalOn) {
      pharmGoalOn = true;
      setGoal('طاقتك قليلة — روح الصيدلية', '✚');
    } else if (energy >= 60 && pharmGoalOn) {
      pharmGoalOn = false;
      setGoal(null);
    }
  } catch (e) {}
}
let hungerWarnAt = -1e9, energyWarnAt = -1e9;
function lifeBars() {
  if (!el.hungerBar) return;
  el.hungerBar.style.width = Math.max(3, Math.round(hunger)) + '%';
  el.energyBar.style.width = Math.max(3, Math.round(energy)) + '%';
  el.hungerBar.parentElement.parentElement.classList.toggle('low', hunger < 25);
  el.energyBar.parentElement.parentElement.classList.toggle('low', energy < 25);
}
function updateLife(dt) {
  try { updateGoalHint(); } catch (e) {}
  if (mode !== 'walk' && mode !== 'drive' && mode !== 'room') return;
  const gm = (dt * GAME_SEC_PER_REAL) / 60;
  hunger = Math.max(0, Math.min(100, hunger - gm * 0.20));
  if (mode !== 'prayer') energy = Math.max(0, Math.min(100, energy - gm * 0.16));
  const now = performance.now();
  if (hunger < 25 && now - hungerWarnAt > 60000) {
    hungerWarnAt = now;
    toast('جعان — كُل حاجة: الثلاجة في البيت أو المقهى أو الفرن', 2600);
  }
  if (energy < 22 && now - energyWarnAt > 60000) {
    energyWarnAt = now;
    toast('تعبان — روح نام على السرير في البيت', 2600);
  }
  lifeBars();
}
function eatFood(amount, label) {
  if (isFasting()) { toast('انت صايم — الفطار بعد المغرب', 2400); return; }
  hunger = Math.min(100, hunger + amount);
  energy = Math.min(100, energy + Math.round(amount * 0.25));
  lifeBars();
  toast(label + ' — الأكل ' + ar(amount) + ' طاقة زيادة', 2200);
}
/* ---------- المدرسة والحصص والدرجات ---------- */
const SCHOOL = { x: 75, z: 41, doorZ: 47.6 };
const SCHOOL_Q = [
  { q: 'كام صلاة في اليوم؟', a: ['٥ صلوات', '٣ صلوات', '٧ صلوات'], ok: 0 },
  { q: 'بنقول إيه قبل ما نبدأ الأكل؟', a: ['بسم الله', 'الحمد لله', 'سبحان الله'], ok: 0 },
  { q: 'كام ركعة في صلاة المغرب؟', a: ['٣ ركعات', 'ركعتين', '٤ ركعات'], ok: 0 },
  { q: 'لو لقيت فلوس في الشارع تعمل إيه؟', a: ['أدوّر على صاحبها', 'آخدها لنفسي', 'أرميها'], ok: 0 },
  { q: 'إيه أول حاجة بنقولها لما نركب العربية؟', a: ['دعاء الركوب', 'نشغّل أغاني', 'نفتح الشباك'], ok: 0 },
  { q: 'نرمي الزبالة فين؟', a: ['في السلة', 'في الشارع', 'على الرصيف'], ok: 0 },
  { q: 'لما الكبير يكلّمك تعمل إيه؟', a: ['أسمع كلامه وأرد بأدب', 'أزعق', 'أروح أجري'], ok: 0 },
  { q: 'كام ركعة في صلاة الفجر؟', a: ['ركعتين', '٣ ركعات', '٤ ركعات'], ok: 0 },
  { q: 'بنقول إيه لما نخلص الأكل؟', a: ['الحمد لله', 'بسم الله', 'الله أكبر'], ok: 0 },
  { q: 'قبل ما تنام تقول إيه؟', a: ['أذكار النوم', 'أغنية', 'ولا حاجة'], ok: 0 },
];
function schoolOpenTime() { return clockMin >= 450 && clockMin <= 780; }  /* ٧:٣٠ - ١:٠٠ */
function buildSchool() {
  const g = new THREE.Group();
  const add = (color, x, y, z, w, h, d, glow) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
      glow ? new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.55, roughness: 0.5 }) : mat(color));
    m.position.set(x, y, z);
    m.castShadow = !glow;
    g.add(m);
    return m;
  };
  add(0xf2e8d0, SCHOOL.x, 3.6, SCHOOL.z, 16, 7.2, 12);
  add(0x9a5a3b, SCHOOL.x, 7.35, SCHOOL.z, 16.6, 0.5, 12.6);
  add(0x5c4632, SCHOOL.x, 1.6, SCHOOL.z + 6.05, 4.2, 3.2, 0.3);
  add(0x4f8fd0, SCHOOL.x, 5.4, SCHOOL.z + 6.1, 11, 1.4, 0.16, true);
  add(0x4f8fd0, SCHOOL.x, 4.6, SCHOOL.z + 6.35, 12, 0.26, 1.6);
  for (let i = -1; i <= 1; i++) {
    add(0xbfe6ff, SCHOOL.x + i * 4.8, 3.4, SCHOOL.z + 6.02, 2.4, 1.8, 0.14, true);
  }
  add(0x8fbf6a, SCHOOL.x, 0.05, SCHOOL.z + 10, 14, 0.1, 7);
  world.add(g);
  addCollider(SCHOOL.x, SCHOOL.z, 16, 12);
  SCHOOL.door = { x: SCHOOL.x, z: SCHOOL.z + 6.1 };
}
buildSchool();

function schoolLesson() {
  if (!schoolOpenTime()) {
    toast('المدرسة بتبدأ ٧:٣٠ الصبح لحد ١ الضهر — ارجع في وقتها', 2600);
    return;
  }
  const pool = SCHOOL_Q.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = pool[i]; pool[i] = pool[j]; pool[j] = t;
  }
  const qs = pool.slice(0, 3);
  let i = 0, correct = 0;
  const ask = () => {
    if (i >= qs.length) { schoolFinish(correct); return; }
    const q = qs[i];
    const rows = q.a.map((txt, idx) => ({
      label: txt, cost: 0,
      fn: () => {
        if (idx === q.ok) { correct++; toast('صح! برافو', 1400); }
        else toast('الإجابة الصح: ' + q.a[q.ok], 2400);
        i++;
        setTimeout(ask, 450);
      },
    }));
    openPanel('سؤال ' + ar(i + 1) + ' من ' + ar(3) + ': ' + q.q, rows);
    if (el.shopPoints) el.shopPoints.textContent = '';
  };
  ask();
}
function schoolFinish(correct) {
  save.report = save.report || [];
  save.report.push({ day: dayNum, correct, total: 3 });
  if (save.report.length > 12) save.report.shift();
  save.homework = dayNum;
  persist();
  const mark = correct === 3 ? 'ممتاز' : correct === 2 ? 'جيد جداً' : correct === 1 ? 'مقبول' : 'محتاج تراجع';
  closePanel();
  if (correct > 0) score(correct * 5, 'العلم', 'خلصت الحصة: ' + ar(correct) + ' من ٣ (' + mark + ') — العلم ' + ar(correct * 5) + ' نقط');
  else toast('خلصت الحصة: ٠ من ٣ — ' + mark + '. متزعلش، ذاكر وشوفك بكرة', 3000);
  toast('خدت واجب — اعمله في أوضتك', 2600);
}
function doHomework() {
  if (save.homework !== dayNum) { toast('مفيش واجب دلوقتي', 1800); return; }
  save.homework = -1;
  persist();
  score(8, 'العلم', 'عملت الواجب — العلم ثمانية');
}
function reportText() {
  const r = (save.report || []).slice(-5);
  if (!r.length) return 'مفيش درجات لسه — روح المدرسة الصبح';
  return r.map((x) => 'يوم ' + ar(x.day + 1) + ': ' + ar(x.correct) + '/' + ar(x.total)).join(' · ');
}
/* ---------- بر الوالدين: ماما وبابا في البيت ---------- */
const motherMesh = new THREE.Mesh(personGeo('woman'), pedMat);
motherMesh.position.set(0.55, 0, 1.6);
motherMesh.rotation.y = -1.9;
roomGroup.add(motherMesh);
const fatherMesh = new THREE.Mesh(personGeo('man'), pedMat);
fatherMesh.position.set(-0.55, 0, 1.9);
fatherMesh.rotation.y = -2.3;
roomGroup.add(fatherMesh);

const PARENT_LINES = [
  { who: 'ماما', line: 'يا حبيبي، كفاية لعب وتعالى ذاكر شوية', lineF: 'يا حبيبتي، كفاية لعب وتعالى ذاكري شوية', chore: 'روح الأوضة وذاكر' },
  { who: 'ماما', line: 'يا ابني، لمّ هدومك اللي في الأوضة', lineF: 'يا بنتي، لمّي هدومك اللي في الأوضة', chore: 'روح الأوضة ولمّ هدومك' },
  { who: 'بابا', line: 'يا بطل، ساعدني في البيت شوية', lineF: 'يا بطلة، ساعديني في البيت شوية', chore: 'ساعد في البيت' },
  { who: 'بابا', line: 'يا ابني، كفاية تليفون وتعالى نتعشى مع بعض', lineF: 'يا بنتي، كفاية تليفون وتعالى نتعشى مع بعض', chore: 'روح المطب واتعشى معانا' },
  { who: 'ماما', line: 'هات لي الحاجة دي من المطب لو سمحت', lineF: 'هاتي لي الحاجة دي من المطب لو سمحتي', chore: 'روح المطب' },
];
const parentLine = (l) => (isGirl() && l.lineF ? l.lineF : l.line);
const parentState = { open: false, cur: null, pending: null, until: 0, cooldown: 0, nudgeT: null, rudeUntil: 0, lastAt: 0 };

function parentButtons(list) {
  el.parentBtns.innerHTML = '';
  list.forEach((b) => {
    const btn = document.createElement('button');
    btn.textContent = b.label;
    if (b.cls) btn.className = b.cls;
    btn.addEventListener('click', () => { initAudio(); b.fn(); });
    el.parentBtns.appendChild(btn);
  });
}
function parentShow(line, list, who) {
  if (!el.parentCard) return;
  el.parentWho.textContent = who || line.who;
  el.parentLine.textContent = line.show || line.line;
  parentButtons(list);
  el.parentCard.classList.remove('hidden');
  parentState.open = true;
}
function parentHide() {
  if (el.parentCard) el.parentCard.classList.add('hidden');
  parentState.open = false;
}
function parentAsk(force, who) {
  if (!force) {
    if (mode !== 'room' || parentState.open) return;
    if (performance.now() < parentState.cooldown) return;
  }
  const pool = who ? PARENT_LINES.filter((x) => x.who === who) : PARENT_LINES;
  const l = pool[Math.floor(Math.random() * pool.length)] || PARENT_LINES[0];
  l.show = parentLine(l);
  parentState.cur = l;
  parentState.lastAt = performance.now();
  parentShow(l, [
    { label: 'حاضر يا ' + l.who, cls: 'ok', fn: () => parentAnswer('ok') },
    { label: 'بعدين', fn: () => parentAnswer('later') },
    { label: 'مش قادر دلوقتي يا ماما', cls: 'bad', fn: () => parentAnswer('rude') },
  ]);
}
function parentAnswer(kind) {
  const l = parentState.cur || PARENT_LINES[0];
  if (l && !l.show) l.show = parentLine(l);
  parentHide();
  const waitWord = (l && l.who === 'بابا') ? 'مستني' : 'مستنية';
  const now = performance.now();
  if (kind === 'ok') {
    parentState.pending = l;
    parentState.until = now + 50000;
    toast('تمام — ' + l.who + ' ' + waitWord + ' منك: ' + l.chore, 2600);
    if (parentState.nudgeT) clearTimeout(parentState.nudgeT);
    parentState.nudgeT = setTimeout(() => {
      if (!parentState.pending) return;
      toast(l.who + ' ' + waitWord + ' منك — ' + l.chore, 2400);
      parentState.nudgeT = setTimeout(() => {
        if (!parentState.pending) return;
        parentState.pending = null;
        score(-2, 'بر الوالدين', 'قلت حاضر ونسيت — خصم اثنين من بر الوالدين · ' + l.who + ' زعلان' + (l.who === 'ماما' ? 'ة شوية' : ' شوية'));
      }, 25000);
    }, 45000);
  } else if (kind === 'later') {
    parentState.cooldown = now + 22000;
    toast('طيب، بس ' + l.who + ' ' + waitWord + ' منك', 2000);
  } else {
    const word = l.who === 'ماما' ? 'أمك' : 'باباك';
    const feel = l.who === 'ماما' ? 'يفرّحها' : 'يفرّحه';
    score(-10, 'بر الوالدين', 'زعقت ل' + word + ' — خصم عشرة من بر الوالدين · الكلام الحلو مع ' + l.who + ' هو اللي ' + feel);
    parentState.rudeUntil = now + 40000;
    parentState.cooldown = now + 40000;
    /* باب الإصلاح: يعتذر ويعمل اللي اتطلب */
    setTimeout(() => {
      if (performance.now() > parentState.rudeUntil) return;
      parentShow({ who: l.who, line: l.who + (l.who === 'ماما' ? ' زعلانة من كلامك... تحب تصلّحها؟' : ' زعلان من كلامك... تحب تصلّحها؟') },
        [{ label: 'آسف يا ' + l.who, cls: 'ok', fn: () => parentApologise(l) }], l.who);
    }, 900);
  }
}
function parentApologise(l) {
  parentHide();
  score(5, 'بر الوالدين', 'اعتذرت ل' + (l.who === 'ماما' ? 'أمك' : 'باباك') + ' — بر الوالدين خمسة');
  parentState.pending = l;
  parentState.until = performance.now() + 50000;
  parentState.cooldown = performance.now() + 60000;
  toast('برافو — ' + l.who + ' فرحت باعتذارك. يلا نعمل اللي طلبته: ' + l.chore, 2800);
}
/* لو عمل أي حاجة في البيت وهو واخد على نفسه وعد */
function parentChoreDone() {
  if (!parentState.pending) return;
  if (performance.now() > parentState.until) return;
  const l = parentState.pending;
  parentState.pending = null;
  if (parentState.nudgeT) { clearTimeout(parentState.nudgeT); parentState.nudgeT = null; }
  parentState.cooldown = performance.now() + 70000;
  score(5, 'بر الوالدين', 'سمعت الكلام وعملته — بر الوالدين خمسة');
}

function mmTick(dt) {
  const on = (mode === 'walk' || mode === 'drive') && !cardOpen;
  el.miniWrap.classList.toggle('hidden', !on);
  if (el.lifeCard) el.lifeCard.classList.toggle('hidden', !(mode === 'walk' || mode === 'drive'));
  if (!on) return;
  MM.timer += dt;
  if (MM.timer < 0.07) return;
  MM.timer = 0;
  try { mmDraw(); mmNav(); } catch (e) { console.warn('miniMap', e && e.message); }
}

function mmSetCollapsed(v) {
  MM.collapsed = v;
  el.miniWrap.classList.toggle('collapsed', v);
  el.miniToggle.textContent = v ? '🗺' : '▾';
  el.miniToggle.setAttribute('aria-label', v ? 'اظهار الخريطة' : 'اخفاء الخريطة');
  try { LSS('salamsity.mini', v ? '0' : '1'); } catch (e) {}
}
/* v17.72: على الموبايل الضيق الخريطة بتفتح مقفولة — كانت بتاخد ربع الشاشة */
try {
  const saved = LSG('salamsity.mini');
  if (saved === '0') mmSetCollapsed(true);
  else if (saved !== '1' && Math.min(window.innerWidth || 999, window.screen ? (window.screen.width || 999) : 999) < 430) mmSetCollapsed(true);
} catch (e) {}
if (el.miniToggle) el.miniToggle.addEventListener('click', () => { mmSetCollapsed(!MM.collapsed); });

/* ===== v17.19 — حياة الشارع: ناس ماشية على الرصيف وعربيات واقفة ===== */
const streetPeople = [];
const streetCars = [];
(function streetLife() {
  try {
    const clothes = [0x2f6fb0, 0xf2f2f2, 0x8a8f98, 0x3f8f6f, 0x9c4a4a, 0x6a4a9c, 0xc9a227, 0x2f8f8f];
    const skin = new THREE.MeshLambertMaterial({ color: 0xd9a97a });
    const dark = new THREE.MeshLambertMaterial({ color: 0x1f1f24 });
    const white = new THREE.MeshLambertMaterial({ color: 0xf4f1e6 });
    function person(col, capWhite) {
      const g = new THREE.Group();
      const shirt = new THREE.MeshLambertMaterial({ color: col });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.26), shirt);
      body.position.y = 0.98; body.castShadow = true; g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 7), skin);
      head.position.y = 1.4; head.castShadow = true; g.add(head);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 8, 6), capWhite ? white : dark);
      cap.position.y = 1.455; cap.scale.set(1, 0.62, 1); g.add(cap);
      const legs = [];
      [-0.11, 0.11].forEach((dx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.7, 0.15), new THREE.MeshLambertMaterial({ color: 0x2b3a55 }));
        leg.position.set(dx, 0.36, 0);
        leg.geometry.translate(0, -0.35, 0);
        leg.position.y = 0.71;
        g.add(leg);
        legs.push(leg);
      });
      const arms = [];
      [-0.25, 0.25].forEach((dx) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.1), shirt);
        arm.geometry.translate(0, -0.22, 0);
        arm.position.set(dx, 1.2, 0);
        g.add(arm);
        arms.push(arm);
      });
      g.userData.legs = legs; g.userData.arms = arms;
      return g;
    }
    /* عربيات واقفة على جنب الشارع */
    const parkedAt = [[-22, 8.6, 0], [22, -8.6, Math.PI], [8.6, 24, Math.PI / 2], [-8.6, -24, -Math.PI / 2], [40, 8.6, 0], [-40, -8.6, Math.PI]];
    const carColors = [0xd8d8dc, 0x2f6fb0, 0xc9a227, 0x8a2f2f, 0x3f8f6f, 0x5a5f6a];
    parkedAt.forEach(([x, z, rot], i) => {
      const g = new THREE.Group();
      const bodyM = new THREE.MeshLambertMaterial({ color: carColors[i % carColors.length] });
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.55, 4.1), bodyM); b1.position.y = 0.62; b1.castShadow = true; g.add(b1);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 2.1), bodyM); b2.position.set(0, 1.06, -0.2); g.add(b2);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.34, 2.0), new THREE.MeshLambertMaterial({ color: 0x9fd8ff }));
      glass.position.set(0, 1.12, -0.2); g.add(glass);
      const wheelM = new THREE.MeshLambertMaterial({ color: 0x1b1b1f });
      [[-0.95, 1.35], [0.95, 1.35], [-0.95, -1.35], [0.95, -1.35]].forEach(([dx, dz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10), wheelM);
        w.rotation.z = Math.PI / 2; w.position.set(dx, 0.34, dz); g.add(w);
      });
      g.position.set(x, 0, z); g.rotation.y = rot;
      world.add(g);
      addCollider(x, z, 2.1, 4.3);
      streetCars.push(g);
    });
  } catch (e) { console.warn('streetLife', e && e.message); }
})();
/* ===== v17.27 — حياة الشارع: ناس بتدخل المحلات، حركة سوق، أطفال بيلعبوا، عصافير وقطط ===== */
const streetNpcs = [];
(function streetCrowd() {
  try {
    const clothes = [0x2f6fb0, 0xf2f2f2, 0x8a8f98, 0x3f8f6f, 0x9c4a4a, 0x6a4a9c, 0xc9a227, 0x2f8f8f, 0xd07ac0];
    const skin = new THREE.MeshLambertMaterial({ color: 0xd9a97a });
    const dark = new THREE.MeshLambertMaterial({ color: 0x1f1f24 });
    const white = new THREE.MeshLambertMaterial({ color: 0xf4f1e6 });
    function kidPerson(col, variant) {
      const g = new THREE.Group();
      const hairCols = [0x2a1d16, 0x1f1f24, 0x4a2f1d, 0x6b4a2a];
      const shirt = new THREE.MeshLambertMaterial({ color: col });
      const shortsM = new THREE.MeshLambertMaterial({ color: variant % 2 ? 0x2b3a55 : 0x6b3f2a });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.30, 0.22), shirt);
      body.position.y = 0.72; body.castShadow = true; g.add(body);
      const shorts = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.18, 0.21), shortsM);
      shorts.position.y = 0.50; g.add(shorts);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.20, 10, 9), skin);
      head.position.y = 1.06; head.castShadow = true; g.add(head);
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.205, 10, 8), new THREE.MeshLambertMaterial({ color: hairCols[variant % hairCols.length] }));
      hair.position.y = 1.09; hair.scale.set(1, 0.78, 1); g.add(hair);
      const eyeM = new THREE.MeshLambertMaterial({ color: 0x24242a });
      [-0.075, 0.075].forEach((dx) => {
        const e = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 5), eyeM);
        e.position.set(dx, 1.07, 0.178); g.add(e);
      });
      const arms = [];
      [-0.21, 0.21].forEach((dx) => {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.30, 0.09), skin);
        arm.geometry.translate(0, -0.15, 0);
        arm.position.set(dx, 0.84, 0); g.add(arm); arms.push(arm);
      });
      g.userData.arms = arms;
      const legs = [];
      [-0.09, 0.09].forEach((dx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.11), shortsM);
        leg.geometry.translate(0, -0.17, 0);
        leg.position.set(dx, 0.36, 0); g.add(leg); legs.push(leg);
      });
      g.userData.legs = legs;
      g.scale.setScalar(0.85);
      return g;
    }
    function person(col, capWhite, scale) {
      const g = new THREE.Group();
      const shirt = new THREE.MeshLambertMaterial({ color: col });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.26), shirt);
      body.position.y = 0.98; body.castShadow = true; g.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 7), skin);
      head.position.y = 1.4; g.add(head);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 8, 6), capWhite ? white : dark);
      cap.position.y = 1.455; cap.scale.set(1, 0.62, 1); g.add(cap);
      const legs = [];
      [-0.11, 0.11].forEach((dx) => {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.7, 0.15), new THREE.MeshLambertMaterial({ color: 0x2b3a55 }));
        leg.geometry.translate(0, -0.35, 0);
        leg.position.set(dx, 0.71, 0);
        g.add(leg); legs.push(leg);
      });
      g.userData.legs = legs;
      g.scale.setScalar(scale || 1);
      return g;
    }
    const add = (path, col, capW, scale, waitMs, speed) => {
      const g = person(col, capW, scale);
      g.position.set(path[0].x, 0, path[0].z);
      world.add(g);
      streetNpcs.push({ g, path, i: 0, wait: 0, waitMs: waitMs || 1200, speed: speed || 1.2 });
    };
    const addKid = (path, variant, col) => {
      const g = kidPerson(col, variant);
      g.position.set(path[0].x, 0, path[0].z);
      world.add(g);
      streetNpcs.push({ g, path, i: 0, wait: 0, waitMs: 300, speed: 1.6 });
    };
    /* ٤ ناس بتدخل المحلات وتخرج — مسار: الشارع ← باب المحل ← الشارع */
    const shops = [
      { x: 45, z: 15 }, { x: -45, z: 15 }, { x: 10.5, z: -7.6 }, { x: -15, z: -45 },
    ];
    shops.forEach((sh, k) => {
      const sx = sh.x + (sh.x > 0 ? -6.5 : 6.5);
      const path = [{ x: sx, z: sh.z }, { x: sh.x + (sh.x > 0 ? -2.2 : 2.2), z: sh.z }, { x: sx, z: sh.z + 3 }, { x: sx, z: sh.z - 3 }];
      add(path, clothes[k % clothes.length], k % 3 === 0, 1, 2200, 1.15);
    });
    /* حركة سوق: ٣ واقفين بيتفاوضوا قصاد السوبر ماركت */
    [[8.2, -10.5], [10.5, -10.8], [12.8, -10.4]].forEach(([x, z], k) => {
      add([{ x, z }], clothes[(k + 3) % clothes.length], false, 1, 999999, 0);
    });
    /* أطفال بيلعبوا في الحديقة */
    [[74, -10], [76.5, -9], [71.5, -9.5]].forEach(([x, z], k) => {
      const path = [{ x, z }, { x: x + 1.6, z: z + 1.2 }, { x, z: z + 2.4 }, { x: x - 1.6, z: z + 1.2 }];
      addKid(path, k, clothes[(k + 5) % clothes.length]);
    });
    /* عصافير: كرات صغيرة بتتنطط */
    const birdM = new THREE.MeshLambertMaterial({ color: 0x6d5a45 });
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group();
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 9, 8), birdM);
      b.scale.set(1.25, 0.9, 1); b.position.y = 0.14; g.add(b);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.095, 8, 7), birdM);
      hd.position.set(0.16, 0.26, 0); g.add(hd);
      const bk = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 6), new THREE.MeshLambertMaterial({ color: 0xe0a83a }));
      bk.position.set(0.27, 0.25, 0); bk.rotation.z = -Math.PI / 2; g.add(bk);
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.035, 0.09), birdM);
      tl.position.set(-0.21, 0.17, 0); tl.rotation.z = 0.28; g.add(tl);
      const legM = new THREE.MeshLambertMaterial({ color: 0xc98a3a });
      [-0.05, 0.05].forEach((dz) => {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.14, 4), legM);
        lg.position.set(0.02, 0.07, dz); g.add(lg);
      });
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.04, 0.14), birdM);
      w.position.y = 0.02; g.add(w);
      g.userData.wing = w;
      const bx = 71.5 + (i % 5) * 1.5, bz = -10.2 - Math.floor(i / 5) * 1.2;
      g.position.set(bx, 0.12, bz);
      world.add(g);
      streetNpcs.push({ g, path: [{ x: bx, z: bz }, { x: bx + 2, z: bz + 1 }, { x: bx + 0.5, z: bz + 2.5 }], i: 0, wait: 0, waitMs: 400, speed: 0.9, bird: true });
    }
    /* قطة */
    const catG = new THREE.Group();
    const catM = new THREE.MeshLambertMaterial({ color: 0x8a6a4a });
    const cb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.22, 0.5), catM); cb.position.y = 0.16; catG.add(cb);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 7), catM); ch.position.set(0, 0.3, 0.28); catG.add(ch);
    [-0.075, 0.075].forEach((dx) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.11, 5), catM);
      ear.position.set(dx, 0.415, 0.28); ear.rotation.z = dx > 0 ? -0.18 : 0.18; catG.add(ear);
    });
    const catTail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.42, 5), catM);
    catTail.position.set(0, 0.33, -0.33); catTail.rotation.x = -0.75; catG.add(catTail);
    const catEyeM = new THREE.MeshLambertMaterial({ color: 0x2f6b3a });
    [-0.055, 0.055].forEach((dx) => {
      const ce = new THREE.Mesh(new THREE.SphereGeometry(0.026, 6, 5), catEyeM);
      ce.position.set(dx, 0.33, 0.395); catG.add(ce);
    });
    const catNose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 5, 4), new THREE.MeshLambertMaterial({ color: 0xd98a8a }));
    catNose.position.set(0, 0.295, 0.405); catG.add(catNose);
    [-0.12, 0.12].forEach((dx) => {
      const leg2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.12, 0.06), catM);
      leg2.position.set(dx, 0.06, 0.16); catG.add(leg2);
      const leg3 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.12, 0.06), catM);
      leg3.position.set(dx, 0.06, -0.16); catG.add(leg3);
    });
    catG.position.set(-20, 0, 8);
    world.add(catG);
    streetNpcs.push({ g: catG, path: [{ x: -20, z: 8 }, { x: -16, z: 9.5 }, { x: -21, z: 11 }], i: 0, wait: 0, waitMs: 2600, speed: 0.7 });
  } catch (e) { console.warn('streetCrowd', e && e.message); }
})();
function crowdTick(dt) {
  for (const n of streetNpcs) {
    if (n.wait > 0) { n.wait -= dt * 1000; continue; }
    const tgt = n.path[n.i];
    const dx = tgt.x - n.g.position.x, dz = tgt.z - n.g.position.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.25) { n.i = (n.i + 1) % n.path.length; n.wait = n.waitMs; continue; }
    const v = n.speed * dt;
    n.g.position.x += (dx / d) * Math.min(v, d);
    n.g.position.z += (dz / d) * Math.min(v, d);
    n.g.rotation.y = Math.atan2(dx, dz);
    if (n.g.userData.legs) {
      const sw = Math.sin(performance.now() / 170 + n.speed) * 0.45;
      n.g.userData.legs[0].rotation.x = sw;
      n.g.userData.legs[1].rotation.x = -sw;
    }
    if (n.g.userData.wing) n.g.userData.wing.rotation.z = Math.sin(performance.now() / 90) * 0.6;
  }
}
function streetTick(dt) {
  for (const p of []) {
    const L = p.L;
    p.t += p.speed * dt * L.dir;
    if (p.t > L.to) p.t = L.from;
    if (p.t < L.from) p.t = L.to;
    const px = L.ax === 'x' ? p.t : L.x + L.line;
    const pz = L.ax === 'x' ? L.z + L.line : p.t;
    p.g.position.set(px, 0, pz);
    const ph = performance.now() / 190 + p.speed;
    const sw = Math.sin(ph) * 0.5;
    if (p.g.userData.legs) { p.g.userData.legs[0].rotation.x = sw; p.g.userData.legs[1].rotation.x = -sw; }
    if (p.g.userData.arms) { p.g.userData.arms[0].rotation.x = -sw * 0.7; p.g.userData.arms[1].rotation.x = sw * 0.7; }
  }
}
/* ===== v17.34 — حياة الشارع: مجموعات ناس واقفة، عربية فاكهة، كشك، صناديق وباعة ===== */
const lifeParts = [];
const talkers = [];
function lifeSign(text, x, y, z, ry, w, h) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const draw = () => {
    const q = c.getContext('2d');
    q.fillStyle = '#12403a'; q.fillRect(0, 0, 512, 128);
    q.strokeStyle = '#f2d472'; q.lineWidth = 9; q.strokeRect(6, 6, 500, 116);
    q.fillStyle = '#ffe9a8'; q.textAlign = 'center'; q.textBaseline = 'middle';
    q.font = 'bold 68px CairoLocal, Cairo, sans-serif';
    q.fillText(text, 256, 70);
    tex.needsUpdate = true;
  };
  draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  const pw = w || 1.5, ph = h || pw * 0.28;
  /* v17.45: اللافتة كانت بتتقري من ضهرها كلوح غامق (0x0d2f2a) = «المستطيل الأسود»
     — بقت وشّين بنفس النص، فمفيش لوح أسود في أي زاوية كاميرا */
  const m = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true }));
  m.position.set(x, y, z); m.rotation.y = ry;
  world.add(m);
  /* v17.72: ضهر اللافتة كان بلوك لون سادة من غير أي تفاصيل — كان بيبان
     مستطيل أخضر مسطّح طاير فوق الشارع. بقى بياخد نفس النص بمرايا عشان يتقرا
     من الناحيتين، وبإطار غامق حواليه. */
  const texBack = tex.clone();
  try {
    texBack.wrapS = THREE.RepeatWrapping;
    texBack.repeat.x = -1;
    texBack.offset.x = 1;
    texBack.needsUpdate = true;
  } catch (e) {}
  const bk = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph),
    new THREE.MeshBasicMaterial({ map: texBack, transparent: true }));
  bk.position.set(x, y, z); bk.rotation.y = ry + Math.PI;
  world.add(bk);
  const frame = new THREE.Mesh(new THREE.PlaneGeometry(pw + 0.22, ph + 0.22), mat(0x0b2a26));
  frame.position.set(x, y, z); frame.rotation.y = ry + Math.PI;
  frame.position.x += Math.sin(ry) * 0.02; frame.position.z += Math.cos(ry) * 0.02;
  world.add(frame);
  return m;
}
(function buildLife() {
  const groupSpots = [
    [7.0, -35], [-7.0, -55], [7.0, 25], [-7.0, 15], [7.0, 48], [-7.0, 38],
    [-20, 7.0], [22, -7.0], [50, 7.0], [-52, -7.0], [7.0, 72], [-7.0, -8],
    [34, 7.0], [-34, -7.0], [7.0, -75], [-7.0, 60],
  ];
  groupSpots.forEach(([x, z], gi) => {
    const n = 3 + (gi % 2);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + gi * 0.7;
      const rr = 0.6 + (k % 2) * 0.18;
      const kind = ['man', 'woman', 'man', 'child'][(gi + k) % 4];
      const m = new THREE.Mesh(pedGeos[kind], pedMat);
      m.position.set(x + Math.cos(a) * rr, 0, z + Math.sin(a) * rr);
      const base = Math.atan2(-Math.cos(a), -Math.sin(a));
      m.rotation.y = base;
      m.castShadow = true;
      world.add(m);
      talkers.push({ m, ph: Math.random() * 6.28, base });
    }
  });

  const CART = { x: 7.1, z: -46 };
  box(lifeParts, 0x8a5a3b, CART.x, 0.62, CART.z, 1.9, 0.14, 1.05);
  box(lifeParts, 0x9c6b45, CART.x, 0.34, CART.z, 1.75, 0.5, 0.92);
  [-0.72, 0.72].forEach((dz) => {
    box(lifeParts, 0x1f2024, CART.x + 0.86, 0.3, CART.z + dz, 0.12, 0.56, 0.56);
    box(lifeParts, 0x1f2024, CART.x - 0.86, 0.3, CART.z + dz, 0.12, 0.56, 0.56);
  });
  [[-0.55, 0xd9534f], [0, 0xe8c04a], [0.55, 0xd98a3a]].forEach(([dx, col]) => {
    box(lifeParts, 0x8a5a3b, CART.x + dx, 0.78, CART.z - 0.24, 0.48, 0.2, 0.5);
    sph(lifeParts, col, CART.x + dx - 0.1, 0.92, CART.z - 0.24, 0.12);
    sph(lifeParts, col, CART.x + dx + 0.09, 0.92, CART.z - 0.3, 0.11);
    sph(lifeParts, 0x4f9d4a, CART.x + dx, 0.92, CART.z - 0.1, 0.1);
  });
  [[-0.5, 0xf2f2f2], [0, 0xd94f4f], [0.5, 0xf2f2f2]].forEach(([dx, col]) => {
    box(lifeParts, col, CART.x + dx, 1.95, CART.z, 0.5, 0.06, 1.15);
  });
  [-0.9, 0.9].forEach((dz) => {
    cyl(lifeParts, 0x3b4148, CART.x + 0.82, 1.1, CART.z + dz, 0.035, 1.7);
    cyl(lifeParts, 0x3b4148, CART.x - 0.82, 1.1, CART.z + dz, 0.035, 1.7);
  });
  lifeSign('فاكهة', CART.x - 1.05, 1.35, CART.z, -Math.PI / 2, 1.3);

  const KS = { x: -7.2, z: -30 };
  box(lifeParts, 0xe8e2d2, KS.x, 1.1, KS.z, 1.9, 2.2, 1.7);
  box(lifeParts, 0x2f6f9f, KS.x + 0.99, 1.35, KS.z, 0.06, 1.0, 1.2);
  box(lifeParts, 0xf4f1e6, KS.x + 0.99, 1.95, KS.z, 0.06, 0.16, 1.2);
  box(lifeParts, 0xd94f4f, KS.x + 0.72, 2.35, KS.z, 1.3, 0.1, 2.1);
  box(lifeParts, 0xf2f2f2, KS.x + 0.72, 2.37, KS.z + 0.7, 1.3, 0.12, 0.36);
  box(lifeParts, 0xf2f2f2, KS.x + 0.72, 2.37, KS.z - 0.7, 1.3, 0.12, 0.36);
  cyl(lifeParts, 0x3b4148, KS.x + 0.95, 2.9, KS.z, 0.05, 0.9);
  lifeSign('كشك', KS.x + 1.03, 2.62, KS.z, Math.PI / 2, 1.5);
  [[0.2, 0.2], [0.25, 0.55]].forEach(([dx, dy], i2) => {
    box(lifeParts, 0xb98a5a, KS.x + 0.4 + dx, 0.28 + dy, KS.z + 1.15 + i2 * 0.5, 0.6, 0.5, 0.45);
  });

  const VU = { x: 7.1, z: 6 };
  cyl(lifeParts, 0x8a6a44, VU.x, 1.15, VU.z, 0.06, 2.3);
  cone(lifeParts, 0xd94f4f, VU.x, 2.45, VU.z, 1.55, 0.72);
  cone(lifeParts, 0xf2f2f2, VU.x, 2.6, VU.z, 1.05, 0.42);
  box(lifeParts, 0x9c6b45, VU.x, 0.74, VU.z, 1.5, 0.12, 0.9);
  [-0.45, 0.45].forEach((dz) => {
    box(lifeParts, 0x8a5a3b, VU.x, 0.4, VU.z + dz, 0.12, 0.7, 0.12);
  });
  box(lifeParts, 0xd9534f, VU.x - 0.35, 0.88, VU.z, 0.4, 0.16, 0.4);
  box(lifeParts, 0xe8c04a, VU.x + 0.35, 0.88, VU.z, 0.4, 0.16, 0.4);
  lifeSign('عصير', VU.x, 1.55, VU.z - 0.55, 0, 1.1);

  const boxes = [
    [9.4, -11.2, 0.7, 0.55, 0.5, 0xb98a5a], [10.1, -10.6, 0.55, 0.4, 0.45, 0xc9a06a],
    [9.4, -11.2, 0.62, 0.45, 0.42, 0xc9a06a], [-7.1, 20.5, 0.62, 0.5, 0.45, 0xb98a5a],
    [7.0, 34.2, 0.66, 0.55, 0.48, 0xa87a4a], [-7.1, 52.0, 0.6, 0.45, 0.4, 0xb98a5a],
    [30.5, -7.0, 0.62, 0.5, 0.45, 0xc9a06a], [-30.4, 7.1, 0.6, 0.42, 0.42, 0xa87a4a],
  ];
  boxes.forEach(([x, z, w, h, d, col], i3) => {
    const y = i3 === 2 ? 0.28 + 0.5 : h / 2;
    box(lifeParts, col, x, y, z, w, h, d);
    if (i3 === 2) box(lifeParts, 0xc9a06a, x, 0.27, z, 0.62, 0.5, 0.5);
  });
  [[-7.1, 44.0, 0xd9534f], [-7.1, 44.0, 0x2f6f9f], [-7.1, 44.55, 0xd9534f]].forEach(([x, z, col], i4) => {
    box(lifeParts, col, x, 0.2 + i4 * 0.34, z, 0.55, 0.3, 0.4);
  });
  cyl(lifeParts, 0x1f2024, 7.0, 0.32, 18.0, 0.36, 0.24);
  cyl(lifeParts, 0x1f2024, 7.0, 0.32, 18.9, 0.36, 0.24);
  cyl(lifeParts, 0x2f6f9f, -7.0, 0.3, -66.0, 0.26, 0.6);

  for (let i5 = 0; i5 < 7; i5++) {
    for (let j5 = 0; j5 < 5; j5++) {
      const col = (i5 + j5) % 2 ? 0xd8d2c0 : 0xc6bfab;
      box(lifeParts, col, 15 + (i5 - 3) * 1.6, 0.14, -2.5 + (j5 - 2) * 1.6, 1.52, 0.04, 1.52);
    }
  }
})();
const lifeMesh = new THREE.Mesh(mergeParts(lifeParts), solidMat);
lifeMesh.castShadow = true;
lifeMesh.receiveShadow = true;
world.add(lifeMesh);
function lifeTick(dt) {
  const now = performance.now() / 1000;
  for (const t of talkers) {
    const s = Math.sin(now * 0.9 + t.ph);
    t.m.rotation.y = t.base + s * 0.07;
    t.m.position.y = Math.max(0, Math.sin(now * 1.7 + t.ph) * 0.012);
  }
}
/* v17.59: حماية من NaN — أي قيمة مش منتهية في مكان اللاعب/العربية/الكاميرا
   بترجع لآخر مكان سليم بدل ما الشاشة تبقى لون واحد. */
const __lastGoodPos = new THREE.Vector3(-12.9, 0, -8.5);
function nanGuard() {
  const p = walkState.pos, c = carState.pos, cp = cam.position;
  if (Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z)) __lastGoodPos.copy(p);
  else p.copy(__lastGoodPos);
  if (!Number.isFinite(walkState.yaw)) walkState.yaw = 0;
  if (!Number.isFinite(c.x) || !Number.isFinite(c.z)) { c.set(HOME.x, 0, HOME.z + 9.5); carState.speed = 0; }
  if (!Number.isFinite(carState.yaw)) carState.yaw = 0;
  if (!Number.isFinite(carState.speed)) carState.speed = 0;
  if (!Number.isFinite(cp.x) || !Number.isFinite(cp.y) || !Number.isFinite(cp.z)) {
    cp.set(p.x, p.y + 3.2, p.z + 6);
    try { cam.lookAt(p.x, 1.25, p.z); } catch (e) {}
  }
  /* v17.59: عالم الكبار شاشته بتسكرول، والـHUD الثابت كان بيغطي عنوان التصنيف — بيتخبّى وهو مفتوح */
  try {
    const adEl = document.getElementById('adultsScreen');
    const adOpen = !!(adEl && !adEl.classList.contains('hidden'));
    const rh = document.getElementById('railHud');
    if (adOpen) {
      if (el.hud) el.hud.classList.add('hidden');
      if (rh) rh.classList.add('hidden');
    } else if (mode === 'walk' || mode === 'drive' || mode === 'room' || mode === 'quiz' || mode === 'cruise') {
      if (el.hud) el.hud.classList.remove('hidden');
    }
    /* v17.60: الشريط بيتحط تحت صف الـHUD بالظبط بدل ما يقعد فوقه */
    if (rh && !rh.classList.contains('hidden')) {
      const hb = (el.hud && !el.hud.classList.contains('hidden')) ? el.hud.getBoundingClientRect().bottom : 0;
      const want = Math.round(hb + 8);
      const cur = parseFloat(rh.style.top || '');
      if (!isFinite(cur) || Math.abs(cur - want) > 1) rh.style.top = want + 'px';
    }
  } catch (e) {}
  /* v17.59: شريط الصلاة مكان بيطلع فوق كارت الذكر — بيتأجل لحد ما الكارت يتقفل */
  try {
    const cardOpen = el.card && !el.card.classList.contains('hidden');
    if (el.toast) el.toast.classList.toggle('underCard', !!cardOpen);
    /* v17.60: التوست بينزل تحت على أي شاشة كاملة عشان ما يغطيش السؤال/النص */
    let screenOn = false;
    try {
      ['quiz', 'result', 'start', 'intro', 'gender', 'adultsScreen'].forEach((k) => {
        const e2 = document.getElementById(k);
        if (e2 && !e2.classList.contains('hidden')) screenOn = true;
      });
    } catch (e) {}
    if (el.toast) {
      const want = screenOn && !cardOpen;
      el.toast.classList.toggle('underScreen', want);
      /* v17.60: بنحط الموضع inline كمان — placeToastSafe بتحط top بـinline فبيغلب الكلاس */
      if (want) {
        try { placeToastSmart(); } catch (e) {}
      } else if (el.toast.style.bottom) {
        el.toast.style.bottom = '';
        el.toast.style.top = '';
      }
    }
    if (cardOpen && el.prayerBar && !el.prayerBar.classList.contains('hidden')) {
      el.prayerBar.dataset.deferred = '1';
      el.prayerBar.classList.add('hidden');
    } else if (!cardOpen && el.prayerBar && el.prayerBar.dataset.deferred === '1') {
      delete el.prayerBar.dataset.deferred;
      el.prayerBar.classList.remove('hidden');
    }
  } catch (e) {}
  /* v17.59: شريط الصلاة كان بيظهر فوق شاشة البداية — بيظهر جوه اللعب بس */
  try {
    if (el.start && !el.start.classList.contains('hidden') && el.prayerBar && !el.prayerBar.classList.contains('hidden')) {
      el.prayerBar.classList.add('hidden');
    }
  } catch (e) {}
}
function frame() {
  try { updateSalaam(); } catch (e) {}
  try { updateCityAmbience(0); } catch (e) {}
  requestAnimationFrame(frame);
  try { frameBody(); } catch (e) { console.warn('frame error', e && e.message); }
}
function syncControls() {
  const driving = mode === 'drive' && !accident.on;
  const walking = mode === 'walk';
  el.controls.classList.toggle('hidden', !driving);
  el.walkPad.classList.toggle('hidden', !walking);
  el.exitBtn.classList.toggle('hidden', !driving);
  /* v17.59: زرار «اركب» للمشي بس — في السواقة زرار الخروج هو exitBtn، فمفيش زرارين بنفس المعنى */
  el.mountBtn.classList.toggle('hidden', !walking);
  if (el.litterBtn) el.litterBtn.classList.toggle('hidden', !walking);
  el.hornBtn.classList.toggle('hidden', !driving);
  /* v17.48: زرار الصافرة بيبان بس في عربيات الطوارئ */
  if (el.sirenBtn) el.sirenBtn.classList.toggle('hidden', !(driving && (activeVehicle === 'amb' || activeVehicle === 'fire' || activeVehicle === 'police')));
  if (el.heliPad) el.heliPad.classList.toggle('hidden', !(driving && activeVehicle === 'heli'));
  document.body.classList.toggle('walking', walking);
  if (el.missionBtn) {
    el.missionBtn.classList.toggle('hidden', !(mode === 'drive' || mode === 'walk' || mode === 'room'));
  }
  const inRoom = mode === 'room';
  if (el.roomNav) {
    el.roomNav.classList.toggle('hidden', !inRoom);
    el.roomNav.classList.toggle('onRoof', inRoom && roomView === 'roof');
  }
  /* v17.72: أزرار البيت (ريموت التلفزيون / اخرج من البيت) كانت تفضل معلّقة
     فوق المدينة بعد السفر — بتختفي أول ما الـmode يخرج من room */
  if (el.homeActs) el.homeActs.classList.toggle('hidden', !inRoom || el.homeActs.children.length === 0);
  if (driving || walking) el.mountBtn.textContent = fem(driving ? 'انزل' : 'اركب');
  /* v17.60: نص زرار الأكشن بيتحدّث مع الجنس (كان بيفضل مذكّر لو الجنس اتغيّر بعد ما اتحط) */
  if (lastActionLabel && el.actionBtn && !el.actionBtn.classList.contains('hidden')) {
    const want = arDigits(fem(lastActionLabel));
    if (el.actionBtn.textContent !== want) el.actionBtn.textContent = want;
  }
}

function frameBody() {
  nanGuard();
  const dt = Math.min(clock.getDelta(), 0.05);

  syncControls();
  const chunkX = mode === 'walk' ? walkState.pos.x : (mode === 'room' ? HOME.x : carState.pos.x);
  const chunkZ = mode === 'walk' ? walkState.pos.z : (mode === 'room' ? HOME.z : carState.pos.z);
  updateChunks(chunkX, chunkZ);
  updatePeds(dt);
  updateTraffic(dt);
  try { crowdTick(dt); } catch (e) {}
  updateSmoke(dt);
  updatePrayerClock(dt);
  updateDayNight();
  updateMissionMarker(dt);
  /* v17.72: حلقة عربية الطوارئ — الفحص كل ٢٢٠ مللي بدل كل فريم (buildAutoMissions) */
  if (!frameBody._emgT || performance.now() - frameBody._emgT > 220) {
    frameBody._emgT = performance.now();
    try { frameBody._emgOn = !!(morningOn() && emgMission() && mode !== 'drive'); } catch (e) { frameBody._emgOn = false; }
  }
  emgMark(frameBody._emgOn);
  if (mode === 'drive') {
    if (nightNow && !nightFired) { nightFired = true; missionEvent('night'); }
    if (!nightNow) nightFired = false;
    const far = Math.abs(carState.pos.x) > 380;
    if (far && !exploreFired) { exploreFired = true; missionEvent('explore'); }
    if (!far && Math.abs(carState.pos.x) < 300) exploreFired = false;
  }
  if (Math.random() < 0.05) placeSun();
  updateDoor(dt);
  updateCleaners(dt);
  try { updateJob(); } catch (e) { console.warn('job', e && e.message); }
  try { updateMyShop(); } catch (e) { console.warn('myshop', e && e.message); }
  if (accident.on) updateAccident(dt);
  try { prayerPoseTick(dt); } catch (e) { console.warn('prayTick', e && e.message); }
  try { emgTick(dt); emgLightsTick(); } catch (e) { console.warn('emg', e && e.message); }
  if (mode === 'drive' && !accident.on) updateDrive(dt);
  else if (mode === 'walk') updateWalk(dt);
  else if (mode === 'boat') updateBoat(dt);
  else if (mode === 'cruise') { try { cruiseTick(dt); } catch (e) {} }
  else if (mode === 'room') updateRoom();
  try { taxiTick(dt); } catch (e) { console.warn('taxi', e && e.message); }
  try { zoneCivicTick(dt); } catch (e) {}
  try { hospGreetTick(); } catch (e) {}
  /* v17.59: الزرار مكان بيظهر في المدينة وهو طريق مسدود — بقى يظهر بس لما يبقى فيه مشاوير */
  try { const tb = taxiUi(); if (tb) tb.style.display = (mode === 'walk' && !accident.on && taxiHasDest()) ? 'block' : 'none'; } catch (e) {}
  try { portTick(); camelTick(dt); parkTick(dt); cruiseTick(dt); } catch (e) {}
  updateOnboard(dt);
  try { updateRace(dt); } catch (e) { console.warn('race', e && e.message); }
  try { updateSprint(dt); } catch (e) { console.warn('sprint', e && e.message); }
  try { updatePet(dt); } catch (e) { console.warn('pet', e && e.message); }
  try { dayTick(dt); } catch (e) {}
  fpsTick(dt);
  try { musicTick(dt); } catch (e) {}
  updateNavGuide(dt);
  updateHighwayCars(dt);
  updateWater(dt);
  updateTrafficLights(dt);
  try { lifeTick(dt); } catch (e) {}
  try { microTick(dt); } catch (e) {}
  try { zebraTick(dt); } catch (e) {}
  if (adhanActive && nearestMosqueDist() > ADHAN_RANGE + 25) stopAdhan();
  roadSafety();
  updateLife(dt);
  if (mode === 'room') {
    const inLiving = (roomView === 'living');
    if (motherMesh.visible !== inLiving) { motherMesh.visible = inLiving; fatherMesh.visible = inLiving; }
    if (!parentState.open && !parentState.pending && performance.now() > parentState.cooldown) parentAsk();
  }
  mmTick(dt);

  homeRing.rotation.z += dt * 0.8;
  mosqueRing.rotation.z += dt * 0.6;
  mosqueRing.scale.setScalar(1 + Math.sin(performance.now() / 500) * (prayerDue ? 0.12 : 0.04));
  mosqueBeam.material.opacity = prayerDue ? 0.26 + Math.sin(performance.now() / 320) * 0.1 : 0.1;
  mosqueBeam.visible = prayerDue || mode === 'drive';
  homeArrow.position.y = 8.6 + Math.sin(performance.now() / 600) * 0.25;
  homeArrow.rotation.y += dt * 1.2;

  if (mode === 'room' && roomView === 'roof') {
    const t2 = performance.now() / 1000;
    const a2 = Math.sin(t2 * 0.07) * 0.45;
    roofCam.position.set(HOME.x - 7.2 + Math.sin(a2) * 0.5, 9.4, HOME.z - 6.4 + Math.cos(a2) * 0.3);
    if (window.__roofHeli) roofCam.lookAt(window.__roofHeli.position.x, window.__roofHeli.position.y + 0.3, window.__roofHeli.position.z);
    else roofCam.lookAt(0, 6.4, 0);
    renderer.render(world, roofCam);
  } else if (mode === 'room') {
    renderer.render(room, roomCam);
  } else {
    if (window.__lmCam) {
      const v = window.__lmCam;
      cam.position.set(v.px, v.py, v.pz);
      cam.lookAt(v.tx, v.ty, v.tz);
    }
    renderer.render(world, cam);
  }

  /* شبكة أمان: أي حالة عالقة ترجع للعب خلال ثانيتين */
  if (window.__stuckSince === undefined) window.__stuckSince = 0;
  const pausedStuck = (mode === 'paused' || mode === 'prayer') && !window.__prayAnimOn &&
    el.prayerStop.classList.contains('hidden') && el.prayerDone.classList.contains('hidden');
  if (pausedStuck) {
    if (!window.__stuckSince) window.__stuckSince = performance.now();
    else if (performance.now() - window.__stuckSince > 2000) {
      window.__stuckSince = 0;
      mode = avatar.visible ? 'walk' : 'drive';
      if (mode === 'walk') { el.walkPad.classList.remove('hidden'); el.controls.classList.add('hidden'); }
      else { el.controls.classList.remove('hidden'); el.walkPad.classList.add('hidden'); el.exitBtn.classList.remove('hidden'); }
    }
  } else window.__stuckSince = 0;
  if (fadeGuard && performance.now() - fadeGuard > 2500) {
    el.fade.classList.remove('on');
    fadeGuard = 0;
  }
  if (window.__prayerDoneAt && performance.now() - window.__prayerDoneAt > 12000 && !el.prayerDone.classList.contains('hidden')) {
    window.__prayerDoneAt = 0;
    try { closePrayerDone(); } catch (e) {}
  }
  if (window.__shopOpenedAt && performance.now() - window.__shopOpenedAt > 90000 && el.shopPanel && !el.shopPanel.classList.contains('hidden')) {
    window.__shopOpenedAt = 0;
    try { closePanel(); } catch (e) {}
  }
  if (!window.__gameReady) {
    window.__gameReady = true;
    window.__bootMs = Math.round(performance.now() - window.__bootStart);
    const boot = document.getElementById('boot');
    if (boot) boot.classList.add('hidden');
  }
  fpsAcc += dt; fpsFrames++;
  if (fpsAcc >= 1) {
    lastFps = fpsFrames / fpsAcc;
    fpsAcc = 0; fpsFrames = 0;
    if (LOW_Q || (!qualityChecked && lastFps < 45)) {
      qualityChecked = true;
      renderer.shadowMap.enabled = false;
      world.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
    }
  }
}

/* ------------------------------------------------------------------ */
/* boot                                                                */
/* ------------------------------------------------------------------ */
(function wireQuality() {
  const qb = document.getElementById('qualityBtn');
  if (!qb) return;
  applyQuality();
  qb.addEventListener('click', () => {
    LOW_Q = !LOW_Q;
    try { LSS('salamcity.lowq', LOW_Q ? '1' : ''); } catch (e) {}
    if (!LOW_Q) { try { LSR('salamcity.lowq'); } catch (e) {} }
    applyQuality();
    toast(LOW_Q ? 'الجودة بقت منخفضة — أسرع على الأجهزة الضعيفة' : 'الجودة بقت عالية', 2000);
  });
})();

loadAdhkar().then(() => {
  updateHud();
  try {
    if (el.genderNow) el.genderNow.textContent = GENDER_AR[gender] || 'ولد';
    markGenderChoice();
    if (!gender) openGenderScreen();
    updateFastHud();
  } catch (e) { console.warn('gender boot', e && e.message); }
  frame();
  console.log('game ready');
});

/* اختيار الشخصية */
function markGenderChoice() {
  try {
    if (el.genderBoy) el.genderBoy.classList.toggle('on', gender === 'boy');
    if (el.genderGirl) el.genderGirl.classList.toggle('on', gender === 'girl');
    if (el.genderMan) el.genderMan.classList.toggle('on', gender === 'man');
    if (el.genderWoman) el.genderWoman.classList.toggle('on', gender === 'woman');
    /* زرار «يلا نكمّل» بيظهر بس لما يكون فيه شخصية محفوظة */
    if (el.genderContinue) el.genderContinue.classList.toggle('hidden', !gender);
  } catch (e) {}
}
function openGenderScreen() {
  markGenderChoice();
  try { showScreen('gender'); } catch (e) {}
}
function pickGender(g) {
  setGender(g, true);
  markGenderChoice();
  try { showScreen('start'); } catch (e) {}
  toast(isGirl() ? 'أهلاً يا بطلة' : 'أهلاً يا بطل', 2600);
}
if (el.genderBoy) el.genderBoy.addEventListener('click', () => { initAudio(); beep(620, 0.08, 'triangle', 0.08); pickGender('boy'); });
if (el.genderGirl) el.genderGirl.addEventListener('click', () => { initAudio(); beep(680, 0.08, 'triangle', 0.08); pickGender('girl'); });
if (el.genderMan) el.genderMan.addEventListener('click', () => { initAudio(); beep(560, 0.08, 'triangle', 0.08); pickGender('man'); });
if (el.genderWoman) el.genderWoman.addEventListener('click', () => { initAudio(); beep(740, 0.08, 'triangle', 0.08); pickGender('woman'); });
if (el.ramadanBtn) el.ramadanBtn.addEventListener('click', () => { initAudio(); setRamadan(!ramadan); });
if (el.genderSwitch) el.genderSwitch.addEventListener('click', () => { initAudio(); openGenderScreen(); });
if (el.genderContinue) el.genderContinue.addEventListener('click', () => { initAudio(); showScreen('start'); });


/* ------------------------------------------------------------------ */
/* مشغّل القرآن — تلاوة مسجّلة، من غير أي صوت آلي */
const QURAN = [
  { id: '001', name: 'الفاتحة', ayahs: 7 },
  { id: '093', name: 'الضحى', ayahs: 11 },
  { id: '094', name: 'الشرح', ayahs: 8 },
  { id: '095', name: 'التين', ayahs: 8 },
  { id: '096', name: 'العلق', ayahs: 19 },
  { id: '097', name: 'القدر', ayahs: 5 },
  { id: '098', name: 'البينة', ayahs: 8 },
  { id: '099', name: 'الزلزلة', ayahs: 8 },
  { id: '100', name: 'العاديات', ayahs: 11 },
  { id: '101', name: 'القارعة', ayahs: 11 },
  { id: '102', name: 'التكاثر', ayahs: 8 },
  { id: '103', name: 'العصر', ayahs: 3 },
  { id: '104', name: 'الهمزة', ayahs: 9 },
  { id: '105', name: 'الفيل', ayahs: 5 },
  { id: '106', name: 'قريش', ayahs: 4 },
  { id: '107', name: 'الماعون', ayahs: 7 },
  { id: '108', name: 'الكوثر', ayahs: 3 },
  { id: '109', name: 'الكافرون', ayahs: 6 },
  { id: '110', name: 'النصر', ayahs: 3 },
  { id: '111', name: 'المسد', ayahs: 5 },
  { id: '112', name: 'الإخلاص', ayahs: 4 },
  { id: '113', name: 'الفلق', ayahs: 5 },
  { id: '114', name: 'الناس', ayahs: 6 },
];
let qSurah = 0, qAyah = 1, qPlaying = false, qLoaded = false;
let qVol = 0.85;
try { const v = parseFloat(LSG('salamcity.qVol') || ''); if (isFinite(v)) qVol = Math.max(0, Math.min(1, v)); } catch (e) {}
const qAudio = new Audio();
qAudio.preload = 'auto';
qAudio.volume = qVol;
function qEl(id) { return document.getElementById(id); }
function qSrc() { const s = QURAN[qSurah]; return 'audio/quran/' + s.id + String(qAyah).padStart(3, '0') + '.mp3'; }
function qFmt(t) {
  if (!isFinite(t) || t < 0) return '٠:٠٠';
  const m = Math.floor(t / 60), s = Math.floor(t % 60);
  return ar(m) + ':' + (s < 10 ? '٠' : '') + ar(s);
}
function qPaint() {
  const s = QURAN[qSurah];
  const t = qEl('ppTitle');
  if (t) t.textContent = s.name + (s.ayahs > 1 ? ' · آية ' + ar(qAyah) + ' من ' + ar(s.ayahs) : '');
  const p = qEl('ppPlay'); if (p) p.textContent = qPlaying ? 'إيقاف ❚❚' : 'تشغيل ▶';
  const tt = qEl('ppTime');
  if (tt) tt.textContent = qFmt(qAudio.currentTime || 0) + ' / ' + qFmt(qAudio.duration || 0);
  const b = qEl('ppBar');
  if (b) b.style.width = (qAudio.duration ? Math.min(100, (qAudio.currentTime / qAudio.duration) * 100) : 0) + '%';
  const list = qEl('ppList');
  if (list) {
    if (list.childElementCount !== QURAN.length) {
      list.innerHTML = '';
      QURAN.forEach((q, i) => {
        const btn = document.createElement('button');
        btn.textContent = q.name;
        btn.addEventListener('click', () => { initAudio(); qSurah = i; qAyah = 1; qLoad(true); });
        list.appendChild(btn);
      });
    }
    Array.prototype.forEach.call(list.children, (b2, i) => b2.classList.toggle('on', i === qSurah));
  }
}
function qLoad(autoPlay) {
  qAudio.src = qSrc();
  qAudio.volume = qVol;
  qLoaded = true;
  qPaint();
  if (autoPlay) qPlay();
}
function qPlay() {
  if (!qLoaded) qLoad(false);
  try {
    const pr = qAudio.play();
    if (pr && pr.catch) pr.catch(() => { qPlaying = false; qPaint(); });
    qPlaying = true;
  } catch (e) { qPlaying = false; }
  qPaint();
}
function qPause() { try { qAudio.pause(); } catch (e) {} qPlaying = false; qPaint(); }
function qToggle() { if (qPlaying) qPause(); else qPlay(); }
function qNextSurah() { qSurah = (qSurah + 1) % QURAN.length; qAyah = 1; qLoad(qPlaying); }
function qPrevSurah() { qSurah = (qSurah - 1 + QURAN.length) % QURAN.length; qAyah = 1; qLoad(qPlaying); }
function qNextAyah() {
  const s = QURAN[qSurah];
  if (qAyah < s.ayahs) { qAyah++; qLoad(qPlaying); return; }
  qNextSurah();
}
qAudio.addEventListener('timeupdate', qPaint);
qAudio.addEventListener('loadedmetadata', qPaint);
qAudio.addEventListener('ended', () => qNextAyah());
qAudio.addEventListener('error', () => { qPlaying = false; qPaint(); });
function openPlayer() { const p = qEl('playerPanel'); if (p) p.classList.remove('hidden'); if (!qLoaded) qLoad(false); qPaint(); }
function closePlayer() { const p = qEl('playerPanel'); if (p) p.classList.add('hidden'); }
(function wirePlayer() {
  const b = qEl('quranBtn'); if (b) b.addEventListener('click', () => { initAudio(); openPlayer(); });
  const c = qEl('ppClose'); if (c) c.addEventListener('click', closePlayer);
  const p = qEl('ppPlay'); if (p) p.addEventListener('click', () => { initAudio(); qToggle(); });
  const nx = qEl('ppNext'); if (nx) nx.addEventListener('click', qNextSurah);
  const pv = qEl('ppPrev'); if (pv) pv.addEventListener('click', qPrevSurah);
  const pr = qEl('ppProg');
  if (pr) pr.addEventListener('click', (ev) => {
    const r = pr.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (ev.clientX - r.left) / r.width));
    try { if (qAudio.duration) qAudio.currentTime = qAudio.duration * frac; } catch (e) {}
    qPaint();
  });
  const vol = qEl('ppVol');
  if (vol) {
    vol.value = String(Math.round(qVol * 100));
    vol.addEventListener('input', (ev) => {
      qVol = Math.max(0, Math.min(1, ev.target.value / 100));
      qAudio.volume = qVol;
      try { LSS('salamcity.qVol', String(qVol)); } catch (e) {}
    });
  }
})();
/* تلميح مرة واحدة أول ركوب */
function quranFirstRideTip() {
  try {
    if (LSG('salamcity.quranTip')) return;
    LSS('salamcity.quranTip', '1');
  } catch (e) {}
  toast('فيه مشغّل قرآن فوق — دوس على 📖 واسمع وانت سايق', 3200);
}


/* كارت الحياة: طيّ/فتح */
(function wireLifeToggle() {
  const card = document.getElementById('lifeCard');
  const btn = document.getElementById('lifeToggle');
  if (card) {
    try { if (LSG('salamcity.lifeCollapsed') === '0') card.classList.remove('collapsed'); } catch (e) {}
  }
  if (btn && card) btn.addEventListener('click', (ev) => {
    ev.stopPropagation();
    const col = card.classList.toggle('collapsed');
    try { LSS('salamcity.lifeCollapsed', col ? '1' : '0'); } catch (e) {}
    initAudio(); beep(520, 0.05, 'sine', 0.05);
  });
})();

/* test hooks */
/* ===== v17.39: صيغ تانية + أذكاري للصغار + شارات + أذان يدوي ===== */
const KIDS_CATS = ['مسجد', 'بيت', 'أوضة', 'مدرسة', 'حديقة', 'سوق', 'مستشفى', 'سفر', 'بحر', 'صحراء', 'طعام', 'عام'];
const KIDS_CAT_MAP = {
  'مسجد': 'مسجد', 'لما تدخل الجامع': 'مسجد',
  'بيت': 'بيت', 'لما تدخل البيت': 'بيت', 'لما تخرج من البيت': 'بيت',
  'لما تلبس هدوم جديدة': 'بيت', 'لما تدخل الحمام': 'بيت', 'لما تخرج من الحمام': 'بيت', 'بعد ما تتوضى': 'بيت',
  'أوضة': 'أوضة', 'قبل النوم': 'أوضة', 'لما تصحى': 'أوضة',
  'مدرسة': 'مدرسة', 'حديقة': 'حديقة', 'سوق': 'سوق', 'مستشفى': 'مستشفى',
  'مطار': 'سفر', 'محطة قطر': 'سفر', 'لما تركب العربية': 'سفر',
  'بحر': 'بحر', 'صحراء': 'صحراء', 'وقت الفطار في رمضان': 'طعام',
};
function kidsCat(d) { return KIDS_CAT_MAP[d && d.situation] || 'عام'; }
function altListOpen(ids) {
  let p = document.getElementById('altPanel');
  if (!p) {
    p = document.createElement('div');
    p.id = 'altPanel';
    p.style.cssText = 'position:fixed;inset:0;z-index:140;display:flex;align-items:center;justify-content:center;' +
      'background:rgba(4,10,18,.82);padding:16px';
    document.body.appendChild(p);
  }
  let rows = '';
  ids.forEach((id) => {
    const d = byId[id];
    if (!d) return;
    const head = String(d.text || '').split(/\s+/).slice(0, 6).join(' ');
    rows += '<button data-altid="' + id + '" style="display:block;width:100%;text-align:right;margin:8px 0;padding:14px 16px;' +
      'border-radius:16px;border:2px solid rgba(242,212,114,.45);background:rgba(18,33,46,.96);color:#fff;' +
      'font:800 17px/1.6 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;cursor:pointer">' +
      '<span style="display:block;color:#f2d472;font-size:18px;margin-bottom:6px">' + arDigits(d.title) + '</span>' +
      '<span style="display:block;color:#c8d6e8;font-size:14px;line-height:1.7">' + arDigits(head) + ' …</span></button>';
  });
  p.innerHTML = '<div style="width:100%;max-width:520px;max-height:86vh;overflow:auto;background:#0d1f38;' +
    'border:2px solid #f2d472;border-radius:22px;padding:16px">' +
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">' +
    '<b style="color:#f2d472;font-size:19px">صيغ تانية للذكر</b>' +
    '<button id="altClose" style="border:none;border-radius:12px;padding:8px 14px;font:800 15px inherit;' +
    'background:rgba(255,255,255,.12);color:#fff">رجوع</button></div>' +
    '<div style="color:#9fb6d8;font-size:14px;margin-bottom:6px">دوس على أي صيغة تسمعها وتشوفها كاملة</div>' + rows + '</div>';
  p.classList.remove('hidden');
  p.querySelectorAll('[data-altid]').forEach((b) => {
    b.addEventListener('click', () => {
      const id2 = b.dataset.altid;
      p.style.display = 'none';
      altViewing = true;
      showCard(id2, { label: 'رجوع', force: true, after: () => { p.style.display = 'flex'; altViewing = false; } });
    });
  });
  const cl = document.getElementById('altClose');
  if (cl) cl.addEventListener('click', () => { p.style.display = 'none'; altViewing = false; });
  p.style.display = 'flex';
  return p;
}
function badgeList() {
  const done = Object.keys(save.done || {});
  return [
    { id: 'first', name: 'أول ذكر', hint: 'اتعلم أول ذكر', ok: learned.size >= 1 },
    { id: 'ten', name: '١٠ أذكار', hint: 'اتعلم ١٠ أذكار', ok: learned.size >= 10 },
    { id: 'twenty5', name: '٢٥ ذكر', hint: 'اتعلم ٢٥ ذكر', ok: learned.size >= 25 },
    { id: 'fifty', name: '٥٠ ذكر', hint: 'اتعلم ٥٠ ذكر', ok: learned.size >= 50 },
    { id: 'hundred', name: '١٠٠ ذكر', hint: 'اتعلم ١٠٠ ذكر', ok: learned.size >= 100 },
    { id: 'm1', name: 'أول مهمة', hint: 'خلّص مهمة كاملة', ok: done.length >= 1 },
    { id: 'm5', name: '٥ مهام', hint: 'خلّص ٥ مهام', ok: done.length >= 5 },
    { id: 'morning', name: 'مهام الصبح', hint: 'خلّص مهمة الصبح', ok: !!(save.done && save.done['morning']) },
    { id: 'salah', name: 'مهام الصلاة', hint: 'خلّص مهمة الصلاة', ok: !!(save.done && save.done['salah']) },
    { id: 'stars100', name: '١٠٠ نجمة', hint: 'اجمع ١٠٠ نجمة', ok: starsCollected >= 100 },
  ];
}
function badgesSync() {
  const got = badgeList().filter((b) => b.ok).map((b) => b.id);
  save.badges = got;
  try { persist(); } catch (e) {}
  return got;
}
function badgeHtml() {
  const list = badgeList();
  let h = '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">';
  list.forEach((b) => {
    const on = b.ok;
    h += '<div style="border-radius:16px;padding:12px;text-align:center;' +
      (on ? 'background:rgba(242,212,114,.18);border:2px solid #f2d472;color:#ffe9a8' : 'background:rgba(255,255,255,.05);border:2px solid rgba(255,255,255,.12);color:#8fa3ba') + '">' +
      '<div style="font-size:26px;line-height:1.2">' + (on ? '★' : '☆') + '</div>' +
      '<div style="font-weight:800;font-size:16px;margin-top:4px">' + b.name + '</div>' +
      '<div style="font-size:12.5px;margin-top:2px;opacity:.85">' + (on ? 'وصلتها' : b.hint) + '</div></div>';
  });
  h += '</div>';
  return h;
}
let kidsTab = 'all';
function openKidsAdhkar(tab) {
  if (tab) kidsTab = tab;
  let p = document.getElementById('kidsPanel');
  if (!p) {
    p = document.createElement('div');
    p.id = 'kidsPanel';
    p.style.cssText = 'position:fixed;inset:0;z-index:75;background:#0d1f38;overflow:auto;padding:14px 12px 28px;' +
      'font-family:NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif';
    document.body.appendChild(p);
  }
  const total = (ADHKAR.adhkar || []).length;
  const learnedN = (ADHKAR.adhkar || []).filter((d) => learned.has(d.id)).length;
  const tabs = [['all', 'الكل'], ['mine', 'اللي اتعلمته'], ['badges', 'شاراتي']];
  let h = '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px">' +
    '<b style="color:#f2d472;font-size:20px">أذكاري</b>' +
    '<span style="color:#c8d6e8;font-size:14px">اتعلمت ' + ar(learnedN) + ' من ' + ar(total) + '</span>' +
    '<button id="kidsClose" style="border:none;border-radius:12px;padding:8px 14px;font:800 15px inherit;background:rgba(255,255,255,.12);color:#fff">رجوع</button></div>' +
    '<div style="display:flex;gap:8px;margin-bottom:10px">';
  tabs.forEach(([id, label]) => {
    const on = kidsTab === id;
    h += '<button data-ktab="' + id + '" style="flex:1;border-radius:14px;padding:10px 6px;font:800 15px inherit;' +
      (on ? 'background:#f2d472;color:#221a02;border:2px solid #f2d472' : 'background:rgba(255,255,255,.07);color:#dfe8f4;border:2px solid rgba(255,255,255,.16)') + '">' + label + '</button>';
  });
  h += '<button id="kidsAdhan" style="flex:1;border-radius:14px;padding:10px 6px;font:800 15px inherit;background:rgba(255,255,255,.07);color:#dfe8f4;border:2px solid rgba(255,255,255,.16)">الأذان</button>';
  h += '</div>';
  if (kidsTab === 'badges') {
    h += '<div style="color:#9fb6d8;font-size:14px;margin-bottom:10px">' + ar(badgesSync().length) + ' من ' + ar(badgeList().length) + ' شارة</div>' + badgeHtml();
  } else {
    KIDS_CATS.forEach((cat) => {
      const items = (ADHKAR.adhkar || []).filter((d) => kidsCat(d) === cat && (kidsTab === 'all' || learned.has(d.id)));
      if (!items.length) return;
      h += '<div style="margin:14px 0 6px;color:#f2d472;font-weight:800;font-size:17px">' + cat +
        ' <span style="color:#8fa3ba;font-size:13px">(' + ar(items.length) + ')</span></div>';
      items.forEach((d) => {
        const got = learned.has(d.id);
        h += '<button data-kcard="' + d.id + '" style="display:flex;align-items:center;gap:10px;width:100%;text-align:right;' +
          'margin:6px 0;padding:12px 14px;border-radius:14px;border:1.5px solid rgba(255,255,255,.12);' +
          'background:rgba(255,255,255,.05);color:#eaf1fa;font:700 16px inherit;cursor:pointer">' +
          '<span style="flex:1">' + arDigits(d.title) + '</span>' +
          '<span style="font-size:15px;color:' + (got ? '#7be0a0' : '#5a6b80') + '">' + (got ? '✓ اتعلمته' : 'لسه') + '</span></button>';
      });
    });
    if (kidsTab === 'mine' && learnedN === 0) {
      h += '<div style="color:#9fb6d8;text-align:center;margin-top:30px">لسه ما اتعلمتش ولا ذكر — ابدأ مهمة من البانل</div>';
    }
  }
  p.innerHTML = h;
  p.style.display = 'block';
  document.getElementById('kidsClose').addEventListener('click', () => { p.style.display = 'none'; });
  p.querySelectorAll('[data-ktab]').forEach((b) => b.addEventListener('click', () => openKidsAdhkar(b.dataset.ktab)));
  const ad = document.getElementById('kidsAdhan');
  if (ad) ad.addEventListener('click', () => {
    try {
      if (muted) { toast('الصوت مقفول', 1600); return; }
      initAudio();
      adhanAudio.volume = 0.85;
      adhanAudio.src = 'audio/game-adhan-full.mp3';
      adhanAudio.currentTime = 0;
      const pr = adhanAudio.play();
      if (pr && pr.catch) pr.catch(() => toast('مش قادر أشغّل الأذان', 2000));
      toast('الأذان — وقف من زرار الصوت', 2400);
    } catch (e) {}
  });
  p.querySelectorAll('[data-kcard]').forEach((b) => b.addEventListener('click', () => {
    showCard(b.dataset.kcard, { label: 'تمام', force: true });
  }));
  return p;
}
el.cardAlt.addEventListener('click', () => {
  const ids = (el.cardAlt.dataset.ids || '').split(',').filter(Boolean);
  if (ids.length) altListOpen(ids);
});
(function wireMpAdhkar() {
  const b = document.getElementById('mpAdhkar');
  if (b) b.addEventListener('click', () => { initAudio(); openKidsAdhkar('all'); });
})();

/* ===== v17.40: ميكروباص مصري + موقف + مشاة بيعدّوا من الزبرا ===== */
const MICRO = { z: -46, dir: 1, speed: 8.2, stopT: 0, stopped: false, mesh: null, hornT: 0 };
const MICRO_STOP_Z = 18;
(function buildMicro() {
  const g = new THREE.Group();
  const white = mat(0xf4f4f0, { roughness: 0.55 });
  const red = mat(0xc0392b, { roughness: 0.5 });
  const dark = mat(0x1d2b38, { roughness: 0.3, metalness: 0.2 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.5, 5.2), white);
  body.position.y = 1.25; body.castShadow = true; g.add(body);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.34, 5.22), red);
  stripe.position.y = 1.02; g.add(stripe);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.16, 5.1), white);
  roof.position.y = 2.06; g.add(roof);
  for (let k = 0; k < 4; k++) {
    [-1.09, 1.09].forEach((sx) => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.62, 1.0), dark);
      w.position.set(sx, 1.62, -1.9 + k * 1.28); g.add(w);
    });
  }
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 0.08), dark);
  glass.position.set(0, 1.62, 2.61); g.add(glass);
  for (let k = 0; k < 3; k++) {
    [-0.75, 0.75].forEach((sx) => {
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), mat(0xd9a97e));
      head.position.set(sx, 1.72, -1.5 + k * 1.3); g.add(head);
      const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.26), mat([0x2f6fb0, 0xf0d060, 0x3f8f6f][k % 3]));
      shirt.position.set(sx, 1.42, -1.5 + k * 1.3); g.add(shirt);
    });
  }
  const wheelGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.28, 10);
  const wm = mat(0x1b1e22, { roughness: 0.9 });
  [[-1.02, 1.7], [1.02, 1.7], [-1.02, -1.7], [1.02, -1.7]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, wm);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.42, z); g.add(w);
  });
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.22, 0.2), mat(0xd9d9d2));
  bumper.position.set(0, 0.62, 2.62); g.add(bumper);
  g.position.set(2.6, 0, MICRO.z);
  world.add(g);
  MICRO.mesh = g;
  const ST = { x: 7.6, z: MICRO_STOP_Z };
  box(solidParts, 0xd8d2c0, ST.x, 0.16, ST.z, 4.4, 0.1, 9.0);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.2, 8), mat(0x3b4148));
  pole.position.set(ST.x - 0.4, 1.6, ST.z - 4.2); world.add(pole);
  const roofS = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 5.2), mat(0x2f6f9f));
  roofS.position.set(ST.x, 2.7, ST.z); roofS.castShadow = true; world.add(roofS);
  [-2.2, 2.2].forEach((dz) => {
    const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.7, 8), mat(0x9aa3ad));
    p2.position.set(ST.x + 1.3, 1.35, ST.z + dz); world.add(p2);
  });
  lifeSign('موقف الميكروباص', ST.x, 3.05, ST.z, -Math.PI / 2, 4.0, 0.8);
  const bench = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 3.4), mat(0x8a6a44));
  bench.position.set(ST.x + 0.9, 0.45, ST.z); world.add(bench);
  [[ST.x + 0.9, ST.z - 2.2], [ST.x + 0.6, ST.z + 1.4], [ST.x + 1.1, ST.z + 2.6]].forEach(([x, z], i) => {
    const p = new THREE.Mesh(pedGeos[['man', 'woman', 'child'][i % 3]], pedMat);
    p.position.set(x, 0, z); p.rotation.y = -Math.PI / 2; p.castShadow = true; world.add(p);
    talkers.push({ m: p, ph: Math.random() * 6.28, base: -Math.PI / 2 });
  });
})();
function microTick(dt) {
  const m = MICRO;
  if (!m.mesh) return;
  if (m.stopT > 0) {
    m.stopT -= dt;
    m.stopped = true;
    if (m.stopT <= 0) { m.stopped = false; m.dir = 1; }
  } else {
    const prevZ = m.z;
    m.z += m.dir * m.speed * dt;
    if (m.dir > 0 && prevZ < MICRO_STOP_Z && m.z >= MICRO_STOP_Z) { m.z = MICRO_STOP_Z; m.stopT = 9; }
    if (m.z > 112) { m.z = -112; }
    if (m.z < -112) { m.z = 112; }
  }
  m.mesh.position.set(2.6, 0, m.z);
  m.mesh.rotation.y = m.dir > 0 ? 0 : Math.PI;
  m.hornT -= dt;
  if (m.hornT <= 0) {
    m.hornT = 9 + Math.random() * 10;
    if (!muted && actx && mode === 'walk' && Math.hypot(walkState.pos.x - 2.6, walkState.pos.z - m.z) < 55) {
      try {
        const t0 = actx.currentTime;
        [560, 700, 560].forEach((f, i) => {
          const o = actx.createOscillator(), g2 = actx.createGain();
          o.type = 'square'; o.frequency.value = f;
          const t = t0 + i * 0.12;
          g2.gain.setValueAtTime(0.0001, t);
          g2.gain.linearRampToValueAtTime(0.012, t + 0.02);
          g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
          o.connect(g2); g2.connect(actx.destination);
          o.start(t); o.stop(t + 0.13);
        });
      } catch (e) {}
    }
  }
  let btn = document.getElementById('microBtn');
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'microBtn';
    btn.textContent = 'اركب الميكروباص';
    btn.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:210px;z-index:60;display:none;' +
      'padding:14px 26px;border-radius:18px;border:2px solid #f2d472;background:#12403a;color:#ffe9a8;' +
      'font:800 18px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
    btn.addEventListener('click', () => { initAudio(); microRide(); });
    document.body.appendChild(btn);
  }
  const pp = mode === 'walk' ? walkState.pos : (mode === 'drive' ? carState.pos : null);
  const near = !!(pp && m.stopped && Math.hypot(pp.x - 2.6, pp.z - m.z) < 8);
  btn.style.display = near ? 'block' : 'none';
}
function microRide() {
  setAction(null);
  showCard('ride', { label: 'تمام، يلا بينا' });
  try { toast('دعاء الركوب — الميكروباص ماشي', 2600); } catch (e) {}
}
const ZWALK = [];
(function buildZebraWalkers() {
  const spots = [[0, 0], [30, 30], [-30, 0]];
  spots.forEach(([cx, cz], si) => {
    for (let k = 0; k < 3; k++) {
      const axis = k % 2 === 0 ? 'z' : 'x';
      const mesh = new THREE.Mesh(pedGeos[['man', 'woman', 'child'][k % 3]], pedMat);
      mesh.castShadow = true;
      world.add(mesh);
      const half = ROAD_HALF * 0.85 + 2.4;
      ZWALK.push({ mesh, axis, cx, cz, t: (k / 3) + si * 0.15, dir: k % 2 ? 1 : -1, speed: 1.1 + (k % 3) * 0.18, half, band: 8.2 });
    }
  });
})();
/* ===== v17.41: مطار صغير (برج مراقبة + مبنى + مدرج + طيارة) ===== */
(function buildAirport() {
  const A = { x: 108, z: 96 };
  const run = new THREE.Mesh(new THREE.BoxGeometry(16, 0.08, 54), mat(0x3f454c));
  run.position.set(A.x - 12, 0.06, A.z); run.receiveShadow = true; world.add(run);
  for (let k = 0; k < 9; k++) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 2.6), mat(0xf1ede0));
    dash.position.set(A.x - 12, 0.11, A.z - 22 + k * 5.5); world.add(dash);
  }
  const term = new THREE.Mesh(new THREE.BoxGeometry(12, 5, 9), mat(0xeef2f6));
  term.position.set(A.x, 2.5, A.z + 14); term.castShadow = true; world.add(term);
  const glassW = new THREE.Mesh(new THREE.BoxGeometry(11, 2.2, 0.2), mat(0x9fd8ff));
  glassW.position.set(A.x, 2.6, A.z + 9.4); world.add(glassW);
  const tRoof = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.5, 9.6), mat(0x2f6f9f));
  tRoof.position.set(A.x, 5.2, A.z + 14); world.add(tRoof);
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 9, 10), mat(0xe8e2d2));
  tower.position.set(A.x + 9, 4.5, A.z + 16); tower.castShadow = true; world.add(tower);
  const cab = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 1.9, 1.8, 10), mat(0x2f4f74));
  cab.position.set(A.x + 9, 9.6, A.z + 16); world.add(cab);
  const cabTop = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.25, 10), mat(0xd9d9d2));
  cabTop.position.set(A.x + 9, 10.6, A.z + 16); world.add(cabTop);
  const pl = new THREE.Group();
  const fus = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 11, 10), mat(0xf4f4f0));
  fus.rotation.x = Math.PI / 2; fus.position.y = 1.9; pl.add(fus);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.2, 10), mat(0xf4f4f0));
  nose.rotation.x = -Math.PI / 2; nose.position.set(0, 1.9, 6.4); pl.add(nose);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(15, 0.24, 2.4), mat(0xeef2f6));
  wing.position.set(0, 1.7, 0.4); pl.add(wing);
  const tailW = new THREE.Mesh(new THREE.BoxGeometry(5, 0.2, 1.4), mat(0xeef2f6));
  tailW.position.set(0, 1.9, -5.0); pl.add(tailW);
  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 2.0), mat(0xc0392b));
  fin.position.set(0, 3.0, -5.0); pl.add(fin);
  const eng = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.6, 10), mat(0x9aa3ad));
  eng.rotation.x = Math.PI / 2; eng.position.set(3.4, 1.1, 0.6); pl.add(eng);
  pl.position.set(A.x - 12, 0, A.z - 14);
  pl.rotation.y = Math.PI;
  world.add(pl);
  lifeSign('المطار', A.x, 6.4, A.z + 9.35, 0, 5.2, 1.0);
  addCollider(A.x, A.z + 14, 12, 9);
  addCollider(A.x + 9, A.z + 16, 4, 4);
})();
/* ===== v17.43/44: مركب صيد خشب — بتركبه وتسوقه وتصطاد ===== */
const BOAT = { x: 119.4, z: 0, yaw: Math.PI / 2, vel: 0, turnVel: 0, mesh: null, aboard: false,
  fishing: false, castT: 0, rod: null, fishMesh: null, fishT: 0, bob: 0 };
let fishCount = 0;
(function buildBoat() {
  const g = new THREE.Group();
  const wood = 0x8a5a2b, wood2 = 0xa9743c, sailC = 0xf2ead8;
  const hull = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.1, 7.4), mat(wood));
  hull.position.y = 0.6; hull.castShadow = true; g.add(hull);
  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.4, 4), mat(wood));
  bow.rotation.x = -Math.PI / 2; bow.position.set(0, 0.6, -4.6); g.add(bow);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 6.8), mat(wood2));
  deck.position.y = 1.14; g.add(deck);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 3.4, 8), mat(0x6b4423));
  mast.position.set(0, 2.9, 0.6); g.add(mast);
  const sail = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.9, 2.4), mat(sailC));
  sail.position.set(0, 3.1, 1.3); g.add(sail);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 0.55), mat(wood2));
  seat.position.set(0, 1.26, -1.5); g.add(seat);
  const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 6), mat(wood2));
  oar.rotation.z = Math.PI / 2.6; oar.position.set(0.9, 1.4, 2.2); g.add(oar);
  /* صندوق سمك */
  const box1 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 0.8), mat(0x3f6f8f));
  box1.position.set(-0.7, 1.45, 1.9); g.add(box1);
  /* صنارة */
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.02, 2.6, 6), mat(0x2b2b2b));
  rod.position.set(1.0, 1.9, -1.4); rod.rotation.z = 0.55; rod.rotation.x = -0.35; g.add(rod);
  BOAT.rod = rod;
  g.position.set(BOAT.x, 0, BOAT.z);
  g.rotation.y = BOAT.yaw;
  world.add(g);
  BOAT.mesh = g;
  lifeSign('المركب', BOAT.x, 4.2, BOAT.z, 0, 3.6, 0.9);
})();

/* ===== v17.44: ميناء + لنشات + حاويات + ونش + صيادين (بيتبنى لما تقرب) ===== */
const PORT = { built: false, x: 133, z: 0, meshes: 0 };
function buildPort() {
  if (PORT.built) return;
  PORT.built = true;
  const P = PORT;
  /* رصيف خشب/خرسانة داخل الماية */
  const quay = new THREE.Mesh(new THREE.BoxGeometry(24, 0.7, 52), mat(0x9c9686));
  quay.position.set(P.x, 0.35, P.z); quay.receiveShadow = true; world.add(quay);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(24.6, 0.22, 52.6), mat(0x7c776a));
  edge.position.set(P.x, 0.72, P.z); world.add(edge);
  /* حواجز */
  for (let k = 0; k < 13; k++) {
    const p1 = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 6), mat(0x9aa3ad));
    p1.position.set(P.x - 11.6, 1.2, P.z - 24 + k * 4); world.add(p1);
    const p2 = p1.clone(); p2.position.set(P.x + 11.6, 1.2, P.z - 24 + k * 4); world.add(p2);
  }
  const rail1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 48), mat(0xb8c0c8));
  rail1.position.set(P.x - 11.6, 1.6, P.z); world.add(rail1);
  const rail2 = rail1.clone(); rail2.position.set(P.x + 11.6, 1.6, P.z); world.add(rail2);
  /* حاويات ملوّنة */
  const cols = [0xc0392b, 0x2f6f9f, 0x3f8f6f, 0xd9a03f, 0x6a4a9c, 0xb8452f];
  let ci = 0;
  for (let row = 0; row < 2; row++) for (let k = 0; k < 3; k++) {
    const cw = 2.4, ch = 2.6, cd = 6.0;
    const cx = P.x + 6.0 + row * 3.0, cz = P.z - 6 + k * 5.0;
    const c = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, cd), mat(cols[ci++ % cols.length]));
    c.position.set(cx, 1.5, cz); c.castShadow = true; world.add(c);
    if (k === 1) {
      const c2 = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, cd), mat(cols[ci++ % cols.length]));
      c2.position.set(cx, 1.5 + ch, cz); world.add(c2);
    }
    addCollider(cx, cz, cw, cd);
  }
  /* ونش بسيط */
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.2, 2.6), mat(0xd9a03f));
  base.position.set(P.x - 4, 1.3, P.z - 10); base.castShadow = true; world.add(base);
  const mastC = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 9, 8), mat(0xe0c060));
  mastC.position.set(P.x - 4, 6.5, P.z - 10); world.add(mastC);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 11), mat(0xe0c060));
  arm.position.set(P.x - 4, 10.6, P.z - 5); world.add(arm);
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.2, 6), mat(0x9aa3ad));
  hook.position.set(P.x - 4, 8.4, P.z - 0.5); world.add(hook);
  addCollider(P.x - 4, P.z - 10, 3, 3);
  /* صيادين واقفين */
  [[P.x - 9, P.z - 6, 1.4], [P.x - 9.2, P.z + 5, -0.6], [P.x + 8.5, P.z + 16, 2.6]].forEach(([x, z, ry], i) => {
    const p = new THREE.Mesh(pedGeos[['man', 'man', 'woman'][i % 3]], pedMat);
    p.position.set(x, 0.72, z); p.rotation.y = ry; p.castShadow = true; world.add(p);
  });
  lifeSign('الميناء', P.x + 1, 5.0, P.z + 9, 0, 5.0, 1.1);
  /* ٣ مراكب واقفة: صغير · لنش · مركب كبير */
  const mkBoat = (bx, bz, len, wid, hgt, col, cabin) => {
    const gg = new THREE.Group();
    const h = new THREE.Mesh(new THREE.BoxGeometry(wid, hgt, len), mat(col));
    h.position.y = hgt / 2 + 0.1; h.castShadow = true; gg.add(h);
    const n = new THREE.Mesh(new THREE.ConeGeometry(wid / 2, wid * 0.9, 4), mat(col));
    n.rotation.x = -Math.PI / 2; n.position.set(0, hgt / 2 + 0.1, -len / 2 - wid * 0.45); gg.add(n);
    if (cabin) {
      const c = new THREE.Mesh(new THREE.BoxGeometry(wid * 0.8, hgt * 0.9, len * 0.3), mat(0xf2ead8));
      c.position.set(0, hgt + hgt * 0.45 + 0.1, len * 0.1); gg.add(c);
    }
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, hgt * 2.2, 6), mat(0x6b4423));
    m.position.set(0, hgt + hgt * 1.1, -len * 0.15); gg.add(m);
    gg.position.set(bx, 0, bz);
    world.add(gg);
    return gg;
  };
  mkBoat(P.x - 6, P.z - 13, 5.0, 1.9, 0.9, 0xe8e2d2, false);
  mkBoat(P.x - 6, P.z + 1, 9.0, 2.6, 1.3, 0xf4f4f0, true);
  mkBoat(P.x + 3, P.z + 15, 15.0, 4.4, 2.0, 0x2f6f9f, true);
  PORT.meshes = world.children.length;
}

/* ===== v17.44: جمال في الصحرا (بتمشي + تتركب) ===== */
const CAMELS = [];
const CAMEL_AREA = { x: -126, z: 0, built: false };
function buildCamels() {
  if (CAMEL_AREA.built) return;
  CAMEL_AREA.built = true;
  const cols = [0xc9a06a, 0xb98d55];
  [[-126, 0], [-128.5, 4]].forEach(([cx, cz], i) => {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.25, 2.9), mat(cols[i % 2]));
    body.position.y = 2.15; body.castShadow = true; g.add(body);
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.72, 10, 8), mat(cols[i % 2]));
    hump.position.set(0, 2.85, 0.1); hump.scale.set(1, 0.85, 1.15); g.add(hump);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.7, 8), mat(cols[i % 2]));
    neck.position.set(0, 2.85, -1.55); neck.rotation.x = 0.42; g.add(neck);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.9), mat(cols[i % 2]));
    head.position.set(0, 3.55, -2.25); g.add(head);
    const ear1 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.1), mat(0x8a6a44));
    ear1.position.set(0.16, 3.85, -2.1); g.add(ear1);
    const ear2 = ear1.clone(); ear2.position.x = -0.16; g.add(ear2);
    for (const [lx, lz] of [[-0.5, -0.95], [0.5, -0.95], [-0.5, 0.95], [0.5, 0.95]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 1.6, 6), mat(cols[i % 2]));
      leg.position.set(lx, 0.8, lz); g.add(leg);
    }
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.9, 6), mat(0x8a6a44));
    tail.position.set(0, 2.2, 1.6); tail.rotation.x = -0.4; g.add(tail);
    g.position.set(cx, 0, cz);
    g.rotation.y = i ? Math.PI : 0;
    world.add(g);
    CAMELS.push({ g, cx, cz, t: Math.random() * 6.28, speed: 0.26 + i * 0.05, amp: 4.5 + i * 1.5 });
  });
  lifeSign('الجمال', -126, 5.2, 4, 0, 3.2, 0.9);
}
function camelTick(dt) {
  if (!CAMEL_AREA.built) { if (Math.hypot(walkState.pos.x - CAMEL_AREA.x, walkState.pos.z) < 70) buildCamels(); return; }
  for (const c of CAMELS) {
    c.t += dt * c.speed;
    const zz = c.cz + Math.sin(c.t) * c.amp;
    const dz = Math.cos(c.t) * c.amp * c.speed;
    c.g.position.set(c.cx, Math.abs(Math.sin(c.t * 4)) * 0.05, zz);
    c.g.rotation.y = (dz > 0 ? 0 : Math.PI) + (c.cz > 0 ? Math.PI : 0);
    if (camelRide && camelRide.c === c) {
      avatar.position.set(c.g.position.x, 3.1 + c.g.position.y, c.g.position.z + 0.15);
      avatar.rotation.y = c.g.rotation.y;
      walkState.pos.x = c.g.position.x;
      walkState.pos.z = c.g.position.z;
      const pose = walkCamPose(c.g.position.x, c.g.position.z, c.g.rotation.y, dt);
      cam.position.lerp(tmpV.set(pose.x, pose.y + 1.4, pose.z), 1 - Math.pow(0.0015, dt));
      cam.lookAt(c.g.position.x, 2.6, c.g.position.z);
      camelRide.t += dt;
      if (camelRide.t > 20) { camelRide = null; toast('خلصت الجولة على الجمل', 2000); }
    }
  }
}
function portTick() { if (!PORT.built && Math.hypot(walkState.pos.x - 122, walkState.pos.z) < 72) buildPort(); }

/* ===== v17.45: دريم بارك — عجلة دوارة + كاروسيل + قطر صغير (lazy + بتركب) ===== */
const PARK = { built: false, x: 98, z: -58, wheel: null, carousel: null, train: null,
  wheelA: 0, carA: 0, trainA: 0, ride: 0, carRide: 0, trainRide: 0, cabins: [], cars: [] };
function buildPark() {
  if (PARK.built) return;
  PARK.built = true;
  const X = PARK.x, Z = PARK.z;
  const frame = mat(0x9aa3ad, { metalness: 0.3, roughness: 0.5 });
  const bright = [0xc0392b, 0x2f6f9f, 0xd9a03f, 0x3f8f6f, 0x8e44ad, 0xe67e22];
  /* عجلة دوارة */
  const wheel = new THREE.Group();
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(6, 0.18, 6, 22), frame);
  ring1.position.z = 0.7; wheel.add(ring1);
  const ring2 = ring1.clone(); ring2.position.z = -0.7; wheel.add(ring2);
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.1, 12, 0.1), frame);
    spoke.rotation.z = a; wheel.add(spoke);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.1), mat(bright[k % bright.length]));
    cab.position.set(Math.cos(a) * 6, Math.sin(a) * 6, 0);
    wheel.add(cab);
    PARK.cabins.push(cab);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 2.0, 8), frame);
  hub.rotation.x = Math.PI / 2; wheel.add(hub);
  wheel.position.set(X, 7.2, Z);
  world.add(wheel);
  PARK.wheel = wheel;
  /* قوائم العجلة */
  for (const dz of [-1.6, 1.6]) {
    const legA = new THREE.Mesh(new THREE.BoxGeometry(0.3, 7.6, 0.3), frame);
    legA.position.set(X - 2.2, 3.8, Z + dz); legA.rotation.z = 0.28; world.add(legA);
    const legB = legA.clone(); legB.position.x = X + 2.2; legB.rotation.z = -0.28; world.add(legB);
  }
  const baseW = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.4, 4.4), mat(0x7c776a));
  baseW.position.set(X, 0.2, Z); world.add(baseW);
  addCollider(X, Z, 6, 4);
  /* كاروسيل */
  const car = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 0.4, 18), mat(0xf2d472));
  disc.position.y = 0.4; car.add(disc);
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(4.4, 1.8, 18), mat(0xc0392b));
  canopy.position.y = 3.6; car.add(canopy);
  const poleC = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.4, 8), frame);
  poleC.position.y = 1.9; car.add(poleC);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    const hx = Math.cos(a) * 2.9, hz = Math.sin(a) * 2.9;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.4, 6), frame);
    pole.position.set(hx, 1.8, hz); car.add(pole);
    const bodyH = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.6, 1.3), mat(bright[(k + 2) % bright.length]));
    bodyH.position.set(hx, 1.0, hz); car.add(bodyH);
    const headH = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.5), mat(0xf4f4f0));
    headH.position.set(hx, 1.55, hz + 0.5); car.add(headH);
  }
  car.position.set(X - 13, 0, Z);
  world.add(car);
  PARK.carousel = car;
  addCollider(X - 13, Z, 8, 8);
  /* قطر صغير على قضبان دائرية */
  const rail = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.12, 5, 26), mat(0x6b6b6b));
  rail.rotation.x = Math.PI / 2; rail.position.set(X + 14, 0.12, Z); world.add(rail);
  const train = new THREE.Group();
  /* v17.73: القطر بقى قطر — قاطرة بغلاية ومدخنة وعجل، وعربيات مفتوحة بقاعدة وعجل وجوانب */
  const wheelG = new THREE.CylinderGeometry(0.26, 0.26, 0.16, 10);
  const dark = mat(0x2b2b2b);
  const addWheels = (g, halfW, zs) => {
    zs.forEach((zz) => {
      [-1, 1].forEach((sx) => {
        const wl = new THREE.Mesh(wheelG, dark);
        wl.rotation.z = Math.PI / 2;
        wl.position.set(sx * halfW, 0.26, zz);
        g.add(wl);
      });
    });
  };
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.24, 2.4), mat(0x3a3a3a));
  chassis.position.y = 0.52; train.add(chassis);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.3, 1.15), mat(0xc0392b));
  cab.position.set(0, 1.2, -0.6); train.add(cab);
  const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.5, 12), mat(0xd9534f));
  boiler.rotation.x = Math.PI / 2; boiler.position.set(0, 1.05, 0.55); train.add(boiler);
  const chim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.8, 8), dark);
  chim.position.set(0, 1.75, 0.95); train.add(chim);
  addWheels(train, 0.78, [-0.9, 0.2, 1.0]);
  for (let k = 1; k <= 2; k++) {
    const col = bright[(k + 3) % bright.length];
    const carG = new THREE.Group();
    const floor = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.16, 1.9), mat(0x8a5a3b));
    floor.position.y = 0.62; carG.add(floor);
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 1.9), mat(col));
    sideL.position.set(-0.69, 1.0, 0); carG.add(sideL);
    const sideR = sideL.clone(); sideR.position.x = 0.69; carG.add(sideR);
    const endF = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.62, 0.12), mat(col));
    endF.position.set(0, 1.0, 0.89); carG.add(endF);
    const endB = endF.clone(); endB.position.z = -0.89; carG.add(endB);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.12, 0.5), mat(col));
    seat.position.set(0, 0.78, -0.6); carG.add(seat);
    addWheels(carG, 0.74, [-0.6, 0.6]);
    carG.position.set(PARK.x + 14, 0, PARK.z + Math.sin(-2.6 * k / 7.5) * 7.5);
    world.add(carG);
    PARK.cars.push(carG);
  }
  train.position.set(X + 14 + 7.5, 0, Z);
  world.add(train);
  PARK.train = train;
  /* لافتة ومدخل */
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.0, 0.6), mat(0xf2d472));
  p1.position.set(X - 8, 2.5, Z + 12); world.add(p1);
  const p2 = p1.clone(); p2.position.set(X + 4, 2.5, Z + 12); world.add(p2);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(12.6, 0.7, 0.7), mat(0xc0392b));
  beam.position.set(X - 2, 5.2, Z + 12); world.add(beam);
  lifeSign('دريم بارك', X - 2, 6.4, Z + 12, 0, 5.6, 1.0);
}
function parkTick(dt) {
  if (!PARK.built) { if (Math.hypot(walkState.pos.x - PARK.x, walkState.pos.z - PARK.z) < 78) buildPark(); return; }
  PARK.wheelA += dt * 0.28;
  if (PARK.wheel) PARK.wheel.rotation.z = PARK.wheelA;
  PARK.carA += dt * 0.5;
  if (PARK.carousel) PARK.carousel.rotation.y = PARK.carA;
  PARK.trainA += dt * 0.42;
  if (PARK.train) {
    const a = PARK.trainA;
    PARK.train.position.set(PARK.x + 14 + Math.cos(a) * 7.5, 0, PARK.z + Math.sin(a) * 7.5);
    PARK.train.rotation.y = -a - Math.PI / 2;
    /* v17.73: كل عربية بتتحرك على القوس نفسه — مش على وتر، عشان تفضل على القضبان */
    (PARK.cars || []).forEach((cg, k) => {
      const ca = a - ((k + 1) * 2.6) / 7.5;
      cg.position.set(PARK.x + 14 + Math.cos(ca) * 7.5, 0, PARK.z + Math.sin(ca) * 7.5);
      cg.rotation.y = -ca - Math.PI / 2;
    });
  }
  if (PARK.ride > 0) {
    PARK.ride -= dt;
    const idx = 0;
    const cab = PARK.cabins[idx];
    if (cab) {
      /* v17.46: المكان كان في tmpV والكاميرا بتغيّر نفس المتجه → lookAt على نقطة غلط */
      const p = cab.getWorldPosition(new THREE.Vector3());
      avatar.position.set(p.x, p.y - 0.55, p.z + 0.9);
      avatar.rotation.y = 0;
      /* v17.46: كاميرا قصاد وش العجلة (محورها z) — العجلة دايرة والطفل في نص الكادر */
      cam.position.set(PARK.x + 1.5, Math.max(5.5, p.y - 0.3), PARK.z + 19);
      cam.lookAt(p.x, p.y, p.z);
    }
    if (PARK.ride <= 0) { toast('خلصت اللفة على العجلة', 2200); walkState.pos.x = PARK.x + 6; walkState.pos.z = PARK.z + 8; }
  }
  /* v17.73: الكاروسيل — الطفل بيركب حصان وبيلف معاه */
  if (PARK.carRide > 0) {
    PARK.carRide -= dt;
    const cx = PARK.x - 13, cz = PARK.z;
    const ang = PARK.carA;
    const px = cx + Math.cos(ang) * 2.9, pz = cz + Math.sin(ang) * 2.9;
    avatar.position.set(px, 1.35, pz);
    avatar.rotation.y = -ang;
    cam.position.set(cx + 7 + (px - cx) * 0.2, 2.6, cz + 11);
    cam.lookAt(px, 1.55, pz);
    if (PARK.carRide <= 0) { toast('خلصت اللفة على الكاروسيل', 2200); walkState.pos.x = cx + 6; walkState.pos.z = cz + 6; }
  }
  /* v17.73: القطر الصغير — الطفل بيركب في عربية القطر وبيلف معاه */
  if (PARK.trainRide > 0) {
    PARK.trainRide -= dt;
    const c0 = (PARK.cars && PARK.cars[0]) ? PARK.cars[0].position : null;
    const tw = c0 ? new THREE.Vector3(c0.x, 0.72, c0.z) : null;
    const a2 = PARK.trainA;
    const px = tw ? tw.x : PARK.x + 14, pz = tw ? tw.z : PARK.z;
    avatar.position.set(px, tw ? tw.y : 1.6, pz);
    avatar.rotation.y = -a2 - Math.PI / 2;
    cam.position.set(px, 5.0, pz + 11);
    cam.lookAt(px, (tw ? tw.y : 1.6) + 0.4, pz);
    if (PARK.trainRide <= 0) { toast('خلصت اللفة بالقطر', 2200); walkState.pos.x = PARK.x + 14; walkState.pos.z = PARK.z + 10; }
  }
}
/* ===== v17.45: الرحلة النيلية — مركب كبير بيتحرك والطفل راكب ===== */
const CRUISE = { built: false, x: 155, z: 0, yaw: 0, t: 0, mesh: null, aboard: false, riding: 0 };
const CRUISE_ROUTE = { cx: 190, cz: 0, rx: 42, rz: 62 };
function buildCruise() {
  if (CRUISE.built) return;
  CRUISE.built = true;
  const g = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.BoxGeometry(6.0, 2.0, 18.0), mat(0xf4f4f0));
  hull.position.y = 1.0; hull.castShadow = true; g.add(hull);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(6.06, 0.5, 18.06), mat(0x2f6f9f));
  stripe.position.y = 1.4; g.add(stripe);
  const deck1 = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.2, 16.0), mat(0xa9743c));
  deck1.position.y = 2.1; g.add(deck1);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.9, 11.0), mat(0xeef2f6));
  cabin.position.y = 3.1; g.add(cabin);
  for (let k = 0; k < 5; k++) {
    [-2.42, 2.42].forEach((sx) => {
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.8, 1.4), mat(0x2f4f74));
      w.position.set(sx, 3.3, -4.4 + k * 2.2); g.add(w);
    });
  }
  const deck2 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.16, 14.0), mat(0xa9743c));
  deck2.position.y = 4.15; g.add(deck2);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.1, 14.2), mat(0xf2d472));
  rail.position.y = 4.9; g.add(rail);
  for (let k = 0; k < 7; k++) {
    [-2.5, 2.5].forEach((sx) => {
      const p2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.8, 6), mat(0xd9d9d2));
      p2.position.set(sx, 4.55, -6 + k * 2); g.add(p2);
    });
  }
  const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 1.6, 10), mat(0xc0392b));
  funnel.position.set(0, 5.0, -5.2); g.add(funnel);
  g.position.set(CRUISE.x, 0, CRUISE.z);
  world.add(g);
  CRUISE.mesh = g;
  lifeSign('الرحلة النيلية', CRUISE.x - 3.6, 5.6, CRUISE.z, -Math.PI / 2, 5.0, 1.0);
}
function cruisePath(t) {
  return { x: CRUISE_ROUTE.cx + Math.cos(t) * CRUISE_ROUTE.rx, z: CRUISE_ROUTE.cz + Math.sin(t) * CRUISE_ROUTE.rz };
}
function boardCruise() {
  if (mode !== 'walk') return;
  mode = 'cruise';
  CRUISE.aboard = true;
  try { el.walkPad.classList.add('hidden'); el.controls.classList.add('hidden'); } catch (e) {}
  showCard('ride', { label: 'تمام، يلا بينا' });
  toast('دعاء الركوب — يلا بينا في الرحلة النيلية', 3200);
}
function leaveCruise() {
  if (mode !== 'cruise') return;
  mode = 'walk';
  CRUISE.aboard = false;
  try {
    walkState.pos.x = 116; walkState.pos.z = 0; walkState.yaw = Math.PI / 2;
    el.walkPad.classList.remove('hidden');
  } catch (e) {}
  toast('نزلت على الشط', 1800);
}
function cruiseTick(dt) {
  if (!CRUISE.built) { if (Math.hypot(walkState.pos.x - 130, walkState.pos.z) < 80) buildCruise(); return; }
  if (!CRUISE.aboard) return;
  CRUISE.t += dt * 0.055;
  const p = cruisePath(CRUISE.t);
  const p2 = cruisePath(CRUISE.t + 0.02);
  CRUISE.x = p.x; CRUISE.z = p.z;
  const yaw = Math.atan2(p2.x - p.x, p2.z - p.z);
  CRUISE.yaw = yaw;
  if (CRUISE.mesh) {
    CRUISE.mesh.position.set(p.x, Math.sin(CRUISE.t * 6) * 0.06, p.z);
    CRUISE.mesh.rotation.y = yaw;
  }
  avatar.position.set(p.x, 4.4, p.z);
  avatar.rotation.y = yaw;
  /* كاميرا الرحلة: بعيدة عن المركب وشايفة المدينة من الماية */
  /* v17.46: كاميرا الرحلة ٣/٤ من الجنب — ٩ متر جنب + ٧ متر قدّام، ارتفاع ٩، بتبص على الطفل على السطح */
  const sideX = Math.cos(yaw) * 9 + Math.sin(yaw) * 7, sideZ = -Math.sin(yaw) * 9 + Math.cos(yaw) * 7;
  cam.position.set(p.x + sideX, 9.0, p.z + sideZ);
  cam.lookAt(p.x, 5.6, p.z);
  CRUISE.riding += dt;
}
function cruiseUiTick() {
  try {
    let b = document.getElementById('cruiseBtn');
    if (!b) {
      b = document.createElement('button');
      b.id = 'cruiseBtn';
      b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:196px;z-index:60;display:none;' +
        'padding:14px 24px;border-radius:18px;border:2px solid #8fd0ff;background:#0b2b46;color:#d8f0ff;' +
        'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
      b.addEventListener('click', () => { initAudio(); if (mode === 'cruise') leaveCruise(); else boardCruise(); });
      document.body.appendChild(b);
    }
    if (mode === 'cruise') { b.textContent = 'انزل من المركب'; b.style.display = 'block'; }
    else if (mode === 'walk' && CRUISE.built && !CRUISE.aboard &&
      Math.hypot(walkState.pos.x - CRUISE.x, walkState.pos.z - CRUISE.z) < 17) {
      b.textContent = 'اركب الرحلة النيلية'; b.style.display = 'block';
    } else b.style.display = 'none';
  } catch (e) {}
}
setInterval(cruiseUiTick, 400);
function parkUiTick() {
  try {
    /* v17.73: تلات ألعاب بتركب — العجلة والكاروسيل والقطر. أقرب لعبة بس هي اللي بيظهر زرارها */
    const RIDES = [
      { id: 'wheelBtn', label: 'اركب العجلة الدوارة', x: PARK.x, z: PARK.z, r: 14,
        busy: () => PARK.ride > 0, go: () => { PARK.ride = 16; toast('يلا نلف على العجلة', 2200); } },
      { id: 'carouselBtn', label: 'اركب الكاروسيل', x: PARK.x - 13, z: PARK.z, r: 11,
        busy: () => PARK.carRide > 0, go: () => { PARK.carRide = 14; toast('يلا نلف على الكاروسيل', 2200); } },
      { id: 'trainBtn', label: 'اركب القطر الصغير', x: PARK.x + 14, z: PARK.z, r: 12,
        busy: () => PARK.trainRide > 0, go: () => { PARK.trainRide = 14; toast('يلا نلف بالقطر', 2200); } },
    ];
    const anyRide = PARK.ride > 0 || PARK.carRide > 0 || PARK.trainRide > 0;
    let pick = null, best = 1e9;
    if (PARK.built && mode === 'walk' && !anyRide) {
      RIDES.forEach((r) => {
        const d = Math.hypot(walkState.pos.x - r.x, walkState.pos.z - r.z);
        if (d < r.r && d < best) { best = d; pick = r; }
      });
    }
    RIDES.forEach((r) => {
      let b = document.getElementById(r.id);
      if (!b) {
        b = document.createElement('button');
        b.id = r.id;
        b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:196px;z-index:60;display:none;' +
          'padding:14px 24px;border-radius:18px;border:2px solid #f2d472;background:#3b1d4a;color:#ffe9a8;' +
          'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
        b.addEventListener('click', () => {
          initAudio();
          const cur = RIDES.find((q) => q.id === r.id);
          if (!cur || cur.busy()) return;
          if (Math.hypot(walkState.pos.x - cur.x, walkState.pos.z - cur.z) > cur.r + 1) return;
          cur.go();
        });
        document.body.appendChild(b);
      }
      b.textContent = r.label;
      b.style.display = (pick && pick.id === r.id) ? 'block' : 'none';
    });
  } catch (e) {}
}
setInterval(parkUiTick, 400);


/* ===== v17.44: سواقة المركب + الصيد ===== */
function catchFish() {
  const b = BOAT;
  b.fishing = false;
  fishCount += 1;
  save.fish = (save.fish || 0) + 1;
  persist();
  try { beep(720, 0.09, 'sine', 0.07); setTimeout(() => beep(960, 0.13, 'sine', 0.06), 120); } catch (e) {}
  if (!b.fishMesh) {
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), mat(0x7fc7e8));
    f.scale.set(0.7, 1, 1.9);
    world.add(f);
    b.fishMesh = f;
  }
  b.fishMesh.visible = true;
  b.fishT = 1.0;
  toast('صطدت سمكة! معاك ' + ar(fishCount) + ' سمكة', 2400);
  try { noiseBurst(0.25, 900, 0.9, 0.05); } catch (e) {}
}
function boardBoat() {
  if (mode !== 'walk') return;
  mode = 'boat';
  BOAT.aboard = true;
  BOAT.vel = 0; BOAT.turnVel = 0;
  try { document.body.classList.remove('roomOn'); } catch (e) {}
  try { el.walkPad.classList.remove('hidden'); el.controls.classList.add('hidden'); } catch (e) {}
  showCard('ride', { label: 'تمام، يلا نصطاد' });
  toast('دعاء الركوب — دوس الأسهم عشان تسوق المركب', 3200);
}
function leaveBoat() {
  if (mode !== 'boat') return;
  mode = 'walk';
  BOAT.aboard = false;
  BOAT.fishing = false;
  BOAT.vel = 0; BOAT.turnVel = 0;
  try {
    walkState.pos.x = 116;
    walkState.pos.z = Math.max(-20, Math.min(20, BOAT.z));
    walkState.yaw = Math.PI / 2;
  } catch (e) {}
  toast('نزلت على الشط', 1800);
}
function updateBoat(dt) {
  const b = BOAT;
  const fwd = (keys.gas ? 1 : 0) - (keys.brake ? 1 : 0);
  const turn = (keys.left ? 1 : 0) - (keys.right ? 1 : 0);
  b.vel += (fwd * 7.2 - b.vel) * Math.min(1, dt * 3.6);
  b.turnVel += (turn * 1.5 - b.turnVel) * Math.min(1, dt * 6);
  if (Math.abs(b.vel) < 0.02) b.vel = 0;
  b.yaw += b.turnVel * dt * (Math.abs(b.vel) > 0.25 ? 1 : 0.3);
  b.x += Math.sin(b.yaw) * b.vel * dt;
  b.z += Math.cos(b.yaw) * b.vel * dt;
  b.x = Math.max(124, Math.min(238, b.x));
  b.z = Math.max(-138, Math.min(138, b.z));
  b.bob += dt * (1.5 + Math.abs(b.vel) * 0.25);
  const by = Math.sin(b.bob) * 0.07;
  if (b.mesh) {
    b.mesh.position.set(b.x, by, b.z);
    b.mesh.rotation.y = b.yaw;
    b.mesh.rotation.z = -b.turnVel * 0.07;
  }
  avatar.position.set(b.x, 1.3 + by, b.z);
  avatar.rotation.y = b.yaw;
  /* v17.44: كاميرا المركب أبعد وأعلى — الشراع كان بيغطي الكادر */
  const bx = b.x - Math.sin(b.yaw) * 3.4, bz = b.z - Math.cos(b.yaw) * 3.4;
  const pose = walkCamPose(bx, bz, b.yaw, dt);
  cam.position.lerp(tmpV.set(pose.x, pose.y + 1.6, pose.z), 1 - Math.pow(0.0012, dt));
  if (cam.position.y < 3.2) cam.position.y = 3.2;
  cam.lookAt(b.x, 1.5, b.z);
  if (b.fishing) {
    b.castT -= dt;
    if (b.rod) b.rod.rotation.x = -0.35 - Math.max(0, 0.5 - b.castT) * 0.2;
    if (b.castT <= 0) catchFish();
  }
  if (b.fishT > 0 && b.fishMesh) {
    b.fishT -= dt;
    const t = 1 - Math.max(0, b.fishT);
    const fx = b.x + Math.sin(b.yaw + 1.3) * 1.7, fz = b.z + Math.cos(b.yaw + 1.3) * 1.7;
    b.fishMesh.position.set(fx, 1.1 + Math.sin(t * Math.PI) * 2.1, fz);
    b.fishMesh.rotation.y = t * 9;
    if (b.fishT <= 0) b.fishMesh.visible = false;
  }
}
let boatBtnEl = null, fishBtnEl = null;
function boatUiTick() {
  try {
    if (!boatBtnEl) {
      boatBtnEl = document.createElement('button');
      boatBtnEl.id = 'boatBtn';
      boatBtnEl.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:196px;z-index:60;display:none;' +
        'padding:14px 24px;border-radius:18px;border:2px solid #8fd0ff;background:#0d3350;color:#d8f0ff;' +
        'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
      boatBtnEl.addEventListener('click', () => {
        initAudio();
        if (mode === 'boat') leaveBoat(); else boardBoat();
      });
      document.body.appendChild(boatBtnEl);
    }
    if (!fishBtnEl) {
      fishBtnEl = document.createElement('button');
      fishBtnEl.id = 'fishBtn';
      fishBtnEl.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:250px;z-index:60;display:none;' +
        'padding:14px 24px;border-radius:18px;border:2px solid #ffd75e;background:#12403a;color:#ffe9a8;' +
        'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
      fishBtnEl.addEventListener('click', () => {
        initAudio();
        if (BOAT.fishing) { toast('لسه… استنى شوية', 1400); return; }
        BOAT.fishing = true;
        BOAT.castT = 3 + Math.random() * 3;
        toast('رميت الصنارة — استنى السمك', 1600);
        try { noiseBurst(0.2, 700, 1.0, 0.05); } catch (e) {}
      });
      document.body.appendChild(fishBtnEl);
    }
    if (mode === 'boat') {
      boatBtnEl.textContent = 'انزل على الشط';
      boatBtnEl.style.display = 'block';
      fishBtnEl.style.display = 'block';
      fishBtnEl.textContent = BOAT.fishing ? 'السمك جاي…' : 'ارمي الصنارة';
    } else if (mode === 'walk' && Math.hypot(walkState.pos.x - BOAT.x, walkState.pos.z - BOAT.z) < 8) {
      boatBtnEl.textContent = 'اركب المركب';
      boatBtnEl.style.display = 'block';
      fishBtnEl.style.display = 'none';
    } else {
      boatBtnEl.style.display = 'none';
      fishBtnEl.style.display = 'none';
    }
  } catch (e) {}
}
setInterval(boatUiTick, 350);

/* ===== v17.44: ركوب الجمل ===== */
let camelRide = null;
let camelBtnEl = null;
function camelUiTick() {
  try {
    if (!camelBtnEl) {
      camelBtnEl = document.createElement('button');
      camelBtnEl.id = 'camelBtn';
      camelBtnEl.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:196px;z-index:60;display:none;' +
        'padding:14px 24px;border-radius:18px;border:2px solid #e8c76a;background:#3d2f14;color:#ffe9a8;' +
        'font:800 17px/1 NaskhLocal, "Noto Naskh Arabic", system-ui, sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.45)';
      camelBtnEl.addEventListener('click', () => {
        initAudio();
        if (camelRide) { camelRide = null; mode = 'walk'; toast('نزلت من على الجمل', 1800); return; }
        const near = CAMELS.find((c) => Math.hypot(walkState.pos.x - c.g.position.x, walkState.pos.z - c.g.position.z) < 14);
        if (!near) return;
        camelRide = { c: near, t: 0 };
        showCard('ride', { label: 'تمام، يلا بينا' });
        toast('دعاء الركوب — يلا بينا على الجمل', 2600);
      });
      document.body.appendChild(camelBtnEl);
    }
    if (camelRide) {
      camelBtnEl.textContent = 'انزل من الجمل';
      camelBtnEl.style.display = 'block';
    } else if (mode === 'walk' && CAMELS.some((c) => Math.hypot(walkState.pos.x - c.g.position.x, walkState.pos.z - c.g.position.z) < 14)) {
      camelBtnEl.textContent = 'اركب الجمل';
      camelBtnEl.style.display = 'block';
    } else {
      camelBtnEl.style.display = 'none';
    }
  } catch (e) {}
}
setInterval(camelUiTick, 350);

function zebraTick(dt) {
  const t = performance.now() / 1000;
  ZWALK.forEach((w, i) => {
    const carGreen = w.axis === 'z' ? TL.nsState : TL.ewState;
    const walk = carGreen === 'r';
    if (walk) {
      w.t += (w.speed / (w.half * 2)) * dt * w.dir;
      if (w.t > 1.15) { w.t = 1.15; w.dir = -1; }
      if (w.t < -0.15) { w.t = -0.15; w.dir = 1; }
    }
    const off = (w.t * 2 - 1) * w.half;
    const zOff = (i % 3 - 1) * 0.9;
    if (w.axis === 'z') w.mesh.position.set(w.cx + off, 0, w.cz + w.band + zOff);
    else w.mesh.position.set(w.cx + w.band + zOff, 0, w.cz + off);
    w.mesh.rotation.y = w.axis === 'z' ? (w.dir > 0 ? Math.PI / 2 : -Math.PI / 2) : (w.dir > 0 ? 0 : Math.PI);
    w.mesh.position.y = Math.abs(Math.sin(t * 6 + i)) * 0.03;
  });
}

const UI_API = {
  eidMelody: () => eidMelody(),
  eidPrayer: () => eidPrayer(),
  openCustoms: () => openCustoms(),
  takbirToggle: () => takbirToggle(),
  showCustom: (i) => showCustom(i),
  camSnap: () => { snapWalkCam(); return 1; },
};
window.__game = UI_API;
/* v17.37: حالة اللعبة للصفحة (الريلود بيتأجل لو فيه بطاقة أو ذكر شغال) */
window.__appState = () => { try { return { card: !!cardOpen, audio: !!(typeof dhikrAudioOn === 'function' && dhikrAudioOn()) }; } catch (e) { return { card: false, audio: false }; } };
const DBG_API = {
  quizAll: () => ADHKAR.adhkar.map((d) => quizQuestionText(d)),
  press: (k, ms) => { keys[k] = true; setTimeout(() => { keys[k] = false; }, ms || 600); return k; },
  /* v17.59: طريق تيست سريع لمهام الطوارئ — dev بس (localhost) */
  missionIds: () => missionList().map((m) => m.id),
  renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geoms: renderer.info.memory.geometries, tex: renderer.info.memory.textures }),
  emg: (id) => { save.missionId = id; try { persist(); } catch (e) {} try { emgReset(); } catch (e) {} return activeMission().id; },
  emgGo: (id) => {
    const m = missionList().find((x) => x.id === id);
    if (!m) return 'noid';
    save.missionId = id;
    try { persist(); } catch (e) {}
    const v = m.vehicle || 'amb';
    try { setVehicleType(v); } catch (e) {}
    try { if (mode !== 'drive') enterVehicle(); } catch (e) {}
    try { emgReset(); } catch (e) {}
    return { id, vehicle: v, mode, active: activeMission().id };
  },
  emgState: () => ({ active: activeMission().id, mode, vehicle: activeVehicle, patientAboard: !!(EMG.patient && EMG.patient.aboard), fireOut: !!(EMG.fire && EMG.fire.out), thiefCaught: !!(EMG.thief && EMG.thief.caught) }),
  keysNow: () => ({ gas: !!keys.gas, brake: !!keys.brake, left: !!keys.left, right: !!keys.right }),
  enterCar: () => { try { enterVehicle(); return mode; } catch (e) { return 'err:' + e.message; } },
  exitCar: () => { try { dismount(); return mode; } catch (e) { return 'err:' + e.message; } },
  quizOne: (id) => { const d = byId[id]; return d ? quizQuestionText(d) : ''; },
  quizShorts: () => ADHKAR.adhkar.map((d) => ({ id: d.id, short: d.short || d.title })),
  quizFull: () => ADHKAR.adhkar.map((d) => ({ id: d.id, text: d.text || d.short || d.title, situation: d.situation })),
  quizTitles: () => ADHKAR.adhkar.map((d) => ({ id: d.id, t: d.title || d.short, situation: d.situation })),
  quizStart: () => { startQuiz(); return true; },
  openCard: (id) => { showCard(id); return !!el.card && !el.card.classList.contains('hidden'); },
  walkPos: () => ({ x: +walkState.pos.x.toFixed(3), z: +walkState.pos.z.toFixed(3), yaw: +walkState.yaw.toFixed(3), solid: pointInSolid(walkState.pos.x, walkState.pos.z, 0.4) }),
  carPos2: () => ({ x: +carState.pos.x.toFixed(2), z: +carState.pos.z.toFixed(2), yaw: +carState.yaw.toFixed(2), mode }),
  ramadanDeco: () => (ramadanGroup ? ramadanGroup.children.length : -1),
  ramadanVisible: () => (ramadanGroup ? ramadanGroup.visible : null),
  takeEidiya: () => takeEidiya(),
  eidMorning: () => eidMorning(),
  takbirStop: () => takbirStop(),
  card: (id) => showCard(id),
  morningStart: () => morningStart(),
  morningStars: () => { const m = morningState(); return { stars: m.stars || 0, on: !!m.on, step: m.step, title: (activeMission() || {}).id || '' }; },
  missionDef: (id) => { const m = missionList().find((x) => x.id === id); return m ? { id: m.id, title: m.title, steps: (m.steps || []).length, vehicle: m.vehicle || null } : null; },
  stepNow: () => {
    const m = morningState(); const st = missionSteps()[m.step] || null;
    let pl = null; try { pl = st ? stepPlace(st) : null; } catch (e) {}
    return { on: !!m.on, step: m.step, near: (() => { try { return stepNear(); } catch (e) { return 'err'; } })(),
      mode, veh: activeVehicle, label: st ? (st.label || st.where || '') : null,
      title: st ? ((byId[st.dhikr] || {}).title || '') : null, cardId: st ? (st.card || st.dhikr || '') : null,
      place: pl ? { x: +pl.x.toFixed(1), z: +pl.z.toFixed(1), room: !!pl.room } : null,
      car: { x: +carState.pos.x.toFixed(1), z: +carState.pos.z.toFixed(1) } };
  },
  cycleDiff: () => cycleDiff(),
  setClock: (m) => { clockMin = ((m % 1440) + 1440) % 1440; try { updateHudClock(); updateDayNight(); } catch (e) {} return clockMin; },
  diff: () => diffName(),
  missions: () => missionList().map((m) => m.id),
  steps: (id) => { const mm = missionList().find((x) => x.id === id); if (mm) openSteps(mm); return !!mm; },
  setAudience: (v) => setAudience(v),
  audience: () => audienceNow(),
  setMission: (id) => { save.missionId = id; const m = morningState(); m.on = false; m.step = 0; morningPass = false; persist(); renderMissions(); morningHud(); return activeMission().id; },
  morningState: () => morningState(),
  setEidDay: (v) => { eidDay = !!v; save.eidDay = !!v; persist(); return eidDay; },
  setRamadan: (v) => setRamadan(v),
  iftarNow: () => iftarNow(),
  get mode() { return mode; },
  get stars() { return starsCollected; },
  get points() { return points; },
  get learned() { return [...learned]; },
  get cardOpen() { return cardOpen; },
  get fps() { return lastFps; },
  safeSpot: (x, z) => nearestSafeSpot(x, z),
  carPos: () => ({ x: carState.pos.x, z: carState.pos.z, yaw: carState.yaw, speed: carState.speed }),
  vehicle: () => activeVehicle,
  alt: () => carState.alt,
  setAlt: (n) => { carState.alt = clamp(n || 0, 0, 42); return carState.alt; },
  swap: () => swapVehicle(),
  setVehicleType: (v) => setVehicleType(v),
  /* v17.50 */
  spots: (gid) => (typeof ZONE_SPOTS !== 'undefined' ? (ZONE_SPOTS[gid] || null) : null),
  spotIds: () => (typeof ZONE_SPOTS !== 'undefined' ? Object.keys(ZONE_SPOTS) : []),
  taxiState: () => (typeof TAXI !== 'undefined' ? { phase: TAXI.phase, label: TAXI.label, mode, x: +carState.pos.x.toFixed(1), z: +carState.pos.z.toFixed(1), wx: +walkState.pos.x.toFixed(1), wz: +walkState.pos.z.toFixed(1), dest: TAXI.dest, pi: TAXI.pi, snaps: TAXI.snaps || 0, dDest: TAXI.dest ? +Math.hypot(TAXI.dest.x - carState.pos.x, TAXI.dest.z - carState.pos.z).toFixed(1) : null } : null),
  zoneTraffic: () => (typeof ZTRAFFIC !== 'undefined' ? ZTRAFFIC.map((t) => ({ x: +t.m.position.x.toFixed(1), z: +t.m.position.z.toFixed(1), v: +t.speed.toFixed(1) })) : []),
  ladder: () => (typeof ZONE_LADDERS !== 'undefined' && ZONE_LADDERS[0] ? +ZONE_LADDERS[0].lad.position.z.toFixed(2) : null),
  traceCar: (on) => {
    if (on && !carState.pos.__patched) {
      const origSet = carState.pos.set.bind(carState.pos);
      carState.pos.set = function (...a) { if (window.__carTrace) window.__carTrace.push((new Error().stack || '').split('\n').slice(1, 5).join(' | ')); return origSet(...a); };
      carState.pos.__patched = true;
    }
    window.__carTrace = on ? [] : null;
    return !!on;
  },
  carTrace: () => (window.__carTrace || []).slice(-14),
  carPos: () => ({ x: +carState.pos.x.toFixed(1), z: +carState.pos.z.toFixed(1), mode, phase: (typeof TAXI !== 'undefined' ? TAXI.phase : null) }),
  prayNow: () => { try { goPrayNow(); return true; } catch (e) { return String(e && e.message); } },
  mosque: () => ({ x: +MOSQUE.x.toFixed(1), z: +MOSQUE.doorZ.toFixed(1) }),
  lms: (gid) => (RAIL.zones[gid] ? RAIL.zones[gid].lm.map((l) => ({ name: l.name, type: l.type, x: +l.x.toFixed(1), z: +l.z.toFixed(1) })) : null),
  scanFlat: (r, minW) => {
    const p = walkState.pos; const out = [];
    const MW = minW || 6;
    world.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      const g2 = o.geometry.parameters || {};
      const w = g2.width || g2.radiusTop || 0, h = g2.height || 0, d = g2.depth || 0;
      if (Math.max(w, d) < MW) return;
      const wp = new THREE.Vector3(); o.getWorldPosition(wp);
      const dist = Math.hypot(wp.x - p.x, wp.z - p.z);
      if (dist > r) return;
      const col = o.material && o.material.color ? o.material.color.getHexString() : '';
      out.push({ t: o.geometry.type, x: +wp.x.toFixed(1), y: +wp.y.toFixed(2), z: +wp.z.toFixed(1), w: +w.toFixed(1), h: +h.toFixed(1), d: +d.toFixed(1), col, dist: +dist.toFixed(1) });
    });
    return out.sort((a, b) => a.dist - b.dist).slice(0, 25);
  },
  /* v17.72: أي ميش تحت نقطة على الشاشة — للبحث عن البلوك الزيتوني */
  pick: (nx, ny) => {
    try {
      const rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2(nx, ny), cam);
      const hits = rc.intersectObjects(world.children, true);
      return hits.slice(0, 6).map((h) => {
        const o = h.object, g = o.geometry;
        if (g && !g.boundingBox) { try { g.computeBoundingBox(); } catch (e) {} }
        const bb = g && g.boundingBox;
        const m = o.material;
        let vc = null;
        try {
          const ca = g && g.attributes && g.attributes.color;
          if (ca && h.face) vc = [ca.getX(h.face.a), ca.getY(h.face.a), ca.getZ(h.face.a)]
            .map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');
        } catch (e) {}
        let tri = null;
        try {
          const pa = g && g.attributes && g.attributes.position;
          if (pa && h.face) {
            const e2 = o.matrixWorld.elements;
            tri = [h.face.a, h.face.b, h.face.c].map((i) => {
              const x = pa.getX(i), y = pa.getY(i), z = pa.getZ(i);
              return [+(e2[0] * x + e2[4] * y + e2[8] * z + e2[12]).toFixed(2),
                +(e2[1] * x + e2[5] * y + e2[9] * z + e2[13]).toFixed(2),
                +(e2[2] * x + e2[6] * y + e2[10] * z + e2[14]).toFixed(2)];
            });
          }
        } catch (e) {}
        return { d: +h.distance.toFixed(2), t: g ? g.type : '', col: m && m.color ? m.color.getHexString() : '', vc, tri,
          basic: !!(m && m.type === 'MeshBasicMaterial'),
          pt: [+h.point.x.toFixed(2), +h.point.y.toFixed(2), +h.point.z.toFixed(2)],
          p: [+o.position.x.toFixed(1), +o.position.y.toFixed(1), +o.position.z.toFixed(1)],
          sz: bb ? [+(bb.max.x - bb.min.x).toFixed(1), +(bb.max.y - bb.min.y).toFixed(1), +(bb.max.z - bb.min.z).toFixed(1)] : null };
      });
    } catch (e) { return [{ err: e.message }]; }
  },
  hideHud: (on) => {
    [...document.body.children].forEach((e) => {
      if (e.tagName === 'CANVAS') return;
      e.style.visibility = on === false ? '' : 'hidden';
    });
    return true;
  },
  /* v17.72: مسح أي سطح عريض ورفيع عالي — للبحث عن البلوك الزيتوني اللي الناشر شافه */
  slabs: (minWide, maxThin) => {
    const MW = minWide || 10, MT = maxThin || 1.6, out = [];
    world.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      const g = o.geometry;
      if (!g.boundingBox) { try { g.computeBoundingBox(); } catch (e) { return; } }
      const bb = g.boundingBox; if (!bb) return;
      const e = o.matrixWorld.elements;
      let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9, mnz = 1e9, mxz = -1e9;
      const cs = [[bb.min.x, bb.min.y, bb.min.z], [bb.max.x, bb.min.y, bb.min.z], [bb.min.x, bb.max.y, bb.min.z], [bb.max.x, bb.max.y, bb.min.z], [bb.min.x, bb.min.y, bb.max.z], [bb.max.x, bb.min.y, bb.max.z], [bb.min.x, bb.max.y, bb.max.z], [bb.max.x, bb.max.y, bb.max.z]];
      for (const c of cs) {
        const wx = e[0] * c[0] + e[4] * c[1] + e[8] * c[2] + e[12];
        const wy = e[1] * c[0] + e[5] * c[1] + e[9] * c[2] + e[13];
        const wz = e[2] * c[0] + e[6] * c[1] + e[10] * c[2] + e[14];
        if (wx < mnx) mnx = wx; if (wx > mxx) mxx = wx;
        if (wy < mny) mny = wy; if (wy > mxy) mxy = wy;
        if (wz < mnz) mnz = wz; if (wz > mxz) mxz = wz;
      }
      const sx = mxx - mnx, sy = mxy - mny, sz = mxz - mnz;
      if (Math.max(sx, sz) < MW || sy > MT || mxy < 1.2) return;
      const m = o.material;
      out.push({ t: g.type, col: m && m.color ? m.color.getHexString() : '', vis: o.visible !== false,
        top: +mxy.toFixed(2), bot: +mny.toFixed(2), x: +((mxx + mnx) / 2).toFixed(1), z: +((mxz + mnz) / 2).toFixed(1),
        sx: +sx.toFixed(1), sy: +sy.toFixed(2), sz: +sz.toFixed(1) });
    });
    return out.sort((a, b) => b.top - a.top).slice(0, 60);
  },
  zoneTask: (gid) => { const z = RAIL.zones[gid]; return z && z.task ? { x: z.task.x, z: z.task.z, id: z.task.id, done: valuesDone.has(z.task.id) } : null; },
  zoneHome: (gid) => { const z = RAIL.zones[gid]; return z && z.home ? { x: z.home.x, z: z.home.z } : null; },
  crowdAt: (x, z) => {
    let n15 = 0, n30 = 0; const near = [];
    peds.forEach((p, i) => {
      const d = Math.hypot(p.mesh.position.x - x, p.mesh.position.z - z);
      if (d < 15) n15++;
      if (d < 30) { n30++; near.push({ i, d: +d.toFixed(1), vis: !!p.mesh.visible }); }
    });
    return { n15, n30, total: peds.length, near: near.sort((a, b) => a.d - b.d).slice(0, 30) };
  },
  emg: () => ({
    mission: (emgMission() || {}).id || null,
    aboard: EMG.patient.aboard,
    fireOut: EMG.fire.out, fireT: +(EMG.fire.outT || 0).toFixed(2),
    thief: { x: +EMG.thief.at.x.toFixed(1), z: +EMG.thief.at.z.toFixed(1), caught: EMG.thief.caught },
    justice: EMG.justice.phase,
    places: { patient: EMG.patient.at, hospital: EMG.hospital, fire: EMG.fire.at, wronged: EMG.wronged.at, wrongdoer: EMG.wrongdoer.at },
    vis: {
      patient: !!(EMG.patient.mesh && EMG.patient.mesh.visible),
      fire: !!(EMG.fire.mesh && EMG.fire.mesh.visible),
      thief: !!(EMG.thief.mesh && EMG.thief.mesh.visible),
      wronged: !!(EMG.wronged.mesh && EMG.wronged.mesh.visible),
      wrongdoer: !!(EMG.wrongdoer.mesh && EMG.wrongdoer.mesh.visible),
    },
  }),
  siren: () => { sirenSound(); return activeVehicle; },
  pedPos: (i) => { const p = peds[i]; if (!p || !p.mesh) return null; return { x: +p.mesh.position.x.toFixed(1), z: +p.mesh.position.z.toFixed(1), vis: !!p.mesh.visible, zone: p.zone || null }; },
  pedCount: () => peds.length,
  zoneHome: (id) => { const z = RAIL.zones[id]; return z && z.home ? { x: z.home.x, z: z.home.z } : null; },
  gotoGov: async (id) => { try { await loadGovs(); airArrive(id, false); return RAIL.zones[id] ? 'ok' : 'no'; } catch (e) { return 'ERR ' + e.message; } },
  pray: () => ({ on: PRAY.on, t: +PRAY.t.toFixed(2), mode, anim: !!window.__prayAnimOn }),
  hideMarker: () => { try { if (mMarkWorld) mMarkWorld.visible = false; if (mMarkRoom) mMarkRoom.visible = false; } catch (e) {} return true; },
  lmCam: (px, py, pz, tx, ty, tz) => { window.__lmCam = { px, py, pz, tx, ty, tz }; return window.__lmCam; },
  camNow: () => ({ x: +cam.position.x.toFixed(2), y: +cam.position.y.toFixed(2), z: +cam.position.z.toFixed(2), lm: !!window.__lmCam }),
  vehicles: () => VEH_ORDER.slice(),
  stepNear: () => stepNear(),
  enter: () => enterVehicle(),
  dismount: () => dismount(),
  press: (k, v) => { keys[k] = v; },
  tapAction: () => { if (actionFn) actionFn(); },
  teleport: (x, z, yaw) => { carState.pos.set(x, 0, z); carState.speed = 0; if (typeof yaw === 'number') carState.yaw = yaw; },
  walkTo: (x, z, yaw) => { walkState.pos.set(x, 0, z); if (typeof yaw === 'number') walkState.yaw = yaw; },
  walkPos: () => ({ x: walkState.pos.x, z: walkState.pos.z, yaw: walkState.yaw }),
  camDbg: () => { const q = walkCamPose(walkState.pos.x, walkState.pos.z, walkState.yaw, 0); return { pose: { x: +q.x.toFixed(2), y: +q.y.toFixed(2), z: +q.z.toFixed(2) }, off: +walkCamOff.toFixed(2), cam: { x: +cam.position.x.toFixed(2), y: +cam.position.y.toFixed(2), z: +cam.position.z.toFixed(2) }, mode }; },
  camProbe: (px, pz, yaw) => {
    const y2 = yaw + 0;
    const bx = px - Math.sin(y2) * CAM_DIST, bz = pz - Math.cos(y2) * CAM_DIST;
    const raw = CAM_DIST * camRayT(px, pz, bx, bz, 0.5);
    const cands = [];
    for (let k = 0; k < 12; k++) {
      const a = y2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (Math.PI / 6);
      for (const r of [4.6, 3.4, 2.3]) {
        const qx = px - Math.sin(a) * r, qz = pz - Math.cos(a) * r;
        cands.push({ k, r, solid: pointInSolid(qx, qz, 0.35), ray: +camRayT(px, pz, qx, qz, 0.45).toFixed(2) });
      }
    }
    return { dist: CAM_DIST, raw: +raw.toFixed(2), playerSolid: pointInSolid(px, pz, 0.3), clear: cands.filter((c) => !c.solid && c.ray > 0.92).slice(0, 6), n: cands.filter((c) => !c.solid && c.ray > 0.92).length };
  },
  collidersAt: (x, z, pad) => colliders.filter((c) => x > c.minX - (pad || 0) && x < c.maxX + (pad || 0) && z > c.minZ - (pad || 0) && z < c.maxZ + (pad || 0)).map((c) => [+c.minX.toFixed(1), +c.maxX.toFixed(1), +c.minZ.toFixed(1), +c.maxZ.toFixed(1)]),
  camAudit: (list) => {
    const out = [];
    const px = walkState.pos.x, pz = walkState.pos.z, py = walkState.yaw, po = walkCamOff;
    for (const [x, z, yaw] of list) {
      if (pointInSolid(x, z, 0.1)) continue;
      walkCamOff = 0;
      const q = walkCamPose(x, z, yaw, 0);
      const low = slabAbove(q.x, q.z, q.y);
      const band = low !== null && low - q.y < 1.15;
      const inside = pointInSolid(q.x, q.z, 0.05);
      if (band || inside) out.push({ x, z, yaw, camY: +q.y.toFixed(2), slab: low, inside });
    }
    walkState.pos.x = px; walkState.pos.z = pz; walkState.yaw = py; walkCamOff = po;
    return { checked: list.length, bad: out.length, slabs: slabs.length, sample: out.slice(0, 8) };
  },
  adhan: () => adhanStateNow(),
  enterMosqueNow: () => { try { enterMosque(); } catch (e) { return 'ERR ' + e.message; } return adhanStateNow(); },
  stopAdhan: () => { stopAdhan(); return adhanStateNow(); },
  camPoseAt: (x, z, yaw) => { const o = walkCamOff; walkCamOff = 0; const q = walkCamPose(x, z, yaw, 0); walkCamOff = o; return { x: +q.x.toFixed(2), y: +q.y.toFixed(2), z: +q.z.toFixed(2) }; },
  camCheck: () => { const v = tmpV.set(avatar.position.x, 1.0, avatar.position.z).project(cam); const inside = pointInSolid(cam.position.x, cam.position.z, 0.05); return { ndc: { x: +v.x.toFixed(2), y: +v.y.toFixed(2), z: +v.z.toFixed(2) }, inside, dist: +cam.position.distanceTo(avatar.position).toFixed(2), cam: { x: +cam.position.x.toFixed(2), y: +cam.position.y.toFixed(2), z: +cam.position.z.toFixed(2) } }; },
  camPos: () => ({ x: +cam.position.x.toFixed(2), y: +cam.position.y.toFixed(2), z: +cam.position.z.toFixed(2) }),
  keysNow: () => ({ ...keys }),
  ui: () => ({
    controls: !el.controls.classList.contains('hidden'),
    walkPad: !el.walkPad.classList.contains('hidden'),
    mountBtn: !el.mountBtn.classList.contains('hidden'),
    hornBtn: !el.hornBtn.classList.contains('hidden'),
    exitBtn: !el.exitBtn.classList.contains('hidden'),
    actLbl: el.actionBtn.classList.contains('hidden') ? null : el.actionBtn.textContent,
  }),
  quizState: () => ({ i: quizState.i, correct: quizState.correct, q: quizState.qs[quizState.i] }),
  chunks: () => [...chunkMap.keys()],
  perf: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geoms: renderer.info.memory.geometries, tex: renderer.info.memory.textures, chunks: chunkMap.size }),
  surface: (x, z) => ({ y: +surfaceY(x, z).toFixed(2), on: !!onBridge(x, z), avatarY: +avatar.position.y.toFixed(2), carY: +car.position.y.toFixed(2) }),
  bridges: () => BRIDGES.length,
  clampTest: (px, pz, x, z) => { const p = { x, z }; const blocked = bridgeClamp(p, px, pz); return { blocked, x: +p.x.toFixed(2), z: +p.z.toFixed(2), sy: +surfaceY(p.x, p.z).toFixed(2) }; },
  fps: () => lastFps,
  chunkOf: (x) => Math.round(x / CHUNK),
  rightAnswerId: () => quizState.qs[quizState.i],
  setClock: (m) => { clockMin = m; updateHudClock(); updateDayNight(); },
  nightFactor: () => 1 - clamp((Math.sin(((clockMin % 1440) / 1440) * Math.PI * 2 - Math.PI / 2) + 0.18) * 2.6, 0, 1),
  clock: () => clockMin,
  prayer: () => (prayerDue ? prayerDue.name : null),
  prayerTimes: () => ({ ...(window.__prayerTimes || {}), list: PRAYERS.map((p) => p.name + '=' + p.at) }),
  firePrayer: () => { try { firePrayer(); return true; } catch (e) { return 'ERR ' + e.message; } },
  prayerBarShown: () => !el.prayerBar.classList.contains('hidden'),
  prayerDoneShown: () => !el.prayerDone.classList.contains('hidden'),
  timeUp: () => { prayerTimeUp(); return mode; },
  goPrayNow: () => { goPrayNow(); return mode; },
  closePrayerDone: () => { closePrayerDone(); return mode; },
  prayerStopShown: () => !el.prayerStop.classList.contains('hidden'),
  storage: () => LS.all(),
  uiState: () => ({ mode, ctrl: !el.controls.classList.contains('hidden'), walk: !el.walkPad.classList.contains('hidden'), exit: !el.exitBtn.classList.contains('hidden'), fade: el.fade.classList.contains('on'), stop: !el.prayerStop.classList.contains('hidden'), done: !el.prayerDone.classList.contains('hidden') }),
  fadeOn: () => el.fade.classList.contains('on'),
  shopOpen2: () => !el.shopPanel.classList.contains('hidden'),
  openSvc: (id) => { const sv = SERVICES.find((x) => x.id === id); if (sv) openService(sv); return !!sv; },
  vehicle: () => activeVehicle,
  forcePrayer: () => { nextPrayerIdx = 3; clockMin = PRAYERS[3].at - 0.5; },
  forceDhuhr: () => { nextPrayerIdx = 1; clockMin = PRAYERS[1].at - 0.5; updateHudClock(); return PRAYERS[1].name; },
  prayed: () => prayedCount,
  roomView: () => roomView,
  door: () => (car.userData.door ? car.userData.door.rotation.y : null),
  openDoor: () => openCarDoor(),
  peds: () => peds.length,
  bumps: () => bumpCount,
  job: () => ({ active: job.active, done: job.done, need: job.need, target: job.target }),
  hasanat: () => ({ hasanat, points, dayNum }),
  parentAsk: () => { parentAsk(true); return parentState.cur ? parentState.cur.line : null; },
  school: () => ({ open: schoolOpenTime(), report: reportText(), homework: save.homework === dayNum, clock: Math.round(clockMin) }),
  life: () => ({ hunger: Math.round(hunger), energy: Math.round(energy) }),
  gender: () => ({ gender, girl: isGirl() }),
  finishPrayer: () => {
    const was = prayerDue ? prayerDue.name : null;
    prayerDue = null; prayerGrace = 0;
    try { el.prayerBar.classList.add('hidden'); document.body.classList.remove('prayerOn'); } catch (e) {}
    if (window.__prayerRemindT) { clearTimeout(window.__prayerRemindT); window.__prayerRemindT = null; }
    if (window.__prayerFadeT) { clearTimeout(window.__prayerFadeT); window.__prayerFadeT = null; }
    nextPrayerIdx = (nextPrayerIdx + 1) % PRAYERS.length;
    return { was, next: PRAYERS[nextPrayerIdx].name };
  },
  prayerCadence: () => ({ cadenceSec: PRAYER_CADENCE_MS / 1000, firstSec: PRAYER_FIRST_MS / 1000, nextInSec: +((prayerNextAtMs - adhanNow()) / 1000).toFixed(1), idx: nextPrayerIdx }),
  adhanSpacing: () => ({ gapSec: ADHAN_MIN_GAP_MS / 1000, leftSec: +(adhanGapLeftMs() / 1000).toFixed(1), deferred: adhanDeferred, log: adhanLog.slice() }),
  adhanOffset: (ms) => { adhanClockOffset = ms || 0; return adhanClockOffset; },
  adhanLogNow: () => adhanLog.slice(),
  nextPrayer: () => ({ idx: nextPrayerIdx, name: PRAYERS[nextPrayerIdx] ? PRAYERS[nextPrayerIdx].name : null, at: PRAYERS[nextPrayerIdx] ? PRAYERS[nextPrayerIdx].at : null, clock: +clockMin.toFixed(1), due: prayerDue ? prayerDue.name : null }),
  triggerNextPrayer: () => {
    if (prayerDue) {
      prayerDue = null; prayerGrace = 0;
      try { el.prayerBar.classList.add('hidden'); document.body.classList.remove('prayerOn'); } catch (e) {}
      if (window.__prayerRemindT) { clearTimeout(window.__prayerRemindT); window.__prayerRemindT = null; }
    }
    nextPrayerIdx = (nextPrayerIdx + 1) % PRAYERS.length;
    clockMin = PRAYERS[nextPrayerIdx].at + 1;
    prayerNextAtMs = adhanNow();
    return { idx: nextPrayerIdx, name: PRAYERS[nextPrayerIdx].name, at: PRAYERS[nextPrayerIdx].at, clock: +clockMin.toFixed(1), leftSec: +(adhanGapLeftMs() / 1000).toFixed(1) };
  },
  avatarKind: () => (avatar && avatar.userData ? avatar.userData.kind : null),
  femTest: (s) => fem(s),
  prayerBtnText: () => { const b = document.getElementById('prayerGo'); return b ? b.textContent : null; },
  fem: (x) => fem(x),
  toastText: () => (el.toast ? el.toast.textContent : null),
  actionLabel: () => (el.actionBtn.classList.contains('hidden') ? null : el.actionBtn.textContent),
  setGender: (g) => { setGender(g, true); return gender; },
  pickGender: (g) => { pickGender(g); return gender; },
  prayHome: () => { prayAtHome(); return true; },
  prayerTitle: () => (el.prayerDoneTitle ? el.prayerDoneTitle.textContent : null),
  day: () => ({ dayNum, weekday: WEEK_AR[weekdayIdx()], friday: isFriday(), sadaqah: lastSadaqahDay === dayNum, rahm: lastRahmDay === dayNum }),
  sadaqah: () => { sadaqahGive(); return { points, hasanat, done: lastSadaqahDay === dayNum }; },
  ramadan: () => ({ on: ramadan, day: ramadanDay, fasting: isFasting(), iftar: lastIftarDay === ramadanDay }),
  zakat: () => ({ wallet, due: zakatDue(), nisab: NISAB }),
  payZakat: () => { payZakat(); return { wallet, hasanat, points }; },
  setRamadan: (on) => { setRamadan(on); return { on: ramadan, day: ramadanDay }; },
  setRamadanDay: (n) => { ramadanDay = n; save.ramadanDay = n; persist(); updateFastHud(); return ramadanDay; },
  iftar: () => { iftarNow(); return { points, hasanat, fasting: isFasting() }; },
  granny: () => { greetGranny(); return { points, hasanat, done: lastRahmDay === dayNum }; },
  setDay: (n) => { dayNum = n; save.dayNum = n; saveScore(); return WEEK_AR[weekdayIdx()]; },
  money: () => ({ wallet, bills: billsDue, points, hasanat }),
  setVals: (o) => { if (o && typeof o.points === 'number') points = o.points; if (o && typeof o.hasanat === 'number') hasanat = o.hasanat; if (o && typeof o.wallet === 'number') wallet = o.wallet; updateHud(); return { points, hasanat, wallet }; },
  replaceNow: () => { const before = el.toast.getBoundingClientRect(); placeToastSafe(); const r = el.toast.getBoundingClientRect(); return { before: [Math.round(before.left), Math.round(before.top), Math.round(before.right), Math.round(before.bottom)], after: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)], ow: el.toast.offsetWidth, oh: el.toast.offsetHeight }; },
  toastDbg: () => { const t = el.toast.getBoundingClientRect(); const out = {}; ['hud','lifeCard','miniMapWrap','walkPad','actionBtn','mountBtn','litterBtn','placeBar','prayerBar','goalBar'].forEach((id) => { const e = document.getElementById(id); if (!e) { out[id] = 'missing'; return; } const r = e.getBoundingClientRect(); out[id] = [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), e.classList.contains('hidden') ? 'hidden' : 'on']; }); return { toast: [Math.round(t.left), Math.round(t.top), Math.round(t.right), Math.round(t.bottom)], style: { top: el.toast.style.top, left: el.toast.style.left }, show: el.toast.classList.contains('show'), boxes: out }; },
  valueLeft: () => valueLeft().map((m) => ({ id: m.id, place: m.place, label: m.label, title: m.title })),
  valueState: () => ({ done: [...valuesDone], left: valueLeft().length, total: VALUE_MISSIONS.length, points }),
  doValue: (id) => { const m = VALUE_MISSIONS.find((x) => x.id === id); if (!m) return 'no mission'; showValueCard(m); return m.title; },
  closeValue: () => { if (cardOpen) { closeCard(); return 'closed'; } return 'notopen'; },
  nearValue: (x, z) => { const m = nearestValueMission({ x, z }); return m ? m.id : null; },
  roomTest: (v) => { try { setRoomView(v); } catch (e) { return 'ERR ' + e.message; } return v; },
  homeActs: () => Array.prototype.map.call(document.querySelectorAll('#homeActs button'), (b) => b.textContent),
  cardNow: () => ({ open: cardOpen, title: (document.getElementById('cardTitle') || {}).textContent, text: ((document.getElementById('cardText') || {}).textContent || '').slice(0, 120) }),
  goalClear: () => { setGoal(null); const g2 = document.getElementById('goalBar'); return { hidden: g2.classList.contains('hidden'), empty: g2.innerHTML === '', disp: getComputedStyle(g2).display }; },
  goalEmpty: () => { const g2 = document.getElementById('goalBar'); return { hidden: g2.classList.contains('hidden'), empty: g2.innerHTML === '', disp: getComputedStyle(g2).display }; },
  quranState: () => ({ surah: QURAN[qSurah].name, idx: qSurah, ayah: qAyah, playing: qPlaying, src: (qAudio.src || '').split('/').pop(), t: +(qAudio.currentTime || 0).toFixed(2), dur: +(qAudio.duration || 0).toFixed(2), vol: qVol, panel: !document.getElementById('playerPanel').classList.contains('hidden') }),
  quranOpen: () => { openPlayer(); return true; },
  quranPlay: () => { qPlay(); return true; },
  quranPause: () => { qPause(); return true; },
  quranNext: () => { qNextSurah(); return QURAN[qSurah].name; },
  openSvc: (id) => { const s = SERVICES.find((x) => x.id === id); if (!s) return 'no svc'; openService(s); return s.items.map((i) => i.label); },
  panelRows: () => Array.prototype.map.call(document.querySelectorAll('.svcRow'), (b) => b.textContent.trim()).slice(0, 12),
  clickRow: (txt) => { const b = [...document.querySelectorAll('.svcRow')].find((x) => x.textContent.includes(txt)); if (!b) return 'no row'; b.click(); return 'ok'; },
  setEnergy: (v) => { energy = Math.max(0, Math.min(100, v)); updateHud(); updateGoalHint(); return energy; },
  pharmState: () => ({ energy, goal: document.getElementById('goalBar').textContent.trim(), goalHidden: document.getElementById('goalBar').classList.contains('hidden'), wallet }),
  lifeCollapsed: () => document.getElementById('lifeCard').classList.contains('collapsed'),
  lifeToggle: () => { document.getElementById('lifeToggle').click(); return document.getElementById('lifeCard').classList.contains('collapsed'); },
  setActionTest: (t) => { setAction(t, () => {}); return el.actionBtn.textContent; },
  freezeAction: (t) => { actionFrozen = false; setAction(t, () => {}); actionFrozen = true; return el.actionBtn.textContent; },
  actionRects: () => { const o = {}; ['actionBtn','litterBtn','mountBtn','exitBtn','hornBtn','walkPad','controls','placeBar'].forEach((id) => { const e = document.getElementById(id); if (!e) { o[id] = null; return; } const r = e.getBoundingClientRect(); o[id] = [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), e.classList.contains('hidden') ? 'h' : 'v']; }); return o; },
  toastShow: (m, ms) => { toast(String(m), ms || 1800, { force: true }); return el.toast.textContent; },
  hudText: () => ({ points: el.pointCount ? el.pointCount.textContent : null, money: el.moneyVal ? el.moneyVal.textContent : null, hasanat: el.hasanatVal ? el.hasanatVal.textContent : null }),
  payBills: () => { payBills(); return { wallet, bills: billsDue, points, hasanat }; },
  addMoney: (n) => { addMoney(n || 10); return wallet; },
  newDay: () => { rollDay(); return { day: dayNum, bills: billsDue, hasanat }; },
  setLife: (h, e) => { if (typeof h === 'number') hunger = h; if (typeof e === 'number') energy = e; lifeBars(); return { hunger, energy }; },
  eat: (n) => { eatFood(n || 30, 'أكلت'); return { hunger: Math.round(hunger), energy: Math.round(energy) }; },
  card: (id) => { showCard(id); return cardOpen; },
  narration: () => ({ src: (narrator.src || '').split('/').pop(), t: +narrator.currentTime.toFixed(2), paused: narrator.paused, dur: +(narrator.duration || 0).toFixed(2), ready: Object.keys(audioReady).filter((k) => audioReady[k]) }),
  sleepCard: () => { sleepOnBed(); return cardOpen; },
  learnedNow: () => [...learned],
  sky: () => ({ night: +nightNow, starOp: skyStarMat ? +skyStarMat.opacity.toFixed(2) : null, poolOp: lampPools ? +lampPools.material.opacity.toFixed(2) : null, moonOp: moonDisc ? +moonDisc.material.opacity.toFixed(2) : null }),
  schoolLesson: () => { schoolLesson(); return true; },
  setClock: (m) => { clockMin = m; updateHudClock(); updateDayNight(); return clockMin; },
  doHomework: () => { doHomework(); return { hasanat, points }; },
  parentAnswer: (k) => { parentAnswer(k); return { hasanat, points }; },
  parentState: () => ({ open: parentState.open, pending: !!parentState.pending, line: parentState.cur ? parentState.cur.line : null }),
  parentChore: () => { parentChoreDone(); return { hasanat, points }; },
  score: (d, l) => score(d, l || 'اختبار'),
  missPrayer: () => { prayerTimeUp(); return { points, hasanat }; },
  miniMap: () => ({ visible: !el.miniWrap.classList.contains('hidden'), collapsed: MM.collapsed,
    target: MM.target, dist: Math.round(MM.dist), turn: MM.turn, route: MM.route ? MM.route.length : 0 }),
  setNav: (x, z) => { navPoint = { x, z }; MM.key = ''; return navPoint; },
  place: (id) => { placeGo(id); return { target: navPoint, bar: el.placeBar ? !el.placeBar.classList.contains('hidden') : null }; },
  clearPlace: () => { clearNav(); return true; },
  nav: () => ({ target: navPoint, mosque: navMosque, dist: Math.round(MM.dist), turn: MM.turn, markVisible: navMark.visible, arrows: navArrows.filter((a) => a.visible).length }),
  arrowScreen: () => {
    const out = [];
    for (const a of navArrows) {
      if (!a.visible) continue;
      const v = a.position.clone().project(cam);
      out.push({ sx: Math.round((v.x * 0.5 + 0.5) * 390), sy: Math.round((-v.y * 0.5 + 0.5) * 844), pos: [Math.round(a.position.x * 10) / 10, Math.round(a.position.z * 10) / 10] });
    }
    return { arrows: out, cam: [Math.round(cam.position.x * 10) / 10, Math.round(cam.position.y * 10) / 10, Math.round(cam.position.z * 10) / 10] };
  },
  nav2: () => {
    const p = mmPos(); const t = mmTargetNow();
    let wp = t;
    if (MM.route && MM.route.length > 1) { for (const q of MM.route) { if (Math.hypot(q.x - p.x, q.z - p.z) > 7) { wp = q; break; } } }
    const v = new THREE.Vector3(0, 1, 0).applyQuaternion(navArrows[0].quaternion);
    return { p, t, wp, route: (MM.route || []).map((q) => [Math.round(q.x * 10) / 10, Math.round(q.z * 10) / 10]), arrowDir: [Math.round(v.x * 100) / 100, Math.round(v.z * 100) / 100], arrowPos: [Math.round(navArrows[0].position.x * 10) / 10, Math.round(navArrows[0].position.z * 10) / 10] };
  },
  goldNear: () => {
    const out = [];
    const p = mmPos();
    world.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      const hex = o.material && o.material.color ? o.material.color.getHexString() : '';
      if (hex !== 'ffd54a' && hex !== 'f2d472') return;
      const w = new THREE.Vector3(); o.getWorldPosition(w);
      const d = Math.hypot(w.x - p.x, w.z - p.z);
      if (d > 26) return;
      const v = w.clone().project(cam);
      out.push({ g: o.geometry.type, d: +d.toFixed(1), x: +w.x.toFixed(1), y: +w.y.toFixed(1), z: +w.z.toFixed(1), sx: Math.round((v.x * 0.5 + 0.5) * 390), sy: Math.round((-v.y * 0.5 + 0.5) * 844) });
    });
    return out.sort((a2, b2) => a2.d - b2.d).slice(0, 16);
  },
  probe: () => {
    const out = [];
    const c = cam.position;
    world.traverse((o) => {
      if (!o.isMesh || !o.visible) return;
      const w = new THREE.Vector3(); o.getWorldPosition(w);
      const d = w.distanceTo(c);
      if (d > 7) return;
      const g = o.geometry && o.geometry.type;
      if (!g || g === 'BoxGeometry') return;
      out.push({ g, d: +d.toFixed(2), x: +w.x.toFixed(1), y: +w.y.toFixed(1), z: +w.z.toFixed(1), s: +o.scale.x.toFixed(2), col: o.material && o.material.color ? '#' + o.material.color.getHexString() : '' });
    });
    return out.sort((a, b) => a.d - b.d).slice(0, 12);
  },
  clearNav: () => { navPoint = null; navMosque = false; MM.key = ''; return true; },
  toggleMap: () => { mmSetCollapsed(!MM.collapsed); return MM.collapsed; },
  shop: () => ({ ...myshop }),
  openShop: () => { openMyShop(); return { ...myshop }; },
  startJob: () => { startJob(); return job.target; },
  setSpeed: (v) => { carState.speed = v; return carState.speed; },
  carY: () => { const v = activeMesh(); return v ? +v.position.y.toFixed(3) : null; },
  bumpList: () => BUMPS.map((b) => ({ x: b.x, z: b.z, axis: b.axis })),
  pedPos: (i) => { const m = peds[i] && peds[i].mesh; return m ? { x: m.position.x, z: m.position.z } : null; },
  pedNear: () => { const q = nearestPed(walkState.pos); return q ? { x: +q.mesh.position.x.toFixed(1), z: +q.mesh.position.z.toFixed(1) } : null; },
  salam: () => { greetPed(); return { points, toast: el.toast.textContent }; },
  salaam: () => ({ open: !!salamState, bubbles: bubbles.length, btn: el.salaamBtn ? !el.salaamBtn.classList.contains('hidden') : null, label: el.salaamBtn ? el.salaamBtn.textContent : null, card: el.salamCard ? !el.salamCard.classList.contains('hidden') : null, peds: pedsNear(9).length }),
  salaamSay: () => { salaamSay(); return 1; },
  snd: () => ({ on: !!sndAmb, muted,
    wave: sndAmb ? +sndAmb.wave.gain.value.toFixed(4) : null,
    chatter: sndAmb ? +sndAmb.chatter.gain.value.toFixed(4) : null,
    cafe: sndAmb ? +sndAmb.cafe.gain.value.toFixed(4) : null,
    hum: sndAmb ? +sndAmb.hum.gain.value.toFixed(4) : null,
    traffic: sndAmb ? +sndAmb.traffic.gain.value.toFixed(4) : null,
    master: sndAmb ? +sndAmb.master.gain.value.toFixed(3) : null,
    ducked: dhikrAudioOn(), horns: ambHornCount, kids: ambKidCount }),
  dhikrAudio: () => dhikrAudioOn(),
  music: () => ({ wanted: musicWanted, playing: musicPlaying, paused: musicAudio.paused, vol: +musicAudio.volume.toFixed(3), t: +musicAudio.currentTime.toFixed(1), ready: musicAudio.readyState, dur: +(musicAudio.duration || 0).toFixed(1), muted }),
  musicToggle: () => musicToggle(),
  narratorPlay: (src) => { try { narrator.src = src; narrator.volume = 0.9; narrator.play(); return true; } catch (e) { return false; } },
  narratorStop: () => { try { narrator.pause(); return true; } catch (e) { return false; } },
  heap: () => { try { const m = performance.memory; return m ? { used: Math.round(m.usedJSHeapSize / 1048576), total: Math.round(m.totalJSHeapSize / 1048576) } : null; } catch (e) { return null; } },
  fpsNow: () => +lastFps.toFixed(1),
  boat: () => ({ x: +BOAT.x.toFixed(1), z: +BOAT.z.toFixed(1), yaw: +BOAT.yaw.toFixed(2), vel: +BOAT.vel.toFixed(2), aboard: BOAT.aboard, fishing: BOAT.fishing, fish: fishCount, saved: save.fish || 0, castT: +BOAT.castT.toFixed(2), fishT: +BOAT.fishT.toFixed(2), mode }),
  camels: () => CAMELS.map((c) => ({ x: +c.g.position.x.toFixed(1), z: +c.g.position.z.toFixed(1), ry: +c.g.rotation.y.toFixed(2) })),
  port: () => ({ built: PORT.built, meshes: PORT.meshes, now: world.children.length }),
  cruise: () => ({ built: CRUISE.built, aboard: CRUISE.aboard, x: +CRUISE.x.toFixed(1), z: +CRUISE.z.toFixed(1), mode }),
  park: () => ({ built: PARK.built, ride: +PARK.ride.toFixed(1), carRide: +PARK.carRide.toFixed(1), trainRide: +PARK.trainRide.toFixed(1), wheelA: +PARK.wheelA.toFixed(1), meshes: world.children.length }),
  key: (k, v) => { keys[k] = !!v; return keys[k]; },
  lowq: () => !!LOW_Q,
  render: () => { try { const i = renderer.info; return { calls: i.render.calls, tris: i.render.triangles, geoms: i.memory.geometries, texs: i.memory.textures }; } catch (e) { return { err: e && e.message }; } },
  meshesNear: (x, z, r) => { try { const out = []; world.traverse((o) => { if (!o.isMesh) return; const p = o.getWorldPosition(new THREE.Vector3()); if (Math.hypot(p.x - x, p.z - z) < r) out.push([o.name || o.type, +p.x.toFixed(1), +p.y.toFixed(1), +p.z.toFixed(1), o.geometry ? (o.geometry.parameters ? Object.values(o.geometry.parameters).slice(0,2).join('x') : '') : '']); }); return out.slice(0, 40); } catch (e) { return { err: e && e.message }; } },
  counts: () => { try { return { dom: document.querySelectorAll('*').length, world: world.children.length, room: roomGroup.children.length, peds: peds.length, traffic: TRAFFIC.length, zwalk: ZWALK.length }; } catch (e) { return { err: e && e.message }; } },
  ambInit: () => { try { initAudio(); } catch (e) {} ambInit(); return !!sndAmb; },
  lights: () => ({ phase: TL.phase, ns: TL.nsState, ew: TL.ewState, spots: TL.spots.length,
    lit: { ns: TL.nsLamps.map((m) => m.material.color.getHexString()), ew: TL.ewLamps.map((m) => m.material.color.getHexString()) } }),
  cars: () => TRAFFIC.map((t) => ({ axis: t.axis, lane: t.lane, p: +t.p.toFixed(1), dir: t.dir })),
  talkers: () => talkers.length,
  setMute: (v) => { if (!!v !== muted) el.muteBtn.click(); return muted; },
  salaamDbg: () => ({ onb: !!onb.active, step: onb.step, mode, cardOpen }),
  onbSkip: () => { onb.active = false; onb.step = 0; return true; },
  salaamTap: () => { salaamReply(); return 1; },
  salaamIncoming: () => { salaamIncoming(); return 1; },
  crossTest: () => { lastCrossAt = 0; walkState.pos.set(0, 0, 0); roadSafety(); return el.toast.textContent; },
  zebras: () => ZEBRAS.length,
  road: () => { roadSafety(); return { toast: el.toast.textContent, points, zebra: zebraState ? { axis: zebraState.band.axis, side: zebraState.side } : null }; },
  jay: () => ({ last: Math.round((performance.now() - lastJayAt) / 1000), cross: Math.round((performance.now() - lastCrossAt) / 1000) }),
  stageDone: (n) => { completeStage(n || 1); return el.toast.textContent; },
  dinner: () => { window.__ateDinner = false; eatDinner(); return el.toast.textContent; },
  jobStart: () => { startJob(); return !!job.active; },
  goHome: () => { enterHome(); return mode; },
  deliverNow: () => { if (!job.active) return 'nojob'; carState.pos.set(job.target.x, 0, job.target.z); walkState.pos.set(job.target.x, 0, job.target.z); updateJob(); return el.toast.textContent; },
  accident: () => ({ on: accident.on, phase: accident.phase }),
  crash: () => triggerAccident(),
  homeActs: () => (el.homeActs ? [...el.homeActs.querySelectorAll('button')].map((b) => b.textContent) : []),
  doHome: (label) => { const b = el.homeActs && [...el.homeActs.querySelectorAll('button')].find((x) => x.textContent === label); if (b) { b.click(); return true; } return false; },
  tv: () => tvChannel,
  fuel: () => Math.round(fuel),
  bootMs: () => window.__bootMs || null,
  paint: () => { const p = performance.getEntriesByType('paint') || []; const o = {}; p.forEach((e) => { o[e.name] = Math.round(e.startTime); }); return o; },
  showFatal: (m) => { showFatal(m); return true; },
  hideBoot: () => { const b = document.getElementById('boot'); if (b) b.classList.add('hidden'); return true; },
  lowQ: () => LOW_Q,
  deviceInfo: () => window.__deviceInfo,
  running: () => running,
  dropLitter: () => { dropLitter(); return litters.length; },
  litterCount: () => litters.length,
  carried: () => carried,
  pickNearest: () => { const l = nearestLitter(walkState.pos); if (l) { pickupLitter(l); return true; } return false; },
  binDeposit: () => { binDeposit(); return carried; },
  bins: () => BINS.length,
  cleaners: () => CLEANERS.length,
  cleanerPos: () => CLEANERS.map((c) => ({ x: +c.g.position.x.toFixed(1), z: +c.g.position.z.toFixed(1) })),
  addPoints: (n) => { points += n; updateHud(); return points; },
  setFuel: (v) => { fuel = v; updateFuelHud(); },
  services: () => SERVICES.map((s) => ({ id: s.id, name: s.name, x: s.x, z: s.z, door: s.door })),
  openService: (id) => { const s = SERVICES.find((x) => x.id === id); if (s) { openService(s); return true; } return false; },
  shopOpen: () => !el.shopPanel.classList.contains('hidden'),
  shopRows: () => [...el.shopList.querySelectorAll('.svcRow')].map((b) => b.textContent),
  buyRow: (i) => { const b = el.shopList.querySelectorAll('.svcRow')[i]; if (b) { b.click(); return true; } return false; },
  closeShop: () => { closePanel(); return true; },
  purchases: () => ({ ...purchases }),
  savings: () => savings,
  refuel: () => { refuel(); return fuel; },
  stage: () => save.stage,
  stageInfo: () => ({ num: save.stage, missions: currentStage().missions, counts: stageCounts(save.stage), unlockedStage: save.unlockedStage, unlocked: save.unlocked }),
  stageCompleteNow: () => stageComplete(save.stage),
  jumpStage: (n) => { save.stage = n; save.unlockedStage = Math.max(save.unlockedStage, n); persist(); placeMissionMarker(); renderMissions(); renderStages(); },
  doEvent: (t, pl) => missionEvent(t, pl),
  marker: () => (missionMarker && missionMarker.visible ? { x: missionMarker.position.x, z: missionMarker.position.z } : null),
  save: () => save,
  setVehicle: (v) => { if (v !== activeVehicle) swapVehicle(); },
  setRoomView: (v) => setRoomView(v),
  onb: () => ({ active: onb.active, step: onb.step, target: { x: onb.target.x, z: onb.target.z }, goal: el.goalBar && !el.goalBar.classList.contains('hidden') ? el.goalBar.textContent : null, hand: el.hintHand && !el.hintHand.classList.contains('hidden') ? el.hintHand.dataset.for : null, done: !!save.onb }),
  goal: (txt) => { setGoal(txt || null, '⭐'); return true; },
  roomPos: () => ({ x: roomCam.position.x, y: roomCam.position.y, z: roomCam.position.z }),
};
/* v17.36: أدوات الديبج/التصوير مش موجودة في اللعب العادي — بتتفتح بـ?debug=1 بس */
try {
  /* v17.59: أدوات الديبج على جهاز المطوّر بس (localhost/ملف محلي)، مش على الموقع المنشور */
  const DEV_HOST = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';
  if (DEV_HOST && /(\?|&)debug=1\b/.test(location.search)) {
    Object.keys(DBG_API).forEach((k) => { try { Object.defineProperty(window.__game, k, Object.getOwnPropertyDescriptor(DBG_API, k)); } catch (e) {} });
    window.__dbg = DBG_API;
  }
} catch (e) {}



/* ================= v17.4.5 — دفعة أ: سباق المدينة + تحدّي الوقت + قياس الأداء ================= */

/* ---------- قياس الأداء (FPS) ---------- */
let fpsWin = { on: false, end: 0, n: 0, sum: 0 };
function fpsTick(dt) {
  if (!fpsWin.on) return;
  fpsWin.n++;
  fpsWin.sum += dt;
  if (performance.now() > fpsWin.end) fpsWin.on = false;
}

/* ---------- بوابات السباق ---------- */
const RACE_PATH = [[-30, -30], [-30, 0], [-30, 30], [0, 30], [30, 30], [30, 0], [30, -30], [0, -30]];
const gateMatIdle = new THREE.MeshStandardMaterial({ color: 0x63c7ff, emissive: 0x1b6f96, emissiveIntensity: 0.9, transparent: true, opacity: 0.55, roughness: 0.4 });
const gateMatNext = new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0xd39a00, emissiveIntensity: 1.25, transparent: true, opacity: 0.92, roughness: 0.3 });
const raceGates = RACE_PATH.map(([x, z], i) => {
  const prev = RACE_PATH[(i - 1 + RACE_PATH.length) % RACE_PATH.length];
  const alongX = Math.abs(x - prev[0]) > Math.abs(z - prev[1]);
  const g = new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.28, 10, 24), gateMatIdle);
  g.position.set(x, 3.3, z);
  g.rotation.y = alongX ? Math.PI / 2 : 0;
  g.visible = false;
  world.add(g);
  return g;
});
let raceOn = false, raceIdx = 0, raceT = 0, raceT0 = 0;

function raceHudSet(on) {
  const h = document.getElementById('raceHud');
  if (h) h.classList.toggle('hidden', !on);
}
function raceHudDraw() {
  const g = document.getElementById('raceGate');
  const t = document.getElementById('raceTime');
  if (g) g.textContent = ar(Math.min(raceIdx + 1, RACE_PATH.length)) + '/' + ar(RACE_PATH.length);
  if (t) {
    const s = Math.max(0, Math.round(raceT));
    t.textContent = ar(String(Math.floor(s / 60)).padStart(2, '0')) + ':' + ar(String(s % 60).padStart(2, '0'));
  }
}
function startRace() {
  initAudio();
  closePanel(); closeMissions();
  showScreen(null);
  el.hud.classList.remove('hidden');
  mode = 'drive';
  const st = RACE_PATH[RACE_PATH.length - 1];
  carState.pos.set(st[0] + 6, 0, st[1]);
  carState.yaw = -Math.PI / 2;
  carState.speed = 0;
  carState.alt = 0;
  activeMesh().position.copy(carState.pos);
  activeMesh().rotation.y = carState.yaw;
  fuel = Math.max(fuel, 70);
  updateFuelHud();
  raceOn = true; raceIdx = 0; raceT = 0; raceT0 = performance.now();
  try { if (typeof camSnap === 'function') camSnap(); } catch (e) {}
  raceGates.forEach((m) => { m.visible = true; m.material = gateMatIdle; });
  raceHudDraw(); raceHudSet(true);
  const rh = document.getElementById('raceHint'); if (rh) rh.textContent = 'روح للبوابة';
}
function endRace(win) {
  raceOn = false;
  raceHudSet(false);
  raceGates.forEach((m) => { m.visible = false; });
  if (!win) return;
  const secs = Math.max(1, Math.round(raceT));
  const reward = Math.max(6, 26 - Math.floor(secs / 2));
  points += reward;
  const best = Math.min(save.raceBest || 9999, secs);
  save.raceBest = best;
  persist(); updateHud();
  toast('خلصت السباق في ' + countPhrase(secs, P_SEC) + ' — ' + countPhrase(reward, P_POINT), 3400);
  setTimeout(() => toast('أحسن وقت ليك: ' + countPhrase(best, P_SEC), 2600), 3600);
}
function updateRace(dt) {
  if (!raceOn) return;
  if (mode !== 'drive') { endRace(false); return; }
  raceT = (performance.now() - raceT0) / 1000;
  const tgt = RACE_PATH[raceIdx];
  const d = Math.hypot(carState.pos.x - tgt[0], carState.pos.z - tgt[1]);
  if (d < 7.5) {
    beep(780, 0.09, 'triangle', 0.1);
    beep(1080, 0.1, 'triangle', 0.08, 0.08);
    raceIdx++;
    if (raceIdx >= RACE_PATH.length) { endRace(true); return; }
  }
  raceGates.forEach((m, i) => {
    m.rotation.z += dt * (i === raceIdx ? 1.6 : 0.6);
    const isNext = i === raceIdx;
    m.material = isNext ? gateMatNext : gateMatIdle;
    const k = isNext ? 1 + Math.sin(raceT * 5) * 0.06 : 1;
    m.scale.set(k, k, k);
  });
  raceHudDraw();
}

/* ---------- تحدّي الوقت: ٨ نجوم في ٧٥ ثانية ---------- */
const SPRINT_PATH = [[60, -30], [75, -30], [90, -30], [90, -15], [90, 0], [75, 0], [60, 0], [60, -15]];
const SPRINT_TIME = 75;
const sprintStars = SPRINT_PATH.map(([x, z]) => {
  const m = new THREE.Mesh(starGeo, starMat);
  m.position.set(x, 1.2, z);
  m.userData.taken = false;
  m.visible = false;
  world.add(m);
  return m;
});
let sprintOn = false, sprintT = 0, sprintGot = 0, sprintT0 = 0;

function startSprint() {
  initAudio();
  closePanel(); closeMissions();
  showScreen(null);
  el.hud.classList.remove('hidden');
  mode = 'drive';
  carState.pos.set(42, 0, -30);
  carState.yaw = Math.PI / 2;
  carState.speed = 0;
  activeMesh().position.copy(carState.pos);
  activeMesh().rotation.y = Math.PI / 2;
  fuel = Math.max(fuel, 60);
  updateFuelHud();
  sprintOn = true; sprintT = 0; sprintGot = 0; sprintT0 = performance.now();
  try { if (typeof camSnap === 'function') camSnap(); } catch (e) {}
  sprintStars.forEach((m) => { m.userData.taken = false; m.visible = true; m.scale.setScalar(1); });
  raceHudDraw(); raceHudSet(true);
  const gEl = document.getElementById('raceGate');
  const rh2 = document.getElementById('raceHint'); if (rh2) rh2.textContent = 'اجمع النجوم';
  if (gEl) gEl.textContent = ar(0) + '/' + ar(sprintStars.length);
}
function sprintDraw() {
  const g = document.getElementById('raceGate');
  const t = document.getElementById('raceTime');
  if (g) g.textContent = ar(sprintGot) + '/' + ar(sprintStars.length);
  if (t) {
    const s = Math.max(0, Math.ceil(SPRINT_TIME - sprintT));
    t.textContent = ar(String(Math.floor(s / 60)).padStart(2, '0')) + ':' + ar(String(s % 60).padStart(2, '0'));
  }
}
function endSprint(win) {
  sprintOn = false;
  raceHudSet(false);
  sprintStars.forEach((m) => { m.visible = false; });
  if (win) {
    const reward = Math.max(5, 20 - Math.floor(sprintT / 5));
    points += reward;
    persist(); updateHud();
    toast('جمعت ' + countPhrase(sprintGot, P_STAR) + ' في ' + countPhrase(Math.round(sprintT), P_SEC) + ' — ' + countPhrase(reward, P_POINT), 3200);
  } else {
    toast('الوقت خلص — جمعت ' + ar(sprintGot) + ' من ' + ar(sprintStars.length) + '. جرّب تاني', 3000);
  }
}
function updateSprint(dt) {
  if (!sprintOn) return;
  if (mode !== 'drive') { endSprint(false); return; }
  sprintT = (performance.now() - sprintT0) / 1000;
  sprintStars.forEach((m) => {
    if (m.userData.taken) return;
    m.rotation.y += dt * 2.2;
    m.position.y = 1.2 + Math.sin(performance.now() / 400 + m.position.x) * 0.12;
    if (Math.hypot(carState.pos.x - m.position.x, carState.pos.z - m.position.z) < 4.5) {
      m.userData.taken = true;
      m.visible = false;
      sprintGot++;
      beep(880, 0.08, 'triangle', 0.09);
      beep(1180, 0.09, 'triangle', 0.07, 0.07);
    }
  });
  sprintDraw();
  if (sprintGot >= sprintStars.length) endSprint(true);
  else if (sprintT >= SPRINT_TIME) endSprint(false);
}

/* ---------- زرار قياس الأداء: بيقيس على جهاز اللاعب نفسه ---------- */
const perfBtn = document.getElementById('perfBtn');
if (perfBtn) perfBtn.addEventListener('click', () => {
  initAudio();
  fpsWin = { on: true, end: performance.now() + 10000, n: 0, sum: 0 };
  toast('بعد ١٠ ثواني هقولك معدل الإطارات على جهازك', 2600, { force: true });
  setTimeout(() => {
    const r = window.__game.fpsGet();
    const fps = r.n ? Math.round(r.n / r.sum) : 0;
    const msg = fps >= 50 ? 'ممتاز' : fps >= 30 ? 'كويس' : 'محتاج تخفّض الجودة';
    toast('معدل الإطارات على جهازك: ' + ar(fps) + ' في الثانية — ' + msg, 6000, { force: true });
    if (fps < 30) toastLater('جرّب «جودة الجرافيك: منخفضة» وهيتحسن', 1500, 5000);
  }, 10300);
});

/* ---------- ربط الأزرار ---------- */
const raceBtn = document.getElementById('playRace');
if (raceBtn) raceBtn.addEventListener('click', () => { beep(600, 0.05, 'triangle', 0.06); startRace(); });
const sprintBtn = document.getElementById('playSprint');
if (sprintBtn) sprintBtn.addEventListener('click', () => { beep(600, 0.05, 'triangle', 0.06); startSprint(); });

/* ---------- هوكس الاختبار ---------- */
Object.assign(window.__game, {
  startRace, startSprint, endRace, endSprint,
  raceState: () => ({ on: raceOn, idx: raceIdx, t: +raceT.toFixed(2), gates: RACE_PATH.length, best: save.raceBest || null }),
  sprintState: () => ({ on: sprintOn, t: +sprintT.toFixed(2), got: sprintGot, need: sprintStars.length, left: SPRINT_TIME - sprintT }),
  valueMissions: () => VALUE_MISSIONS.map((v) => ({ id: v.id, place: v.place, label: v.label, title: v.title, x: v.x, z: v.z })),
  actionAt: (x, z) => { walkState.pos.set(x, 0, z); updatePrompts(walkState.pos, true); const b = el.actionBtn; return b.classList.contains('hidden') ? 'HIDDEN' : b.textContent; },
  renderInfo: () => ({ calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geoms: renderer.info.memory.geometries, tex: renderer.info.memory.textures }),
  raceTick: (dt) => { updateRace(dt || 0.016); return { idx: raceIdx, on: raceOn, t: +raceT.toFixed(2) }; },
  sprintTick: (dt) => { updateSprint(dt || 0.016); return { got: sprintGot, on: sprintOn, t: +sprintT.toFixed(2) }; },
  fpsStart: (sec) => { fpsWin = { on: true, end: performance.now() + (sec || 5) * 1000, n: 0, sum: 0 }; return true; },
  fpsGet: () => ({ n: fpsWin.n, fps: fpsWin.sum ? +(fpsWin.n / fpsWin.sum).toFixed(1) : 0, ms: fpsWin.n ? +(fpsWin.sum / fpsWin.n * 1000).toFixed(1) : 0, running: fpsWin.on }),
});

/* ================= v17.4.6 — دفعة ب: المتجر والتخصيص ================= */

/* ---------- الحالة ---------- */
save.owned = save.owned || {};
save.look = save.look || { shirt: '#2f6bd8', car: '#d9453d' };
save.pet = save.pet || null;
save.flowers = save.flowers || 0;

/* ---------- العجلة ---------- */
function buildBike() {
  const g = new THREE.Group();
  const R = 0.34;                       /* نصف قطر العجلة */
  const wheelGeo = new THREE.TorusGeometry(R, 0.05, 8, 18);
  const tyre = mat(0x1d2024, { roughness: 0.9 });
  const rim = mat(0xb9c4d0, { metalness: 0.6, roughness: 0.35 });
  const frameMat = mat(0x2f8f6f, { metalness: 0.35, roughness: 0.45 });
  /* عجلتين */
  [[0.52, 0], [-0.52, 0]].forEach(([z]) => {
    const w = new THREE.Mesh(wheelGeo, tyre);
    w.position.set(0, R + 0.02, z);
    w.rotation.y = Math.PI / 2;
    g.add(w);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(R - 0.06, 0.02, 6, 16), rim);
    r2.position.copy(w.position); r2.rotation.y = Math.PI / 2; g.add(r2);
    for (let k = 0; k < 4; k++) {                       /* أسلاك العجلة */
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.015, (R - 0.06) * 2, 0.015), rim);
      sp.position.copy(w.position); sp.rotation.x = (k * Math.PI) / 4; g.add(sp);
    }
  });
  /* إطار مثلث: أنبوبة سفلية + علوية + قايم */
  const tube = (x1, y1, z1, x2, y2, z2, rad) => {
    const a = new THREE.Vector3(x1, y1, z1), b = new THREE.Vector3(x2, y2, z2);
    const len = a.distanceTo(b);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 6), frameMat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    g.add(m);
  };
  tube(0, 0.34, 0.5, 0, 0.86, 0.16, 0.035);   /* أنبوبة أمامية */
  tube(0, 0.34, -0.5, 0, 0.86, 0.16, 0.035);  /* أنبوبة خلفية */
  tube(0, 0.34, 0.5, 0, 0.34, -0.5, 0.035);   /* سفلية */
  tube(0, 0.86, 0.16, 0, 0.34, -0.5, 0.03);   /* علوية */
  tube(0, 0.34, 0.5, 0, 0.98, 0.5, 0.03);     /* قايم المقود */
  /* مقود */
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.46, 8), mat(0x3b4148));
  bar.rotation.z = Math.PI / 2; bar.position.set(0, 1.0, 0.5); g.add(bar);
  [-0.21, 0.21].forEach((x) => {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.1, 8), mat(0x22303f));
    grip.rotation.z = Math.PI / 2; grip.position.set(x, 1.0, 0.5); g.add(grip);
  });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffd54a, emissive: 0x8a6a00, emissiveIntensity: 0.6 }));
  bell.position.set(0.15, 1.02, 0.5); g.add(bell);
  /* كرسي على قايم */
  tube(0, 0.86, 0.16, 0, 1.0, 0.06, 0.028);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.32), mat(0x22303f));
  seat.position.set(0, 1.03, 0.03); g.add(seat);
  /* بدالات + سلسلة */
  const crank = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 8), mat(0x3b4148));
  crank.rotation.z = Math.PI / 2; crank.position.set(0, 0.34, 0.02); g.add(crank);
  [-0.09, 0.09].forEach((x, i) => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.03), mat(0x3b4148));
    arm.position.set(x, 0.34 + (i ? -0.07 : 0.07), 0.02 + (i ? -0.06 : 0.06)); g.add(arm);
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.07), mat(0x1d2024));
    pedal.position.set(x, 0.34 + (i ? -0.14 : 0.14), 0.02 + (i ? -0.1 : 0.1)); g.add(pedal);
  });
  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.5), frameMat);
  guard.position.set(0, 0.34, -0.24); g.add(guard);
  g.userData.kind = 'bike';
  return g;
}
const bike = buildBike();
bike.visible = false;
world.add(bike);
VEH.bike = { radius: 0.9, maxFwd: 11, maxRev: 3, accel: 8, brake: 14, steer: 2.6, dist: 9.2, height: 3.8 };
VEH_NAME.bike = 'العجلة';

/* ================================================================== */
/* v17.48: عربيات الطوارئ — إسعاف، مطافي، شرطة + مهامهم                */
/* ================================================================== */
/* لافتة نص على جنب العربية (كانفس — عربي متصل) */
function vehLabelMesh(text, w, h, fg) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 96;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const draw = () => {
    const q = c.getContext('2d');
    q.clearRect(0, 0, 256, 96);
    q.fillStyle = fg || '#c0392b';
    q.textAlign = 'center'; q.textBaseline = 'middle';
    q.font = 'bold 58px CairoLocal, Cairo, sans-serif';
    q.fillText(text, 128, 52);
    tex.needsUpdate = true;
  };
  draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  return m;
}
/* الراكب اللي بيبان جوه الكابينة (نفس شكل طفل اللعبة) */
function buildCabinRider(z) {
  const g = new THREE.Group();
  const girl = AV_GENDER === 'girl' || AV_GENDER === 'woman';
  const skin = mat(0xe0b48c);
  /* v17.60: نفس ألوان الشخصية في اللعب (البنت بنفسجي، الولد أزرق) */
  const shirt = girl ? mat(0x8a5fb0) : mat(0x2f6bd8);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.3), shirt);
  torso.position.set(0, 1.08, z); g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), skin);
  head.position.set(0, 1.46, z); g.add(head);
  if (girl) {
    const hijab = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), mat(0x7a4fa0));
    hijab.position.set(0, 1.47, z); hijab.scale.set(1, 1.04, 1.05); g.add(hijab);
  } else {
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.163, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x1f2a3a));
    hair.position.set(0, 1.49, z); g.add(hair);
  }
  return g;
}
const VEH_GLASS = { roughness: 0.12, metalness: 0.4, transparent: true, opacity: 0.55 };

/* ---------------- عربية الإسعاف ---------------- */
function buildAmbV() {
  const g = new THREE.Group();
  const white = mat(0xf6f9fc, { roughness: 0.5, metalness: 0.08 });
  const red = mat(0xc62828, { roughness: 0.5 });
  const glass = mat(0x2a4a66, VEH_GLASS);
  const dark = mat(0x1d2024, { roughness: 0.9 });
  const chrome = mat(0x9aa4ae, { metalness: 0.6, roughness: 0.35 });
  /* صندوق المريض */
  const bodyR = new THREE.Mesh(new THREE.BoxGeometry(2.02, 1.78, 3.2), white);
  bodyR.position.set(0, 1.38, -0.8); bodyR.castShadow = true; g.add(bodyR);
  /* الكابينة: قايمة + زجاج شفاف + سقف */
  const cabLow = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.78, 1.55), white);
  cabLow.position.set(0, 0.78, 1.45); g.add(cabLow);
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 1.5), glass);
  cabGlass.position.set(0, 1.5, 1.45); g.add(cabGlass);
  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.62), white);
  cabRoof.position.set(0, 1.92, 1.45); g.add(cabRoof);
  /* شريط أحمر حوالين الهيكل */
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.36, 3.22), red);
  stripe.position.set(0, 1.0, -0.8); g.add(stripe);
  /* الهلال الأحمر على الجنبين */
  [-1, 1].forEach((s) => {
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.04, 24), red);
    disc.rotation.z = Math.PI / 2; disc.position.set(s * 1.03, 1.72, -0.35); g.add(disc);
    const cut = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.05, 24), white);
    cut.rotation.z = Math.PI / 2; cut.position.set(s * 1.05, 1.72, -0.22); g.add(cut);
    const lb = vehLabelMesh('إسعاف', 1.5, 0.5, '#c62828');
    lb.position.set(s * 1.04, 1.05, -1.55); lb.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(lb);
  });
  /* شرايط تحذير في الضهر */
  for (let i = 0; i < 5; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.06), i % 2 ? red : mat(0xffe066));
    st.position.set(-0.8 + i * 0.4, 0.62, -2.42); g.add(st);
  }
  /* كشاف أحمر فوق */
  const barMat = new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0xff1a1a, emissiveIntensity: 1.2 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.34), barMat);
  bar.position.set(0, 2.06, 1.2); g.add(bar);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0xffd24a, emissive: 0xffb020, emissiveIntensity: 1.0 }));
  bar2.position.set(0, 2.06, 0.5); g.add(bar2);
  /* عجل */
  const wheelGeo = new THREE.CylinderGeometry(0.46, 0.46, 0.34, 12);
  const wheels = [];
  [[-1.0, 1.5], [1.0, 1.5], [-1.0, -1.6], [1.0, -1.6]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.46, z); w.castShadow = true;
    g.add(w); wheels.push(w);
  });
  /* كشافات */
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 });
  [-0.66, 0.66].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.1), lightMat);
    l.position.set(x, 0.95, 2.24); g.add(l);
  });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x8c1a12, emissive: 0x6b0f08, emissiveIntensity: 0.8 });
  [-0.7, 0.7].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.1), tailMat);
    l.position.set(x, 0.75, -2.42); g.add(l);
  });
  /* شبكة صندوق خلفي */
  const grille = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.5, 0.06), chrome);
  grille.position.set(0, 0.5, 2.26); g.add(grille);
  g.add(buildCabinRider(1.42));
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.1, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.05; blob.scale.set(0.85, 1.2, 1); g.add(blob);
  const head = new THREE.PointLight(0xfff2cc, 0, 30, 2);
  head.position.set(0, 1.0, 2.6); g.add(head);
  g.userData.headLight = head;
  g.userData.wheels = wheels;
  g.userData.pulseLights = [bar, bar2];
  return g;
}
const ambV = buildAmbV();
ambV.visible = false;
world.add(ambV);

/* ---------------- عربية المطافي ---------------- */
function buildFireV() {
  const g = new THREE.Group();
  const red = mat(0xc62828, { roughness: 0.48, metalness: 0.12 });
  const redDark = mat(0x9b1b1b, { roughness: 0.6 });
  const white = mat(0xf2f6fa, { roughness: 0.6 });
  const glass = mat(0x2a4a66, VEH_GLASS);
  const dark = mat(0x1d2024, { roughness: 0.9 });
  const steel = mat(0xb9c4d0, { metalness: 0.65, roughness: 0.35 });
  /* الهيكل */
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.24, 1.9, 3.9), red);
  body.position.set(0, 1.42, -0.9); body.castShadow = true; g.add(body);
  const cabLow = new THREE.Mesh(new THREE.BoxGeometry(2.18, 0.86, 1.7), red);
  cabLow.position.set(0, 0.86, 1.55); g.add(cabLow);
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(2.12, 0.8, 1.66), glass);
  cabGlass.position.set(0, 1.68, 1.55); g.add(cabGlass);
  const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.16, 1.78), white);
  cabRoof.position.set(0, 2.14, 1.55); g.add(cabRoof);
  /* شريط أبيض */
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.3, 3.94), white);
  stripe.position.set(0, 1.02, -0.9); g.add(stripe);
  /* السلّم فوق */
  const ladder = new THREE.Group();
  [-0.34, 0.34].forEach((x) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 3.6), steel);
    rail.position.set(x, 0, 0); ladder.add(rail);
  });
  for (let i = 0; i < 7; i++) {
    const rung = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.1), steel);
    rung.position.set(0, 0, -1.6 + i * 0.53); ladder.add(rung);
  }
  ladder.position.set(0, 2.5, -0.9); ladder.rotation.x = -0.06;
  g.add(ladder);
  /* بكرة الخرطوم */
  const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 14), redDark);
  reel.rotation.z = Math.PI / 2; reel.position.set(0, 1.95, -1.1); g.add(reel);
  const hose = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.08, 6, 14), mat(0x2f3a4a));
  hose.position.set(0.0, 1.95, -1.1); hose.rotation.y = Math.PI / 2; g.add(hose);
  /* صافرة/كشاف فوق الكابينة */
  const barMat = new THREE.MeshStandardMaterial({ color: 0xffb020, emissive: 0xff8a00, emissiveIntensity: 1.3 });
  const bar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.18, 0.34), barMat);
  bar.position.set(0, 2.3, 1.3); g.add(bar);
  const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0xff1a1a, emissiveIntensity: 1.1 }));
  bar2.position.set(0, 2.3, 0.6); g.add(bar2);
  /* لافتة */
  [-1, 1].forEach((s) => {
    const lb = vehLabelMesh('مطافي', 1.5, 0.5, '#ffffff');
    lb.position.set(s * 1.15, 1.62, -0.9); lb.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(lb);
  });
  /* عجل كبيرة */
  const wheelGeo = new THREE.CylinderGeometry(0.54, 0.54, 0.38, 12);
  const wheels = [];
  [[-1.06, 1.6], [1.06, 1.6], [-1.06, -1.7], [1.06, -1.7]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.54, z); w.castShadow = true;
    g.add(w); wheels.push(w);
  });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 });
  [-0.72, 0.72].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.1), lightMat);
    l.position.set(x, 1.0, 2.42); g.add(l);
  });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x8c1a12, emissive: 0x6b0f08, emissiveIntensity: 0.8 });
  [-0.8, 0.8].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.2, 0.1), tailMat);
    l.position.set(x, 0.8, -2.88); g.add(l);
  });
  g.add(buildCabinRider(1.5));
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.3, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.05; blob.scale.set(0.9, 1.25, 1); g.add(blob);
  const head = new THREE.PointLight(0xfff2cc, 0, 30, 2);
  head.position.set(0, 1.05, 2.8); g.add(head);
  g.userData.headLight = head;
  g.userData.wheels = wheels;
  g.userData.pulseLights = [bar, bar2];
  return g;
}
const fireV = buildFireV();
fireV.visible = false;
world.add(fireV);

/* ---------------- عربية الشرطة ---------------- */
function buildPoliceV() {
  const g = new THREE.Group();
  const white = mat(0xf6f9fc, { roughness: 0.45, metalness: 0.15 });
  const navy = mat(0x1f3552, { roughness: 0.5, metalness: 0.2 });
  const glass = mat(0x22364d, VEH_GLASS);
  const dark = mat(0x1d2024, { roughness: 0.9 });
  const chrome = mat(0xb9c4d0, { metalness: 0.65, roughness: 0.35 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.92, 4.3), white);
  body.position.set(0, 1.02, 0); body.castShadow = true; g.add(body);
  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.4, 4.34), navy);
  lower.position.set(0, 0.62, 0); g.add(lower);
  const rearQ = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.5, 1.3), navy);
  rearQ.position.set(0, 1.3, -1.5); g.add(rearQ);
  const cabGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.62, 2.1), glass);
  cabGlass.position.set(0, 1.62, -0.1); g.add(cabGlass);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.12, 2.0), white);
  roof.position.set(0, 1.98, -0.1); g.add(roof);
  /* كشاف السقف: أحمر + أزرق */
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 0.36), dark);
  base.position.set(0, 2.06, -0.1); g.add(base);
  const redL = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0xff4444, emissive: 0xff1010, emissiveIntensity: 1.4 }));
  redL.position.set(-0.42, 2.14, -0.1); g.add(redL);
  const blueL = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.3), new THREE.MeshStandardMaterial({ color: 0x4488ff, emissive: 0x1050ff, emissiveIntensity: 1.4 }));
  blueL.position.set(0.42, 2.14, -0.1); g.add(blueL);
  /* لافتة على الجنبين */
  [-1, 1].forEach((s) => {
    const lb = vehLabelMesh('شرطة', 1.3, 0.44, '#1f3552');
    lb.position.set(s * 1.02, 1.12, -0.1); lb.rotation.y = s > 0 ? Math.PI / 2 : -Math.PI / 2; g.add(lb);
  });
  const wheelGeo = new THREE.CylinderGeometry(0.44, 0.44, 0.32, 12);
  const wheels = [];
  [[-0.98, 1.42], [0.98, 1.42], [-0.98, -1.42], [0.98, -1.42]].forEach(([x, z]) => {
    const w = new THREE.Mesh(wheelGeo, dark);
    w.rotation.z = Math.PI / 2; w.position.set(x, 0.44, z); w.castShadow = true;
    g.add(w); wheels.push(w);
  });
  const lightMat = new THREE.MeshStandardMaterial({ color: 0xfff6cc, emissive: 0xffe680, emissiveIntensity: 1 });
  [-0.66, 0.66].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.2, 0.1), lightMat);
    l.position.set(x, 0.95, 2.18); g.add(l);
  });
  const tailMat = new THREE.MeshStandardMaterial({ color: 0x8c1a12, emissive: 0x6b0f08, emissiveIntensity: 0.8 });
  [-0.7, 0.7].forEach((x) => {
    const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.1), tailMat);
    l.position.set(x, 1.0, -2.18); g.add(l);
  });
  const bumper = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.24, 0.22), chrome);
  bumper.position.set(0, 0.66, 2.2); g.add(bumper);
  g.add(buildCabinRider(-0.1));
  const blob = new THREE.Mesh(new THREE.CircleGeometry(2.05, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
  blob.rotation.x = -Math.PI / 2; blob.position.y = 0.05; blob.scale.set(0.82, 1.15, 1); g.add(blob);
  const head = new THREE.PointLight(0xfff2cc, 0, 30, 2);
  head.position.set(0, 0.98, 2.4); g.add(head);
  g.userData.headLight = head;
  g.userData.wheels = wheels;
  g.userData.pulseLights = [redL, blueL];
  return g;
}
const policeV = buildPoliceV();
policeV.visible = false;
world.add(policeV);

VEH.amb = { radius: 1.45, maxFwd: 10.5, maxRev: 3.6, accel: 7.2, brake: 16, steer: 1.75, dist: 14, height: 5.6 };
VEH.fire = { radius: 1.6, maxFwd: 9, maxRev: 3.2, accel: 6, brake: 14, steer: 1.6, dist: 15.5, height: 6.2 };
VEH.police = { radius: 1.3, maxFwd: 15.5, maxRev: 4.6, accel: 11.5, brake: 18, steer: 2.25, dist: 12.2, height: 4.9 };
VEH_NAME.amb = 'عربية الإسعاف';
VEH_NAME.fire = 'عربية المطافي';
VEH_NAME.police = 'عربية الشرطة';
VEH_ORDER.push('amb', 'fire', 'police');
VEH_MESH.car = car; VEH_MESH.moto = moto; VEH_MESH.van = van; VEH_MESH.heli = heli; VEH_MESH.bike = bike;
VEH_MESH.amb = ambV; VEH_MESH.fire = fireV; VEH_MESH.police = policeV;
ENG_CHAR.amb = { type: 'sawtooth', base: 38, k: 4.6, filt: 300, max: 0.050 };
ENG_CHAR.fire = { type: 'sawtooth', base: 30, k: 3.6, filt: 235, max: 0.055 };
ENG_CHAR.police = { type: 'sawtooth', base: 52, k: 7.4, filt: 430, max: 0.048 };

/* ---------------- صافرة الطوارئ ---------------- */
const SIREN_PROF = {
  amb: { dur: 1.5, vol: 0.055, type: 'triangle', filt: 2600, steps: [[660, 0], [880, 0.36], [660, 0.72], [880, 1.08]] },
  fire: { dur: 1.7, vol: 0.05, type: 'sine', filt: 2200, steps: [[520, 0], [900, 0.55], [900, 0.8], [520, 1.35]] },
  police: { dur: 1.2, vol: 0.05, type: 'square', filt: 2400, steps: [[980, 0], [1240, 0.16], [980, 0.32], [1240, 0.48], [980, 0.64], [1240, 0.8]] },
};
let sirenNodes = [];
function stopSiren() {
  sirenNodes.forEach((o) => { try { o.stop(); } catch (e) {} });
  sirenNodes = [];
}
function sirenSound() {
  if (!actx || muted) return;
  stopSiren();
  const prof = SIREN_PROF[activeVehicle] || SIREN_PROF.amb;
  const t = actx.currentTime + 0.02;
  const o = actx.createOscillator(), g = actx.createGain(), f = actx.createBiquadFilter();
  o.type = prof.type;
  f.type = 'lowpass'; f.frequency.value = prof.filt;
  o.frequency.setValueAtTime(prof.steps[0][0], t);
  prof.steps.forEach(([hz, at]) => { if (at > 0) o.frequency.linearRampToValueAtTime(hz, t + at); });
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(prof.vol, t + 0.08);
  g.gain.setValueAtTime(prof.vol, t + prof.dur - 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + prof.dur);
  o.connect(f); f.connect(g); g.connect(actx.destination);
  o.start(t); o.stop(t + prof.dur + 0.06);
  sirenNodes.push(o);
}
/* كشافات الطوارئ بتلف وتضوي */
function emgLightsTick() {
  const vm = activeMesh();
  const lights = vm && vm.userData && vm.userData.pulseLights;
  if (!lights || !vm.visible) return;
  const t = performance.now();
  lights.forEach((m, i) => {
    if (!m || !m.material || m.material.emissiveIntensity === undefined) return;
    const ph = t / 180 + i * Math.PI;
    m.material.emissiveIntensity = 0.3 + Math.max(0, Math.sin(ph)) * 2.0;
  });
}

/* ---------------- مشاهد مهام الطوارئ ---------------- */
function buildEmgPerson(opt) {
  const o = opt || {};
  const g = new THREE.Group();
  const skin = mat(o.skin || 0xd9a97e);
  const shirt = mat(o.shirt || 0x6f9fd8);
  const pants = mat(o.pants || 0x33405a);
  const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.72, 8), pants);
  legs.position.y = 0.36; g.add(legs);
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.6, 0.32), shirt);
  torso.position.y = 1.02; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), skin);
  head.position.y = 1.48; g.add(head);
  if (o.cap) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.175, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(o.cap));
    cap.position.y = 1.51; g.add(cap);
  }
  if (o.bandage) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.37, 0.1, 0.37), mat(0xf7f7f7));
    b.position.y = 1.58; g.add(b);
  }
  const arms = [];
  [-1, 1].forEach((s) => {
    const piv = new THREE.Group();
    piv.position.set(s * 0.31, 1.26, 0);
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 6), o.longSleeve ? shirt : skin);
    a.position.y = -0.25; piv.add(a);
    g.add(piv); arms.push(piv);
  });
  g.userData.arms = arms;
  return g;
}
function buildFirePile() {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.25, 0.8, 12), mat(0x5a4632, { roughness: 0.95 }));
  base.position.y = 0.4; g.add(base);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 6, 14), mat(0x3d3126, { roughness: 0.95 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.82; g.add(rim);
  const flames = [];
  const cols = [0xff7a1a, 0xffb020, 0xffe066];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.34 + (i % 3) * 0.1, 1.1 + (i % 4) * 0.34, 7),
      new THREE.MeshStandardMaterial({ color: cols[i % 3], emissive: cols[i % 3], emissiveIntensity: 1.7, transparent: true, opacity: 0.92 }));
    const a = (i / 7) * Math.PI * 2;
    m.position.set(Math.cos(a) * 0.45, 0.95 + (i % 3) * 0.16, Math.sin(a) * 0.45);
    g.add(m); flames.push(m);
  }
  const smoke = [];
  for (let i = 0; i < 4; i++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.6 + i * 0.1, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0x5a5a5a, transparent: true, opacity: 0.2, depthWrite: false }));
    s.position.set((i % 2 ? 0.4 : -0.4), 2.1 + i * 0.8, (i % 3 ? -0.3 : 0.3));
    g.add(s); smoke.push(s);
  }
  const light = new THREE.PointLight(0xff8a33, 2.2, 24, 2);
  light.position.set(0, 2.0, 0); g.add(light);
  g.userData.flames = flames;
  g.userData.smoke = smoke;
  g.userData.light = light;
  return g;
}
const EMG = {
  built: false,
  patient: { at: { x: 62, z: 40 }, mesh: null, aboard: false, deliverT: null },
  fire: { at: { x: -66.5, z: -40 }, mesh: null, out: false, outT: 0, outDone: false },
  thief: { at: { x: 6.4, z: 36 }, from: { x: 6.4, z: 36 }, to: { x: 6.4, z: 86 }, dir: 1, mesh: null, caught: false },
  wronged: { at: { x: 24.5, z: -14 }, mesh: null },
  wrongdoer: { at: { x: 24.5, z: -44 }, mesh: null, bag: null },
  justice: { phase: '', t: 0 },
  hospital: { x: 45, z: 24 },
  jet: null,
  mark: null,   /* v17.72: حلقة ذهبية تحت عربية الطوارئ */
};
function emgBuild() {
  if (EMG.built) return;
  EMG.patient.mesh = buildEmgPerson({ shirt: 0x6f9fd8, pants: 0x33405a, bandage: true });
  EMG.patient.mesh.position.set(EMG.patient.at.x, 0, EMG.patient.at.z);
  EMG.patient.mesh.rotation.y = -Math.PI / 2;
  EMG.patient.mesh.visible = false; world.add(EMG.patient.mesh);
  EMG.fire.mesh = buildFirePile();
  EMG.fire.mesh.position.set(EMG.fire.at.x, 0, EMG.fire.at.z);
  EMG.fire.mesh.visible = false; world.add(EMG.fire.mesh);
  EMG.thief.mesh = buildEmgPerson({ shirt: 0x2f3a4a, pants: 0x1f2733, cap: 0x151b24, skin: 0xc79a72 });
  EMG.thief.mesh.position.set(EMG.thief.at.x, 0, EMG.thief.at.z);
  EMG.thief.mesh.visible = false; world.add(EMG.thief.mesh);
  EMG.wronged.mesh = buildEmgPerson({ shirt: 0xd9d2c4, pants: 0x4a5a6a, longSleeve: true });
  EMG.wronged.mesh.position.set(EMG.wronged.at.x, 0, EMG.wronged.at.z);
  EMG.wronged.mesh.rotation.y = Math.PI / 2;
  EMG.wronged.mesh.visible = false; world.add(EMG.wronged.mesh);
  EMG.wrongdoer.mesh = buildEmgPerson({ shirt: 0x7a4a4a, pants: 0x2a2a2a, cap: 0x2a2a2a, skin: 0xbf8f68 });
  EMG.wrongdoer.mesh.position.set(EMG.wrongdoer.at.x, 0, EMG.wrongdoer.at.z);
  EMG.wrongdoer.mesh.rotation.y = Math.PI;
  EMG.wrongdoer.mesh.visible = false; world.add(EMG.wrongdoer.mesh);
  EMG.wrongdoer.bag = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.4, 0.26), mat(0x8a6a3b, { roughness: 0.8 }));
  EMG.wrongdoer.bag.position.set(EMG.wrongdoer.at.x + 0.34, 0.85, EMG.wrongdoer.at.z);
  EMG.wrongdoer.bag.visible = false; world.add(EMG.wrongdoer.bag);
  EMG.built = true;
}
function emgJet(show) {
  if (!EMG.jet) {
    EMG.jet = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 1, 8),
      new THREE.MeshBasicMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.72, depthWrite: false }));
    EMG.jet.visible = false; world.add(EMG.jet);
    EMG.splash = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xdff2ff, transparent: true, opacity: 0.5, depthWrite: false }));
    EMG.splash.visible = false; world.add(EMG.splash);
  }
  if (!show) { EMG.jet.visible = false; if (EMG.splash) EMG.splash.visible = false; return; }
  const fx = Math.sin(carState.yaw), fz = Math.cos(carState.yaw);
  const from = new THREE.Vector3(carState.pos.x + fx * 2.6, 1.9, carState.pos.z + fz * 2.6);
  const to = new THREE.Vector3(EMG.fire.at.x, 1.1, EMG.fire.at.z);
  const d = from.distanceTo(to);
  if (d < 0.7) { EMG.jet.visible = false; if (EMG.splash) EMG.splash.visible = false; return; }
  EMG.jet.visible = true;
  EMG.jet.scale.set(1, d, 1);
  EMG.jet.position.copy(from).add(to).multiplyScalar(0.5);
  EMG.jet.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
  if (EMG.splash) { EMG.splash.visible = true; EMG.splash.position.set(to.x, 1.0, to.z); EMG.splash.scale.setScalar(0.85 + Math.sin(performance.now() / 90) * 0.15); }
}
/* v17.72: حلقة ذهبية نابضة تحت عربية الطوارئ — تفرّقها عن أي عربية عادية
   واقفة جانبها، من غير ما نشيل حاجة من المدينة. */
function emgMark(show) {
  try {
    if (!show) { if (EMG.mark) EMG.mark.visible = false; return; }
    if (!EMG.mark) {
      const g = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.7, 0.16, 8, 28),
        new THREE.MeshBasicMaterial({ color: 0xffd75e, transparent: true, opacity: 0.85, depthWrite: false }));
      ring.rotation.x = Math.PI / 2; ring.position.y = 0.1; g.add(ring);
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.07, 6, 30),
        new THREE.MeshBasicMaterial({ color: 0xfff3c4, transparent: true, opacity: 0.5, depthWrite: false }));
      ring2.rotation.x = Math.PI / 2; ring2.position.y = 0.08; g.add(ring2);
      g.userData.ring = ring; g.userData.ring2 = ring2;
      g.visible = false; world.add(g);
      EMG.mark = g;
    }
    EMG.mark.visible = true;
    EMG.mark.position.set(carState.pos.x, 0, carState.pos.z);
    const t = performance.now() / 1000;
    EMG.mark.userData.ring.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06);
    EMG.mark.userData.ring2.scale.setScalar(1 + Math.sin(t * 2.2 + 1) * 0.05);
  } catch (e) {}
}
function emgMission() {
  const mm = activeMission();
  if (!mm) return null;
  return (mm.id === 'ambulance' || mm.id === 'fire' || mm.id === 'police' || mm.id === 'justice') ? mm : null;
}
function emgReset() {
  EMG.patient.aboard = false;
  EMG.patient.deliverT = null;
  EMG.fire.out = false; EMG.fire.outT = 0; EMG.fire.outDone = false;
  EMG.thief.caught = false;
  EMG.thief.at.x = EMG.thief.from.x; EMG.thief.at.z = EMG.thief.from.z; EMG.thief.dir = 1;
  EMG.justice.phase = ''; EMG.justice.t = 0;
  if (EMG.patient.mesh) { EMG.patient.mesh.visible = false; EMG.patient.mesh.position.set(EMG.patient.at.x, 0, EMG.patient.at.z); }
  if (EMG.fire.mesh) { EMG.fire.mesh.visible = false; }
  if (EMG.thief.mesh) { EMG.thief.mesh.visible = false; EMG.thief.mesh.position.set(EMG.thief.at.x, 0, EMG.thief.at.z); if (EMG.thief.mesh.userData.arms) EMG.thief.mesh.userData.arms.forEach((a) => { a.rotation.set(0, 0, 0); }); }
  if (EMG.wronged.mesh) { EMG.wronged.mesh.visible = false; if (EMG.wronged.mesh.userData.arms) EMG.wronged.mesh.userData.arms.forEach((a) => { a.rotation.set(0, 0, 0); }); }
  if (EMG.wrongdoer.mesh) { EMG.wrongdoer.mesh.visible = false; EMG.wrongdoer.mesh.position.set(EMG.wrongdoer.at.x, 0, EMG.wrongdoer.at.z); }
  if (EMG.wrongdoer.bag) { EMG.wrongdoer.bag.visible = false; EMG.wrongdoer.bag.position.set(EMG.wrongdoer.at.x + 0.34, 0.85, EMG.wrongdoer.at.z); }
  emgJet(false);
}
function setVehicleType(v) {
  if (!VEH_MESH[v] || v === activeVehicle) return false;
  const old = activeMesh();
  if (old) old.visible = false;
  activeVehicle = v;
  const nm = activeMesh();
  nm.visible = true;
  nm.position.copy(carState.pos);
  nm.rotation.y = carState.yaw;
  carState.speed = 0;
  carState.alt = 0;
  stopSiren();
  try { syncControls(); } catch (e) {}
  /* v17.72: نص المهمة («اركب عربية الإسعاف الأول») كان بيفضل زي ما هو بعد الركوب */
  try { morningHud(); } catch (e) {}
  /* v17.72: زرار الأكشن كان بيفضل «اركب العربية» بعد ما المركبة تتبدّل لعربية
     الطوارئ: startFree() بتحط النص قبل emgStart()، وupdatePrompts بتقارن الدالة
     بس (actionFn === enterVehicle) فمابتحدّثش النص. بنحدّثه هنا مع التبديل. */
  try { if (actionFn === enterVehicle) setAction('اركب ' + (VEH_NAME[activeVehicle] || 'مركبة'), enterVehicle); } catch (e) {}
  return true;
}
function emgEnsureVehicle(mm) {
  const v = mm && mm.vehicle;
  if (!v) return;
  if (mode === 'drive') {
    if (activeVehicle !== v) { setVehicleType(v); toast('ركبت ' + (VEH_NAME[v] || 'مركبة'), 2000); }
  } else if (mode === 'walk') {
    /* v17.72: من مسار «مهام → ابدأ» اللاعب كان بيفضل ماشي بعربية عادية، ومفيش
       عربية إسعاف في المدينة خالص — فالمهمة كانت بتقف عند «اركب عربية الإسعاف».
       بقت عربية الطوارئ تتحط جانبه على طول ويركبها بزرار «اركب». */
    try {
      if (activeVehicle !== v) setVehicleType(v);
      const px = walkState.pos.x, pz = walkState.pos.z;
      carState.pos.set(px + 3.4, 0, pz + 2.2);
      carState.speed = 0; carState.alt = 0; carState.yaw = 0;
      const am = activeMesh();
      if (am) { am.position.copy(carState.pos); am.rotation.y = 0; am.visible = true; }
      try { snapDriveCam(); } catch (e) {}
      toast((VEH_NAME[v] || 'عربية الطوارئ') + ' وصلت — اركبها وروح للمريض', 4200);
    } catch (e) { console.warn('emgVehicle', e && e.message); }
  }
}
function emgStart() {
  const mm = emgMission();
  if (!mm) { if (EMG.built) emgReset(); return; }
  emgBuild();
  emgReset();
  if (mm.id === 'ambulance') {
    EMG.patient.mesh.visible = true;
  } else if (mm.id === 'fire') {
    EMG.fire.mesh.visible = true;
  } else if (mm.id === 'police') {
    EMG.thief.mesh.visible = true;
  } else if (mm.id === 'justice') {
    EMG.wronged.mesh.visible = true;
    EMG.wrongdoer.mesh.visible = true;
    EMG.wrongdoer.bag.visible = true;
    EMG.justice.phase = 'go';
  }
  emgEnsureVehicle(mm);
}
/* بيتنادي من morningStepDone بعد ما الخطوة تخلص */
function emgStepDone(st) {
  const mm = emgMission();
  if (!mm || !st) return;
  if (mm.id === 'ambulance') {
    if (!EMG.patient.aboard) {
      EMG.patient.aboard = true;
      if (EMG.patient.mesh) EMG.patient.mesh.visible = false;
      toast('المريض ركب الإسعاف — وصّله المستشفى', 3200);
    } else {
      EMG.patient.deliverT = 0;
      if (EMG.patient.mesh) {
        EMG.patient.mesh.position.set(EMG.hospital.x, 0, EMG.hospital.z + 2);
        EMG.patient.mesh.rotation.y = Math.PI;
      }
      toast('وصلت المريض للمستشفى — الحمد لله', 3000);
    }
  } else if (mm.id === 'fire') {
    EMG.fire.out = true; EMG.fire.outT = 0; EMG.fire.outDone = false;
    toast('المية على الحريقة — تمام', 2400);
  } else if (mm.id === 'police') {
    EMG.thief.caught = true;
    toast('قبضت على الحرامي — تمام', 2400);
  } else if (mm.id === 'justice') {
    if (EMG.justice.phase === 'go') {
      EMG.justice.phase = 'confront';
      toast('المظلوم قال لك مين خد حقه — روح له', 3400);
    } else {
      EMG.justice.phase = 'handback';
      EMG.justice.t = 0;
      /* v17.48: بنجيب اللي ظلم قريب من المظلوم عشان التسليم يبان */
      EMG.justice.handX = EMG.wronged.at.x + 0.4;
      EMG.justice.handZ = EMG.wronged.at.z - 5.4;
      if (EMG.wrongdoer.mesh) {
        EMG.wrongdoer.mesh.position.set(EMG.justice.handX, 0, EMG.justice.handZ);
        EMG.wrongdoer.mesh.rotation.y = 0;
      }
      if (EMG.wrongdoer.bag) EMG.wrongdoer.bag.position.set(EMG.justice.handX + 0.34, 0.85, EMG.justice.handZ);
      toast('رجّعت الحق لصاحبه — تمام', 2600);
    }
  }
}
function emgTick(dt) {
  if (!EMG.built) return;
  const mm = emgMission();
  const playing = !!mm && !!morningState().on;
  const now = performance.now() / 1000;
  const pm = EMG.patient.mesh;
  if (pm) {
    if (EMG.patient.deliverT !== null && EMG.patient.deliverT !== undefined) {
      EMG.patient.deliverT += dt;
      const k = Math.min(1, EMG.patient.deliverT / 2.4);
      pm.visible = true;
      pm.position.set(EMG.hospital.x, 0, EMG.hospital.z + 2 - k * 3.2);
      if (k >= 1) { EMG.patient.deliverT = null; pm.visible = false; }
    } else if (playing && mm.id === 'ambulance' && !EMG.patient.aboard) {
      pm.visible = true;
      const a = pm.userData.arms && pm.userData.arms[0];
      if (a) a.rotation.z = -2.0 + Math.sin(now * 5) * 0.3;
    } else if (!playing || EMG.patient.aboard) {
      if (!(EMG.patient.deliverT !== null && EMG.patient.deliverT !== undefined)) pm.visible = false;
    }
  }
  const fm = EMG.fire.mesh;
  if (fm) {
    if (EMG.fire.out) {
      EMG.fire.outT = Math.min(1, (EMG.fire.outT || 0) + dt / 1.3);
      const k = 1 - EMG.fire.outT;
      fm.visible = true;
      fm.userData.flames.forEach((f) => f.scale.set(Math.max(0.01, k), Math.max(0.01, k), Math.max(0.01, k)));
      if (fm.userData.light) fm.userData.light.intensity = 2.4 * k;
      fm.userData.smoke.forEach((s) => { s.material.opacity = 0.06 + 0.18 * EMG.fire.outT; s.position.y = 2.1 + EMG.fire.outT * 3.2; });
      emgJet(EMG.fire.outT < 0.8);
      if (EMG.fire.outT >= 1) { fm.visible = false; emgJet(false); }
    } else if (playing && mm.id === 'fire') {
      fm.visible = true;
      fm.userData.flames.forEach((f, i) => {
        const s = 0.85 + Math.sin(now * (5 + i) + i) * 0.18;
        f.scale.set(1, s, 1);
        f.rotation.y = now * 1.1 + i;
      });
      if (fm.userData.light) fm.userData.light.intensity = 2.0 + Math.sin(now * 9) * 0.5;
      fm.userData.smoke.forEach((s, i) => {
        const ph = (now * 0.6 + i * 0.9) % 4;
        s.position.y = 2.0 + ph;
        s.material.opacity = 0.2 * (1 - ph / 4);
      });
    } else {
      fm.visible = false; emgJet(false);
    }
  }
  const tm = EMG.thief.mesh;
  if (tm) {
    if (playing && mm.id === 'police' && !EMG.thief.caught) {
      tm.visible = true;
      const near = Math.hypot(carState.pos.x - EMG.thief.at.x, carState.pos.z - EMG.thief.at.z) < 38;
      const sp = near ? 5.6 : 3.6;
      EMG.thief.at.z += EMG.thief.dir * sp * dt;
      if (EMG.thief.at.z > EMG.thief.to.z) { EMG.thief.at.z = EMG.thief.to.z; EMG.thief.dir = -1; }
      else if (EMG.thief.at.z < EMG.thief.from.z) { EMG.thief.at.z = EMG.thief.from.z; EMG.thief.dir = 1; }
      tm.position.set(EMG.thief.at.x, Math.abs(Math.sin(now * 7)) * 0.08, EMG.thief.at.z);
      tm.rotation.y = EMG.thief.dir > 0 ? 0 : Math.PI;
      const arms = tm.userData.arms || [];
      if (arms[0]) arms[0].rotation.x = Math.sin(now * 7) * 0.9;
      if (arms[1]) arms[1].rotation.x = -Math.sin(now * 7) * 0.9;
      navPoint = { x: EMG.thief.at.x, z: EMG.thief.at.z, label: 'الحرامي' };
      MM.key = '';
    } else if (EMG.thief.caught) {
      tm.visible = true;
      const arms = tm.userData.arms || [];
      if (arms[0]) arms[0].rotation.z = 2.1;
      if (arms[1]) arms[1].rotation.z = -2.1;
    } else {
      tm.visible = false;
    }
  }
  const wm = EMG.wronged.mesh, dm = EMG.wrongdoer.mesh;
  if (wm && dm) {
    if (EMG.justice.phase === 'handback' && EMG.justice.t < 4.2) {
      /* التسليم بيكمّل حتى بعد ما المهمة تخلص (المهمة بتخلص في نفس اللحظة) */
      wm.visible = true; dm.visible = true;
      if (EMG.wrongdoer.bag) EMG.wrongdoer.bag.visible = true;
      const wa = wm.userData.arms || [];
      if (wa[0]) wa[0].rotation.z = -0.3;
      EMG.justice.t = (EMG.justice.t || 0) + dt;
      const k = Math.min(1, EMG.justice.t / 1.6);
      const bag = EMG.wrongdoer.bag;
      const hx = (EMG.justice.handX !== undefined) ? EMG.justice.handX : EMG.wrongdoer.at.x;
      const hz = (EMG.justice.handZ !== undefined) ? EMG.justice.handZ : EMG.wrongdoer.at.z;
      if (bag) {
        bag.position.set(
          hx + (EMG.wronged.at.x - hx) * k + 0.34 * (1 - k),
          0.85 + Math.sin(k * Math.PI) * 0.35,
          hz + (EMG.wronged.at.z - hz) * k
        );
      }
      if (EMG.justice.t > 2.2) {
        const away = Math.min(1, (EMG.justice.t - 2.2) / 1.6);
        dm.position.set(hx, 0, hz - away * 7);
        const da = dm.userData.arms || [];
        if (da[0]) da[0].rotation.z = 1.5; if (da[1]) da[1].rotation.z = -1.5;
      }
      if (EMG.justice.t > 3.4) { dm.visible = false; if (bag) bag.visible = false; }
    } else if (playing && mm.id === 'justice') {
      wm.visible = true; dm.visible = true;
      if (EMG.wrongdoer.bag) EMG.wrongdoer.bag.visible = true;
      const wa = wm.userData.arms || [];
      if (wa[0]) wa[0].rotation.z = EMG.justice.phase === 'go' ? -0.9 + Math.sin(now * 4) * 0.2 : -0.3;
      if (EMG.justice.phase === 'handback') {
        EMG.justice.t = (EMG.justice.t || 0) + dt;
        const k = Math.min(1, EMG.justice.t / 1.6);
        const bag = EMG.wrongdoer.bag;
        if (bag) {
          bag.position.set(
            EMG.wrongdoer.at.x + (EMG.wronged.at.x - EMG.wrongdoer.at.x) * k + 0.34 * (1 - k),
            0.85 + Math.sin(k * Math.PI) * 0.35,
            EMG.wrongdoer.at.z + (EMG.wronged.at.z - EMG.wrongdoer.at.z) * k
          );
        }
        if (EMG.justice.t > 2.2) {
          const away = Math.min(1, (EMG.justice.t - 2.2) / 1.6);
          dm.position.set(EMG.wrongdoer.at.x, 0, EMG.wrongdoer.at.z - away * 7);
          const da = dm.userData.arms || [];
          if (da[0]) da[0].rotation.z = 1.5; if (da[1]) da[1].rotation.z = -1.5;
        }
        if (EMG.justice.t > 3.4) { dm.visible = false; if (bag) bag.visible = false; }
      }
    } else if (!playing) {
      wm.visible = false; dm.visible = false;
      if (EMG.wrongdoer.bag) EMG.wrongdoer.bag.visible = false;
    }
  }
}
/* نقاط الأماكن بتاعة المهام دي (العلامة والسهم بيستخدموها) */
PLACE_PTS['emg:patient'] = { where: 'المريض', room: false, get x() { return EMG.patient.at.x; }, get z() { return EMG.patient.at.z; } };
PLACE_PTS['emg:hospital'] = { where: 'المستشفى', room: false, get x() { return EMG.hospital.x; }, get z() { return EMG.hospital.z; } };
PLACE_PTS['emg:fire'] = { where: 'الحريقة', room: false, get x() { return EMG.fire.at.x; }, get z() { return EMG.fire.at.z; } };
PLACE_PTS['emg:thief'] = { where: 'الحرامي', room: false, get x() { return EMG.thief.at.x; }, get z() { return EMG.thief.at.z; } };
PLACE_PTS['emg:wronged'] = { where: 'المظلوم', room: false, get x() { return EMG.wronged.at.x; }, get z() { return EMG.wronged.at.z; } };
PLACE_PTS['emg:wrongdoer'] = { where: 'اللي ظلمه', room: false, get x() { return EMG.wrongdoer.at.x; }, get z() { return EMG.wrongdoer.at.z; } };


/* ---------- القطة ---------- */
function buildCat() {
  const g = new THREE.Group();
  const fur = mat(0xe8a86a);
  const furDark = mat(0xc98a4e);
  const light = mat(0xf7dcbc);
  const dark = mat(0x2a2118);
  const pink = mat(0xe08b96);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), fur);
  body.scale.set(0.95, 0.85, 1.55);
  body.position.y = 0.36; g.add(body);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), fur);
  chest.position.set(0, 0.4, 0.28); g.add(chest);
  // خطوط الظهر
  for (let i = 0; i < 3; i++) {
    const st = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), furDark);
    st.scale.set(0.98, 0.18, 0.22);
    st.position.set(0, 0.5, -0.12 + i * 0.17); g.add(st);
  }
  // رقبة وراس
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), fur);
  head.scale.set(1, 0.96, 0.92);
  head.position.set(0, 0.63, 0.36); g.add(head);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), light);
  muzzle.scale.set(1.25, 0.9, 0.95);
  muzzle.position.set(0, 0.58, 0.51); g.add(muzzle);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), pink);
  nose.position.set(0, 0.6, 0.57); g.add(nose);
  [-1, 1].forEach((sx) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), dark);
    eye.position.set(sx * 0.078, 0.66, 0.5); g.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 6), mat(0xffffff));
    glint.position.set(sx * 0.086, 0.672, 0.53); g.add(glint);
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.082, 0.16, 8), fur);
    ear.position.set(sx * 0.105, 0.79, 0.34);
    ear.rotation.z = -sx * 0.22; g.add(ear);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.1, 8), pink);
    inner.position.set(sx * 0.105, 0.785, 0.375);
    inner.rotation.z = -sx * 0.22; g.add(inner);
    // شنب
    const w = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.008, 0.008), light);
    w.position.set(sx * 0.12, 0.575, 0.52); w.rotation.y = sx * 0.35; g.add(w);
  });
  // رجلين
  [[-0.13, 0.2], [0.13, 0.2], [-0.13, -0.18], [0.13, -0.18]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.044, 0.24, 8), fur);
    leg.position.set(x, 0.12, z); g.add(leg);
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), light);
    paw.scale.set(1, 0.7, 1.15);
    paw.position.set(x, 0.035, z + 0.02); g.add(paw);
  });
  // ديل بيتحرك
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.44, -0.34);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.12, -0.14),
    new THREE.Vector3(0, 0.34, -0.2),
    new THREE.Vector3(0.02, 0.5, -0.12),
  ]);
  const tail = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.036, 6, false), fur);
  tailPivot.add(tail);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), light);
  tip.position.set(0.02, 0.5, -0.12); tailPivot.add(tip);
  g.add(tailPivot);
  g.userData.tail = tailPivot;
  g.userData.kind = 'cat';
  return g;
}
const petCat = buildCat();
petCat.visible = false;
world.add(petCat);
let petPos = new THREE.Vector3(HOME.x + 2, 0, HOME.z + 6);

/* ---------- زينة الأوضة ---------- */
const roomDecor = new THREE.Group();
const rug = new THREE.Mesh(new THREE.CircleGeometry(1.5, 24), mat(0x8a5fb0, { roughness: 0.9 }));
rug.rotation.x = -Math.PI / 2; rug.position.set(-4, 0.02, 1.5);
const roomPlant = new THREE.Group();
const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.34, 10), mat(0xb07a4a));
pot.position.y = 0.17; roomPlant.add(pot);
for (let k = 0; k < 3; k++) {
  const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 6), mat(0x3f8a3d));
  leaf.position.set(Math.cos(k * 2.1) * 0.1, 0.5, Math.sin(k * 2.1) * 0.1);
  roomPlant.add(leaf);
}
roomPlant.position.set(-6.6, 0, -1.4);
roomDecor.add(rug, roomPlant);
room.add(roomDecor);

/* ---------- ورد الحديقة ---------- */
const gardenFlowers = new THREE.Group();
const FLOWER_SPOTS = [[73.9, -8.1], [75, -8.1], [76.1, -8.1], [73.9, -6.7], [75, -6.7], [76.1, -6.7]];
FLOWER_SPOTS.forEach(([x, z], i) => {
  const f = new THREE.Group();
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 5), mat(0x3f8a3d));
  stem.position.y = 0.2; f.add(stem);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mat(i % 2 ? 0xe05a8a : 0xf2d472));
  head.position.y = 0.44; f.add(head);
  f.position.set(x, 0, z);
  f.userData.idx = i;
  f.visible = false;
  gardenFlowers.add(f);
});
world.add(gardenFlowers);

/* ---------- المتجر ---------- */
const STORE_ITEMS = [
  { id: 'shirt_red', label: 'تيشيرت أحمر', cost: 4, kind: 'shirt', value: '#d8452f' },
  { id: 'shirt_green', label: 'تيشيرت أخضر', cost: 4, kind: 'shirt', value: '#2f9e6f' },
  { id: 'shirt_purple', label: 'تيشيرت بنفسجي', cost: 4, kind: 'shirt', value: '#8a5fb0' },
  { id: 'car_green', label: 'لون العربية أخضر', cost: 6, kind: 'car', value: '#2f8f5f' },
  { id: 'car_blue', label: 'لون العربية أزرق', cost: 6, kind: 'car', value: '#2f6bd8' },
  { id: 'bike', label: 'عجلة', cost: 18, kind: 'bike' },
  { id: 'pet_cat', label: 'قطة بتمشي وراك', cost: 14, kind: 'pet' },
  { id: 'room_rug', label: 'سجادة للأوضة', cost: 5, kind: 'decor', value: 'rug' },
  { id: 'room_plant', label: 'نبات للأوضة', cost: 5, kind: 'decor', value: 'plant' },
  { id: 'flower', label: 'زرعة في الحديقة', cost: 3, kind: 'flower' },
];

function storeHas(id) { return !!save.owned[id]; }
function applyLook() {
  const shirt = new THREE.Color(save.look.shirt || '#2f6bd8');
  /* v17.60: لون التيشيرت المشرى للولد بس — عباية البنت بنفسجي مهما اشتُرى */
  const femK = (k) => k === 'girl' || k === 'woman';
  const gA = !!(avatar && avatar.userData && femK(avatar.userData.kind));
  const gR = !!(roomAvatar && roomAvatar.userData && femK(roomAvatar.userData.kind));
  try { if (!gA && avatar && avatar.userData.body) avatar.userData.body.material.color.copy(shirt); } catch (e) {}
  try { if (!gR && roomAvatar && roomAvatar.userData.body) roomAvatar.userData.body.material.color.copy(shirt); } catch (e) {}
  const paint = new THREE.Color(save.look.car || '#d9453d');
  try { (car.userData.paint || []).forEach((m) => m.material.color.copy(paint)); } catch (e) {}
}
function applyOwned() {
  applyLook();
  petCat.visible = !!save.pet;
  rug.visible = storeHas('room_rug');
  roomPlant.visible = storeHas('room_plant');
  gardenFlowers.children.forEach((f) => { f.visible = f.userData.idx < (save.flowers || 0); });
}
function storeBuy(it) {
  if (it.kind === 'flower' && (save.flowers || 0) >= FLOWER_SPOTS.length) { toast('زرعت كل الأرض — بقت حديقة', 2200); return; }
  if (!storeHas(it.id) || it.kind === 'flower') {
    if (points < it.cost) { toast('محتاج ' + countPhrase(it.cost, P_POINT) + ' — معاك ' + countPhrase(points, P_POINT), 2400); return; }
    points -= it.cost;
  }
  if (it.kind === 'flower') save.flowers = (save.flowers || 0) + 1;
  else save.owned[it.id] = 1;
  if (it.kind === 'shirt') save.look.shirt = it.value;
  if (it.kind === 'car') save.look.car = it.value;
  if (it.kind === 'pet') save.pet = 'cat';
  persist(); updateHud(); applyOwned();
  if (it.kind === 'bike') rideBike();
  beep(880, 0.08, 'triangle', 0.09); beep(1180, 0.1, 'triangle', 0.07, 0.08);
  toast('تم! ' + it.label, 2200);
  renderStore();
}
function rideBike() {
  if (activeVehicle !== 'bike') {
    activeMesh().visible = false;
    activeVehicle = 'bike';
    bike.visible = true;
    bike.position.copy(carState.pos);
    bike.rotation.y = carState.yaw;
  }
  carState.speed = 0;
  try {
    avatar.visible = false;
    mode = 'drive';
    if (el.controls) el.controls.classList.remove('hidden');
    if (el.walkPad) el.walkPad.classList.add('hidden');
    if (el.exitBtn) el.exitBtn.classList.remove('hidden');
    if (el.hornBtn) el.hornBtn.classList.remove('hidden');
    if (el.litterBtn) el.litterBtn.classList.add('hidden');
    document.body.classList.remove('walking');
    if (typeof snapDriveCam === 'function') snapDriveCam();
    setAction(null);
  } catch (e) {}
  toast('اركب العجلة — خد بالك من الطريق', 2400);
}
function renderStore() {
  const list = document.getElementById('storeList');
  const pts = document.getElementById('storePoints');
  if (pts) pts.textContent = countPhrase(points, P_POINT);
  if (!list) return;
  list.innerHTML = '';
  STORE_ITEMS.forEach((it) => {
    const owned = storeHas(it.id);
    const maxed = it.kind === 'flower' && (save.flowers || 0) >= FLOWER_SPOTS.length;
    const b = document.createElement('button');
    b.className = 'svcRow';
    b.dataset.item = it.id;
    const t = document.createElement('span');
    t.textContent = it.label + (it.kind === 'flower' ? ' (' + ar(save.flowers || 0) + '/' + ar(FLOWER_SPOTS.length) + ')' : '');
    b.appendChild(t);
    const c = document.createElement('span');
    c.className = 'svcCost';
    c.textContent = maxed ? 'خلصت' : (owned && it.kind !== 'flower' ? 'عندك' : countPhrase(it.cost, P_POINT));
    b.appendChild(c);
    b.addEventListener('click', () => { initAudio(); storeBuy(it); });
    list.appendChild(b);
  });
}
function openStore() { renderStore(); document.getElementById('storePanel').classList.remove('hidden'); }
function closeStore() { document.getElementById('storePanel').classList.add('hidden'); }

/* ---------- تحديث القطة ---------- */
function updatePet(dt) {
  if (!save.pet) return;
  petCat.visible = true;
  const p = mode === 'walk' ? walkState.pos : (mode === 'drive' ? carState.pos : null);
  if (!p) { petCat.visible = false; return; }
  if (window.__petHold) {
    petCat.position.set(window.__petHold.x, 0, window.__petHold.z);
    petPos.copy(petCat.position);
    petCat.rotation.y = window.__petHold.ry || 0;
    if (petCat.userData.tail) petCat.userData.tail.rotation.z = Math.sin(performance.now() / 240) * 0.35;
    return;
  }
  const target = new THREE.Vector3(p.x + 1.5, 0, p.z - 0.9);
  petPos.lerp(target, Math.min(1, dt * 2.2));
  petCat.position.copy(petPos);
  petCat.rotation.y = Math.atan2(target.x - petPos.x, target.z - petPos.z) || petCat.rotation.y;
  if (petCat.userData.tail) petCat.userData.tail.rotation.z = Math.sin(performance.now() / 240) * 0.35;
}

/* ---------- ربط ---------- */
const storeBtn = document.getElementById('storeBtn');
if (storeBtn) storeBtn.addEventListener('click', () => { initAudio(); openStore(); });
const storeCloseBtn = document.getElementById('storeClose');
if (storeCloseBtn) storeCloseBtn.addEventListener('click', closeStore);
applyOwned();

/* ---------- هوكس ---------- */
Object.assign(window.__game, {
  openStore, closeStore, storeBuy, storeItems: () => STORE_ITEMS.map((i) => ({ id: i.id, label: i.label, cost: i.cost, owned: !!save.owned[i.id] })),
  storeState: () => ({ points, owned: { ...save.owned }, look: { ...save.look }, pet: save.pet, flowers: save.flowers }),
  buyItem: (id) => { const it = STORE_ITEMS.find((x) => x.id === id); if (it) { storeBuy(it); return true; } return false; },
  rideBike, petPos: () => ({ x: petCat.position.x, z: petCat.position.z, visible: petCat.visible }),
  petTo: (x, z) => { petPos.set(x, 0, z); petCat.position.copy(petPos); petCat.visible = !!save.pet; return true; },
  petHold: (x, z, ry) => { window.__petHold = { x, z, ry: ry || 0 }; return true; },
  petFree: () => { window.__petHold = null; return true; },
  where: () => { const p = (mode === 'walk' ? walkState.pos : carState.pos); return { mode, x: +p.x.toFixed(2), z: +p.z.toFixed(2) }; },
  flowersInfo: () => gardenFlowers.children.map((f) => ({ x: f.position.x, z: f.position.z, v: f.visible })),
  photoCam: (x, y, z, tx, ty, tz) => { window.__photoCam = { x, y, z, tx, ty, tz }; return true; },
  photoFree: () => { window.__photoCam = null; window.__roomPhoto = null; return true; },
  roomPhotoCam: (x, y, z, tx, ty, tz) => { window.__roomPhoto = { x, y, z, tx, ty, tz }; return true; },
  vehYaw: () => carState.yaw,
  bikePos: () => ({ x: +bike.position.x.toFixed(2), z: +bike.position.z.toFixed(2), ry: +bike.rotation.y.toFixed(2), v: bike.visible }),
  parentAsk: (who) => { parentAsk(true, who); return parentState.cur && parentState.cur.who; },
  faceTo: (x, z) => { walkState.yaw = Math.atan2(x - walkState.pos.x, z - walkState.pos.z); try { snapWalkCam(); } catch (e) {} return +walkState.yaw.toFixed(2); },
  photoCat: (fwd, lat) => {
    const p = (mode === 'walk' ? walkState.pos : carState.pos);
    const cx = cam.position.x, cz = cam.position.z;
    let fx = p.x - cx, fz = p.z - cz;
    const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    const rx = -fz, rz = fx;
    const fw = (typeof fwd === 'number' ? fwd : 1.0), la = (typeof lat === 'number' ? lat : 0.85);
    const x = p.x + fx * fw + rx * la;
    const z = p.z + fz * fw + rz * la;
    window.__petHold = { x, z, ry: Math.atan2(-fx, -fz) + 0.35 };
    petCat.visible = true;
    return { x: +x.toFixed(2), z: +z.toFixed(2) };
  },
});

/* ================= v17.4.6 — لوحة ولي الأمر ================= */
function todayKey() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
save.day = save.day || { d: todayKey(), sec: 0, vals: [], miss: 0 };
function dayResetIfNeeded() {
  if (save.day.d !== todayKey()) save.day = { d: todayKey(), sec: 0, vals: [], miss: 0 };
}
function dayTick(dt) {
  dayResetIfNeeded();
  if (document.hidden) return;
  if (mode !== 'walk' && mode !== 'drive' && mode !== 'room') return;
  save.day.sec += dt;
  if (save.day.sec - (save.day._saved || 0) > 15) { save.day._saved = save.day.sec; persist(); }
}
function dayValue(title) {
  dayResetIfNeeded();
  if (title && save.day.vals.indexOf(title) < 0) save.day.vals.push(title);
  persist();
}
function dayMission() {
  dayResetIfNeeded();
  save.day.miss += 1;
  persist();
}
function renderParentPanel() {
  dayResetIfNeeded();
  const body = document.getElementById('parentBody');
  const dayEl = document.getElementById('parentDay');
  if (dayEl) dayEl.textContent = 'النهاردة ' + ar(new Date().getDate()) + '/' + ar(new Date().getMonth() + 1);
  if (!body) return;
  const secs = Math.round(save.day.sec);
  const mins = Math.floor(secs / 60);
  const timeTxt = mins > 0
    ? countPhrase(mins, { one: 'دقيقة واحدة', two: 'دقيقتين', few: 'دقايق', many: 'دقيقة' })
    : 'لسه بدأ';
  const vals = save.day.vals || [];
  body.innerHTML = `
    <div class="pRow"><span class="pLbl">القيم اللي اتعلمها النهاردة</span>
      <b class="pVal">${vals.length > 0 ? ar(vals.length) : 'لسه ما اتعلمش'}</b></div>
    ${vals.length ? `<div class="pList">${vals.map((v) => `<span class="pTag">${v}</span>`).join('')}</div>` : ''}
    <div class="pRow"><span class="pLbl">المهام اللي خلّصها</span><b class="pVal">${(save.day.miss || 0) > 0 ? ar(save.day.miss) : 'لسه ما خلّصش'}</b></div>
    <div class="pRow"><span class="pLbl">وقت اللعب النهاردة</span><b class="pVal">${timeTxt}</b></div>
    <div class="pRow"><span class="pLbl">نقاط الكبار</span><b class="pVal">${adultsPts() > 0 ? ar(adultsPts()) : 'لسه'}</b></div>
    <div class="pRow"><span class="pLbl">مهام الكبار</span><b class="pVal">${(save.adults && (save.adults.miss || []).length) > 0 ? ar(save.adults.miss.length) + ' من ' + ar(ADULT_MISSIONS.length) : 'لسه'}</b></div>`;
}
function openParent() { renderParentPanel(); document.getElementById('parentPanel').classList.remove('hidden'); }
function closeParent() { document.getElementById('parentPanel').classList.add('hidden'); }
const parentBtnEl = document.getElementById('parentBtn');
if (parentBtnEl) parentBtnEl.addEventListener('click', () => { initAudio(); openParent(); });
const parentCloseEl = document.getElementById('parentClose');
if (parentCloseEl) parentCloseEl.addEventListener('click', closeParent);
Object.assign(window.__game, {
  openParent, closeParent, parentState: () => ({ ...save.day }), setDaySec: (v) => { save.day.sec = v; persist(); return true; },
  dayValue, dayMission,
});

/* ================= v17.5 — عالم الكبار ================= */
const ADULTS_GROUPS = [
  { id: 'morning', title: 'أذكار الصباح والمساء', ids: ['morning-asbahna', 'morning-sayyid', 'morning-kursi', 'morning-bika-amsayna',
    'morning-ashhaduk', 'morning-nima', 'morning-afini', 'morning-hasbi', 'morning-afw', 'morning-alim-ghayb', 'morning-bismillah',
    'morning-raditu', 'morning-yahayyu', 'morning-fitrah', 'morning-subhan100', 'morning-tahlil10', 'morning-tahlil100',
    'morning-subhan-adad', 'morning-ilm-nafi', 'morning-istighfar100', 'morning-salat10', 'evening-amsayna', 'evening-kalimat'] },
  { id: 'prayer', title: 'أذكار بعد الصلاة', ids: ['prayer-tahlil', 'prayer-tasbih', 'prayer-kursi', 'prayer-nas',
    'prayer-maghrib-fajr', 'prayer-fajr-ilm'] },
  { id: 'home', title: 'البيت', ids: ['home-salam', 'leave-home', 'new-clothes'] },
  { id: 'sleep', title: 'النوم والاستيقاظ', ids: ['sleep', 'wake'] },
  { id: 'mosque', title: 'المسجد والصلاة', ids: ['mosque-in', 'wudu'] },
  { id: 'road', title: 'الطريق', ids: ['ride'] },
  { id: 'fast', title: 'الصيام', ids: ['iftar'] },
  { id: 'khala', title: 'الخلاء', ids: ['toilet-in', 'toilet-out'] },
];
const ADULTS_SOON = [];
const ADULT_MISSIONS = [
{
"id": "salah",
"cat": "عبادة",
"title": "الصلاة في وقتها",
"goal": "أقوم أصلي أول ما أسمع الأذان",
"q": "الأذان أذّن وانت في نص شغلة مستعجلة. تعمل إيه؟",
"a": [
{
"t": "أقوم أصلي وأكمّل شغلي بعدها",
"ok": 1,
"fb": "الصلاة أولى — والباقي بيلحق."
},
{
"t": "أخلّص الشغلة الأول وأصلي بعدين",
"ok": 0,
"fb": "الوقت بيمشي. أول ما تسمع الأذان قوم."
},
{
"t": "أصلي بسرعة من غير خشوع",
"ok": 0,
"fb": "السرعة مش المطلوب — صلّي بهدوء ولو خدت دقايق زيادة."
}
],
"pts": 3
},
{
"id": "wudu",
"cat": "عبادة",
"title": "الوضوء",
"goal": "أتوضى صح قبل ما أقف أصلي",
"q": "قبل الصلاة، إزاي تتوضى؟",
"a": [
{
"t": "أتوضى بترتيب وأغسل كل عضو صح",
"ok": 1,
"fb": "الوضوء نصف الصلاة — خده بهدوء."
},
{
"t": "أغسل إيديا ووشي وبس",
"ok": 0,
"fb": "الوضوء ليه أعضاء محددة، مش بس الوش والإيد."
},
{
"t": "أتوضى وأنا بستعجل عشان ألحق",
"ok": 0,
"fb": "استعجل في الشغل، مش في الوضوء."
}
],
"pts": 3
},
{
"id": "morning",
"cat": "عبادة",
"title": "أذكار الصباح والمساء",
"goal": "أبدأ يومي بذكر",
"q": "صبّحت. أول حاجة تعملها؟",
"a": [
{
"t": "أقول أذكار الصباح",
"ok": 1,
"fb": "خير بداية لليوم."
},
{
"t": "أفتح الموبايل على طول",
"ok": 0,
"fb": "ابدأ بالذكر الأول، الموبايل مش هيهرب."
},
{
"t": "أنام شوية كمان",
"ok": 0,
"fb": "النهار بيمشي — قوم واذكر ربنا."
}
],
"pts": 3
},
{
"id": "parents",
"cat": "أهل ورحم",
"title": "بر الوالدين",
"goal": "أرد على أمي وأنا مشغول",
"q": "ماما اتصلت وانت في اجتماع. تعمل إيه؟",
"a": [
{
"t": "أرد عليها بعد الاجتماع وأكلمها",
"ok": 1,
"fb": "كلمة منها بتفرق — والأهم إنك ترجع لها."
},
{
"t": "أطنّش المكالمة",
"ok": 0,
"fb": "أمك أولى — كلمها ولو بعد شوية."
},
{
"t": "أرد وأقولها مشغول وأقفل بسرعة",
"ok": 0,
"fb": "خد دقيقة اسمعها، مش مجرد إنك ترد."
}
],
"pts": 3
},
{
"id": "kin",
"cat": "أهل ورحم",
"title": "صلة الرحم",
"goal": "أزور اللي بقالي فترة ما شفتهم",
"q": "خالتك عدّت عليها فترة. تعمل إيه؟",
"a": [
{
"t": "أزورها النهاردة",
"ok": 1,
"fb": "الزيارة بتقوّي الرحم."
},
{
"t": "أبعت رسالة بس",
"ok": 0,
"fb": "الرسالة حلوة، بس الزيارة ليها طعم تاني."
},
{
"t": "أسيبها لحد ما يحصل مناسبة",
"ok": 0,
"fb": "مستنى المناسبات بيطوّل الغيبة."
}
],
"pts": 3
},
{
"id": "work_trust",
"cat": "شغل وأمانة",
"title": "الأمانة في الشغل",
"goal": "أبلّغ لو في حاجة غلط في الحساب",
"q": "لقيت في الحساب مبلغ زيادة لصالحك. تعمل إيه؟",
"a": [
{
"t": "أبلّغ المسؤول وأرجّع الزيادة",
"ok": 1,
"fb": "الأمانة في الشغل رزق."
},
{
"t": "أسكت وأستفيد",
"ok": 0,
"fb": "الفلوس اللي مش من حقك بتروح أسرع مما جت."
},
{
"t": "أستنى حد يلاحظ",
"ok": 0,
"fb": "الأمانة إنك تقول بنفسك، مش تستنى حد."
}
],
"pts": 3
},
{
"id": "trade_truth",
"cat": "شغل وأمانة",
"title": "الصدق في البيع والشراء",
"goal": "أقول لو الحساب فيه غلط لصالحي",
"q": "البائع غلط وحسبلك أقل من الحقيقة. تعمل إيه؟",
"a": [
{
"t": "أقولّه الغلط وأدفع الفرق",
"ok": 1,
"fb": "الصدق في البيع والشراء بركة."
},
{
"t": "أمشي وأنا ساكت",
"ok": 0,
"fb": "الفلوس القليلة دي مش هتفرق، بس الأمانة تفرق."
},
{
"t": "أستغل الفرصة وأشتري أكتر",
"ok": 0,
"fb": "الغلط مش فرصة — ده حق حد تاني."
}
],
"pts": 3
},
{
"id": "neighbor",
"cat": "عشرة وجيران",
"title": "حسن الخلق مع الجيران",
"goal": "أقف جنب جاري",
"q": "جارك محتاج حد يساعده ينزّل حاجة من العربية. تعمل إيه؟",
"a": [
{
"t": "أنزل أساعده",
"ok": 1,
"fb": "الجار جنب الجار."
},
{
"t": "أقولّه مش فاضي",
"ok": 0,
"fb": "دقيقة من وقتك بتفرق معاه."
},
{
"t": "أبصل من الشباك",
"ok": 0,
"fb": "ما تبصلوش — انزل وساعده."
}
],
"pts": 3
},
{
"id": "majlis",
"cat": "عشرة وجيران",
"title": "آداب المجلس",
"goal": "أقعد في مجلس الكبار بأدب",
"q": "دخلت مجلس فيه كبار. تعمل إيه؟",
"a": [
{
"t": "أسلم وأقعد في المكان المناسب وأسمع",
"ok": 1,
"fb": "آداب المجلس بتكبر صاحبها."
},
{
"t": "أقعد في الصدر وأتكلم",
"ok": 0,
"fb": "الصدر مش مكانك وانت أصغر — اسأل الأول."
},
{
"t": "أقعد بعيد وأنا في الموبايل",
"ok": 0,
"fb": "وجودك في المجلس يبقى حضور، مش بس جسم."
}
],
"pts": 3
},
{
"id": "salaam",
"cat": "عشرة وجيران",
"title": "إفشاء السلام",
"goal": "أسلم على الناس ولو ما أعرفهمش",
"q": "قابلت واحد في العمارة ما تعرفهوش. تعمل إيه؟",
"a": [
{
"t": "أسلم عليه وأبتسم",
"ok": 1,
"fb": "السلام بيفتح القلوب."
},
{
"t": "أعدي وأنا ساكت",
"ok": 0,
"fb": "كلمة سلام ما تكلفش حاجة."
},
{
"t": "أسلم لو هو سلّم الأول",
"ok": 0,
"fb": "ابدأ انت بالسلام."
}
],
"pts": 3
},
{
"id": "harm",
"cat": "عشرة وجيران",
"title": "إماطة الأذى",
"goal": "أشيل الحاجة اللي تأذي الناس من الطريق",
"q": "في الطريق زجاج مكسور ممكن يأذي حد. تعمل إيه؟",
"a": [
{
"t": "أشيله من الطريق",
"ok": 1,
"fb": "إماطة الأذى من الطريق."
},
{
"t": "أعديه وأنا ساكت",
"ok": 0,
"fb": "اللي بعده ممكن يتأذى."
},
{
"t": "أقول لحد تاني يشيله",
"ok": 0,
"fb": "لو تقدر تشيله انت، اشيله."
}
],
"pts": 3
},
{
"id": "elder",
"cat": "عشرة وجيران",
"title": "احترام الكبير",
"goal": "أقوم للكبير وأسمع كلامه",
"q": "عمك الكبير دخل عليك وانت قاعد. تعمل إيه؟",
"a": [
{
"t": "أقوم أسلم عليه وأقعد معاه وأسمع",
"ok": 1,
"fb": "احترام الكبير من أصل الطباع."
},
{
"t": "أسلم عليه وأنا قاعد",
"ok": 0,
"fb": "قوم له — ده أبسط حق."
},
{
"t": "أكمل في اللي في إيدي",
"ok": 0,
"fb": "سيب الموبايل وقوم له."
}
],
"pts": 3
},
{
"id": "sweet_talk",
"cat": "عشرة وجيران",
"title": "الكلام الحلو في المجالس",
"goal": "أتكلم طيب وأشكر",
"q": "في مجلس، حد قال رأي مش عاجبك. تعمل إيه؟",
"a": [
{
"t": "أقول كلمة طيبة وأكمّل من غير ما أجرح",
"ok": 1,
"fb": "الكلام الحلو بيكسب المكان."
},
{
"t": "أرد عليه بحدّة",
"ok": 0,
"fb": "ما تكسرش مجلس بكلمة."
},
{
"t": "أسكت وأنا مضايق",
"ok": 0,
"fb": "الكلمة الطيبة بتحل مكان الزعل."
}
],
"pts": 3
},
{
"id": "ramadan",
"cat": "مناسبات مصرية",
"title": "رمضان",
"goal": "أعزم أهلي والجار على الفطار",
"q": "رمضان جه. أول حاجة في بالك؟",
"a": [
{
"t": "أعزم أهلي والجار على الفطار",
"ok": 1,
"fb": "العزومة في رمضان ليها طعم."
},
{
"t": "أفطر لوحدي",
"ok": 0,
"fb": "الفطار الجماعي بركة."
},
{
"t": "أخرج مع أصحابي كل يوم",
"ok": 0,
"fb": "شهر الرحم — خصص وقت للأهل."
}
],
"pts": 3
},
{
"id": "eid",
"cat": "مناسبات مصرية",
"title": "العيد",
"goal": "أسلّم على الكبار وأزورهم",
"q": "يوم العيد. تعمل إيه؟",
"a": [
{
"t": "أسلّم على الأهل والجيران وأزور الكبار",
"ok": 1,
"fb": "العيد بيت العيلة."
},
{
"t": "أنام لحد الضهر",
"ok": 0,
"fb": "العيد بيعدّي بسرعة — الحق زور."
},
{
"t": "أسافر برة",
"ok": 0,
"fb": "سيب يوم للعيلة الأول."
}
],
"pts": 3
},
{
"id": "ramadan_iftar",
"cat": "مناسبات مصرية",
"title": "الفطار في رمضان",
"goal": "أفطر مع أهلي والجار",
"q": "المغرب أذّن في رمضان. أول حاجة تعملها؟",
"a": [
{"t": "أفطر مع أهلي وأعزم الجار","ok": 1,"fb": "الفطار مع الأهل والجار ليه طعم تاني."},
{"t": "آكل لوحدي في أوضتي","ok": 0,"fb": "رمضان شهر الرحمة — الأكل معاهم أحلى."},
{"t": "أكمل لعب برّه لحد ما يجي العشا","ok": 0,"fb": "الدنيا بتقف لحظة الأذان — ده وقته."}
],
"pts": 3
},
{
"id": "ramadan_neighbor",
"cat": "مناسبات مصرية",
"title": "الجار في رمضان",
"goal": "أبعت طبق فطار للجار",
"q": "طبخت أمك حاجة حلوة على الفطار. تعمل إيه؟",
"a": [
{"t": "أبعت طبق للجار اللي جنبنا","ok": 1,"fb": "الطبق اللي بيتبعت للجار بيقرّب القلوب."},
{"t": "أكلها كلها لوحدي","ok": 0,"fb": "اللي بيدّي بيلاقي بركة."},
{"t": "أخبيها لحد بكرة","ok": 0,"fb": "الطبق اللي بيتبعت في وقته بيفرّح."}
],
"pts": 3
},
{
"id": "eid_eidiya",
"cat": "مناسبات مصرية",
"title": "العيدية",
"goal": "أخد العيدية من الكبير وأشكره",
"q": "جدو مدّ إيده بالعيدية يوم العيد. تعمل إيه؟",
"a": [
{"t": "أخدها باليمين وأقول له شكرًا وكل سنة وانت طيب","ok": 1,"fb": "الأدب مع الكبير بيجرّب المحبة."},
{"t": "أخدها وأجري من غير كلام","ok": 0,"fb": "كلمة شكر واحدة بتفرّح جدو أكتر من أي حاجة."},
{"t": "أرفضها وأقول مش عايز","ok": 0,"fb": "قبول الهدية ولو صغيرة بيجرّب المحبة."}
],
"pts": 3
},
{
"id": "azaa",
"cat": "مناسبات مصرية",
"title": "العزاء",
"goal": "أروح أعزّي وأقف جنب أهل المتوفى",
"q": "جارك توفّى له قريب. تعمل إيه؟",
"a": [
{
"t": "أروح أعزّي وأقف جنبهم",
"ok": 1,
"fb": "الوقفة جنب الناس في الضيقة."
},
{
"t": "أبعت رسالة بس",
"ok": 0,
"fb": "الحضور ليه أثر مختلف."
},
{
"t": "أقول مش وقته",
"ok": 0,
"fb": "دي أوقاتها هي."
}
],
"pts": 3
},
{
"id": "sick",
"cat": "مناسبات مصرية",
"title": "زيارة المريض",
"goal": "أزور المريض وأطمّن عليه",
"q": "ابن خالتك في المستشفى. تعمل إيه؟",
"a": [
{
"t": "أزوره وأطمّن عليه",
"ok": 1,
"fb": "زيارة المريض بتفرحه."
},
{
"t": "أكلمه تليفون",
"ok": 0,
"fb": "التليفون حلو، بس زيارتك ليها وقع تاني."
},
{
"t": "أستنى لحد ما يخف",
"ok": 0,
"fb": "هو محتاجك وانت عنده دلوقتي."
}
],
"pts": 3
},
{
"id": "coffee",
"cat": "عادات مصرية",
"title": "قهوة الصبح مع الأهل",
"goal": "أقعد مع أهلي على القهوة قبل ما أنزل",
"q": "صبّحت والبيت صاحي. تعمل إيه؟",
"a": [
{
"t": "أقعد معاهم على القهوة قبل ما أنزل",
"ok": 1,
"fb": "دقايق الصبح دي بتقوّي البيت."
},
{
"t": "آخد القهوة وأخرج",
"ok": 0,
"fb": "اقعد خمس دقايق، هتفرق."
},
{
"t": "أنزل على طول",
"ok": 0,
"fb": "القهوة مش بس مشروب — هي القعدة."
}
],
"pts": 3
},
{
"id": "friday",
"cat": "عادات مصرية",
"title": "فطار الجمعة",
"goal": "أقعد مع الأهل على السفرة",
"q": "يوم الجمعة. تعمل إيه؟",
"a": [
{
"t": "أقعد مع الأهل على السفرة",
"ok": 1,
"fb": "فطار الجمعة لمّة."
},
{
"t": "آكل في أوضتي",
"ok": 0,
"fb": "السفرة اللي بتحلى بالقعدة."
},
{
"t": "آكل برة مع أصحابي",
"ok": 0,
"fb": "خلي الجمعة للأهل."
}
],
"pts": 3
},
{
"id": "hosting",
"cat": "عادات مصرية",
"title": "العزومة",
"goal": "أكرم الضيف وأقعد معاه",
"q": "عزمت جارك على الغدا. تعمل إيه؟",
"a": [
{
"t": "أستقبله وأكرمه وأقعد معاه",
"ok": 1,
"fb": "الضيف له حق الإكرام."
},
{
"t": "أقدّم الأكل وأدخل",
"ok": 0,
"fb": "القعدة معاه هي العزومة."
},
{
"t": "أعتذر في آخر لحظة",
"ok": 0,
"fb": "لو عزمت، كمّل — الاعتذار بيكسر الخاطر."
}
],
"pts": 3
}
];

const adAudio = new Audio();
/* سطر المصدر: قالب واحد — حصن المسلم الأول، وكل رقم في bdi عشان ما يتقلبش */
function srcParts(src) {
  const parts = String(src || '').split(/\s*[—–]\s*|\s*،\s*/).map((x) => x.trim()).filter(Boolean);
  const holy = parts.filter((x) => x.indexOf('حصن المسلم') === 0);
  const rest = parts.filter((x) => x.indexOf('حصن المسلم') !== 0);
  return holy.concat(rest);
}
function srcHtml(src) {
  const parts = srcParts(src);
  return parts.map((p) => '<span class="adSrcP">'
    + p.replace(/([٠-٩]+(?:\s*\/\s*[٠-٩]+)?)/g, '<bdi>$1</bdi>')
    + '</span>').join('<span class="adDot">·</span>');
}
function adById(id) { return byId[id] || ADULTS_BY_ID[id] || null; }
function adultsAll() { return ADULTS_GROUPS.reduce((n, g) => n + g.ids.length, 0); }
function adultsResetIfNeeded() {
  if (!save.adults || save.adults.d !== todayKey()) save.adults = { d: todayKey(), done: [] };
  if (!Array.isArray(save.adults.done)) save.adults.done = [];
}
function adultsIsDone(id) { adultsResetIfNeeded(); return save.adults.done.indexOf(id) >= 0; }
function adultsToggle(id) {
  adultsResetIfNeeded();
  const i = save.adults.done.indexOf(id);
  if (i >= 0) save.adults.done.splice(i, 1); else save.adults.done.push(id);
  persist();
  try { beep(i >= 0 ? 520 : 760, 0.07, 'sine', 0.05); } catch (e) {}
  renderAdults();
  return adultsIsDone(id);
}
function adultsPlay(id) {
  const d = adById(id);
  if (!d) return false;
  if (!d.audio) { toast('التسجيل مش متاح للذكر ده — النص مكتوب فقط', 2400); return false; }
  if (d.audioNote && d.audioNote.indexOf('النص مكتوب فقط') === 0) {
    toast('الذكر ده نصّه مكتوب بس — مفيش تسجيل مطابق', 2400);
    return false;
  }
  try {
    adAudio.pause();
    adAudio.src = d.audio;
    adAudio.play().catch(() => {});
    return true;
  } catch (e) { return false; }
}
function renderAdults() {
  const list = document.getElementById('adList');
  const today = document.getElementById('adToday');
  if (!list) return;
  adultsResetIfNeeded();
  if (today) today.textContent = save.adults.done.length > 0
    ? 'النهاردة: ' + ar(save.adults.done.length) + ' من ' + ar(adultsAll())
    : 'النهاردة: لسه ما بدأتش';
  let html = '';
  ADULTS_GROUPS.forEach((g) => {
    const doneN = g.ids.filter(adultsIsDone).length;
    html += '<div class="adCat" data-cat="' + g.id + '">'
      + '<button class="adCatBtn" data-catbtn="' + g.id + '"><span>' + g.title + '</span>'
      + '<span class="cnt">' + (doneN > 0 ? ar(doneN) + ' من ' + ar(g.ids.length) : 'لسه') + '</span></button><div class="adBody">';
    g.ids.forEach((id) => {
      const d = adById(id);
      if (!d) return;
      const done = adultsIsDone(id);
      html += '<div class="adCard" data-adh="' + id + '">'
        + '<div class="adTitle">' + d.title + '</div>'
        + '<div class="adText">' + (d.text || '') + '</div>'
        + (d.text2 ? '<div class="adText adText2">' + d.text2 + '</div>' : '')
        + '<div class="adSrc">' + srcHtml(d.source) + (d.reciter ? '<span class="adDot">·</span><span class="adSrcP">' + d.reciter + '</span>' : '') + '</div>'
        + '<div class="adBtns">'
        + (d.audio ? '<button data-play="' + id + '">اسمع</button>'
                   : '<span class="adNoAudio">التسجيل مش متاح</span>')
        + '<button class="' + (done ? 'done' : '') + '" data-done="' + id + '">' + (done ? 'خلصت ✓' : 'خلّصته') + '</button>'
        + '</div></div>';
    });
    html += '</div></div>';
  });
  ADULTS_SOON.forEach((s) => {
    html += '<div class="adCat adSoon"><button class="adCatBtn" disabled><span>' + s.title + '</span>'
      + '<span class="cnt">' + s.note + '</span></button></div>';
  });
  list.innerHTML = html;
  list.querySelectorAll('[data-catbtn]').forEach((b) => {
    b.addEventListener('click', () => {
      const c = b.closest('.adCat');
      const wasOpen = c.classList.contains('open');
      list.querySelectorAll('.adCat.open').forEach((x) => x.classList.remove('open'));
      if (!wasOpen) c.classList.add('open');
      try { beep(620, 0.05, 'sine', 0.04); } catch (e) {}
    });
  });
  list.querySelectorAll('[data-done]').forEach((b) => {
    b.addEventListener('click', () => { initAudio(); adultsToggle(b.getAttribute('data-done')); });
  });
  list.querySelectorAll('[data-play]').forEach((b) => {
    b.addEventListener('click', () => { initAudio(); adultsPlay(b.getAttribute('data-play')); });
  });
}
function openAdults() {
  initAudio();
  renderAdults();
  renderAdMissions();
  renderAdProgress();
  setAdultTab('dhikr');
  const s = document.getElementById('adultsScreen');
  if (s) { s.classList.remove('hidden'); s.scrollTop = 0; }
  try { beep(700, 0.08, 'sine', 0.05); } catch (e) {}
}
function closeAdults() {
  const s = document.getElementById('adultsScreen');
  if (s) s.classList.add('hidden');
  try { adAudio.pause(); } catch (e) {}
}
const adultsBtnEl = document.getElementById('adultsBtn');
if (adultsBtnEl) adultsBtnEl.addEventListener('click', openAdults);
const adultsBackEl = document.getElementById('adultsBack');
if (adultsBackEl) adultsBackEl.addEventListener('click', closeAdults);
/* ---------- مهام الكبار + التقدّم ---------- */
function adultsPts() { adultsResetIfNeeded(); return save.adults.pts || 0; }
function adultsMissDone(id) { adultsResetIfNeeded(); return (save.adults.miss || []).indexOf(id) >= 0; }
function adultStreakTick() {
  adultsResetIfNeeded();
  const today = todayKey();
  if (save.adults.last === today) return;
  const y = new Date(Date.now() - 86400000);
  const yk = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  save.adults.streak = (save.adults.last === yk) ? (save.adults.streak || 0) + 1 : 1;
  save.adults.last = today;
}
function renderAdMissions() {
  const box = document.getElementById('adMissions');
  if (!box) return;
  adultsResetIfNeeded();
  const cats = [];
  ADULT_MISSIONS.forEach((m) => { if (cats.indexOf(m.cat) < 0) cats.push(m.cat); });
  let html = '';
  cats.forEach((c) => {
    const list = ADULT_MISSIONS.filter((m) => m.cat === c);
    const doneN = list.filter((m) => adultsMissDone(m.id)).length;
    html += '<div class="adCat open"><button class="adCatBtn" data-mcat="' + c + '"><span>' + c + '</span>'
      + '<span class="cnt">' + (doneN > 0 ? ar(doneN) + ' من ' + ar(list.length) : 'لسه') + '</span></button><div class="adBody">';
    list.forEach((m) => {
      const done = adultsMissDone(m.id);
      html += '<div class="adMission' + (done ? ' done' : '') + '" data-mid="' + m.id + '">'
        + '<div class="mTitle">' + m.title + '</div>'
        + '<div class="mGoal">' + m.goal + '</div>'
        + '<div class="mRow"><span class="mPts"><i class="mpStar">★</i>' + countPhrase(m.pts, P_POINT) + '</span></div>'
        + '<button data-mgo="' + m.id + '">' + (done ? 'خلصتها ✓ — تفتكر تاني' : 'نبدأ') + '</button>'
        + '</div>';
    });
    html += '</div></div>';
  });
  box.innerHTML = html;
  box.querySelectorAll('[data-mgo]').forEach((b) => {
    b.addEventListener('click', () => { initAudio(); openAdMission(b.getAttribute('data-mgo')); });
  });
  box.querySelectorAll('[data-mcat]').forEach((b) => {
    b.addEventListener('click', () => {
      const c = b.closest('.adCat');
      c.classList.toggle('open');
      try { beep(620, 0.05, 'sine', 0.04); } catch (e) {}
    });
  });
}
let adCurMission = null;
function openAdMission(id) {
  const m = ADULT_MISSIONS.find((x) => x.id === id);
  if (!m) return;
  adCurMission = m;
  const set = (elId, txt) => { const e = document.getElementById(elId); if (e) e.textContent = txt; };
  set('adSheetCat', m.cat);
  set('adSheetTitle', m.title);
  set('adSheetGoal', 'الهدف: ' + m.goal);
  set('adSheetQ', m.q);
  const opts = document.getElementById('adSheetOpts');
  const fb = document.getElementById('adSheetFb');
  const doneBtn = document.getElementById('adSheetDone');
  if (fb) { fb.className = 'adSheetFb hidden'; fb.textContent = ''; }
  if (doneBtn) doneBtn.classList.add('hidden');
  if (opts) {
    opts.innerHTML = '';
    m.a.forEach((op, i) => {
      const b = document.createElement('button');
      b.textContent = op.t;
      b.addEventListener('click', () => answerAdMission(i));
      opts.appendChild(b);
    });
  }
  const sheet = document.getElementById('adSheet');
  if (sheet) sheet.classList.remove('hidden');
}
function answerAdMission(idx) {
  const m = adCurMission;
  if (!m) return;
  const op = m.a[idx];
  const fb = document.getElementById('adSheetFb');
  const doneBtn = document.getElementById('adSheetDone');
  const opts = document.getElementById('adSheetOpts');
  if (!op || !fb) return;
  fb.classList.remove('hidden');
  fb.className = 'adSheetFb ' + (op.ok ? 'ok' : 'no');
  fb.textContent = op.fb;
  if (op.ok) {
    opts.querySelectorAll('button').forEach((b, i) => {
      b.disabled = true;
      if (i === idx) b.classList.add('ok');
    });
    const first = !adultsMissDone(m.id);
    adultsResetIfNeeded();
    if (first) {
      if (!Array.isArray(save.adults.miss)) save.adults.miss = [];
      save.adults.miss.push(m.id);
      save.adults.pts = (save.adults.pts || 0) + m.pts;
      adultStreakTick();
      persist();
    }
    if (doneBtn) {
      doneBtn.classList.remove('hidden');
      doneBtn.textContent = first ? 'تمام — خدت ' + countPhrase(m.pts, P_POINT) : 'تمام';
    }
    try { beep(880, 0.08, 'triangle', 0.09); beep(1180, 0.1, 'triangle', 0.07, 0.08); } catch (e) {}
  } else {
    const btn = opts.children[idx];
    if (btn) btn.classList.add('no');
    try { beep(320, 0.09, 'sine', 0.05); } catch (e) {}
  }
}
function closeAdSheet() {
  const sheet = document.getElementById('adSheet');
  if (sheet) sheet.classList.add('hidden');
  adCurMission = null;
  renderAdMissions();
  renderAdProgress();
  renderAdults();
}
function renderAdProgress() {
  const box = document.getElementById('adProgress');
  if (!box) return;
  adultsResetIfNeeded();
  const missN = (save.adults.miss || []).length;
  const dhikrN = (save.adults.done || []).length;
  const pct = Math.round(((missN + dhikrN) / (ADULT_MISSIONS.length + adultsAll())) * 100);
  const pts = adultsPts();
  const zeroWord = 'لسه';
  box.innerHTML = ''
    + '<div class="adStat"><span>نقاط النهاردة</span><b>' + (pts > 0 ? ar(pts) : zeroWord) + '</b></div>'
    + '<div class="adStat"><span>مهام خلّصتها</span><b>' + (missN > 0 ? ar(missN) + ' من ' + ar(ADULT_MISSIONS.length) : zeroWord) + '</b></div>'
    + '<div class="adStat"><span>أذكار خلّصتها</span><b>' + (dhikrN > 0 ? ar(dhikrN) + ' من ' + ar(adultsAll()) : zeroWord) + '</b></div>'
    + '<div class="adStat"><span>أيام متتالية</span><b>' + ((save.adults.streak || 0) > 0 ? ar(save.adults.streak) : zeroWord) + '</b></div>'
    + '<div class="adStat" style="display:block"><div style="margin-bottom:8px">تقدّم النهاردة</div><div class="adBar"><i style="width:' + pct + '%"></i></div></div>';
}
function setAdultTab(name) {
  ['dhikr', 'missions', 'progress'].forEach((t) => {
    const b = document.querySelector('[data-tab="' + t + '"]');
    if (b) b.classList.toggle('on', t === name);
  });
  const map = { dhikr: 'adList', missions: 'adMissions', progress: 'adProgress' };
  Object.keys(map).forEach((k) => {
    const e = document.getElementById(map[k]);
    if (e) e.classList.toggle('hidden', k !== name);
  });
  const head = document.getElementById('adHeadTitle');
  if (head) head.textContent = ({ dhikr: 'أذكاري', missions: 'مهامي', progress: 'تقدّمي' })[name] || 'أذكاري';
  if (name === 'missions') renderAdMissions();
  if (name === 'progress') renderAdProgress();
}
document.querySelectorAll('[data-tab]').forEach((b) => {
  b.addEventListener('click', () => { initAudio(); setAdultTab(b.getAttribute('data-tab')); });
});
const adSheetCloseEl = document.getElementById('adSheetClose');
if (adSheetCloseEl) adSheetCloseEl.addEventListener('click', closeAdSheet);
const adSheetDoneEl = document.getElementById('adSheetDone');
if (adSheetDoneEl) adSheetDoneEl.addEventListener('click', closeAdSheet);

Object.assign(window.__game, {
  openAdults, closeAdults, adultsToggle, adultsPlay, renderAdults,
  setAdultTab, openAdMission, answerAdMission, closeAdSheet, renderAdMissions, renderAdProgress,
  adultsProgress: () => { adultsResetIfNeeded(); return { pts: save.adults.pts || 0, miss: (save.adults.miss || []).length, dhikr: (save.adults.done || []).length, streak: save.adults.streak || 0, total: ADULT_MISSIONS.length }; },
  adultsState: () => { adultsResetIfNeeded(); return { d: save.adults.d, done: [...save.adults.done], all: adultsAll() }; },
  bubbleAt: (dx, dz, t) => {
    const o = { position: new THREE.Vector3(avatar.position.x + dx, 0, avatar.position.z + dz) };
    showBubble(o, t || 'السلام عليكم', 8000);
    return bubbles.length;
  },
  bubbleDbg: () => bubbles.map((b) => {
    const v = b.sp.position.clone().project(cam);
    const r = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    return { wp: [+b.sp.position.x.toFixed(2), +b.sp.position.z.toFixed(2)], op: [+b.obj.position.x.toFixed(2), +b.obj.position.z.toFixed(2)],
      ndc: [+v.x.toFixed(3), +v.z.toFixed(3)], right: [+r.x.toFixed(2), +r.z.toFixed(2)], fov: cam.fov, aspect: +cam.aspect.toFixed(3),
      camPos: [+cam.position.x.toFixed(2), +cam.position.z.toFixed(2)] };
  }),
  bubbleScreens: () => bubbles.map((b) => {
    const v = b.sp.position.clone().project(cam);
    return { ndcX: +v.x.toFixed(3), ndcY: +v.y.toFixed(3), z: +v.z.toFixed(3) };
  }),
});

/* ================================================================== */
/* ---------- v17.6: مبانٍ بتترسم فوراً (بعد دمج المدينة) ---------- */
function meshSink(glow) {
  return { push: (p) => {
    const m = new THREE.Mesh(p.geo, new THREE.MeshStandardMaterial({
      color: p.color, roughness: glow ? 0.35 : 0.9, metalness: 0.02,
      emissive: glow ? p.color : 0x000000, emissiveIntensity: glow ? 0.6 : 0,
    }));
    if (p.matrix) m.applyMatrix4(p.matrix);
    m.castShadow = !glow; m.receiveShadow = true;
    world.add(m);
  } };
}
const zSolid = meshSink(false), zGlow = meshSink(true);

/* v17.6 — محطة القطار ومحافظات مصر                                    */
/* ================================================================== */
let GOVS = null;
let LINES = [];
const GOV_BY_ID = {};
const REGIONS = ['حضرية', 'دلتا', 'ساحلية', 'قناة', 'سيناء', 'صحراوي', 'صعيد'];
const REGION_AR = { 'حضرية': 'القاهرة الكبرى', 'دلتا': 'الدلتا', 'ساحلية': 'الساحل', 'قناة': 'مدن القناة', 'سيناء': 'سيناء', 'صحراوي': 'الواحات والصحرا', 'صعيد': 'الصعيد' };
const RAIL = { x: 0, z: 190, zoneBase: 2000, zones: {}, cur: null, busy: false };

async function loadGovs() {
  if (GOVS) return GOVS;
  try {
    const r = await (await fetchT('governorates.json?v=17.73', { cache: 'no-cache' }, 8000)).json();
    GOVS = (r && r.governorates) || [];
  } catch (e) { GOVS = []; }
  GOVS.forEach((g) => { GOV_BY_ID[g.id] = g; });
  try {
    const rl = await (await fetchT('rail-lines.json?v=17.73', { cache: 'no-cache' }, 8000)).json();
    LINES = (rl && rl.lines) || [];
  } catch (e) { LINES = []; }
  buildRailGraph();
  return GOVS;
}
function railState() {
  if (!save.rail || typeof save.rail !== 'object') save.rail = { visited: [], found: [] };
  if (!Array.isArray(save.rail.visited)) save.rail.visited = [];
  if (!Array.isArray(save.rail.found)) save.rail.found = [];
  return save.rail;
}
const RAIL_ADJ = {};
function buildRailGraph() {
  Object.keys(RAIL_ADJ).forEach((k) => delete RAIL_ADJ[k]);
  LINES.forEach((ln) => {
    for (let i = 0; i < ln.stations.length - 1; i++) {
      const a = ln.stations[i], b = ln.stations[i + 1];
      (RAIL_ADJ[a] = RAIL_ADJ[a] || []).push({ to: b, line: ln.id });
      (RAIL_ADJ[b] = RAIL_ADJ[b] || []).push({ to: a, line: ln.id });
    }
  });
}
function railHome() { const st = railState(); return st.at && GOV_BY_ID[st.at] ? st.at : 'cairo'; }
function routeBetween(a, b) {
  if (!a || !b) return null;
  if (a === b) return [a];
  const prev = {}; const seen = { [a]: 1 }; const q = [a];
  while (q.length) {
    const cur = q.shift();
    if (cur === b) break;
    for (const nb of (RAIL_ADJ[cur] || [])) {
      if (seen[nb.to]) continue;
      seen[nb.to] = 1; prev[nb.to] = cur; q.push(nb.to);
    }
  }
  if (!seen[b]) return null;
  const path = [b]; let c = b;
  while (c !== a) { c = prev[c]; if (!c) return null; path.unshift(c); }
  return path;
}
function railState2() { return railState(); }
function govFoundCount(id) {
  const st = railState();
  return st.found.filter((f) => f.indexOf(id + ':') === 0).length;
}
function govTotalFound() { return railState().found.length; }
function allLandmarks() { return GOVS ? GOVS.reduce((n, g) => n + g.landmarks.length, 0) : 0; }

/* ---------- مبنى المحطة ---------- */
const TRAIN_SERVICE = { id: 'train', name: 'محطة القطار', x: RAIL.x, z: RAIL.z, wall: 0xe9e1cd, roof: 0x3f5f8f, sign: 0x7fb0e0, items: [] };
(function buildRailStation() {
  SERVICES.push(TRAIN_SERVICE);
  buildService(TRAIN_SERVICE);
  TRAIN_SERVICE.act = () => openRail();
  /* ساعة المحطة فوق الباب */
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), mat(0xf7f2e0, { emissive: 0x3a3520, emissiveIntensity: 0.25 }));
  face.position.set(RAIL.x, 7.6, RAIL.z + 6.15);
  world.add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.09, 8, 26), mat(0x2b3a4a));
  rim.position.set(RAIL.x, 7.6, RAIL.z + 6.2);
  world.add(rim);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.03), mat(0x2b3a4a));
    tick.position.set(RAIL.x + Math.sin(a) * 0.85, 7.6 + Math.cos(a) * 0.85, RAIL.z + 6.22);
    tick.rotation.z = -a;
    world.add(tick);
  }
  const handH = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.03), mat(0x1f2a36));
  handH.position.set(RAIL.x + 0.26, 7.6 + 0.22, RAIL.z + 6.24);
  handH.rotation.z = -0.9;
  world.add(handH);
  /* رصيف ورا المبنى + سكة */
  box(zSolid, 0xb9b2a2, RAIL.x, 0.22, RAIL.z - 11, 30, 0.44, 7);
  box(zSolid, 0x8a8577, RAIL.x, 0.55, RAIL.z - 14.2, 30, 0.9, 0.5);
  box(zSolid, 0x6f6a5e, RAIL.x, 0.08, RAIL.z - 17.5, 34, 0.16, 0.35);
  box(zSolid, 0x6f6a5e, RAIL.x, 0.08, RAIL.z - 19.6, 34, 0.16, 0.35);
  for (let k = -15; k <= 15; k += 1.6) {
    box(zSolid, 0x5a4632, RAIL.x + k, 0.12, RAIL.z - 18.55, 0.5, 0.12, 3.1);
  }
  /* مظلة الرصيف */
  box(zSolid, 0x9aa4ae, RAIL.x, 4.4, RAIL.z - 11, 26, 0.25, 5.5);
  for (let k = -11; k <= 11; k += 5.5) {
    cyl(zSolid, 0x7d8891, RAIL.x + k, 2.3, RAIL.z - 8.6, 0.16, 4.2);
  }
  addCollider(RAIL.x, RAIL.z - 14.2, 30, 1.2);
})();

/* ---------- واجهة المحطة ---------- */
function railEl() { return document.getElementById('railBox'); }
function railOpen(html) {
  const box = document.getElementById('rail');
  const b = railEl();
  if (!box || !b) return;
  b.innerHTML = html;
  box.classList.remove('hidden');
  box.scrollTop = 0;
}
function railClose() {
  if (typeof takbirStop === 'function') takbirStop();
  const box = document.getElementById('rail');
  if (box) box.classList.add('hidden');
  RAIL.busy = false;
}
/* ===== v17.14 — تكبيرات العيد (بلوك معزول: عشان تشيله امسح البلوك ده + سطر الزرار في openRail + ملف takbir-eid.ogg) =====
   المصدر: https://freesound.org/people/sounds_from_palestine/sounds/811867/
   الرخصة: CC0 1.0 — استخدام تجاري بدون إسناد.
   الملف: تسجيل ميداني لتكبيرات العيد (طولكرم، فلسطين) معالج لمونو OGG ≈ −16 LUFS من نسخة الـHQ preview (mp3) بتاعة فري ساوند، مش من الـWAV الأصلي.
   مش بيشتغل لوحده: بيتحمّل ويتشغّل بس لما اللاعب يدوس، ويقف لما يقفل المحطة. */
let takbirAudio = null;
function takbirToggle() {
  const b = document.getElementById('takbirBtn');
  if (takbirAudio && !takbirAudio.paused) {
    takbirAudio.pause();
    if (b) b.textContent = 'تكبيرات العيد — تشغيل';
    return 'stopped';
  }
  if (!takbirAudio) {
    takbirAudio = new Audio('takbir-eid.ogg?v=17.73');
    takbirAudio.preload = 'none';
    takbirAudio.loop = true;
  }
  takbirAudio.play().then(() => { if (b) b.textContent = 'تكبيرات العيد — إيقاف'; }).catch(() => toast('مش قادر أشغّل الصوت', 2500));
  return 'playing';
}
function takbirStop() {
  if (takbirAudio && !takbirAudio.paused) takbirAudio.pause();
  const b = document.getElementById('takbirBtn');
  if (b) b.textContent = 'تكبيرات العيد — تشغيل';
}
/* ===== نهاية بلوك التكبيرات ===== */
function openRail() {
  initAudio();
  loadGovs().then(() => {
    const st = railState();
    const total = allLandmarks();
    railOpen(`
      <div class="rHead"><button class="rBack" onclick="__game.railClose()">رجوع</button><h2>محطة القطار</h2></div>
      <div class="rCard">
        <div class="rLine">من هنا تسافر محافظات مصر وتتفرج على معالمها.</div>
        <div class="rStats"><span>محافظات زرتها: <b>${st.visited.length ? ar(st.visited.length) + ' من ' + ar(GOVS.length) : 'ولا محافظة'}</b></span>
        <span>معالم اكتشفتها: <b>${govTotalFound() ? ar(govTotalFound()) + ' من ' + ar(total) : 'ولا معلم'}</b></span></div>
      </div>
      <button class="rBtn gold" onclick="__game.railGovList()">شباك التذاكر — احجز تذكرة</button>
      <button class="rBtn" onclick="__game.airPick('plane')">✈️ سافر بالطيارة (مطار → مطار)</button>
      <button class="rBtn" onclick="__game.airPick('heli')">سافر بالهليكوبتر (تنزل في أي مكان)</button>
      <button class="rBtn" onclick="__game.railCabPick()">وضع سواقة القطر</button>
      <button class="rBtn" onclick="__game.openEgypt()">معالم مصر</button>
      <button class="rBtn" onclick="__game.eidMelody()">لحن العيد</button>
      ${ramadan ? '<button class="rBtn" onclick="__game.openCustoms()">عادات رمضان في مصر</button>' : ''}
      ${(eidDay && !ramadan) ? '<button class="rBtn" onclick="__game.openCustoms()">عادات العيد في مصر</button>' : ''}
      ${(eidDay && !ramadan) ? `<button class="rBtn" id="takbirBtn" onclick="__game.takbirToggle()">تكبيرات العيد — تشغيل</button><div style="text-align:center;color:#9fb0c8;font-size:15px;margin:-2px 0 12px">تسجيل تكبيرات العيد</div>` : ''}
      ${eidDay ? `<button class="rBtn gold" onclick="__game.eidPrayer()">صلاة العيد في الساحة</button>` : ''}
    `);
  });
}
function railGovList() {
  if (!GOVS) { loadGovs().then(() => railGovList()); return; }
  const byReg = {};
  GOVS.forEach((g) => { (byReg[g.region] = byReg[g.region] || []).push(g); });
  let html = `<div class="rHead"><button class="rBack" onclick="__game.openRail()">رجوع</button><h2>تذاكر — رايح فين؟</h2></div>`;
  REGIONS.forEach((rg) => {
    if (!byReg[rg]) return;
    html += `<div class="rReg">${REGION_AR[rg] || rg}</div>`;
    const hereNow = railHome();
    byReg[rg].forEach((g) => {
      if (g.id === hereNow) return;      /* v17.9: مفيش تذكرة قطر للمحافظة اللي هو فيها */
      const seen = railState().visited.indexOf(g.id) >= 0;
      html += `<button class="rRow" onclick="__game.railTicket('${g.id}')">
        <span class="rRowN">${g.name}</span>
        <span class="rRowC">${g.capital}${seen ? ' · زورتها' : ''}</span></button>`;
    });
  });
  railOpen(html);
}
function railTicket(id) {
  if (!GOVS) { loadGovs().then(() => railTicket('' + id + '')); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const from = railHome();
  const path = routeBetween(from, id);
  if (!path) { toast('مفيش خط سكة يوصل للمحافظة دي', 2400); return; }
  const fromG = GOV_BY_ID[from];
  const hops = path.length - 1;
  const mins = 25 + hops * 38;
  const stops = path.slice(1, -1);
  railOpen(`
    <div class="rHead"><button class="rBack" onclick="__game.railGovList()">رجوع</button><h2>تذكرتك</h2></div>
    <div class="ticket">
      <div class="tkTop"><span>تذكرة قطار</span><b>قطر ${ar((hops % 7) + 1)}</b></div>
      <div class="tkFrom">من: <b>${fromG ? fromG.name : 'سلام سيتي'}</b></div>
      <div class="tkTo">إلى: <b>${g.name}</b></div>
      <div class="tkRow"><span>محطات: <b>${ar(hops)}</b></span><span>المدة: <b>${ar(Math.floor(mins / 60))} س ${ar(mins % 60)} د</b></span></div>
      ${stops.length ? '<div class="tkStops">محطات في النص: ' + stops.map((x) => GOV_BY_ID[x] ? GOV_BY_ID[x].name : x).join(' · ') + '</div>' : ''}
      <div class="tkNote">${g.line}</div>
    </div>
    <button class="rBtn gold" onclick="__game.railBuy('${g.id}')">اشتري التذكرة — ${ar(ticketPrice(hops))} جنيه</button>
    <button class="rBtn" onclick="__game.roadPick('${g.id}')">أو سافر بالعربية</button>
  `);
}
function ticketPrice(hops) { return 8 + hops * 6; }
function railBuy(id) {
  const g = GOV_BY_ID[id];
  if (!g) return;
  const path = routeBetween(railHome(), id) || [];
  const hops = Math.max(1, path.length - 1);
  const price = ticketPrice(hops);
  if (wallet < price) { toast('التذكرة بـ ' + ar(price) + ' جنيه — فلوسك مش كفاية', 2600); return; }
  wallet -= price; try { saveMoney(); } catch (e) {} updateMoneyHud();
  toast('اشتريت تذكرة — ' + ar(price) + ' جنيه', 1800);
  railPlatform(id);
}
function railPlatform(id) {
  if (!GOVS) { loadGovs().then(() => railPlatform('' + id + '')); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const path = routeBetween(railHome(), id) || [railHome(), id];
  const nextG = GOV_BY_ID[path[1]] || g;
  railOpen(`
    <div class="rHead"><button class="rBack" onclick="__game.railTicket('${id}')">رجوع</button><h2>الرصيف</h2></div>
    <div class="rCard"><div class="rLine">القطر داخل المحطة… استنى شوية.</div>
      <div class="rStats"><span>المحطة الجاية: <b>${nextG.name}</b></span></div></div>
    <div class="rTrack"><i class="rTrainIcon">🚆</i></div>
    <div id="railBoard" class="rBtn gold off">القطر لسه ما وصلش</div>
  `);
  let t = 0;
  const iv = setInterval(() => {
    t += 1;
    const board = document.getElementById('railBoard');
    if (!board) { clearInterval(iv); return; }
    if (t >= 3) {
      clearInterval(iv);
      board.classList.remove('off');
      board.textContent = 'القطر وصل — اركب';
      board.setAttribute('onclick', `__game.railTravel('${id}')`);
      try { beep(620, 0.14, 'sine', 0.06); } catch (e) {}
    }
  }, 900);
}
let JOURNEY = null;
function railTravel(id) {
  if (!GOVS) { loadGovs().then(() => railTravel('' + id + '')); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const path = routeBetween(railHome(), id);
  if (!path) { toast('مفيش خط سكة يوصل للمحافظة دي', 2400); return; }
  JOURNEY = { path, i: 0, dest: id, timer: null };
  journeyLeg();
}
function journeyLeg() {
  const J = JOURNEY;
  if (!J) return;
  if (J.i >= J.path.length - 1) { const d = J.dest; JOURNEY = null; arriveGov(d); return; }
  const nextId = J.path[J.i + 1];
  const nextG = GOV_BY_ID[nextId];
  const isLast = J.i + 1 === J.path.length - 1;
  railOpen(`
    <div class="rHead"><h2>في السكة</h2></div>
    <div class="rTravel"><div class="rScenery"><div class="rSky"></div><div class="rHills"></div><div class="rTrack"></div><div class="rTrain"></div><div class="rRoad"></div><div class="rCar"></div></div></div>
    <div class="rCard">
      <div class="rLine">المحطة الجاية: <b>${nextG.name}</b></div>
      <div class="rStats"><span>محطة ${ar(J.i + 2)} من ${ar(J.path.length)}</span>
        <span>${isLast ? 'آخر محطة' : 'محطات في النص: ' + ar(J.path.length - 2)}</span></div>
    </div>
  `);
  clearTimeout(J.timer);
  J.timer = setTimeout(() => journeyStop(nextId), 1700);
}
function journeyStop(stationId) {
  const J = JOURNEY;
  if (!J) return;
  const st = GOV_BY_ID[stationId];
  const isLast = stationId === J.dest;
  railOpen(`
    <div class="rHead"><h2>محطة ${st.name}</h2></div>
    <div class="rCard"><div class="rLine">القطر واقف في محطة <b>${st.name}</b>.</div>
      <div class="rStats"><span>المحطة ${ar(J.i + 2)} من ${ar(J.path.length)}</span>
      <span>${isLast ? 'آخر محطة' : 'تقدر تنزل هنا أو تكمّل'}</span></div></div>
    ${isLast
      ? '<button class="rBtn gold" onclick="__game.railGetOff()">انزل — وصلنا ' + st.name + '</button>'
      : '<button class="rBtn gold" onclick="__game.railGetOff()">انزل في ' + st.name + '</button><button class="rBtn" onclick="__game.railNext()">كمّل السكة</button>'}
  `);
  clearTimeout(J.timer);
  J.timer = setTimeout(() => { if (JOURNEY) { JOURNEY.i += 1; journeyLeg(); } }, isLast ? 3000 : 2400);
}
function railGetOff() {
  const J = JOURNEY;
  if (!J) return;
  const stationId = J.path[J.i + 1];
  clearTimeout(J.timer);
  JOURNEY = null;
  arriveGov(stationId);
}
function railNext() {
  const J = JOURNEY;
  if (!J) return;
  clearTimeout(J.timer);
  J.i += 1;
  journeyLeg();
}
/* v17.72: أي سفر لازم يخرّج اللاعب من البيت الأول.
   السفر من السطح أو من الأوضة كان بيخصم الفلوس ويغيّر اسم المحافظة،
   واللاعب لسه في mode='room' — فالشاشة ما بتتغيّرش وأزرار البيت بتفضل
   ظاهرة فوق المدينة الجديدة. */
function exitRoomForTravel() {
  if (mode !== 'room' && mode !== 'prayer') return false;
  mode = 'walk';
  document.body.classList.remove('roomOn', 'prayerOn');
  try { roomAvatar.visible = false; } catch (e) {}
  try { avatar.visible = true; } catch (e) {}
  try { placeAvatar(); } catch (e) {}
  try { if (el.homeActs) el.homeActs.classList.add('hidden'); } catch (e) {}
  try { if (el.roomNav) el.roomNav.classList.add('hidden'); } catch (e) {}
  try { if (el.card && !el.card.classList.contains('hidden')) closeCard(true); } catch (e) {}
  try { syncControls(); } catch (e) {}
  return true;
}
function arriveGov(id) {
  const g = GOV_BY_ID[id];
  if (!g) return;
  try { exitRoomForTravel(); } catch (e) {}
  const st = railState();
  st.at = id;
  persist();
  const first = st.visited.indexOf(id) < 0;
  if (first) { st.visited.push(id); points += 5; persist(); updateHud(); }
  buildZone(g);
  railClose();
  teleportToZone(g);
  toast(first ? 'وصلت ' + g.name + ' — خدت ٥ نقاط' : 'رجعت ' + g.name, 2400);
}

/* ---------- مبانٍ ومعالم low-poly ---------- */
function lmPyramid(x, z, s) {
  const c = new THREE.Mesh(new THREE.ConeGeometry(6.2 * s, 7.5 * s, 4), mat(0xd9c08a));
  c.position.set(x, 3.75 * s, z); c.rotation.y = Math.PI / 4; world.add(c);
  addCollider(x, z, 9 * s, 9 * s);
}
function lmTower(x, z, s) {
  cyl(zSolid, 0xe8e2d2, x, 9 * s, z, 1.9 * s, 18 * s);
  cyl(zSolid, 0xd9c07a, x, 19 * s, z, 1.2 * s, 3 * s);
  addCollider(x, z, 4 * s, 4 * s);
}
function lmMosque(x, z, s) {
  box(zSolid, 0xf0e8d6, x, 3 * s, z, 9 * s, 6 * s, 9 * s);
  const d = new THREE.Mesh(new THREE.SphereGeometry(3.4 * s, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat(0x3f8f6f));
  d.position.set(x, 6 * s, z); world.add(d);
  cyl(zSolid, 0xf0e8d6, x + 5.6 * s, 8 * s, z - 3 * s, 0.8 * s, 16 * s);
  const top = new THREE.Mesh(new THREE.ConeGeometry(0.9 * s, 2 * s, 8), mat(0x3f8f6f));
  top.position.set(x + 5.6 * s, 17 * s, z - 3 * s); world.add(top);
  addCollider(x, z, 10 * s, 10 * s);
}
function lmChurch(x, z, s) {
  box(zSolid, 0xefe6d8, x, 3 * s, z, 8 * s, 6 * s, 8 * s);
  cyl(zSolid, 0xefe6d8, x - 4 * s, 8 * s, z, 1.5 * s, 10 * s);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(1.7 * s, 2.4 * s, 8), mat(0x8a6a3b));
  cap.position.set(x - 4 * s, 14 * s, z); world.add(cap);
  addCollider(x, z, 9 * s, 9 * s);
}
function lmMuseum(x, z, s) {
  box(zSolid, 0xf2ece0, x, 4 * s, z, 14 * s, 8 * s, 10 * s);
  for (let i = -2; i <= 2; i++) cyl(zSolid, 0xe0d6c2, x + i * 2.6 * s, 3 * s, z + 5.2 * s, 0.5 * s, 6 * s);
  box(zSolid, 0xd9c9a8, x, 8.4 * s, z, 15 * s, 0.8 * s, 11 * s);
  addCollider(x, z, 14 * s, 10 * s);
}
function lmFort(x, z, s) {
  box(zSolid, 0xcbb897, x, 3 * s, z, 14 * s, 6 * s, 14 * s);
  for (let i = -3; i <= 3; i++) {
    box(zSolid, 0xb9a684, x + i * 2 * s, 6.6 * s, z + 6.9 * s, 1.1 * s, 1.2 * s, 0.6 * s);
    box(zSolid, 0xb9a684, x + i * 2 * s, 6.6 * s, z - 6.9 * s, 1.1 * s, 1.2 * s, 0.6 * s);
  }
  for (let i = -1; i <= 1; i++) cyl(zSolid, 0xcbb897, x + i * 6.6 * s, 4.5 * s, z, 2 * s, 9 * s);
  addCollider(x, z, 15 * s, 15 * s);
}
function lmTemple(x, z, s) {
  box(zSolid, 0xd9c8a2, x, 0.6 * s, z, 13 * s, 1.2 * s, 9 * s);
  for (let i = -2; i <= 2; i++) {
    cyl(zSolid, 0xe4d6b4, x + i * 2.4 * s, 3.2 * s, z + 3.6 * s, 0.55 * s, 6 * s);
    cyl(zSolid, 0xe4d6b4, x + i * 2.4 * s, 3.2 * s, z - 3.6 * s, 0.55 * s, 6 * s);
  }
  box(zSolid, 0xd0bd93, x, 6.6 * s, z, 13 * s, 1.1 * s, 9 * s);
  addCollider(x, z, 13 * s, 9 * s);
}
function lmObelisk(x, z, s) {
  box(zSolid, 0xd7c7a4, x, 5 * s, z, 1.2 * s, 10 * s, 1.2 * s);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.85 * s, 1.6 * s, 4), mat(0xe8d9b4));
  tip.position.set(x, 10.8 * s, z); world.add(tip);
  addCollider(x, z, 2 * s, 2 * s);
}
function lmDam(x, z, s) {
  box(zSolid, 0xb9b2a2, x, 2.4 * s, z, 20 * s, 4.8 * s, 3.2 * s);
  box(zGlow, 0x4f9ed9, x, 3.2 * s, z + 2 * s, 19 * s, 1.6 * s, 1.2 * s);
  addCollider(x, z, 20 * s, 4 * s);
}
function lmPort(x, z, s) {
  box(zSolid, 0xa89678, x, 0.5 * s, z, 22 * s, 1 * s, 10 * s);
  for (let i = -2; i <= 2; i++) {
    const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4 * s, 1.2 * s, 1.5 * s), mat(0xf2f2f2));
    hull.position.set(x + i * 4 * s, 0.9 * s, z - 5 * s); world.add(hull);
    box(zSolid, 0xe0e0e0, x + i * 4 * s, 2.2 * s, z - 5 * s, 0.18 * s, 3 * s, 0.18 * s);
  }
  addCollider(x, z, 22 * s, 10 * s);
}
function lmMountain(x, z, s) {
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.ConeGeometry((4 - i * 0.6) * s, (9 - i) * s, 6), mat(0xb59a72));
    m.position.set(x + (i - 1) * 5 * s, (9 - i) * s / 2, z + (i % 2) * 3 * s);
    world.add(m);
  }
  addCollider(x, z, 12 * s, 8 * s);
}
function lmOasis(x, z, s) {
  const pool = new THREE.Mesh(new THREE.CircleGeometry(4 * s, 20), mat(0x4f9ed9));
  pool.rotation.x = -Math.PI / 2; pool.position.set(x, 0.12, z); world.add(pool);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const px = x + Math.cos(a) * 5.4 * s, pz = z + Math.sin(a) * 5.4 * s;
    cyl(zSolid, 0x8a6a44, px, 3 * s, pz, 0.3 * s, 6 * s);
    for (let k = 0; k < 4; k++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.4 * s, 2.6 * s, 4), mat(0x3f8f4f));
      leaf.position.set(px + Math.cos(k * 1.6) * 0.9 * s, 6.4 * s, pz + Math.sin(k * 1.6) * 0.9 * s);
      leaf.rotation.z = Math.cos(k * 1.6) * 0.9; leaf.rotation.x = Math.sin(k * 1.6) * 0.9;
      world.add(leaf);
    }
  }
  addCollider(x, z, 4 * s, 4 * s);
}
function lmBridge(x, z, s) {
  box(zSolid, 0xb0a894, x, 3.4 * s, z, 24 * s, 1 * s, 6 * s);
  for (let i = -2; i <= 2; i++) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.4 * s, 0.35 * s, 6, 12, Math.PI), mat(0x9a927e));
    arch.position.set(x + i * 4.6 * s, 3 * s, z); arch.rotation.y = Math.PI / 2; world.add(arch);
  }
  addCollider(x, z, 24 * s, 6 * s);
}
function lmStadium(x, z, s) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(8 * s, 1.6 * s, 8, 24), mat(0xd9d2c2));
  ring.rotation.x = Math.PI / 2; ring.position.set(x, 1.6 * s, z); world.add(ring);
  const field = new THREE.Mesh(new THREE.CircleGeometry(6.6 * s, 20), mat(0x4f9d4a));
  field.rotation.x = -Math.PI / 2; field.position.set(x, 0.14, z); world.add(field);
  addCollider(x, z, 18 * s, 18 * s);
}
function lmSilo(x, z, s) {
  for (let i = -1; i <= 1; i++) {
    cyl(zSolid, 0xd9d2c2, x + i * 3.4 * s, 6 * s, z, 2.2 * s, 12 * s);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(2.2 * s, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xb9b2a2));
    cap.position.set(x + i * 3.4 * s, 12 * s, z); world.add(cap);
  }
  addCollider(x, z, 11 * s, 6 * s);
}
function lmLighthouse(x, z, s) {
  cyl(zSolid, 0xf2f2f2, x, 8 * s, z, 2.4 * s, 16 * s);
  cyl(zSolid, 0xd94f4f, x, 6 * s, z, 2.5 * s, 1.6 * s);
  cyl(zSolid, 0xd94f4f, x, 12 * s, z, 2.1 * s, 1.6 * s);
  box(zGlow, 0xffe9a8, x, 16.6 * s, z, 2.6 * s, 1.6 * s, 2.6 * s);
  addCollider(x, z, 5 * s, 5 * s);
}
function lmBazaar(x, z, s) {
  for (let i = -2; i <= 2; i++) {
    box(zSolid, 0xe0cfa8, x + i * 3.4 * s, 2.4 * s, z, 0.5 * s, 4.8 * s, 0.5 * s);
    box(zGlow, 0xd94f4f, x + i * 3.4 * s, 4.2 * s, z + 1.6 * s, 3 * s, 0.5 * s, 1.6 * s);
  }
  box(zSolid, 0xc9a26a, x, 5.2 * s, z, 18 * s, 0.5 * s, 6 * s);
  addCollider(x, z, 18 * s, 6 * s);
}
function lmSphinx(x, z, s) {
  /* v17.52: جسم أسد + صدر + كفوف + راس بغطا الراس */
  box(zSolid, 0xd9c08a, x - 0.8 * s, 1.7 * s, z, 6.4 * s, 3.0 * s, 3.4 * s);
  box(zSolid, 0xd2b884, x + 2.6 * s, 1.9 * s, z, 2.6 * s, 3.4 * s, 3.0 * s);
  box(zSolid, 0xcdb27c, x + 3.8 * s, 0.45 * s, z - 1.0 * s, 3.0 * s, 0.9 * s, 1.1 * s);
  box(zSolid, 0xcdb27c, x + 3.8 * s, 0.45 * s, z + 1.0 * s, 3.0 * s, 0.9 * s, 1.1 * s);
  box(zSolid, 0xd9c08a, x + 3.6 * s, 4.1 * s, z, 2.2 * s, 2.2 * s, 2.2 * s);
  box(zSolid, 0xb9a06f, x + 3.1 * s, 4.3 * s, z, 2.6 * s, 2.6 * s, 2.8 * s);
  box(zSolid, 0xd9c08a, x + 4.5 * s, 3.9 * s, z, 1.2 * s, 1.3 * s, 1.8 * s);
  box(zSolid, 0xd2b884, x - 4.1 * s, 2.6 * s, z, 1.0 * s, 1.6 * s, 0.8 * s);
  addCollider(x, z, 10 * s, 4 * s);
}
/* v17.52: السد العالي — جسم خرساني منحني عريض، طريق فوقه، وبحيرة قدامه */
function lmHighDam(x, z, s) {
  const R = 80 * s, span = 0.35, N = 9;
  const cz = z - R;
  for (let i = 0; i < N; i++) {
    const t = -span + (i / (N - 1)) * span * 2;
    const px = x + Math.sin(t) * R, pz = cz + Math.cos(t) * R;
    box(zSolid, 0xc9c3b4, px, 4.6 * s, pz, 7.2 * s, 9.2 * s, 8 * s, -t);
    box(zSolid, 0xa8a294, px, 0.7 * s, pz, 7.4 * s, 1.4 * s, 8.4 * s, -t);
    box(zSolid, 0x6f6a5e, px, 9.5 * s, pz, 7.3 * s, 0.5 * s, 5.2 * s, -t);
    box(zSolid, 0xe8e2d2, px, 10.0 * s, pz - 2.4 * s, 7.3 * s, 0.5 * s, 0.3 * s, -t);
    box(zSolid, 0xe8e2d2, px, 10.0 * s, pz + 2.4 * s, 7.3 * s, 0.5 * s, 0.3 * s, -t);
    addCollider(px, pz, 7.4 * s, 8.2 * s);
  }
  /* البحيرة قدام السد */
  cyl(zSolid, 0x2f7fb8, x, 0.28, z + 34 * s, 46 * s, 0.12);
  cyl(zSolid, 0x7fc0d9, x, 0.34, z + 30 * s, 40 * s, 0.1);
  /* أبراج الضغط */
  [[-26, 6], [26, 6], [-13, -7], [13, -7]].forEach(([dx, dz]) => {
    box(zSolid, 0xdad4c4, x + dx * s, 11 * s, z + dz * s, 2.2 * s, 22 * s, 2.2 * s);
    box(zSolid, 0xb9b2a2, x + dx * s, 22.5 * s, z + dz * s, 3.4 * s, 1.2 * s, 3.4 * s);
  });
  addCollider(x, z, 60 * s, 12 * s);
}

const LM_BUILD = {
  pyramid: lmPyramid, tower: lmTower, mosque: lmMosque, church: lmChurch, museum: lmMuseum,
  fort: lmFort, temple: lmTemple, obelisk: lmObelisk, dam: lmDam, port: lmPort,
  mountain: lmMountain, oasis: lmOasis, bridge: lmBridge, stadium: lmStadium,
  silo: lmSilo, lighthouse: lmLighthouse, bazaar: lmBazaar, sphinx: lmSphinx, highdam: lmHighDam,
};

/* ---------- لبس حسب البيئة (نسخة أولى — بتتوسّع) ---------- */
const CLOTHES = {
  /* v17.50: legs لكل پاليت + ستات الصعيد بجلابية فاتحة وطرحة سودة (كانت أسود على أسود) */
  _default: { galabiya: 0x3f5f8f, head: 0x2a2118, scarf: 0x8a3f4f, dress: 0x5a6f8f, skin: 0xe8bd93, legs: 0x8e8e9a },
  nubian:   { galabiya: 0xf7f7f2, head: 0xf7f7f2, scarf: 0xd94f8a, dress: 0x2f6fa8, skin: 0x8a5a3a, legs: 0xa8886a },
  saidi:    { galabiya: 0xf7f7f2, head: 0xf7f7f2, scarf: 0x24242c, dress: 0xeae4d6, skin: 0xd8a878, legs: 0xbdb7a6 },
  fallah:   { galabiya: 0xdfe8f0, head: 0xf7f7f2, scarf: 0x8a3f4f, dress: 0x7a3f5a, skin: 0xd8a878, legs: 0x9e9eaa },
  bedouin:  { galabiya: 0xd9cbb0, head: 0xf7f7f2, scarf: 0x6a3f2a, dress: 0x8a3f2a, skin: 0xc9996f, legs: 0xa89a80 },
  bahari:   { galabiya: 0xe8eef5, head: 0x2a2118, scarf: 0x3f8fa8, dress: 0x3f7f9a, skin: 0xe8bd93, legs: 0x8e9eac },
};
const CLOTHES_BY_GOV = {
  aswan: 'nubian', luxor: 'saidi', qena: 'saidi', sohag: 'saidi', asyut: 'saidi', minya: 'saidi',
  benisuef: 'saidi', fayoum: 'fallah', cairo: 'bahari', giza: 'fallah', alex: 'bahari', damietta: 'bahari',
  portsaid: 'bahari', ismailia: 'bahari', suez: 'bahari', daqahliya: 'fallah', sharqia: 'fallah',
  qalyubia: 'fallah', kafrelsheikh: 'fallah', gharbia: 'fallah', monufia: 'fallah', beheira: 'fallah',
  northsinai: 'bedouin', southsinai: 'bedouin', matrouh: 'bedouin', redsea: 'bedouin', newvalley: 'bedouin',
};
const pedGeoCache = {};
function pedZoneGeo(kind, cloth) {
  const key = kind + ':' + cloth.galabiya + ':' + cloth.head + ':' + (cloth.scarf || 0) + ':' + cloth.skin;
  if (pedGeoCache[key]) return pedGeoCache[key];
  const parts = [];
  const isW = kind === 'woman', isC = kind === 'child';
  const h = isC ? 0.72 : 1;
  const body = isC ? (isW ? (cloth.dress || cloth.galabiya) : 0xf2c04c) : (isW ? (cloth.dress || cloth.galabiya) : cloth.galabiya);
  parts.push({ geo: new THREE.BoxGeometry(0.34 * h, 0.62 * h, 0.24 * h), color: cloth.legs || 0x3a3a44, matrix: new THREE.Matrix4().setPosition(0, 0.33 * h, 0) });
  parts.push({ geo: new THREE.BoxGeometry(0.5 * h, 0.78 * h, 0.3 * h), color: body, matrix: new THREE.Matrix4().setPosition(0, 1.02 * h, 0) });
  parts.push({ geo: new THREE.SphereGeometry(0.17 * h, 12, 10), color: cloth.skin, matrix: new THREE.Matrix4().setPosition(0, 1.58 * h, 0) });
  if (isW) {
    /* v17.50: الطرحة كانت بتلف الوش بالكامل — بقت لورا والوش باين قدامها */
    parts.push({ geo: new THREE.SphereGeometry(0.215 * h, 12, 10), color: cloth.scarf || 0x8a3f4f, matrix: new THREE.Matrix4().setPosition(0, 1.62 * h, -0.07) });
    parts.push({ geo: new THREE.SphereGeometry(0.155 * h, 12, 10), color: cloth.skin, matrix: new THREE.Matrix4().setPosition(0, 1.57 * h, 0.08) });
    parts.push({ geo: new THREE.BoxGeometry(0.42 * h, 0.5 * h, 0.16 * h), color: cloth.scarf || 0x8a3f4f, matrix: new THREE.Matrix4().setPosition(0, 1.42 * h, -0.1) });
    /* شريط تطريز على الفستان */
    parts.push({ geo: new THREE.BoxGeometry(0.52 * h, 0.07 * h, 0.32 * h), color: cloth.scarf || 0x8a3f4f, matrix: new THREE.Matrix4().setPosition(0, 1.3 * h, 0) });
    parts.push({ geo: new THREE.BoxGeometry(0.52 * h, 0.06 * h, 0.32 * h), color: 0xd9c07a, matrix: new THREE.Matrix4().setPosition(0, 0.78 * h, 0) });
  } else {
    parts.push({ geo: new THREE.SphereGeometry(0.18 * h, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), color: cloth.head, matrix: new THREE.Matrix4().setPosition(0, 1.6 * h, 0) });
    parts.push({ geo: new THREE.BoxGeometry(0.2 * h, 0.08 * h, 0.2 * h), color: cloth.head, matrix: new THREE.Matrix4().setPosition(0, 1.74 * h, 0) });
  }
  const g = mergeParts(parts);
  pedGeoCache[key] = g;
  return g;
}

/* ================================================================== */
/* v17.50 — سوق وزحمة + مباني خدمية بلافتاتها + عربيات أجرة           */
/* ================================================================== */
const ZONE_SPOTS = {};
const ZONE_LADDERS = [];
const ZTRAFFIC = [];
const HOSP_GREET = {};

/* دكتور/تمريض: جسم أعرض، كتفين، راس واضحة، وبالطو/لبس ملوّن + كاب أبيض */
function staffFigure(x, z, kind, coatCol, skin, ry) {
  const isN = kind === 'nurse';
  cyl(zSolid, isN ? 0xf2f4f8 : 0x5a6070, x, 0.34, z, 0.22, 0.66);
  box(zSolid, coatCol, x, 1.06, z, 0.64, 0.86, 0.4, ry);
  box(zSolid, coatCol, x, 1.44, z, 0.78, 0.16, 0.44, ry);
  cyl(zSolid, skin, x, 1.58, z, 0.1, 0.12);
  sph(zSolid, skin, x, 1.72, z, 0.18);
  /* كاب/طرحة بيضا */
  sph(zSolid, 0xf7f9fb, x, 1.78, z, 0.2, 0.16);
  box(zSolid, 0xf7f9fb, x, 1.6, z - 0.02, 0.4, 0.1, 0.34, ry);
  /* تفريق اللون: الدكتور بالطو أبيض سادة، التمريض شريط ملوّن على الصدر */
  if (isN) box(zSolid, 0xffffff, x, 1.2, z, 0.66, 0.1, 0.42, ry);
  else box(zSolid, 0xdce6ee, x, 1.02, z, 0.2, 0.8, 0.42, ry);
}

/* شخص واقف مبني من نفس پاليت المحافظة (مجسّم ثابت، رخيص) */
function zoneFigure(x, z, kind, cloth, ry) {
  const h = kind === 'child' ? 0.72 : 1, isW = kind === 'woman';
  const body = isW ? (cloth.dress || cloth.galabiya) : (kind === 'child' ? 0xf2c04c : cloth.galabiya);
  cyl(zSolid, cloth.legs || 0x8e8e9a, x, 0.33 * h, z, 0.2 * h, 0.62 * h);
  box(zSolid, body, x, 1.02 * h, z, 0.5 * h, 0.78 * h, 0.3 * h, ry);
  const fx = Math.sin(ry) * 0.11, fz = Math.cos(ry) * 0.11;
  if (isW) {
    sph(zSolid, cloth.scarf || 0x8a3f4f, x, 1.62 * h, z, 0.215 * h);
    sph(zSolid, cloth.skin, x + fx, 1.57 * h, z + fz, 0.155 * h);
  } else {
    sph(zSolid, cloth.skin, x, 1.58 * h, z, 0.17 * h);
    sph(zSolid, cloth.head, x, 1.68 * h, z, 0.175 * h);
  }
}

/* عربية إسعاف: ڤان أبيض بعلبة عالية، شريط أحمر، صليب، وشرطة حمرا فوق */
function ambulance(x, z) {
  box(zSolid, 0xf7f9fb, x - 1.1, 1.75, z, 4.6, 2.6, 2.3);
  box(zSolid, 0xf7f9fb, x + 2.0, 1.35, z, 1.6, 1.9, 2.2);
  box(zSolid, 0x2b3038, x + 2.05, 2.0, z, 1.4, 0.75, 1.95);
  box(zSolid, 0xd93a3a, x - 1.1, 1.3, z, 4.65, 0.42, 2.34);
  box(zSolid, 0xd93a3a, x - 1.1, 2.4, z + 1.16, 1.5, 0.4, 0.06);
  box(zSolid, 0xd93a3a, x - 1.1, 2.4, z + 1.16, 0.4, 1.5, 0.06);
  box(zSolid, 0xd93a3a, x - 1.1, 3.12, z, 0.9, 0.22, 0.5);
  box(zGlow, 0xd93a3a, x - 1.1, 3.26, z, 0.7, 0.12, 0.36);
  [[-2.2, 1.05], [1.4, 1.05], [2.6, 1.05], [-2.2, -1.05], [1.4, -1.05], [2.6, -1.05]].forEach(([dx, dz]) => {
    sph(zSolid, 0x1f2024, x + dx, 0.44, z + dz, 0.44);
  });
  addCollider(x, z, 7.2, 2.6);
}

/* عربية واقفة (بوليس/مطافي/إسعاف) — بطول الشارع، من غير دوران */
function parkedCar(x, z, bodyCol, stripeCol, barCol) {
  box(zSolid, bodyCol, x, 0.72, z, 4.6, 0.95, 2.0);
  box(zSolid, 0x2b3038, x - 0.25, 1.42, z, 2.3, 0.62, 1.75);
  box(zSolid, stripeCol, x, 0.72, z + 1.02, 4.62, 0.42, 0.06);
  box(zSolid, stripeCol, x, 0.72, z - 1.02, 4.62, 0.42, 0.06);
  if (barCol) {
    box(zSolid, barCol, x - 0.25, 1.78, z, 1.1, 0.16, 1.5);
    box(zGlow, barCol, x - 0.25, 1.86, z, 0.9, 0.1, 1.2);
  }
  [[-1.55, 0.95], [1.55, 0.95], [-1.55, -0.95], [1.55, -0.95]].forEach(([dx, dz]) => {
    sph(zSolid, 0x1f2024, x + dx, 0.36, z + dz, 0.36);
  });
  addCollider(x, z, 4.9, 2.3);
}

/* السوق: بسطات + صناديق خضار + باعة وشريين + ميكروباص زحمة + لافتة «سوق» */
function zoneMarket(c, cloth, awnings) {
  const mx = c.x - 19, mz = c.z - 13;
  const veg = [0xd94f4f, 0x4f9d4a, 0xe8b84a, 0x8a5ac8];
  for (let k = 0; k < 4; k++) {
    const sx = mx + (k - 1.5) * 4.8, sz = mz + (k % 2 ? 1.3 : -1.3);
    box(zSolid, 0xe6d6b0, sx, 0.62, sz, 3.4, 1.24, 1.7);
    box(zSolid, awnings[k % awnings.length], sx, 2.7, sz, 4.2, 0.18, 2.6);
    cyl(zSolid, 0x6a5a44, sx - 1.9, 1.5, sz - 1.1, 0.08, 2.8);
    cyl(zSolid, 0x6a5a44, sx + 1.9, 1.5, sz - 1.1, 0.08, 2.8);
    for (let q = 0; q < 3; q++) {
      const cx2 = sx - 1.15 + q * 1.15;
      box(zSolid, 0x9c6b45, cx2, 1.36, sz, 0.82, 0.3, 0.82);
      sph(zSolid, veg[(k + q) % 4], cx2 - 0.16, 1.6, sz, 0.17);
      sph(zSolid, veg[(k + q + 1) % 4], cx2 + 0.17, 1.6, sz + 0.1, 0.15);
      sph(zSolid, veg[(k + q + 2) % 4], cx2, 1.62, sz - 0.14, 0.14);
    }
    zoneFigure(sx, sz - 1.9, 'man', cloth, 0);   /* البيّاع ثابت ورا البسطة — الزباين بيتحركوا (v17.51) */
  }
  /* لافتة «سوق» عالية تتقري من بعيد */
  cyl(zSolid, 0x6a5a44, mx + 7.4, 2.9, mz - 3.4, 0.15, 5.8);
  lifeSign('سوق', mx + 7.4, 6.0, mz - 3.4, 0, 5.4, 1.55);
  /* ميكروباص زحمة واقف على جنب السوق */
  const bx = mx + 9.4, bz = mz + 2.6;
  box(zSolid, 0xf2f4f8, bx, 1.42, bz, 6.4, 2.1, 2.2);
  box(zSolid, 0x3f8fa8, bx, 1.1, bz, 6.45, 0.5, 2.25);
  box(zSolid, 0x2b3038, bx, 2.16, bz, 5.7, 0.55, 2.05);
  box(zSolid, 0x2b3038, bx + 3.25, 1.5, bz, 0.1, 1.7, 1.4);
  [[-2.1, 1.05], [2.1, 1.05], [-2.1, -1.05], [2.1, -1.05]].forEach(([dx, dz]) => {
    sph(zSolid, 0x1f2024, bx + dx, 0.4, bz + dz, 0.4);
  });
  for (let q = 0; q < 4; q++) sph(zSolid, cloth.skin, bx - 1.9 + q * 1.3, 2.14, bz + 1.05, 0.2);
  addCollider(bx, bz, 6.8, 2.5);
  return { x: mx, z: mz };
}

/* v17.51: زحمة السوق — زباين ماشيين جوه السوق نفسه (من نظام الـpeds، مش مجسمات ثابتة)
   كلهم بيستخدموا pedZoneGeo المكاشّة (نفس geometry الپاليت) — ٣ geometries لكل محافظة */
function marketCrowd(mx, mz, cloth, gid) {
  const kinds = ['man', 'woman', 'child'];
  const add = (k, axisX, fixed, from, to, speed) => {
    const m = new THREE.Mesh(pedZoneGeo(kinds[k % 3], cloth), pedMat);
    m.castShadow = true;
    m.position.set(axisX ? from : fixed, 0, axisX ? fixed : from);
    world.add(m);
    peds.push({ mesh: m, axis: axisX ? 'x' : 'z', fixed, from, to, speed, t: (k * 0.137) % 1, dir: 1, flee: 0, zone: gid });
  };
  for (let k = 0; k < 14; k++) {
    const axisX = k % 2 === 0;
    const dz = -7 + (k % 7) * 2.3;
    const dx = -6 + (k % 5) * 3;
    if (axisX) add(k, true, mz + dz, mx - 9, mx + 9, 0.5 + (k % 4) * 0.13);
    else add(k, false, mx + dx, mz - 7, mz + 7, 0.46 + (k % 3) * 0.15);
  }
  for (let k = 0; k < 14; k++) {
    const axisX = k % 2 === 1;
    const dz = (k % 2 ? 1 : -1) * (11 + (k % 4) * 2.2);
    const dx = (k % 3 === 0 ? 1 : -1) * (10 + (k % 5) * 2.4);
    if (axisX) add(k + 14, true, mz + dz, mx - 18, mx + 18, 0.6 + (k % 4) * 0.12);
    else add(k + 14, false, mx + dx, mz - 16, mz + 16, 0.55 + (k % 3) * 0.14);
  }
}

/* عربيات خضار واقفة على جنب السوق */
function vegCart(x, z, ry) {
  box(zSolid, 0x8a5a3b, x, 0.7, z, 2.2, 0.16, 1.2, ry);
  box(zSolid, 0x9c6b45, x, 0.45, z, 2.0, 0.42, 1.05, ry);
  [[-0.85, 0.5], [0.85, 0.5], [-0.85, -0.5], [0.85, -0.5]].forEach(([dx, dz]) => {
    cyl(zSolid, 0x2b2b30, x + dx, 0.3, z + dz, 0.3, 0.12);
  });
  const veg = [0xd94f4f, 0x4f9d4a, 0xe8b84a, 0x8a5ac8];
  for (let q = 0; q < 4; q++) {
    box(zSolid, 0x7a5a3a, x - 0.7 + q * 0.47, 0.86, z, 0.42, 0.24, 0.9, ry);
    sph(zSolid, veg[q % 4], x - 0.7 + q * 0.47, 1.03, z - 0.16, 0.15);
    sph(zSolid, veg[(q + 1) % 4], x - 0.7 + q * 0.47, 1.03, z + 0.18, 0.13);
  }
  addCollider(x, z, 2.4, 1.4);
}

/* المستشفى: مبنى واحد بلافتتين «مبنى إسعاف» + «مستشفى» + دكاترة وتمريض */
function zoneHospital(c, cloth, hcols) {
  const hx = c.x + 19, hz = c.z - 14;
  box(zSolid, 0xf4f6f8, hx, 4.6, hz, 15, 9.2, 11);
  box(zSolid, 0xdfe6ec, hx, 9.35, hz, 15.6, 0.5, 11.6);
  box(zGlow, 0xbfe6ff, hx, 3.2, hz + 5.54, 11.6, 1.5, 0.08);
  box(zSolid, 0x9fb6c4, hx, 1.7, hz + 5.56, 3.6, 3.4, 0.12);
  box(zSolid, 0xd93a3a, hx, 6.9, hz + 5.57, 1.15, 2.7, 0.09);
  box(zSolid, 0xd93a3a, hx, 6.9, hz + 5.57, 2.7, 1.15, 0.09);
  lifeSign('مبنى إسعاف', hx, 8.5, hz + 5.72, 0, 9.6, 2.4);
  lifeSign('مستشفى', hx - 7.62, 5.4, hz, -Math.PI / 2, 6.4, 1.7);
  /* عربية إسعاف واقفة قدام الباب — ڤان كبير مش عربية صغيرة */
  ambulance(hx - 4.4, hz + 8.0);
  /* دكاترة وتمريض قدام المدخل */
  staffFigure(hx - 1.9, hz + 7.0, 'doc', 0xf7f7f2, cloth.skin, 0);
  staffFigure(hx + 1.9, hz + 7.0, 'doc', 0xf7f7f2, cloth.skin, 0);
  staffFigure(hx + 3.6, hz + 7.5, 'nurse', 0x7fb7d9, cloth.skin, 0);
  staffFigure(hx - 3.5, hz + 7.7, 'nurse', 0xe4a8c4, cloth.skin, 0);
  addCollider(hx, hz, 15.4, 11.4);
  return { x: hx, z: hz };
}

/* قسم الشرطة: مبنى أزرق/أبيض + لافتة «مبنى شرطة» + عربيتين واقفين */
function zonePolice(c) {
  const px = c.x + 19, pz = c.z + 15;
  box(zSolid, 0xe6ecf2, px, 4.2, pz, 14, 8.4, 10);
  box(zSolid, 0xd2dae2, px, 8.5, pz, 14.6, 0.5, 10.6);
  box(zSolid, 0x2f5f9f, px, 1.1, pz + 5.06, 14, 2.2, 0.12);
  box(zGlow, 0xbfe6ff, px, 5.2, pz + 5.05, 8.4, 1.3, 0.08);
  box(zSolid, 0x8a9099, px, 1.5, pz + 5.08, 2.6, 3.0, 0.12);
  lifeSign('مبنى شرطة', px, 7.8, pz + 5.22, 0, 9.6, 2.4);
  parkedCar(px - 4.2, pz + 7.6, 0xf7f9fb, 0x2f5f9f, 0x3f8fe0);
  parkedCar(px + 4.6, pz + 7.6, 0xf7f9fb, 0x2f5f9f, 0x3f8fe0);
  addCollider(px, pz, 14.4, 10.4);
  return { x: px, z: pz };
}

/* المطافي: مبنى أحمر + لافتة «مبنى مطافي» + عربية مطافي سلّمها بيطلع وينزل */
function zoneFire(c) {
  const fx = c.x - 19, fz = c.z + 15;
  box(zSolid, 0xd94f3a, fx, 4.0, fz, 15, 8, 10);
  box(zSolid, 0xb83c2c, fx, 8.1, fz, 15.6, 0.5, 10.6);
  box(zSolid, 0x3a3f46, fx - 3.6, 2.2, fz + 5.06, 5.2, 4.4, 0.12);
  box(zSolid, 0x3a3f46, fx + 3.6, 2.2, fz + 5.06, 5.2, 4.4, 0.12);
  box(zSolid, 0xf2f4f8, fx, 5.6, fz + 5.06, 14, 0.4, 0.12);
  lifeSign('مبنى مطافي', fx, 7.4, fz + 5.22, 0, 9.6, 2.4);
  /* عربية المطافي */
  const tx = fx, tz = fz + 8.2;
  box(zSolid, 0xd93a3a, tx - 1.4, 1.35, tz, 4.2, 1.7, 2.2);
  box(zSolid, 0xd93a3a, tx + 1.9, 1.55, tz, 2.0, 1.9, 2.1);
  box(zSolid, 0x2b3038, tx + 2.0, 2.2, tz, 1.5, 0.6, 1.85);
  box(zSolid, 0xf2f4f8, tx - 1.4, 1.9, tz, 4.0, 0.28, 2.24);
  [[-2.2, 1.05], [0.6, 1.05], [2.6, 1.05], [-2.2, -1.05], [0.6, -1.05], [2.6, -1.05]].forEach(([dx, dz]) => {
    sph(zSolid, 0x1f2024, tx + dx, 0.46, tz + dz, 0.46);
  });
  addCollider(tx, tz, 6.6, 2.5);
  addCollider(fx, fz, 15.4, 10.4);
  /* السلّم: مجسّم منفصل عشان يطلع وينزل */
  const grp = new THREE.Group();
  grp.position.set(tx - 2.4, 2.24, tz);
  grp.rotation.y = Math.PI / 2;          /* السلّم يمتد على طول العربية، مش عابر عليها */
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.66, 0.3, 12), mat(0x8a9099));
  grp.add(base);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 1.5), mat(0x9aa0a8));
  plate.position.y = 0.05;
  grp.add(plate);
  const tilt = new THREE.Group();
  tilt.rotation.x = -0.3;
  tilt.position.set(0, 0.24, 0.2);
  grp.add(tilt);
  const lad = new THREE.Group();
  tilt.add(lad);
  [-0.34, 0.34].forEach((dx) => {
    const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 5.2), mat(0xe6ecf2));
    r.position.set(dx, 0, 2.6); lad.add(r);
  });
  for (let i = 0; i < 11; i++) {
    const rg = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.08, 0.08), mat(0xe6ecf2));
    rg.position.set(0, 0, 0.5 + i * 0.46); lad.add(rg);
  }
  world.add(grp);
  ZONE_LADDERS.push({ lad, t: Math.random() * 6 });
  return { x: fx, z: fz };
}

/* عربيات ماشية في شارع المحافظة — عشان الطفل يلوّح لواحدة */
function zoneTrafficCar(c, k, col, speed, dir) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.95, 1.95), mat(col));
  body.position.y = 0.72; g.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 1.7), mat(0x2b3038));
  cab.position.set(-0.2, 1.4, 0); g.add(cab);
  [[-1.45, 0.92], [1.45, 0.92], [-1.45, -0.92], [1.45, -0.92]].forEach(([dx, dz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.2, 10), mat(0x1f2024));
    w.rotation.x = Math.PI / 2; w.position.set(dx, 0.34, dz); g.add(w);
  });
  world.add(g);
  ZTRAFFIC.push({
    m: g, cx: c.x, z: c.z + (dir > 0 ? 2.6 : -2.6), dir,
    p: c.x + (k % 2 ? 26 : -30), speed: speed * dir,
  });
}

/* كل المباني الخدمية والسوق لمحافظة واحدة */
function zoneCivic(g, c, cloth, awnings) {
  const market = zoneMarket(c, cloth, awnings);
  marketCrowd(market.x, market.z, cloth, g.id);
  vegCart(market.x - 11.5, market.z + 7.5, 0);
  vegCart(market.x + 11.5, market.z + 8.0, 0);
  vegCart(market.x + 12.5, market.z - 7.0, 0);
  const hosp = zoneHospital(c, cloth);
  const police = zonePolice(c);
  const fire = zoneFire(c);
  zoneTrafficCar(c, 0, 0xe8c04a, 5.4, 1);
  zoneTrafficCar(c, 1, 0x4a86d8, 6.2, -1);
  const list = [
    { label: 'السوق', x: market.x, z: market.z },
    { label: 'مبنى إسعاف', x: hosp.x, z: hosp.z + 9 },
    { label: 'مبنى شرطة', x: police.x, z: police.z + 9 },
    { label: 'مبنى مطافي', x: fire.x, z: fire.z + 10 },
  ];
  const air = RAIL.zones[g.id] && RAIL.zones[g.id].air;
  if (air) list.push({ label: 'المطار', x: air.x, z: air.z + 12 });
  const zz = RAIL.zones[g.id];
  if (zz && zz.lm) zz.lm.slice(0, 2).forEach((l) => list.push({ label: l.name, x: l.x, z: l.z + 10 }));
  ZONE_SPOTS[g.id] = { cx: c.x, cz: c.z, hosp, market, police, fire, list };
}

function zoneAt(x, z) {
  for (const id in ZONE_SPOTS) {
    const s = ZONE_SPOTS[id];
    if (Math.hypot(x - s.cx, z - s.cz) < 118) return id;
  }
  return null;
}

/* حركة السلالم والعربيات الماشية في المحافظات */
function zoneCivicTick(dt) {
  for (const L of ZONE_LADDERS) {
    L.t += dt * 0.42;
    L.lad.position.z = 1.15 - 1.15 * Math.cos(L.t);
  }
  for (const t of ZTRAFFIC) {
    t.p += t.speed * dt;
    if (t.p > t.cx + 46) t.p = t.cx - 46;
    if (t.p < t.cx - 46) t.p = t.cx + 46;
    t.m.position.set(t.p, 0, t.z);
    t.m.rotation.y = t.speed > 0 ? Math.PI / 2 : -Math.PI / 2;
  }
}

/* ---------------- عربيات الأجرة ---------------- */
const TAXI = { phase: '', t: 0, mesh: null, dest: null, label: '', path: [], pi: 0, gid: null };

function taxiCarMesh() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.92, 4.4), mat(0xf2d472));
  body.position.y = 0.72; g.add(body);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.74, 2.1), mat(0x2b3038));
  cab.position.set(0, 1.42, -0.15); g.add(cab);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.3, 0.34), mat(0xf7f9fb));
  sign.position.set(0, 1.92, -0.15); g.add(sign);
  [[-0.92, 1.42], [0.92, 1.42], [-0.92, -1.42], [0.92, -1.42]].forEach(([dx, dz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 10), mat(0x1f2024));
    w.rotation.z = Math.PI / 2; w.position.set(dx, 0.34, dz); g.add(w);
  });
  return g;
}

function taxiUi() {
  let b = document.getElementById('taxiBtn');
  if (b) return b;
  b = document.createElement('button');
  b.id = 'taxiBtn';
  b.type = 'button';
  b.textContent = 'اطلب عربية';
  b.style.cssText = 'position:fixed;left:12px;bottom:150px;z-index:44;border:none;border-radius:14px;' +
    'padding:11px 16px;font:800 15px CairoLocal, Cairo, sans-serif;background:linear-gradient(180deg,#f2d472,#d9a03f);' +
    'color:#2a2118;box-shadow:0 6px 16px rgba(0,0,0,.35);display:none';
  b.addEventListener('click', () => { initAudio(); taxiOrder(); });
  document.body.appendChild(b);
  return b;
}

function taxiPanelClose() {
  const p = document.getElementById('taxiPanel');
  if (p) {
    const rh = document.getElementById('railHud');
    if (rh && p.dataset.rhDisp !== undefined) rh.style.display = p.dataset.rhDisp;
    p.remove();
  }
}

function taxiPanel() {
  taxiPanelClose();
  const p = walkState.pos;
  const gid = zoneAt(p.x, p.z);
  const s = gid ? ZONE_SPOTS[gid] : null;
  const list = s ? s.list : [];
  const box2 = document.createElement('div');
  box2.id = 'taxiPanel';
  box2.style.cssText = 'position:fixed;left:50%;top:56%;transform:translate(-50%,-50%);z-index:9999;' +
    'background:rgba(14,22,34,.96);border:2px solid rgba(242,212,114,.5);border-radius:18px;' +
    'padding:16px 14px;width:min(88vw,340px);color:#fff;font:700 15px CairoLocal, Cairo, sans-serif;' +
    'box-shadow:0 18px 44px rgba(0,0,0,.5);direction:rtl';
  const h = document.createElement('div');
  h.textContent = 'رايح فين؟';
  h.style.cssText = 'font-size:18px;margin-bottom:10px;color:#ffe9a8;text-align:center';
  box2.appendChild(h);
  if (!list.length) {
    const m = document.createElement('div');
    m.textContent = 'روح لمحافظة الأول من محطة القطر، وهتلاقي هناك عربيات أجرة.';
    m.style.cssText = 'text-align:center;line-height:1.7;font-weight:600';
    box2.appendChild(m);
  }
  list.forEach((d) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = d.label;
    b.style.cssText = 'display:block;width:100%;margin:7px 0;border:none;border-radius:12px;padding:11px;' +
      'font:800 15px CairoLocal, Cairo, sans-serif;background:rgba(255,255,255,.12);color:#fff';
    b.addEventListener('click', () => { initAudio(); taxiPanelClose(); taxiGo(d); });
    box2.appendChild(b);
  });
  const x = document.createElement('button');
  x.type = 'button';
  x.textContent = 'إلغاء';
  x.style.cssText = 'display:block;width:100%;margin-top:10px;border:none;border-radius:12px;padding:9px;' +
    'font:800 14px CairoLocal, Cairo, sans-serif;background:rgba(255,255,255,.06);color:#cfd8e2';
  x.addEventListener('click', taxiPanelClose);
  box2.appendChild(x);
  /* v17.50: شريط «أماكن/خروج» كان بيرسم فوق اللوحة ويغطّي أول اختيار — بيتخبّى وهي مفتوحة */
  const rh0 = document.getElementById('railHud');
  if (rh0) { box2.dataset.rhDisp = rh0.style.display || ''; rh0.style.display = 'none'; }
  document.body.appendChild(box2);
}

function taxiHasDest() {
  const p = walkState.pos;
  const gid = zoneAt(p.x, p.z);
  const s = gid ? ZONE_SPOTS[gid] : null;
  return !!(s && s.list && s.list.length);
}

function taxiOrder() {
  if (mode !== 'walk') { toast('انزل من العربية الأول', 1600); return; }
  if (!taxiHasDest()) { toast('العربيات الأجرة في المحافظات — روح محطة القطر الأول', 2200); return; }
  /* لو فيه عربية ماشية قريبة، الوّح لها وهي هتقف */
  const p = walkState.pos;
  let near = null, nd = 1e9;
  for (const t of ZTRAFFIC) {
    const d = Math.hypot(t.m.position.x - p.x, t.m.position.z - p.z);
    if (d < nd) { nd = d; near = t; }
  }
  if (near && nd < 11) {
    near.speed = 0;
    toast('لوّحت للعربية — وقفتلك', 1800);
  }
  taxiPanel();
}

function taxiGo(d) {
  const p = walkState.pos;
  TAXI.dest = { x: d.x, z: d.z };
  TAXI.label = d.label;
  TAXI.phase = 'coming';
  TAXI.t = 0;
  if (!TAXI.mesh) { TAXI.mesh = taxiCarMesh(); world.add(TAXI.mesh); }
  const gid = zoneAt(p.x, p.z);
  const c = gid ? ZONE_SPOTS[gid] : null;
  const sx = c ? p.x - 26 : p.x - 26;
  const sz = c ? c.cz : p.z;
  TAXI.mesh.visible = true;
  TAXI.mesh.position.set(sx, 0, sz);
  TAXI.from = { x: sx, z: sz };
  TAXI.stop = { x: p.x, z: p.z };
  toast('العربية جاية…', 1600);
  beep(420, 0.09, 'square', 0.06);
}

function taxiArrive() {
  if (TAXI.phase !== 'coming') return;
  TAXI.phase = ''; TAXI.dest = null; TAXI.label = '';
  toast('العربية وصلت — اركب', 2000);
  const sp = TAXI.stop;
  /* v17.54: المركبة الأول وبعدها المكان — الترتيب القديم كان بيحط العربية في مكان ركنتها */
  if (activeVehicle !== 'car') setVehicleType('car');
  carState.pos.set(sp.x, 0, sp.z);
  carState.speed = 0;
  carState.yaw = 0;
  car.position.copy(carState.pos);
  car.rotation.y = 0;
  const am = activeMesh();
  if (am && am !== car) { am.position.copy(carState.pos); am.rotation.y = 0; }
  fuel = Math.max(fuel, 80);
  enterVehicle();
  const gid = zoneAt(sp.x, sp.z);
  const c = gid ? ZONE_SPOTS[gid] : null;
  const cz = c ? c.cz : sp.z;
  TAXI.path = [{ x: sp.x, z: cz }, { x: TAXI.dest.x, z: cz }, { x: TAXI.dest.x, z: TAXI.dest.z }];
  TAXI.pi = 0;
  TAXI.phase = 'ride';
  toast('رايحين ' + TAXI.label, 2200);
}

function taxiTick(dt) {
  if (!TAXI.phase) return;
  if (TAXI.phase === 'coming') {
    TAXI.t += dt;
    const k = Math.min(1, TAXI.t / 2.4);
    const e = k * k * (3 - 2 * k);
    const x = TAXI.from.x + (TAXI.stop.x - 0.6 - TAXI.from.x) * e;
    const z = TAXI.from.z + (TAXI.stop.z - TAXI.from.z) * e;
    TAXI.mesh.position.set(x, 0, z);
    TAXI.mesh.rotation.y = Math.atan2(TAXI.stop.x - TAXI.from.x, TAXI.stop.z - TAXI.from.z);
    if (k >= 1) { if (!muted) beep(520, 0.12, 'square', 0.07); taxiArrive(); }
    return;
  }
  if (TAXI.phase !== 'ride') return;
  if (mode !== 'drive') { TAXI.phase = ''; TAXI.dest = null; TAXI.label = ''; TAXI.path = []; if (TAXI.mesh) TAXI.mesh.visible = false; return; }
  if (TAXI.mesh) TAXI.mesh.visible = false;
  /* v17.54: لو العربية اترجّعت مكان تاني (جارد/ريست) نرجّعها للمسار فورًا */
  if (TAXI.path[TAXI.pi]) {
    const wp0 = TAXI.path[TAXI.pi];
    const far = Math.hypot(wp0.x - carState.pos.x, wp0.z - carState.pos.z);
    if (far > 150) {
      TAXI.snaps = (TAXI.snaps || 0) + 1;
      carState.pos.set(wp0.x, 0, wp0.z);
      carState.speed = 0;
      car.position.copy(carState.pos);
    }
  }
  const wp = TAXI.path[TAXI.pi];
  if (!wp) { taxiStop(); return; }
  const dx = wp.x - carState.pos.x, dz = wp.z - carState.pos.z;
  const dd = Math.hypot(dx, dz);
  const last = TAXI.pi === TAXI.path.length - 1;
  /* الوصول: أقل من ٨ م من الوجهة الحقيقية */
  const ddDest = Math.hypot(TAXI.dest.x - carState.pos.x, TAXI.dest.z - carState.pos.z);
  if (ddDest < 8 && TAXI.pi >= TAXI.path.length - 1) { taxiStop(); return; }
  if (dd < (last ? 6 : 4)) {
    TAXI.pi++;
    if (TAXI.pi >= TAXI.path.length) { taxiStop(); return; }
    return;
  }
  const want = Math.atan2(dx, dz);
  let dy = want - carState.yaw;
  while (dy > Math.PI) dy -= Math.PI * 2;
  while (dy < -Math.PI) dy += Math.PI * 2;
  carState.yaw += dy * Math.min(1, dt * 4.5);
  const sp = Math.min(13, 5 + dd * 1.4);
  carState.speed = sp;
  carState.pos.x += Math.sin(carState.yaw) * sp * dt;
  carState.pos.z += Math.cos(carState.yaw) * sp * dt;
  car.position.copy(carState.pos);
  car.rotation.y = carState.yaw;
}

function taxiStop() {
  TAXI.phase = 'arrived';
  carState.speed = 0;
  keys.gas = keys.brake = keys.left = keys.right = false;
  toast('وصلنا: ' + TAXI.label, 2400);
  setTimeout(() => { if (TAXI.phase !== 'arrived') return; TAXI.phase = ''; TAXI.dest = null; TAXI.label = ''; try { if (mode === 'drive') dismount(); } catch (e) {} }, 800);
}

/* كارت الترحيب عند باب المستشفى */
function hospGreetTick() {
  if (mode !== 'walk') return;
  const gid = zoneAt(walkState.pos.x, walkState.pos.z);
  if (!gid || HOSP_GREET[gid]) return;
  const h = ZONE_SPOTS[gid].hosp;
  if (Math.hypot(walkState.pos.x - h.x, walkState.pos.z - (h.z + 7)) < 8) {
    HOSP_GREET[gid] = 1;
    showHospCard();
  }
}

function showHospCard() {
  let c = document.getElementById('hospCard');
  if (!c) {
    c = document.createElement('div');
    c.id = 'hospCard';
    c.style.cssText = 'position:fixed;left:50%;top:22%;transform:translateX(-50%);z-index:58;' +
      'background:rgba(255,255,255,.97);border:3px solid #d93a3a;border-radius:18px;padding:14px 20px;' +
      'color:#1a2634;font:800 17px CairoLocal, Cairo, sans-serif;text-align:center;direction:rtl;' +
      'box-shadow:0 16px 40px rgba(0,0,0,.35);max-width:86vw;line-height:1.6';
    c.innerHTML = '<div style="font-size:26px;margin-bottom:4px">🏥</div>أهلاً بيك في المستشفى<br>' +
      '<span style="font-weight:600;font-size:14px">الدكاترة والتمريض مستنيين يساعدوك</span>';
    document.body.appendChild(c);
  }
  c.style.display = 'block';
  setTimeout(() => { c.style.display = 'none'; }, 4200);
}

/* v17.53: بالِت ألوان لكل منطقة — الحيطة والقوالب/الأبواب (ألوان بس، مفيش تخطيط) */
function housePalette(g) {
  const W = {
    'دلتا':    { walls: [0xf7f9fb, 0xe2eef8, 0xeef6fc, 0xfafcfe, 0xdce9f4], trim: [0x3f6f9f, 0x8a9099, 0x2f5f8f] },
    'صعيد':    { walls: [0xe8cfa8, 0xd9b98a, 0xe2c49b, 0xefdcb8, 0xd2ac7a], trim: [0x8a5a3b, 0x6a4a30, 0x9c6b45] },
    'ساحلية':  { walls: [0xfafdff, 0xdff0fa, 0xbfe0f0, 0xf7fbfd, 0x9fd0e8], trim: [0x2f6f9f, 0x3f8fa8, 0xf7f7f2] },
    'قناة':    { walls: [0xf4f8fb, 0xdde9f2, 0xe8f1f7, 0xffffff, 0xcfdfeb], trim: [0x3f6f9f, 0x2f5f8f, 0x8a9099] },
    'سيناء':   { walls: [0xdcc9a4, 0xcbb182, 0xe4d3b0, 0xc2a878, 0xd8c49c], trim: [0x8a6a44, 0x6a4a30, 0x9c6b45] },
    'صحراوي':  { walls: [0xd9c49a, 0xc9ae80, 0xe0cda6, 0xbfa074, 0xd2b98e], trim: [0x7a5a3a, 0x6a4a30, 0x8a6a44] },
  };
  if (g.id === 'aswan') {
    /* نوبي: ألوان قوية على الحيطة، والقوالب بلون مقابل */
    return {
      walls: [0x3fbfc9, 0xf2c14e, 0xe8863c, 0x8fd07a, 0xe87fa0, 0xf7f7f2, 0x4f8fd9, 0x2fa8b8],
      trim:  [0xf7f7f2, 0x2f5f8f, 0xd94f4f, 0xf2c14e, 0x3fbfc9, 0x8a3f6a],
    };
  }
  /* مطروح والبحر الأحمر ساحل صحراوي — البيوت رملي/طيني مش أبيض وأزرق */
  if (g.id === 'matrouh' || g.id === 'redsea') return W['صحراوي'];
  const p = W[g.region];
  if (p) return p;
  /* القاهرة والجيزة وباقي الحضرية: نفس ألوان المدينة الحالية */
  const gcol = new THREE.Color(g.ground);
  const tint = (f) => new THREE.Color(gcol.r * f + 0.5, gcol.g * f + 0.5, gcol.b * f + 0.5).getHex();
  return { walls: [0xf7f2e6, tint(0.35), 0xefe4cc, tint(0.2), 0xfaf5ea], trim: [0xb4795a, 0x8a6a44, 0x9c6b45] };
}

/* ---------- بناء منطقة محافظة ---------- */
function zoneCenter(i) {
  return { x: RAIL.zoneBase + (i % 5) * 300, z: RAIL.zoneBase + Math.floor(i / 5) * 300 };
}
function buildZone(g) {
  if (RAIL.zones[g.id]) return RAIL.zones[g.id];
  const i = GOVS.indexOf(g);
  const c = zoneCenter(i);
  const zone = { id: g.id, cx: c.x, cz: c.z, lm: [] };
  const disc = new THREE.Mesh(new THREE.CircleGeometry(112, 32), mat(new THREE.Color(g.ground).getHex()));
  disc.rotation.x = -Math.PI / 2; disc.position.set(c.x, 0.06, c.z); world.add(disc);
  /* شوارع المحافظة */
  const road = 0x6f6a5e;
  box(zSolid, road, c.x, 0.10, c.z, 118, 0.04, 6);
  box(zSolid, road, c.x, 0.10, c.z, 6, 0.04, 118);
  box(zSolid, 0xb8b2a2, c.x, 0.11, c.z + 4.6, 118, 0.03, 0.5);
  box(zSolid, 0xb8b2a2, c.x + 4.6, 0.11, c.z, 0.5, 0.03, 118);
  /* بيوت بألوان المحافظة على جنب الشارع */
  const gcol = new THREE.Color(g.ground);
  const tint = (f) => new THREE.Color(gcol.r * f + 0.5, gcol.g * f + 0.5, gcol.b * f + 0.5).getHex();
  /* v17.53: بالِت المنطقة — نوبي لأسوان، وكل منطقة بلونها */
  const HP = housePalette(g);
  const hcols = HP.walls;
  const htrim = HP.trim;
  const awnings = [0xd94f4f, 0x3f8f6f, 0x3f5f8f, 0xd9a03f];
  for (let k = 0; k < 24; k++) {
    /* صفين بيوت على جنب الشارع الرئيسي (قدام اللاعب) + حلقة ورا */
    let hx, hz;
    if (k < 12) {
      const side = k % 2 ? 1 : -1;
      const row = Math.floor(k / 2);
      hx = c.x + side * (6.4 + (row % 2) * 1.2);
      hz = c.z + 12 + row * 11;
    } else {
      const ang = ((k - 12) / 12) * Math.PI * 2 + 0.2;
      hx = c.x + Math.cos(ang) * (34 + (k % 3) * 4);
      hz = c.z + Math.sin(ang) * (34 + (k % 3) * 4);
    }
    const w = 4.2 + (k % 2) * 1.2, hh = 4.2 + (k % 3) * 1.1;
    box(zSolid, hcols[k % hcols.length], hx, hh / 2, hz, w, hh, w);
    box(zSolid, htrim[k % htrim.length], hx, hh + 0.16, hz, w + 0.6, 0.34, w + 0.6);
    box(zSolid, awnings[k % awnings.length], hx, hh * 0.58, hz + w / 2 + 0.28, w * 0.8, 0.18, 0.5);
    box(zGlow, 0xbfe6ff, hx, hh * 0.62, hz + w / 2 + 0.03, 1.0, 0.95, 0.08);
    box(zSolid, htrim[(k + 1) % htrim.length], hx, 1.0, hz + w / 2 + 0.06, 0.9, 2.0, 0.12);
    /* v17.9: باب وشباك على الناحية التانية كمان — مفيش بيت صنم من غير فتحات */
    box(zSolid, htrim[(k + 2) % htrim.length], hx, 1.0, hz - w / 2 - 0.06, 0.9, 2.0, 0.12);
    box(zGlow, 0xbfe6ff, hx - w * 0.24, hh * 0.62, hz - w / 2 - 0.05, 0.85, 0.85, 0.09);
    addCollider(hx, hz, w, w);
  }
  /* أكشاك سوق على جنب الشارع */
  for (let k = 0; k < 6; k++) {
    const sx = c.x + (k < 3 ? -8 - k * 3 : 8 + (k - 3) * 3);
    const sz = c.z + (k % 2 ? 5.5 : -5.5);
    box(zSolid, 0xe0cfa8, sx, 1.1, sz, 2.4, 2.2, 2.0);
    box(zSolid, awnings[k % awnings.length], sx, 2.35, sz, 2.8, 0.16, 2.4);
    addCollider(sx, sz, 2.4, 2.0);
  }
  /* v17.72: كل محافظة فيها حاجة تتعمل مش ديكور بس — نقطة «سلّم على أهل البلد» */
  zone.task = { x: c.x - 9, z: c.z + 9, id: 'zone:' + g.id };
  cyl(zGlow, 0xffd75e, zone.task.x, 0.14, zone.task.z, 2.7, 0.09);
  cyl(zSolid, 0xf7f2e0, zone.task.x, 1.0, zone.task.z + 3.4, 2.4, 1.0, 0.14);
  box(zGlow, 0x7fb0e0, zone.task.x, 1.0, zone.task.z + 3.47, 1.9, 0.6, 0.05);
  /* شريط محطة الرجوع */
  box(zSolid, 0xd9d2c2, c.x, 2, c.z + 40, 12, 4, 6);
  box(zGlow, 0x7fb0e0, c.x, 4.3, c.z + 43.2, 8, 1.1, 0.3);
  addCollider(c.x, c.z + 40, 12, 6);
  zone.home = { x: c.x, z: c.z };
  try { zone.air = zoneAirport(g, c); } catch (e) { console.warn('air-fail', e && e.message); }
  const n = g.landmarks.length;
  const OPEN_LM = { pyramid: 1, sphinx: 1, highdam: 1 };
  g.landmarks.forEach((lm, k) => {
    /* v17.8: المعالم على حلقة برّه المدينة — كل معلم له ساحة تبان من بعيد */
    const a = (k / Math.max(1, n)) * Math.PI * 2 + 0.4 + ((k * 17) % 11) * 0.035;
    const openAir = !!OPEN_LM[lm.type];
    /* v17.10: كل معلم بنصف قطر مختلف — مفيش معالم على نفس المسافة من مركز البلد */
    /* v17.52: الهرم وأبو الهول والسد العالي برّه البلوك السكني — صحرا مفتوحة حواليها */
    /* v17.59: كان كل المعالم على حلقة واحدة 50–68 متر (متكدسين). بقوا على مدى 58–150 متر */
    const r = openAir ? 106 + ((k * 7) % 7) : (58 + ((k * 37 + (lm.name ? lm.name.length * 11 : 0)) % 92));
    let lx = c.x + Math.cos(a) * r, lz = c.z + Math.sin(a) * r;
    /* v17.8: مفيش معلم يقف قصاد المطار — كان بيقفل كادر الوصول */
    if (zone.air) {
      const dd = Math.hypot(lx - zone.air.x, lz - zone.air.z);
      if (dd < 34) {
        const a2 = a + 0.9;
        lx = c.x + Math.cos(a2) * r; lz = c.z + Math.sin(a2) * r;
      }
    }
    /* v17.52: أبو الهول يقف جنب أول هرم في نفس المحافظة (على الجنب، مش قدامه) */
    if (lm.type === 'sphinx' && zone.pyramids && zone.pyramids.length) {
      const py = zone.pyramids[0];
      lx = py.x + 30; lz = py.z + 3;
    }
    /* رمل تحت المعالم المفتوحة — تبان في صحرا مش على نجيلة */
    if (openAir) {
      cyl(zSolid, 0xe8d9b0, lx, 0.14, lz, (lm.type === 'highdam' ? 74 : 62), 0.1);
      cyl(zSolid, 0xdcc99a, lx, 0.1, lz, (lm.type === 'highdam' ? 66 : 54), 0.1);
    }
    const fn = LM_BUILD[lm.type] || lmMuseum;
    const lmS = lm.type === 'highdam' ? 1.28 : (lm.type === 'sphinx' ? 1.35 : (openAir ? 2.0 : 0.85));
    try { fn(lx, lz, lmS); } catch (e) { console.warn('lm-fail', lm.name, e && e.message); }
    if (lm.type === 'pyramid') { zone.pyramids = zone.pyramids || []; zone.pyramids.push({ x: lx, z: lz }); }
    zone.lm.push({ name: lm.name, note: lm.note, kind: lm.kind, type: lm.type, src: lm.src, x: lx, z: lz });
    /* لوحة صغيرة جنب المعلم */
    box(zSolid, 0xf7f2e0, lx, 0.9, lz + 3.6, 2.6, 1.1, 0.16);
    /* v17.8: حيّ صغير بين المعلم والبلد — يبان ورا المعلم ويخرّج المشهد من الفراغ */
    const inA = Math.atan2(c.z - lz, c.x - lx);
    /* v17.52: مفيش بيوت حوالين المعالم المفتوحة — الهرم لازم يبان لوحده في الصحرا */
    for (let hb = 0; hb < (openAir ? 0 : 8); hb++) {
      const ang = inA + (hb - 2.5) * 0.55;
      const hx3 = lx + Math.cos(ang) * (17 + (hb % 3) * 6);
      const hz3 = lz + Math.sin(ang) * (17 + (hb % 3) * 6);
      /* v17.9: مفيش بيوت حوالين المطار — كانت بتقفل كادر النزول */
      if (zone.air && Math.hypot(hx3 - zone.air.x, hz3 - zone.air.z) < 30) continue;
      const hw3 = 3.6 + (hb % 2) * 1.1, hh3 = 3.4 + (hb % 3) * 0.9;
      box(zSolid, hcols[(k + hb) % hcols.length], hx3, hh3 / 2, hz3, hw3, hh3, hw3);
      box(zSolid, htrim[(k + hb) % htrim.length], hx3, hh3 + 0.14, hz3, hw3 + 0.5, 0.3, hw3 + 0.5);
      box(zGlow, 0xbfe6ff, hx3, hh3 * 0.6, hz3 + hw3 / 2 + 0.03, 0.9, 0.85, 0.08);
      /* v17.9: كل بيت له باب + شباك على الجنب اللي بيبص للمعلم */
      box(zSolid, htrim[(k + hb + 1) % htrim.length], hx3, 1.05, hz3 - hw3 / 2 - 0.06, 1.0, 2.1, 0.14);
      box(zGlow, 0xbfe6ff, hx3 + hw3 * 0.28, hh3 * 0.62, hz3 - hw3 / 2 - 0.06, 0.8, 0.8, 0.1);
      addCollider(hx3, hz3, hw3, hw3);
    }
    /* v17.9: ٤ ناس من أهل المحافظة واقفين حوالين المعلم */
    {
      const dress = [tint(0.45), 0xd9a03f, 0x3f8f6f, 0xc85a5a, 0x6a4a9c];
      const outA2 = inA + Math.PI;
      for (let pp = 0; pp < 4; pp++) {
        const pa = outA2 + (pp - 1.5) * 0.42;
        const pr = 7.5 + (pp % 2) * 3;
        const ppx = lx + Math.cos(pa) * pr, ppz = lz + Math.sin(pa) * pr;
        cyl(zSolid, dress[(k + pp) % dress.length], ppx, 0.88, ppz, 0.33, 1.76);
        sph(zSolid, 0xe8c9a0, ppx, 2.0, ppz, 0.29);
        cyl(zSolid, 0xece2cc, ppx, 1.62, ppz, 0.36, 0.22);      /* طاقية/عمامة */
        addCollider(ppx, ppz, 0.8, 0.8);
      }
    }
  });
  /* زينة حسب المنطقة */
  const deco = g.region === 'صعيد' || g.region === 'صحراوي' ? 'palm' : (g.region === 'ساحلية' || g.region === 'قناة' ? 'boat' : 'tree');
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI * 2 + 0.7;
    const r = 41 + (k % 3) * 3;
    const dx = c.x + Math.cos(a) * r, dz = c.z + Math.sin(a) * r;
    if (deco === 'palm') {
      cyl(zSolid, 0x8a6a44, dx, 3, dz, 0.35, 6);
      for (let q = 0; q < 4; q++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3, 4), mat(0x3f8f4f));
        leaf.position.set(dx + Math.cos(q * 1.6) * 1.1, 6.6, dz + Math.sin(q * 1.6) * 1.1);
        leaf.rotation.z = Math.cos(q * 1.6); leaf.rotation.x = Math.sin(q * 1.6);
        world.add(leaf);
      }
    } else if (deco === 'boat') {
      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.9, 1.1), mat(0xf2f2f2));
      hull.position.set(dx, 0.6, dz); world.add(hull);
    } else {
      cyl(zSolid, 0x8a6a44, dx, 1.6, dz, 0.28, 3.2);
      sph(zSolid, 0x4f9d4a, dx, 3.8, dz, 1.5);
    }
  }
  /* ناس ماشية بلبس المحافظة (لبس مؤقت لحد مكتبة اللبس) */
  const cloth = CLOTHES[CLOTHES_BY_GOV[g.id] || 'fallah'] || CLOTHES._default;
  const kinds = ['man', 'woman', 'child'];
  for (let k = 0; k < 15; k++) {
    const kind = kinds[k % 3];
    const geo = pedZoneGeo(kind, cloth);
    const m = new THREE.Mesh(geo, pedMat);
    m.castShadow = true;
    const alongX = k >= 3 && k % 3 === 0;
    const off = 1.2 + (k % 3) * 1.1;
    const fx = k < 3 ? [c.x - 1.6, c.x + 1.4, c.x + 0.3][k] : c.x + (k % 2 ? off + 2 : -off - 2);
    const fz = k < 3 ? 0 : c.z + 6 + (k % 4) * 9;
    /* v17.49: كان بيفضل على (0,0,0) فـupdatePeds يخفيه قبل ما يحسب موقعه — الناس ما كانتش بتظهر */
    m.position.set(alongX ? c.x - 24 : fx, 0, alongX ? fz : c.z + 4);
    world.add(m);
    peds.push({
      mesh: m, axis: alongX ? 'x' : 'z',
      fixed: alongX ? fz : fx,
      from: alongX ? c.x - 24 : c.z + 4, to: alongX ? c.x + 24 : c.z + 70,
      speed: 0.85 + (k % 3) * 0.15, t: (k * 0.11) % 1, dir: 1, flee: 0, zone: g.id,
    });
  }
  RAIL.zones[g.id] = zone;
  /* v17.50: سوق وزحمة + مستشفى + شرطة + مطافي + عربيات أجرة لكل محافظة */
  try { zoneCivic(g, c, cloth, awnings); } catch (e) { console.warn('civic-fail', g.id, e && e.message); }
  try { buildRamadanDeco(c.x, c.z); } catch (e) {}
  return zone;
}
function setPlayerPos(x, z, faceYaw) {
  try {
    walkState.pos.set(x, 0, z);
    if (typeof faceYaw === 'number') {
      walkState.yaw = faceYaw;
      avatar.rotation.y = faceYaw;
    }
  } catch (e) {}
  avatar.position.set(x, 0, z);
  try { if (typeof snapWalkCam === 'function') snapWalkCam(); } catch (e) {}
  if (typeof camSnap === 'function') { try { camSnap(); } catch (e) {} }
}
function teleportToZone(g) {
  const zone = RAIL.zones[g.id];
  if (!zone || !avatar) return;
  const face = 0;
  setPlayerPos(zone.home.x, zone.home.z, face);
  RAIL.cur = g.id;
  try { world.fog.color.set(g.sky); world.fog.near = 70; world.fog.far = 220; } catch (e) {}
  if (typeof camSnap === 'function') { try { camSnap(); } catch (e) {} }
  updateRailHud();
}
function leaveZone() {
  if (!RAIL.cur) return;
  RAIL.cur = null;
  setPlayerPos(RAIL.x, RAIL.z + 9);
  try { world.fog.color.set(SKY); world.fog.near = 110; world.fog.far = 260; } catch (e) {}
  if (typeof camSnap === 'function') { try { camSnap(); } catch (e) {} }
  updateRailHud();
  toast('رجعت سلام سيتي', 1800);
}
function updateRailHud() {
  const bar = document.getElementById('railHud');
  const on = !!RAIL.cur;
  document.body.classList.toggle('zoneOn', on);
  if (!bar) return;
  /* v17.72: شريط «المحافظة / أماكن / خروج» كان بيرجع يظهر فوق شاشة البداية
     لأن checkDiscovery بينده updateRailHud كل ٣٠٠ms */
  const screenOn = ['start', 'intro', 'gender', 'quiz', 'result'].some((k) => {
    const e = el[k]; return e && !e.classList.contains('hidden');
  });
  if (!on || screenOn) { bar.classList.add('hidden'); return; }
  const g = GOV_BY_ID[RAIL.cur];
  bar.classList.remove('hidden');
  bar.querySelector('.rhName').textContent = g ? g.name : '';
  const f = g ? govFoundCount(g.id) : 0;
  bar.querySelector('.rhCount').textContent = g
    ? (f > 0 ? 'اكتشفت ' + ar(f) + ' من ' + ar(g.landmarks.length) + ' معالم' : 'لسه ما اكتشفتش معالم')
    : '';
}

/* ---------- الاكتشاف ---------- */
/* v17.72: تسجيل المعلم في مكان واحد. قبل كده كان مسار المشي بيسجّل،
   ومسار «أماكن → وديني للمكان» بيفتح الكارت من غير ما يسجّل، فالعدّاد
   كان بيفضل «ولا معلم» والكارت بيقول +٣ من غير ما يدي حاجة. */
function markFound(g, lm) {
  if (!g || !lm) return 0;
  const st = railState();
  const key = g.id + ':' + lm.name;
  if (st.found.indexOf(key) >= 0) return 0;
  st.found.push(key);
  points += 3;
  persist(); updateHud();
  return 3;
}
function checkDiscovery() {
  if (!RAIL.cur) return;
  const g = GOV_BY_ID[RAIL.cur];
  const zone = RAIL.zones[RAIL.cur];
  if (!g || !zone || !avatar) return;
  zone.lm.forEach((lm) => {
    const d = Math.hypot(walkState.pos.x - lm.x, walkState.pos.z - lm.z);
    if (d < 8 && markFound(g, lm)) showLandmarkCard(g, lm, 3);
  });
  updateRailHud();
}
const LM_ARCH_TYPES = { temple: 1, mosque: 1, church: 1, fort: 1, pyramid: 1, obelisk: 1, sphinx: 1, dam: 1 };
const LM_TOUR_TYPES = { museum: 1, tower: 1, port: 1, mountain: 1, oasis: 1, bazaar: 1 };
function lmKindAr(lm) {
  const k = lm.kind || (LM_ARCH_TYPES[lm.type] ? 'arch' : (LM_TOUR_TYPES[lm.type] ? 'tour' : 'town'));
  if (k === 'arch') return 'أثري';
  if (k === 'tour') return 'سياحي';
  if (k === 'town') return 'مدينة / مزار';
  return 'معلم';
}
function lmSourceText(lm) {
  const src = lm.src || '';
  if (!src) return '';
  let raw = src.split('/wiki/')[1] || '';
  let t = raw;
  try { t = decodeURIComponent(raw); } catch (e) { t = raw.replace(/%20/g, ' '); }
  t = t.replace(/_/g, ' ').trim();
  if (!t) return '';
  const host = src.indexOf('en.wikipedia') >= 0 ? 'ويكيبيديا الإنجليزية' : 'ويكيبيديا العربية';
  return host + ' — ' + t;
}
function showLandmarkCard(g, lm, pts) {
  const c = document.getElementById('lmCard');
  if (!c) return;
  const src = lmSourceText(lm);
  c.innerHTML = `<div class="lmName">${lm.name}</div>
    <div class="lmGov">${g.name} — ${g.capital} · <b>${lmKindAr(lm)}</b></div>
    <div class="lmNote">${lm.note || ''}</div>
    ${src ? `<div class="lmSrc">المصدر: ${src}</div>` : ''}
    <div class="lmPts">${pts ? '+٣ نقاط' : 'اكتشفته قبل كده'}</div>
    <button class="lmClose" onclick="clearLmCam();document.getElementById('lmCard').classList.add('hidden');var _m=document.getElementById('miniMapWrap');if(_m)_m.classList.remove('lmhide')">تمام</button>`;
  c.classList.remove('hidden');
  const mm = document.getElementById('miniMapWrap'); if (mm) mm.classList.add('lmhide');
  try { lmCamFor(lm); } catch (e) {}
  clearTimeout(showLandmarkCard._t);
  showLandmarkCard._t = setTimeout(() => c.classList.add('hidden'), 14000);
  try { beep(760, 0.1, 'sine', 0.05); beep(980, 0.12, 'sine', 0.05, 0.1); } catch (e) {}
}
/* v17.8: أماكن المحافظة — قائمة قابلة للاختيار */
function openZonePlaces() {
  const g = GOV_BY_ID[RAIL.cur];
  const z = RAIL.zones[RAIL.cur];
  if (!g || !z) { toast('روح لمحافظة الأول', 1800); return; }
  const p = walkState.pos;
  const rows = z.lm.map((l, i) => ({ ...l, i, d: Math.round(Math.hypot(l.x - p.x, l.z - p.z)) })).sort((a, b) => a.d - b.d);
  let html = `<div class="rHead"><button class="rBack" onclick="__game.railClose()">اقفل</button><h2>أماكن ${g.name}</h2></div>
    <div class="rCard"><div class="rLine">دوس على أي مكان وهو يوديك له ويحكيلك عنه. ${ar(rows.length)} مكان.</div></div>`;
  rows.forEach((l) => {
    html += `<button class="rRow" onclick="__game.goZonePlace(${l.i})">
      <span class="rRowN">${l.name}</span>
      <span class="rRowC">${lmKindAr(l)} · ${ar(l.d)} متر</span></button>`;
  });
  html += `<button class="rBtn" onclick="__game.railClose()">تمام</button>`;
  railOpen(html);
}
/* v17.8: كاميرا المعلم — لقطة ثابتة بتشيل المعلم والبلد وراه من غير تصادم */
function lmCamFor(lm, pl) {
  /* v17.8: الكاميرا ورا اللاعب مباشرة — اللاعب باين والمعلم في النص والبلد وراه */
  const p = pl || walkState.pos;
  const dx = lm.x - p.x, dz = lm.z - p.z;
  const d = Math.hypot(dx, dz) || 1;
  const back = 12, up = 3.4;
  const px = p.x - (dx / d) * back, pz = p.z - (dz / d) * back;
  window.__lmCam = { px, py: up, pz, tx: lm.x, ty: 2.0, tz: lm.z };
  return window.__lmCam;
}
function clearLmCam() { window.__lmCam = null; }
try { window.clearLmCam = clearLmCam; } catch (e) {}   /* v17.56: زرار «تمام» في كارت المعلم بينده عليها من onclick عالمي */
function goZonePlace(i) {
  const z = RAIL.zones[RAIL.cur];
  if (!z || !z.lm[i]) return;
  const lm = z.lm[i];
  /* v17.8: ندوّر على مكان واقف فيه اللاعب ويشوف المعلم والبلد من غير حواجز */
  const free = (x, zz, pad) => { try { return (collidersAt(x, zz, pad) || []).length === 0; } catch (e) { return true; } };
  const clearLine = (x, zz) => {
    for (let t = 2; t <= 7; t++) {
      const sx = x + (lm.x - x) * t / 9, sz = zz + (lm.z - zz) * t / 9;
      if (!free(sx, sz, 0.5)) return false;
    }
    return true;
  };
  let best = null;
  /* v17.8: اللاعب يقف برّه المعلم (ناحي البلد مش جوه) — البلد تبان ورا المعلم */
  const outA = Math.atan2(lm.z - z.cz, lm.x - z.cx);
  for (const d of [24, 21, 27, 18]) {
    const px0 = lm.x + Math.cos(outA) * d, pz0 = lm.z + Math.sin(outA) * d;
    if (free(px0, pz0, 2.0)) { best = { px: px0, pz: pz0, c: 0 }; break; }
  }
  for (let a = 0; a < 16 && !best; a++) {
    const ang = a * Math.PI / 8;
    for (const d of [28, 24, 32, 20, 34]) {
      const px = lm.x + Math.cos(ang) * d, pz = lm.z + Math.sin(ang) * d;
      if (!free(px, pz, 2.2)) continue;
      /* مكان الكاميرا ورا اللاعب لازم يبقى فاضي كمان */
      const cx2 = px + (px - lm.x) / d * 4, cz2 = pz + (pz - lm.z) / d * 4;
      if (!free(cx2, cz2, 1.6)) continue;
      if (!clearLine(px, pz)) continue;
      const toCenter = Math.hypot(px - z.cx, pz - z.cz);
      if (!best || toCenter < best.c) best = { px, pz, c: toCenter };
      break;
    }
  }
  const px = best ? best.px : lm.x + Math.cos(outA) * 24, pz = best ? best.pz : lm.z + Math.sin(outA) * 24;
  const yaw = Math.atan2(lm.x - px, lm.z - pz);
  setPlayerPos(px, pz, yaw);
  railClose();
  try { camSnap(); } catch (e) {}
  lmCamFor(lm, { x: px, z: pz });
  const g = GOV_BY_ID[RAIL.cur];
  const pts = markFound(g, lm);
  updateRailHud();
  setTimeout(() => { if (g) showLandmarkCard(g, lm, pts); }, 500);
}

/* ---------- معالم مصر ---------- */
function openEgypt() {
  loadGovs().then(() => {
    const st = railState();
    let html = `<div class="rHead"><button class="rBack" onclick="__game.openRail()">رجوع</button><h2>معالم مصر</h2></div>
      <div class="rCard"><div class="rStats"><span>محافظات زرتها: <b>${st.visited.length ? ar(st.visited.length) + ' من ' + ar(GOVS.length) : 'ولا محافظة'}</b></span>
      <span>معالم اكتشفتها: <b>${govTotalFound() ? ar(govTotalFound()) + ' من ' + ar(allLandmarks()) : 'ولا معلم'}</b></span></div></div>`;
    REGIONS.forEach((rg) => {
      const list = GOVS.filter((g) => g.region === rg);
      if (!list.length) return;
      html += `<div class="rReg">${REGION_AR[rg] || rg}</div>`;
      list.forEach((g) => {
        const seen = st.visited.indexOf(g.id) >= 0;
        const f = govFoundCount(g.id);
        html += `<div class="rRow ro"><span class="rRowN">${seen ? '✓ ' : ''}${g.name}</span>
          <span class="rRowC">${f ? ar(f) + ' من ' + ar(g.landmarks.length) + ' معلم' : (seen ? 'لسه ما اكتشفتش' : 'ما زرتهاش')}</span></div>`;
      });
    });
    railOpen(html);
  });
}

/* ---------- وضع سواقة القطر ---------- */
/* ---------- v17.7: مطارات + تذاكر طيران + هليكوبتر ---------- */
const AIRLINES = ['مصر للطيران', 'فلاي إن', 'النيل للطيران', 'إير كايرو', 'المصرية العالمية'];
function airportName(g) {
  if (!g) return 'مطار';
  if (g.airport) return g.airport;             /* مطار حقيقي موجود */
  return 'مهبط ' + g.name;                      /* مفيش مطار حقيقي: مهبط صغير */
}
function airSign(text, x, y, z) {
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 224;
  const q = cv.getContext('2d');
  q.fillStyle = '#12212e'; q.fillRect(0, 0, 1024, 224);
  q.strokeStyle = '#ffd75e'; q.lineWidth = 10; q.strokeRect(8, 8, 1008, 208);
  q.fillStyle = '#ffd75e'; q.textAlign = 'center'; q.textBaseline = 'middle';
  q.font = 'bold 92px "Noto Naskh Arabic", system-ui, sans-serif';
  q.fillText(text, 512, 116);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(13, 2.8), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(x, y, z); world.add(m);
  return m;
}
function zoneAirport(g, c) {
  const ax = c.x - 26, az = c.z + 80;
  box(zSolid, 0x4a4a52, ax, 0.08, az, 36, 0.05, 7.2);            /* المدرج */
  for (let k = -3; k <= 3; k++) box(zSolid, 0xf2f2f2, ax + k * 5, 0.13, az, 0.5, 0.03, 6.4);
  box(zSolid, 0xf0efe8, ax + 16.5, 5.5, az + 15, 3.2, 11, 3.2);      /* برج المراقبة (يمين في الكادر) */
  box(zGlow, 0x9fd8ff, ax + 16.5, 11.6, az + 15, 4.0, 1.8, 4.0);
  cyl(zSolid, 0xcfd6dc, ax + 16.5, 12.8, az + 15, 0.3, 2.2);
  box(zSolid, 0xe9e3d2, ax + 8, 2.2, az + 9, 11, 4.4, 5);         /* مبنى الركاب */
  box(zSolid, 0xb8b2a2, ax + 8, 4.5, az + 9, 12, 0.4, 6);
  /* شبابيك وباب المبنى على الجهة اللي اللاعب جاي منها */
  for (let w2 = -2; w2 <= 2; w2++) box(zGlow, 0xbfe6ff, ax + 8 + w2 * 2, 2.9, az + 6.42, 1.5, 1.1, 0.1);
  box(zSolid, 0x3f5f8f, ax + 8, 1.2, az + 6.4, 2.2, 2.4, 0.14);   /* الباب */
  box(zSolid, 0xd94f4f, ax + 4.2, 3.9, az + 6.35, 2.6, 0.5, 0.12); /* لافتة حمرا صغيرة */
  /* طيارة واقفة على المدرج */
  try {
    const px = ax - 3, pz = az + 2;
    cyl(zSolid, 0xf4f6f8, px, 1.9, pz, 1.0, 12, Math.PI / 2);          /* جسم الطيارة */
    box(zSolid, 0xdfe6ee, px, 1.9, pz, 5.6, 0.5, 11.5);                  /* الجنحان */
    box(zSolid, 0x2f6fb0, px, 3.1, pz + 4.6, 0.4, 1.6, 1.6);            /* الدفة */
    cyl(zSolid, 0x9aa4ae, px - 1.1, 0.7, pz - 2.6, 0.35, 0.9);
    cyl(zSolid, 0x9aa4ae, px + 1.1, 0.7, pz - 2.6, 0.35, 0.9);
    cyl(zSolid, 0x9aa4ae, px - 1.1, 0.7, pz + 2.2, 0.35, 0.9);
    cyl(zSolid, 0x9aa4ae, px + 1.1, 0.7, pz + 2.2, 0.35, 0.9);
    addCollider(px, pz, 6, 11);
  } catch (e) {}
  /* ٤ ناس واقفين قدام المبنى */
  const pcols = [0x2f6fb0, 0xd9a03f, 0x3f8f6f, 0xc85a5a];
  for (let i = 0; i < 4; i++) {
    const hx2 = ax + 4 + i * 2.4, hz2 = az + 4.6;
    cyl(zSolid, pcols[i], hx2, 0.9, hz2, 0.34, 1.8);
    sph(zSolid, 0xe8c9a0, hx2, 2.05, hz2, 0.3);
  }
  const nm = airportName(g);
  try {
    const sg = airSign(nm, ax + 8, 6.6, az + 6.2);
    sg.rotation.y = Math.PI;                                       /* اللافتة تبان للاعب الجاي */
  } catch (e) {}
  /* المدينة باينة ورا المطار */
  for (let b2 = 0; b2 < 6; b2++) {
    const bx = ax + (b2 - 2.5) * 7.5, bz = az + 26 + (b2 % 2) * 5, bh = 6 + (b2 % 3) * 2.5;
    box(zSolid, [0xefe4cc, 0xf7f2e6, 0xdcd3bd][b2 % 3], bx, bh / 2, bz, 6, bh, 6);
    box(zGlow, 0xbfe6ff, bx, bh * 0.62, bz - 3.05, 1.2, 1.0, 0.1);
  }
  /* هناجر ونخل على جنب المدرج */
  box(zSolid, 0xb8bec6, ax - 19, 2.6, az + 4, 9, 5.2, 7);
  for (let t2 = 0; t2 < 4; t2++) {
    const tx2 = ax + 22 + (t2 % 2) * 3, tz2 = az + 14 + t2 * 5;
    cyl(zSolid, 0x8a6a44, tx2, 2.4, tz2, 0.3, 4.8);
    sph(zSolid, 0x3f8f4f, tx2, 5.2, tz2, 1.5);
  }
  addCollider(ax + 16.5, az + 15, 3.2, 3.2); addCollider(ax + 8, az + 9, 11, 5);
  return { x: ax + 8, z: az + 14, name: nm };
}
function airPick(kind) {
  if (!GOVS) { loadGovs().then(() => airPick(kind)); return; }
  const heli = kind === 'heli';
  let html = `<div class="rHead"><button class="rBack" onclick="__game.openRail()">رجوع</button><h2>${heli ? '🚁 هليكوبتر' : '✈️ طيران'}</h2></div>
    <div class="rCard"><div class="rLine">${heli
      ? 'الهليكوبتر بتطلع من سطح بيتك وتنزّلك في أي محافظة، وتنزل في أي مكان مش لازم مطار.'
      : 'الطيارة بتسافر من مطار لمطار بس. تذكرة بفلوس، والطيارة بتنزل في المطار.'}</div>
      <div class="rStats"><span>معاك: <b>${ar(wallet)} جنيه</b></span><span>من: <b>${GOV_BY_ID[railHome()] ? GOV_BY_ID[railHome()].name : 'سلام سيتي'}</b></span></div></div>`;
  const here = railHome();
  GOVS.forEach((g) => {
    if (g.id === here) return;            /* v17.9: مفيش تذكرة للمحافظة اللي هو فيها */
    const hops = Math.max(1, (routeBetween(railHome(), g.id) || [0, 0]).length - 1);
    const price = heli ? 25 : 18 + hops * 8;
    const poor = wallet < price;
    html += `<button class="rRow${poor ? ' poor' : ''}" ${poor ? 'disabled' : ''} onclick="__game.airTravel('${g.id}','${kind}')">
      <span class="rRowN">${heli ? '🚁' : '✈️'} ${g.name}</span>
      <span class="rRowC">${heli ? 'هليكوبتر' : airportName(g)} · ${ar(price)} جنيه${poor ? ' — مش معاك' : ''}</span></button>`;
  });
  railOpen(html);
}
function airTravel(id, kind) {
  if (!GOVS) { loadGovs().then(() => airTravel('' + id + '', kind)); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const heli = kind === 'heli';
  const hops = Math.max(1, (routeBetween(railHome(), id) || [0, 0]).length - 1);
  const price = heli ? 25 : 18 + hops * 8;
  if (wallet < price) { toast((heli ? 'الهليكوبتر' : 'التذكرة') + ' بـ ' + ar(price) + ' جنيه — فلوسك مش كفاية', 2600); return; }
  wallet -= price; try { saveMoney(); } catch (e) {} updateMoneyHud();
  const airline = AIRLINES[(hops + id.length) % AIRLINES.length];
  railOpen(`
    <div class="rHead"><h2>${heli ? 'في الجو' : 'على المدرج'}</h2></div>
    <div class="rAir ${heli ? 'heli' : 'plane'}"><div class="rSky"></div><i class="rCraft">${heli ? '🚁' : '✈️'}</i></div>
    <div class="rCard">
      <div class="rLine">${heli ? 'طالع من سطح البيت' : 'الطيارة بتقلع من ' + airportName(GOV_BY_ID[railHome()] || g)} — <b>${airline}</b></div>
      <div class="rTo">رايحين: <b>${g.name}</b> ${heli ? '(هننزل في أي مكان)' : '— ' + airportName(g)}</div>
      <div class="rStats"><span>المدة: <b>${ar(heli ? 12 : 35 + hops * 8)} دقيقة</b></span><span>دفعت: <b>${ar(price)} جنيه</b></span></div>
    </div>
  `);
  setTimeout(() => { airArrive(id, heli); }, heli ? 3200 : 4000);
}
function airArrive(id, heli) {
  const g = GOV_BY_ID[id];
  if (!g) return;
  try { exitRoomForTravel(); } catch (e) {}
  buildZone(g);
  railClose();
  const st = railState();
  st.at = id; persist();
  const zone = RAIL.zones[id];
  RAIL.cur = id;
  if (!heli && zone.air) {
    /* v17.8: ندوّر على مكان فاضي قدام المطار — كان بينزل جوه بيوت */
    const freeAt = (x, zz) => { try { return !pointInSolid(x, zz, 0.6); } catch (e) { return true; } };
    let sx = zone.air.x, sz = zone.air.z - 30;
    outer: for (const dz of [30, 26, 34, 22, 38, 18]) {
      for (const dx of [6, 0, 12, -6, 18, -12, 24]) {
        const tx2 = zone.air.x + dx, tz2 = zone.air.z - dz;
        if (freeAt(tx2, tz2) && freeAt(tx2, tz2 - 5.5) && freeAt(tx2, tz2 + 4)) { sx = tx2; sz = tz2; break outer; }
      }
    }
    setPlayerPos(sx, sz, 0);
    /* v17.9: لقطة نزول من فوق — الطيارة والبرج والمبنى واللافتة كلهم في الكادر */
    try {
      const ax = zone.air.x - 8, az = zone.air.z - 14;
      const v = { px: ax + 7, py: 25, pz: az - 34, tx: ax + 7, ty: 3, tz: az + 6 };
      setTimeout(() => {
        window.__lmCam = v;
        const mmw = document.getElementById('miniMapWrap'); if (mmw) mmw.classList.add('lmhide');
        setTimeout(() => {
          if (window.__lmCam === v) window.__lmCam = null;
          if (mmw) mmw.classList.remove('lmhide');
        }, 5200);
      }, 700);
    } catch (e) {}
  }
  else if (heli) {
    /* v17.72: الهليكوبتر كانت بتنزل على (المركز −١٢/+١٤) — أرض فاضية من غير شوارع
       ولا بيوت في الكادر. بقت تنزل على نقطة الوصول (تقاطع شوارع المحافظة). */
    const hx = (zone.home ? zone.home.x : zone.cx) + 4, hz = (zone.home ? zone.home.z : zone.cz) + 4;
    setPlayerPos(hx, hz, 0);
  }
  else setPlayerPos(zone.cx, zone.cz, Math.PI);
  try { world.fog.color.set(g.sky); world.fog.near = 70; world.fog.far = 220; } catch (e) {}
  updateRailHud();
  try { if (__game.camSnap) __game.camSnap(); } catch (e) {}
  const first = st.visited.indexOf(id) < 0;
  if (first) { st.visited.push(id); points += 5; persist(); updateHud(); }
  toast((heli ? 'هبطت في ' : 'وصلت مطار ') + g.name + (first ? ' — خدت ٥ نقاط' : ''), 2400);
}
function roadPick(id) {
  if (!GOVS) { loadGovs().then(() => roadPick('' + id + '')); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const path = routeBetween(railHome(), id) || [railHome(), id];
  const hops = Math.max(1, path.length - 1);
  railOpen(`
    <div class="rHead"><button class="rBack" onclick="__game.railGovList()">رجوع</button><h2>بالعربية — ${g.name}</h2></div>
    <div class="rCard"><div class="rLine">تطلع من ${GOV_BY_ID[railHome()] ? GOV_BY_ID[railHome()].name : 'سلام سيتي'} بالعربية.</div>
      <div class="rStats"><span>المسافة: <b>${ar(hops * 85)} كم</b></span><span>بنزين: <b>${ar(Math.round(fuel))}٪</b></span><span>معاك: <b>${ar(wallet)} جنيه</b></span></div></div>
    <button class="rBtn gold" onclick="__game.roadTravel('${g.id}','farm')">الطريق الزراعي</button>
    <button class="rBtn" onclick="__game.roadTravel('${g.id}','desert')">الطريق الصحراوي</button>
  `);
}
const ROAD = { on: false, id: null, kind: 'farm', leg: 0, legs: 2, timer: null };
function roadTravel(id, kind) {
  if (!GOVS) { loadGovs().then(() => roadTravel('' + id + '', kind)); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  ROAD.on = true; ROAD.id = id; ROAD.kind = kind; ROAD.leg = 0;
  const path = routeBetween(railHome(), id) || [railHome(), id];
  ROAD.legs = Math.max(1, path.length - 1);
  roadLeg();
}
function roadLeg() {
  if (!ROAD.on) return;
  const g = GOV_BY_ID[ROAD.id];
  const farm = ROAD.kind === 'farm';
  ROAD.leg += 1;
  const total = ROAD.legs;
  const distLeft = Math.max(0, (total - ROAD.leg + 1) * 85);
  railOpen(`
    <div class="rHead"><h2>على الطريق ${farm ? 'الزراعي' : 'الصحراوي'}</h2></div>
    <div class="rTravel road ${farm ? 'farm' : 'desert'}"><div class="rScenery"><div class="rSky"></div><div class="rHills"></div><div class="rRoad"></div><div class="rCar"></div></div></div>
    <div class="rCard"><div class="rLine">رايحين <b>${g.name}</b> — باقي ${ar(distLeft)} كم</div>
      <div class="rStats"><span>الطريق: <b>${farm ? 'زراعي' : 'صحراوي'}</b></span><span>بنزين: <b>${ar(Math.round(fuel))}٪</b></span></div></div>
    ${fuel < 25 ? '<button class="rBtn gold" onclick="__game.roadFuel()">قف في بنزينة وفوّل</button>' : ''}
    <button class="rBtn ${fuel < 25 ? '' : 'gold'}" onclick="__game.roadNext()">كمّل السواقة</button>
  `);
}
function roadFuel() {
  const price = 15;
  if (wallet < price) { toast('التفويلة بـ ' + ar(price) + ' جنيه — فلوسك مش كفاية', 2400); return; }
  wallet -= price; try { saveMoney(); } catch (e) {}
  fuel = 100;
  try { updateFuelHud(); } catch (e) {}
  updateMoneyHud();
  toast('فوّلت العربية — ' + ar(price) + ' جنيه', 2000);
  roadLeg();
}
function roadNext() {
  if (!ROAD.on) return;
  if (ROAD.leg >= ROAD.legs) {
    const id = ROAD.id; ROAD.on = false;
    arriveGov(id);
    return;
  }
  roadLeg();
}
function railCabPick() {
  if (!GOVS) { loadGovs().then(() => railCabPick()); return; }
  let html = `<div class="rHead"><button class="rBack" onclick="__game.openRail()">رجوع</button><h2>سواقة القطر</h2></div>
    <div class="rCard"><div class="rLine">اختار محافظة واقعد في الكابينة. لازم توقف عند الرصيف.</div></div>`;
  GOVS.forEach((g) => {
    html += `<button class="rRow" onclick="__game.railCab('${g.id}')"><span class="rRowN">${g.name}</span><span class="rRowC">${g.capital}</span></button>`;
  });
  railOpen(html);
}
const CAB = { speed: 0, dist: 400, on: false, gov: null, timer: null, path: [], i: 0 };
function railCab(id) {
  if (!GOVS) { loadGovs().then(() => railCab('' + id + '')); return; }
  const g = GOV_BY_ID[id];
  if (!g) return;
  const path = routeBetween(railHome(), id) || [railHome(), id];
  CAB.path = path; CAB.i = 0; CAB.gov = id; CAB.on = true; CAB.speed = 0; CAB.thr = 0; CAB.brk = 0;
  cabLeg();
}
function cabLeg() {
  const toId = CAB.path[CAB.i + 1];
  const toG = GOV_BY_ID[toId];
  if (!toG) { railCabEnd(); return; }
  const isLast = CAB.i + 1 === CAB.path.length - 1;
  CAB.dist = 300 + CAB.i * 40; CAB.done = false; CAB.speed = 0;
  railOpen(`
    <div class="rHead"><button class="rBack" onclick="__game.railCabEnd()">اقفل</button><h2>كابينة القطر — ${GOV_BY_ID[CAB.gov].name}</h2></div>
    <div class="rCard"><div class="rLine">المحطة الجاية: <b>${toG.name}</b> ${isLast ? '(آخر محطة)' : '(محطة ' + ar(CAB.i + 2) + ' من ' + ar(CAB.path.length) + ')'}</div></div>
    <div class="cab"><div class="cabView"><div class="cabRail"></div><div class="cabPole p1"></div><div class="cabPole p2"></div><div class="cabPole p3"></div></div>
      <div class="cabDash"><div class="cabSpeed"><b id="cabSpd">٠</b><span class="cabUnit">كم/س</span></div>
        <div class="cabDist"><span class="cabLbl">الرصيف</span> <b id="cabDist">${ar(CAB.dist)}</b><span class="cabUnit">م</span></div>
        <div class="cabGauge"><i id="cabBar"></i></div></div></div>
    <div class="cabBtns">
      <button id="cabThr" onpointerdown="__game.cabThrottle(1)" onpointerup="__game.cabThrottle(0)" onpointerleave="__game.cabThrottle(0)">زوّد السرعة</button>
      <button id="cabBrk" onpointerdown="__game.cabBrake(1)" onpointerup="__game.cabBrake(0)" onpointerleave="__game.cabBrake(0)">فرامل</button>
      <button class="cabHorn" onclick="__game.cabHorn()">الكلاكس</button>
    </div>
    <div id="cabMsg" class="cabMsg">ابدأ التسريع… محطة ${toG.name} على بعد ${ar(CAB.dist)} متر</div>
  `);
  if (CAB.timer) clearInterval(CAB.timer);
  CAB.timer = setInterval(cabTick, 100);
}
function cabThrottle(v) { CAB.thr = v; }
function cabBrake(v) { CAB.brk = v; }
function cabHorn() { try { beep(420, 0.3, 'square', 0.07); } catch (e) {} }
function cabTick() {
  if (!CAB.on) { clearInterval(CAB.timer); return; }
  const acc = CAB.thr ? 9 : 0;
  const dec = CAB.brk ? 16 : 1.6;
  CAB.speed = Math.max(0, Math.min(120, CAB.speed + (acc - dec) * 0.1));
  CAB.dist = Math.max(0, CAB.dist - CAB.speed * 0.1 * 0.6);
  const spd = document.getElementById('cabSpd');
  const dst = document.getElementById('cabDist');
  const bar = document.getElementById('cabBar');
  const msg = document.getElementById('cabMsg');
  if (spd) spd.textContent = ar(Math.round(CAB.speed));
  if (dst) dst.textContent = ar(Math.round(CAB.dist));
  if (bar) bar.style.width = Math.min(100, Math.round(CAB.speed / 1.2)) + '%';
  if (!msg) { clearInterval(CAB.timer); return; }
  if (CAB.dist <= 0 && !CAB.done) {
    CAB.done = true;
    clearInterval(CAB.timer);
    const toG = GOV_BY_ID[CAB.path[CAB.i + 1]];
    if (CAB.speed <= 12) {
      msg.textContent = 'وقفت صح ✓ — محطة ' + toG.name;
      const isLast = CAB.i + 1 === CAB.path.length - 1;
      setTimeout(() => {
        if (!CAB.on) return;
        if (isLast) { CAB.on = false; arriveGov(CAB.gov); }
        else { CAB.i += 1; cabLeg(); }
      }, 1300);
    } else {
      msg.textContent = 'عدّيت محطة ' + toG.name + ' بسرعة — ارجع بالفرامل وجرب تاني';
      CAB.dist = 60; CAB.done = false;
      CAB.timer = setInterval(cabTick, 100);
    }
  } else if (CAB.speed > 0) {
    msg.textContent = CAB.speed > 40 ? 'فرمل… السرعة عالية' : 'فرمل… قرّب من المحطة';
  }
}
function railCabEnd() {
  CAB.on = false;
  if (CAB.timer) clearInterval(CAB.timer);
  openRail();
}

/* واجهة المحطة: ربط الدوال + فحص الاكتشاف */
Object.assign(window.__game, {
  openRail, railClose, railGovList, railTicket, railPlatform, railTravel, openEgypt,
  railCabPick, railCab, railCabEnd, cabThrottle, cabBrake, cabHorn, leaveZone, railGetOff, railNext,
  routeBetween, railLines: () => LINES, railBuy, ticketPrice, roadPick, roadTravel, roadFuel, roadNext,
  airPick, airTravel, airportName, openZonePlaces, goZonePlace, showLandmarkCard,
});
setInterval(() => { try { checkDiscovery(); } catch (e) {} }, 300);
