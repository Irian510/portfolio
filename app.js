/* ============================================================
   Irian · 作品集 —— 光盘序列交互
   交互：拖拽 / 滚轮 / 键盘切换，点击进入详情，详情进入作品
   ============================================================ */

const WORKS = [
  {
    no: '01',
    title: '凌晨三点的证词',
    en: 'TESTIMONY AT 03:00',
    type: '交互网页 · 翻页叙事',
    year: '2026',
    tech: 'HTML / CSS / JavaScript',
    role: '独立完成 · 视觉与开发',
    lines: ['凌晨三点', '的证词'],
    tone: '#c8321e',
    typeInk: '#1a0f0d',
    typeWord: '03:00',
    desc:
      '以《喜鹊谋杀案》片头的档案式叙事为视觉母本，把睡眠周期、熬夜代价与补觉悖论做成六页翻页式「证词」。字面意义上的红黑白极简，配三类转场：红色色块擦除、闪白硬切、正负形翻转。最后一页是一块可拖动的双指针睡眠钟，选定入睡与起床时间后跨午夜自动按次日结算，输出风险等级与三条建议。',
    notes: ['把科普做成一场审讯。', '六页状态机，无框架手写。'],
    embed: 'local',
    href: 'works/sleep/index.html'
  },
  {
    no: '02',
    title: '不可见的凝视',
    en: 'THE INVISIBLE GAZE',
    type: '3D 交互实验',
    year: '2026',
    tech: 'Three.js / WebGL',
    role: '独立完成 · 概念与开发',
    lines: ['不可见的', '凝视'],
    tone: '#101014',
    typeInk: '#efece6',
    typeWord: 'PANOPTICON',
    desc:
      '以福柯的全景敞视主义为理论底座，用 Three.js 搭出环形监狱的几何模型：中央瞭望塔持续发光，囚室沿圆周排布。你拖动视角的每一刻，都在复现「被看见但看不见对方」的结构性压力——凝视不是某个人的目光，而是空间本身。',
    notes: ['理论不是配图，是机制。', '单页 Three.js，自包含。'],
    embed: 'local',
    href: 'works/panopticism/index.html'
  },
  {
    no: '03',
    title: '长安十二时辰',
    en: 'THE LONGEST DAY',
    type: '主题单页 · 六个章节',
    year: '2026',
    tech: 'HTML / CSS / JavaScript',
    role: '独立完成 · 内容与视觉',
    lines: ['长安', '十二时辰'],
    cover: 'assets/covers/changan.jpg',
    desc:
      '以《长安十二时辰》里靖安司的案牍库为设定做的主题单页：十二时辰、一百零八坊、望楼信令、人物志、成片与上元灯火六个章节。逐时辰配画面与内嵌成片，整站手写 HTML / CSS / JS，没有用框架。',
    notes: ['把一部剧拆成一套档案。', '内嵌成片，逐时辰推进。'],
    embed: 'local',
    href: 'works/changan/index.html'
  },
  {
    no: '04',
    title: '弹性大头',
    en: 'ELASTIC FACE',
    type: 'WebGL 肖像 · 作品集',
    year: '2026',
    tech: 'WebGL / 弹簧物理',
    role: '独立完成 · 视觉与开发',
    lines: ['弹性', '大头'],
    cover: 'assets/covers/elastic.jpg',
    desc:
      '复刻 rameerez.com 的版式语言，套进自己的弹性大头作品：首屏是一张可拖拽的 WebGL 肖像，按住脸颊拉扯会形变、回弹、贴肤泛红，眼睛跟着鼠标看向四个方向；下方接作品墙与文章。原生 WebGL 网格加弹簧物理，整站单文件，零依赖。',
    notes: ['按住脸，它会有反应。', '单文件四兆，零依赖。'],
    embed: 'local',
    href: 'works/elastic/index.html'
  },
  {
    no: '05',
    title: '黄仁勋事件',
    en: 'THE HUANG AFFAIR',
    type: '事件分析 · 三层楼框架',
    year: '2026',
    tech: '长文 / 时间线 / 数据可视化',
    role: '独立完成 · 研究与写作',
    lines: ['黄仁勋', '事件'],
    cover: 'assets/covers/huang.jpg',
    desc:
      '从 11 月 3 日中期选举到 14 日请愿复职，把这十一天放回权力结构里看：阶段一放风与引爆，阶段二生产关系清理门户，阶段三上层建筑重新瓜分版图。结论是——关联事件不按时间摆，按楼层摆；私德只是这场结算得以公开进行的形式。',
    notes: ['不按时间摆，按楼层摆。', '十一天，三层结构。'],
    embed: 'external',
    href: 'https://irian510.github.io/blog/posts/huang-resignation/'
  },
  {
    no: '06',
    title: '莫奈的光',
    en: 'TWENTY TIMES A DAY',
    type: '艺术长文 · 交互解读',
    year: '2026',
    tech: 'Astro / 交互组件',
    role: '独立完成 · 研究与设计',
    lines: ['莫奈', '的光'],
    cover: 'assets/covers/monet.jpg',
    desc:
      '从一场被嘲笑的日出，到橘园里的两个椭圆厅：莫奈用四十年证明，他画的从来不是草垛或教堂，而是光落在它们身上的那几分钟。文章配四个交互组件——干草堆序列画廊、调色板对照、视力模拟切换、理解小测。',
    notes: ['他画的不是草垛，是那几分钟。', '四个交互组件，非插图。'],
    embed: 'external',
    href: 'https://irian510.github.io/blog/posts/monet-light/'
  },
  {
    no: '07',
    title: '纳兰性德',
    en: 'NALAN XINGDE',
    type: 'AI 影像短片',
    year: '2026',
    tech: '生成式影像 / 自动化剪辑',
    role: '独立完成 · 脚本到成片',
    lines: ['纳兰', '性德'],
    cover: 'assets/covers/nalan.jpg',
    desc:
      '把纳兰性德的生平拆成八个画面节点，先用提示词批量生成分镜图，再逐段生成动态镜头，最后按字幕轨自动拼接成片。脚本、画面描述、视频提示词、成片四条流水线都留在项目里，可复现。',
    notes: ['八帧一生，自动剪成。', '从提示词到成片全流程。'],
    embed: 'video',
    href: 'works/nalan/nalan.mp4'
  }
];

/* 英文文案层：与中文并行的一套编辑语，制造目录册的语感 */
const EN = {
  '01': {
    note: 'A SIX-CHAPTER TESTIMONY ON SLEEP',
    desc:
      'Built as a case file: six screens, three transitions, and a clock you can drag. The argument is not that sleep matters — it is that the night keeps records.'
  },
  '02': {
    note: 'AN ARCHITECTURE OF BEING SEEN',
    desc:
      'A panopticon rebuilt in WebGL. The tower never shows itself; you only feel the light. Theory here is a spatial condition, not an illustration.'
  },
  '03': {
    note: 'TWELVE HOURS, ONE HUNDRED AND EIGHT WARDS',
    desc:
      "An archive of Chang'an assembled ward by ward and hour by hour — signal towers, roster, the film, and the lantern night."
  },
  '04': {
    note: 'A PORTRAIT THAT ANSWERS TO TOUCH',
    desc:
      'One HTML file, no libraries. Press the cheek and the mesh deforms, springs back, flushes — the surface remembers the gesture.'
  },
  '05': {
    note: 'ELEVEN DAYS, THREE FLOORS',
    desc:
      'Not a scandal but a settlement: ideology opens the road, production relations clear the house, the superstructure redraws the map.'
  },
  '06': {
    note: 'LIGHT AS THE ONLY SUBJECT',
    desc:
      'Monet painted the same haystack twenty-five times because the subject was never the haystack. Four interactive studies follow the light instead.'
  },
  '07': {
    note: 'EIGHT FRAMES, ONE LIFE',
    desc:
      'A short life compressed into eight generated frames, then stitched into motion by script rather than by hand.'
  }
};

WORKS.forEach((w) => {
  const e = EN[w.no] || {};
  w.note = e.note || '';
  w.enDesc = e.desc || '';
});

/* ---------------- 音轨 ----------------
   文件放在 assets/audio/ 下，名字必须和这里一致。
   start / end 是该曲的「高潮段」起止秒数：end 为 0 表示放整首、自然循环。 */
const AUDIO = {
  '01': { file: '01-testimony.mp3', start: 0, end: 0 },  // The Other Side of Paradise —— 高潮段
  '02': { file: '02-we-never.mp3',  start: 0, end: 0 },  // We Never —— 整首
  '03': { file: '03-changan.mp3',   start: 0, end: 0 },  // 清平乐·禁庭春昼 —— 高潮段
  '04': { file: '04-yong.mp3',      start: 0, end: 0 },  // 踊 / Ado —— 整首
  '05': { file: '05-exodus.mp3',    start: 0, end: 0 },  // 出埃及记 —— 高潮段
  '06': { file: '06-moonlight.mp3', start: 0, end: 0 },  // 月光奏鸣曲第一乐章 —— 高潮段
  '07': { file: '07-lan.mp3',       start: 0, end: 0 }   // 知否片头曲「兰」—— 整首
};

/* ---------------- 元素 ---------------- */
const orbit = document.getElementById('orbit');
const stage = document.getElementById('stage');
const discsRoot = document.getElementById('discs');
const numeral = document.getElementById('numeral');
const metaEl = document.getElementById('meta');
const metaTitle = document.getElementById('metaTitle');
const metaEn = document.getElementById('metaEn');
const metaRows = document.getElementById('metaRows');
const metaNote = document.getElementById('metaNote');
const noteA = document.getElementById('noteA');
const metaKicker = document.getElementById('metaKicker');
const detail = document.getElementById('detail');
const detailStack = document.getElementById('detailStack');
const detailDesc = document.getElementById('detailDesc');
const detailSpec = document.getElementById('detailSpec');
const detailOpen = document.getElementById('detailOpen');
const detailNo = document.getElementById('detailNo');
const viewer = document.getElementById('viewer');
const viewerStage = document.getElementById('viewerStage');
const viewerTitle = document.getElementById('viewerTitle');
const viewerExternal = document.getElementById('viewerExternal');
const about = document.getElementById('about');
const docs = document.getElementById('docs');
const cursor = document.getElementById('cursor');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- 数据渲染 ---------------- */
const discEls = WORKS.map((w, i) => {
  const el = document.createElement('article');
  el.className = 'disc' + (w.cover ? '' : ' disc--type');
  el.dataset.index = String(i);
  el.setAttribute('role', 'button');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', w.title);

  if (w.cover) {
    el.style.setProperty('--img', `url("${w.cover}")`);
  } else {
    el.style.setProperty('--tone', w.tone);
    el.style.setProperty('--type-ink', w.typeInk);
  }

  /* 厚度：8 层薄片沿 Z 轴堆叠，倾斜时露出盘侧 */
  const layers = Array.from(
    { length: 8 },
    (_, k) => `<i class="disc-layer" style="transform:translateZ(${-(k + 1) * 2}px)"></i>`
  ).join('');

  el.innerHTML = `
    <div class="disc-spin">
      ${layers}
      <div class="disc-face">${w.cover ? '' : `<span class="disc-type-word">${w.typeWord}</span>`}</div>
      <div class="disc-hub"></div>
      <span class="disc-label">${w.no} — ${w.en}</span>
    </div>
    <div class="disc-gloss"></div>
    <div class="disc-rim"></div>
    <i class="disc-shade" aria-hidden="true"></i>
    <i class="disc-platter" aria-hidden="true"></i>
  `;

  discsRoot.appendChild(el);
  return el;
});

/* 轨道外的刻度数字：标注每张盘在轨道上的位置 */
const tickEls = WORKS.map((w) => {
  const s = document.createElement('span');
  s.className = 'tick mono';
  s.textContent = w.no;
  s.setAttribute('aria-hidden', 'true');
  stage.appendChild(s);
  return s;
});

/* 右栏索引：点一行就转到那张盘 */
const indexRows = document.getElementById('indexRows');
const indexEls = WORKS.map((w, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'idx-row';
  b.innerHTML = `<span class="n mono">${w.no}</span><span>${w.title}</span>`;
  b.addEventListener('click', () => {
    target = i + WORKS.length * Math.round((Math.round(pos) - i) / WORKS.length);
    updateInfo();
  });
  b.addEventListener('pointerenter', () => { hoverIndex = i; });
  b.addEventListener('pointerleave', () => { hoverIndex = -1; });
  indexRows.appendChild(b);
  return b;
});

/* ---------------- 托盘几何 ----------------
   七张盘挂在同一圈椭圆轨道上：正前方（θ=0）最大最近，
   转到背后那几张缩小、压暗，整圈始终可见。 */
const SP = (Math.PI * 2) / WORKS.length;
const G = { cx: 0, cy: 0, rx: 0, ry: 0, dia: 240, sl: 0, st: 0 };

/* 轮播状态（pos 以「张」为单位，可无限累加，取模后才是作品序号） */
let pos = 0;
let target = 0;
let currentIndex = 0;
let dragging = false;
let dragStartX = 0;
let dragStartTarget = 0;
let dragMoved = 0;
let lastX = 0;
let lastT = 0;
let velocity = 0;

/* 镜头与入场状态 */
let intro = 0;
let camX = 0;
let camY = 0;
let camTX = 0;
let camTY = 0;
let hoverIndex = -1;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const mod = (n, m) => ((n % m) + m) % m;
const stepPx = () => G.rx * 0.66;

function measure() {
  const r = stage.getBoundingClientRect();
  const W = r.width || window.innerWidth;
  const H = r.height || window.innerHeight - 56;
  const narrow = W < 820;

  G.dia = narrow ? clamp(H * 0.21, 130, 200) : clamp(H * 0.27, 176, 300);
  G.rx = narrow ? W * 0.30 : clamp(Math.min(W * 0.29, H * 0.43), 230, 470);
  G.ry = narrow ? H * 0.10 : clamp(H * 0.175, 80, 190);
  G.cx = W * 0.5;
  G.cy = H * (narrow ? 0.55 : 0.52);
  G.sl = r.left;
  G.st = r.top;

  document.documentElement.style.setProperty('--disc', G.dia.toFixed(1) + 'px');

  /* 轨道图：把圆按轨道比例拉成椭圆，套住所有盘心 */
  orbit.style.width = (G.rx * 2 + G.dia * 0.16).toFixed(0) + 'px';
  orbit.style.height = (G.ry * 2 + G.dia * 0.16).toFixed(0) + 'px';
  orbit.style.left = G.cx.toFixed(0) + 'px';
  orbit.style.top = G.cy.toFixed(0) + 'px';
}

const smooth = (v) => v * v * (3 - 2 * v);

function render() {
  /* 关键：让渲染位置持续追向目标位置，拖拽时跟手、松手后缓入 */
  const follow = dragging ? 0.5 : 0.12;
  pos += (target - pos) * follow;
  if (Math.abs(target - pos) < 0.0006) pos = target;

  /* 入场：缓慢趋于 1；镜头：跟随鼠标做极轻微的位移 */
  intro = Math.min(1, intro + (1 - intro) * 0.045);
  camX += (camTX - camX) * 0.05;
  camY += (camTY - camY) * 0.05;

  const cx = G.cx + camX * 10;
  const cy = G.cy + camY * 8;
  const heroY = cy + G.ry * 0.04;   // 被抽出那张盘停的位置：轨道正中

  discEls.forEach((el, i) => {
    /* 角度差，wrap 到 [-π, π]。
       target 可以无限增长（滚到 7、14 都 OK），但渲染时角度必须折回一圈内，
       否则 |a| 会超过 SP*0.54 导致 pull 一直是 0 —— 就是滚轮滚多了之后不再放大的 bug。 */
    const aRaw = (i - pos) * SP;
    const a = ((aRaw + Math.PI) % (2 * Math.PI)) - Math.PI;
    const depth = Math.cos(a);              // 1 = 正前，-1 = 正后

    const it = clamp(intro * 1.7 - i * 0.09, 0, 1);
    const ease = 1 - Math.pow(1 - it, 3);
    const hv = i === hoverIndex ? 1 : 0;

    /* 离正前方越近，「抽出」得越多：从轨道滑到中央并放大 */
    const pull = smooth(clamp(1 - Math.abs(a) / (SP * 0.54), 0, 1));

    /* 轨道整体倾一点，别让椭圆躺得太规整 */
    const TILT = -0.1;
    const sx = G.rx * Math.sin(a);
    const cyy = G.ry * Math.cos(a);
    const ringX = cx + sx * Math.cos(TILT) - cyy * Math.sin(TILT);
    const ringY = cy + sx * Math.sin(TILT) + cyy * Math.cos(TILT) + (1 - ease) * 90;
    const x = ringX + (cx - ringX) * pull;
    const y = ringY + (heroY - ringY) * pull;

    const ringScale = 0.34 + 0.16 * (depth + 1) / 2;
    const sc = (ringScale + (1 - ringScale) * pull) * (1 + hv * 0.16) * (0.9 + 0.1 * ease);
    const rotY = clamp(Math.sin(a) * 26, -32, 32) * (0.4 + ease * 0.6) * (1 - pull * 0.85);
    const rotZ = -Math.sin(a) * 5 * (1 - pull * 0.7);
    const op = 0.56 + 0.3 * (depth + 1) / 2;

    el.style.transform =
      `translate3d(${(x - G.dia / 2).toFixed(1)}px, ${(y - G.dia / 2).toFixed(1)}px, 0)` +
      ` scale(${sc.toFixed(3)}) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`;
    el.style.opacity = String(clamp((op + (1 - op) * pull) * ease, 0, 1));
    el.style.zIndex = String(Math.round(20 + (depth + 1) * 20 + pull * 320) + (hv ? 6 : 0));
    el.classList.toggle('is-active', pull > 0.85 && ease > 0.96);
    el.classList.toggle('is-hovered', hv === 1);

    /* 行星明暗：朝中心的一面亮，背向中心的一面暗；被抽到中央的那颗是恒星，不压暗 */
    const shadeDeg = Math.atan2(ringX - cx, -(ringY - cy)) * 180 / Math.PI;
    el.style.setProperty('--shade-deg', shadeDeg.toFixed(1) + 'deg');
    el.style.setProperty('--shade', ((1 - pull) * (0.72 + 0.2 * (1 - depth) / 2) * ease).toFixed(3));

    /* 刻度数字：沿半径推到盘外，抽出时隐去 */
    const tick = tickEls[i];
    const dx = ringX - cx;
    const dy = ringY - cy;
    const len = Math.hypot(dx, dy) || 1;
    const off = G.dia * (0.2 + 0.1 * (1 - pull));
    tick.style.transform =
      `translate3d(${(ringX + dx / len * off).toFixed(0)}px, ${(ringY + dy / len * off).toFixed(0)}px, 0)` +
      ' translate(-50%, -50%)';
    tick.style.opacity = String(clamp((1 - pull * 1.6) * ease, 0, 1) * 0.55);
  });

  requestAnimationFrame(render);
}

/* 切换时的水波涟漪：三圈错开扩散，落在最前那张盘上 */
function ripple() {
  if (reduceMotion) return;
  const x = G.cx;
  const y = G.cy + G.ry;
  for (let k = 0; k < 3; k++) {
    const r = document.createElement('div');
    r.className = 'ripple';
    r.style.left = x.toFixed(0) + 'px';
    r.style.top = y.toFixed(0) + 'px';
    r.style.width = (G.dia * 1.04).toFixed(0) + 'px';
    r.style.height = (G.dia * 1.04).toFixed(0) + 'px';
    r.style.animationDelay = `${k * 170}ms`;
    stage.appendChild(r);
    setTimeout(() => r.remove(), 2400 + k * 170);
  }
}

function updateInfo() {
  const i = mod(Math.round(target), WORKS.length);
  if (i === currentIndex && metaRows.childElementCount) return;
  currentIndex = i;
  const w = WORKS[i];

  metaEl.classList.add('is-out');

  setTimeout(() => {
    metaTitle.textContent = w.title;
    metaEn.textContent = w.en;
    metaRows.innerHTML = `
      <div><dt>类型</dt><dd>${w.type}</dd></div>
      <div><dt>年份</dt><dd>${w.year}</dd></div>
      <div><dt>技术</dt><dd>${w.tech}</dd></div>
      <div><dt>角色</dt><dd>${w.role}</dd></div>
    `;
    noteA.textContent = w.notes[0];
    metaNote.textContent = w.note;
    metaKicker.textContent = `SELECTED WORKS · ${w.no} / 07`;
    numeral.textContent = w.no;
    indexEls.forEach((b, k) => b.classList.toggle('is-on', k === i));
    metaEl.classList.remove('is-out');

    /* 重放上浮揭示动画 */
    metaEl.classList.remove('swap');
    void metaEl.offsetWidth;
    metaEl.classList.add('swap');

    ripple();
    Music.want(i);
  }, 180);
}

/* ---------------- 拖拽 ---------------- */
let pressDisc = null;

stage.addEventListener('pointerdown', (e) => {
  dragging = true;
  dragMoved = 0;
  pressDisc = e.target.closest('.disc');
  dragStartX = e.clientX;
  dragStartTarget = target;
  lastX = e.clientX;
  lastT = performance.now();
  velocity = 0;
  stage.classList.add('is-dragging');
  stage.setPointerCapture(e.pointerId);
});

stage.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const dx = e.clientX - dragStartX;
  dragMoved = Math.max(dragMoved, Math.abs(dx));
  target = dragStartTarget - dx / stepPx();

  const dt = performance.now() - lastT;
  if (dt > 0) velocity = (lastX - e.clientX) / dt;
  lastX = e.clientX;
  lastT = performance.now();
});

function endDrag() {
  if (!dragging) return;
  dragging = false;
  stage.classList.remove('is-dragging');

  const momentum = clamp(velocity * 220, -2.2, 2.2);
  target = Math.round(target + momentum);

  /* 指针捕获会把 click 重定向到舞台层，所以点击判定放在这里 */
  if (pressDisc && dragMoved < 8) {
    const i = Number(pressDisc.dataset.index);
    if (mod(i - Math.round(pos), WORKS.length) > 0.5) {
      target = i + WORKS.length * Math.round((Math.round(pos) - i) / WORKS.length);
    } else {
      openDetail(i);
    }
  }
  pressDisc = null;
  updateInfo();
}

stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

/* 镜头视差：鼠标位置驱动极轻微的轨道偏移 */
stage.addEventListener('pointermove', (e) => {
  camTX = (e.clientX / window.innerWidth - 0.5) * 2;
  camTY = (e.clientY / window.innerHeight - 0.5) * 2;
});

/* 悬停：把当前指向的盘向前推一点，轨道跟着提亮 */
discsRoot.addEventListener('pointerover', (e) => {
  const el = e.target.closest('.disc');
  hoverIndex = el ? Number(el.dataset.index) : -1;
  stage.classList.toggle('is-hover', hoverIndex >= 0);
});
discsRoot.addEventListener('pointerout', (e) => {
  if (!e.relatedTarget || !e.relatedTarget.closest('.disc')) {
    hoverIndex = -1;
    stage.classList.remove('is-hover');
  }
});

/* ---------------- 滚轮 ---------------- */
let wheelLock = 0;
window.addEventListener(
  'wheel',
  (e) => {
    if (!detail.hidden || !viewer.hidden || !about.hidden || !docs.hidden) return;
    const now = performance.now();
    if (now < wheelLock) return;
    const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 6) return;
    e.preventDefault();
    wheelLock = now + 380;
    target = Math.round(target) + Math.sign(delta);
    updateInfo();
  },
  { passive: false }
);

/* ---------------- 键盘 ---------------- */
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!viewer.hidden) return closeViewer();
    if (!detail.hidden) return closeDetail();
    if (!about.hidden) return closeAbout();
    if (!docs.hidden) return closeDocs();
  }
  if (!detail.hidden || !viewer.hidden || !about.hidden || !docs.hidden) return;
  if (e.key === 'ArrowRight') {
    target = Math.round(target) + 1;
    updateInfo();
  }
  if (e.key === 'ArrowLeft') {
    target = Math.round(target) - 1;
    updateInfo();
  }
  if (e.key === 'Enter' && document.activeElement?.classList.contains('disc')) {
    openDetail(Number(document.activeElement.dataset.index));
  }
});

/* ---------------- 点击光盘 ---------------- */
/* 点击判定已在 endDrag() 中处理：指针捕获会吞掉 click，故此处不再重复绑定 */

discsRoot.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest('.disc');
  if (!el) return;
  e.preventDefault();
  openDetail(Number(el.dataset.index));
});

/* ---------------- 详情 ---------------- */
let detailIndex = 0;

function openDetail(i) {
  detailIndex = i;
  const w = WORKS[i];

  detailStack.innerHTML = w.lines
    .map((line, k) => {
      const cls = k % 2 === 0 ? 'detail-line is-right' : 'detail-line';
      return `<div class="${cls}"><h2 class="detail-word">${line}</h2></div>`;
    })
    .join('');

  detailDesc.textContent = w.desc;
  document.getElementById('detailEn').textContent = w.enDesc;
  const bg = document.getElementById('detailBg');
  bg.style.backgroundImage = w.cover ? `url("${w.cover}")` : 'none';
  bg.style.backgroundColor = w.cover ? 'transparent' : w.tone;
  document.getElementById('detailStrip').innerHTML =
    `<span>WORK — ${w.no}</span><span>${w.type}</span><span>${w.tech}</span><span>${w.year}</span>`;
  detailSpec.innerHTML = `
    <div><dt>类型</dt><dd>${w.type}</dd></div>
    <div><dt>年份</dt><dd>${w.year}</dd></div>
    <div><dt>技术</dt><dd>${w.tech}</dd></div>
    <div><dt>角色</dt><dd>${w.role}</dd></div>
    <div><dt>编号</dt><dd>${w.no} / 07</dd></div>
  `;
  detailNo.textContent = `${w.no} / 07`;
  detailOpen.textContent = w.embed === 'external' ? '在新标签打开 ↗' : '进入作品';

  detail.hidden = false;
  detail.scrollTop = 0;
  document.body.style.overflow = 'hidden';
  Music.suspend(true);
}

function closeDetail() {
  detail.hidden = true;
  if (viewer.hidden) Music.suspend(false);
}

detailOpen.addEventListener('click', () => {
  const w = WORKS[detailIndex];
  if (w.embed === 'external') {
    window.open(w.href, '_blank', 'noopener');
    return;
  }
  jumpTo(w);
});

/* 圆形擦除转场：先黑场铺满，再在下面装入作品，最后淡出 */
const jump = document.getElementById('jump');

function jumpTo(w) {
  if (reduceMotion) {
    openViewer(w);
    return;
  }
  jump.hidden = false;
  setTimeout(() => {
    jump.classList.add('is-in');
    jump.classList.remove('is-out');
  }, 20);
  setTimeout(() => openViewer(w), 400);
  setTimeout(() => jump.classList.add('is-out'), 600);
  setTimeout(() => {
    jump.hidden = true;
    jump.classList.remove('is-in', 'is-out');
  }, 1000);
}

document.getElementById('detailClose').addEventListener('click', closeDetail);
document.getElementById('detailBack').addEventListener('click', closeDetail);

/* ---------------- 作品预览 ---------------- */
function openViewer(w) {
  viewerStage.innerHTML = '';
  viewerTitle.textContent = `${w.no} — ${w.title}`;
  viewerExternal.href = w.href;

  if (w.embed === 'video') {
    const v = document.createElement('video');
    v.src = w.href;
    v.controls = true;
    v.autoplay = true;
    v.playsInline = true;
    viewerStage.appendChild(v);
  } else {
    const f = document.createElement('iframe');
    f.src = w.href;
    f.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write');
    viewerStage.appendChild(f);
  }
  viewer.hidden = false;
  Music.suspend(true);
}

function closeViewer() {
  viewerStage.innerHTML = '';
  viewer.hidden = true;
  if (detail.hidden) Music.suspend(false);
}

document.getElementById('viewerClose').addEventListener('click', closeViewer);

/* ---------------- 关于 ---------------- */
function openAbout() {
  about.hidden = false;
  about.scrollTop = 0;
}
function closeAbout() {
  about.hidden = true;
}

document.querySelectorAll('[data-act="about"]').forEach((b) => b.addEventListener('click', openAbout));
document.getElementById('aboutBack').addEventListener('click', closeAbout);

/* ---------------- 文档与仓库 ---------------- */
function openDocs() {
  docs.hidden = false;
  docs.scrollTop = 0;
}
function closeDocs() {
  docs.hidden = true;
}
document.querySelector('[data-act="docs"]').addEventListener('click', openDocs);
document.getElementById('docsBack').addEventListener('click', closeDocs);

document.querySelector('[data-act="works"]').addEventListener('click', () => {
  closeDetail();
  closeAbout();
  closeDocs();
  closeViewer();
});
document.getElementById('brand').addEventListener('click', (e) => {
  e.preventDefault();
  closeDetail();
  closeAbout();
  closeDocs();
  closeViewer();
  target = Math.round(target / WORKS.length) * WORKS.length;
  updateInfo();
});

/* ---------------- 自定义光标 ---------------- */
if (window.matchMedia('(pointer: fine)').matches) {
  let cx = -100;
  let cy = -100;
  let tx = -100;
  let ty = -100;

  window.addEventListener('mousemove', (e) => {
    tx = e.clientX;
    ty = e.clientY;
    cursor.classList.add('is-on');
  });

  const hot = (el) => el && el.closest('.disc, .btn, .nav-btn, .detail-back, .viewer-close, .viewer-link');
  window.addEventListener('mouseover', (e) => cursor.classList.toggle('is-hot', !!hot(e.target)));

  (function loop() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------------- 背景音乐 ----------------
   七张盘各配一首：转到哪件作品就交叉淡入那一首。
   浏览器禁止无手势自动播放，所以真正出声要等用户第一次点击 / 拖拽 / 按键——
   也就是老师说的那个权限问题，用「首次交互解锁」绕过去。 */
const Music = (() => {
  const VOL = 0.32;              // 正常音量，够听见又不盖住人声
  const els = [new Audio(), new Audio()];   // 两条音轨交叉淡入淡出
  els.forEach((a) => { a.hidden = true; document.body.appendChild(a); });
  let slot = 0;                  // 当前在响的那条
  let curNo = null;              // 当前曲目编号
  let armed = true;              // 用户想听音乐
  let gesture = false;           // 已经发生过一次用户手势
  let suspended = false;         // 打开详情 / 预览时临时静音
  let hasAudio = false;          // 至少一首真的能加载

  const btn = document.getElementById('musicBtn');

  els.forEach((a) => {
    a.preload = 'auto';
    a.volume = 0;

    /* 高潮段循环：放到 end 就跳回 start */
    a.addEventListener('timeupdate', () => {
      const s = Number(a.dataset.start) || 0;
      const e = Number(a.dataset.end) || 0;
      if (e > s && a.currentTime >= e) a.currentTime = s;
    });

    a.addEventListener('canplay', () => {
      if (hasAudio) return;
      hasAudio = true;
      paint();
    });

    a.addEventListener('error', () => { a.dataset.failed = '1'; });
  });

  const active = () => armed && gesture && !suspended;

  function paint() {
    btn.hidden = !hasAudio;
    btn.classList.toggle('is-on', active());
    btn.setAttribute('aria-pressed', active() ? 'true' : 'false');
    btn.setAttribute('aria-label', active() ? '关闭背景音乐' : '播放背景音乐');
  }

  /* 音量渐变：每次换盘都从 0 淡到目标值，避免硬切 */
  function fade(a, to, ms, then) {
    const token = String(Math.random());
    a.dataset.fade = token;
    const from = a.volume;
    const t0 = performance.now();
    const tick = (t) => {
      if (a.dataset.fade !== token) return;
      const k = Math.min(1, (t - t0) / Math.max(1, ms));
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) requestAnimationFrame(tick);
      else if (then) then();
    };
    requestAnimationFrame(tick);
  }

  function setTrack(i, restart) {
    const w = WORKS[i];
    const c = w && AUDIO[w.no];
    if (!c) return;
    if (!restart && w.no === curNo) return;
    curNo = w.no;

    const prev = els[slot];
    slot = (slot + 1) % 2;
    const next = els[slot];

    if (!next.src || !next.src.endsWith(c.file)) {
      delete next.dataset.failed;
      next.src = 'assets/audio/' + c.file;
    }
    next.dataset.start = String(c.start || 0);
    next.dataset.end = String(c.end || 0);
    /* 有截取段就手动跳回起点，否则整首自然循环 */
    next.loop = !(c.end > c.start);

    const go = () => {
      if (next.dataset.failed === '1') return;
      try { next.currentTime = c.start || 0; } catch (err) {}
      const p = next.play();
      if (p && p.catch) {
        p.catch(() => { gesture = false; paint(); });
      }
      fade(next, VOL, 1200);
      fade(prev, 0, 900, () => {
        prev.pause();
        try { prev.currentTime = 0; } catch (err) {}
      });
    };

    if (next.readyState >= 1) go();
    else next.addEventListener('loadedmetadata', go, { once: true });
  }

  function silence() {
    curNo = null;
    els.forEach((a) => fade(a, 0, 400, () => a.pause()));
  }

  /* 解锁：第一次点击 / 拖拽 / 按键后真正开始播放 */
  function unlock() {
    gesture = true;
    if (armed && !suspended) setTrack(currentIndex, true);
    paint();
  }
  window.addEventListener('pointerdown', unlock, { once: true, capture: true });
  window.addEventListener('keydown', unlock, { once: true, capture: true });

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!hasAudio) return;
    gesture = true;
    if (active()) {
      armed = false;
      silence();
    } else {
      armed = true;
      suspended = false;
      setTrack(currentIndex, true);
    }
    paint();
  });

  return {
    /* 转盘换到第 i 件作品 */
    want(i) {
      if (active()) setTrack(i, false);
    },
    /* 打开 / 关闭详情、预览时压掉音乐 */
    suspend(on) {
      suspended = on;
      if (on) {
        curNo = null;
        els.forEach((a) => fade(a, 0, 380, () => a.pause()));
      } else if (armed && gesture) {
        setTrack(currentIndex, true);
      }
      paint();
    },
    /* 预热当前曲目，让按钮尽早出现 */
    warm() {
      const c = AUDIO[WORKS[currentIndex].no];
      if (!c) return;
      const a = els[0];
      if (!a.src) a.src = 'assets/audio/' + c.file;
    }
  };
})();
Music.warm();

/* ---------------- 启动 ---------------- */
measure();
updateInfo();
render();
orbit.classList.add('is-on');

window.addEventListener('resize', measure);
