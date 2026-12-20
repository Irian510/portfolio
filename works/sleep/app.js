(() => {
  "use strict";

  const SCREEN_ORDER = ["intro", "cycle", "evidence", "paradox", "test", "verdict"];
  const SCREEN_NAMES = {
    intro: "案发现场",
    cycle: "睡眠周期",
    evidence: "熬夜代价",
    paradox: "补觉悖论",
    test: "睡眠自测",
    verdict: "结案清单"
  };

  const state = {
    current: "intro",
    stage: 0,
    plan: "weekend",
    bed: 1410,
    wake: 420,
    duration: 450,
    cycles: 5,
    evidence: new Set(),
    checks: new Set()
  };

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const redLayer = document.getElementById("red-layer");
  const whiteLayer = document.getElementById("white-layer");
  let isTransitioning = false;

  const $ = (id) => document.getElementById(id);
  const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

  const TRANSITION_META = {
    intro: { chapter: "SC—0300", scene: "案发现场" },
    cycle: { chapter: "01 / 05", scene: "睡眠周期" },
    evidence: { chapter: "02 / 05", scene: "熬夜代价" },
    paradox: { chapter: "03 / 05", scene: "补觉悖论" },
    test: { chapter: "04 / 05", scene: "睡眠自测" },
    verdict: { chapter: "05 / 05", scene: "结案清单" }
  };

  async function redWipe(targetId, change) {
    if (reducedMotion.matches) {
      change();
      return;
    }

    const meta = TRANSITION_META[targetId] || { chapter: "SC—0300", scene: "" };
    $("transition-chapter").textContent = meta.chapter;
    $("transition-scene").textContent = meta.scene;

    const orbit = redLayer.querySelector(".transition-orbit");
    const caption = redLayer.querySelector(".transition-caption");
    const sheets = redLayer.querySelectorAll(".flying-sheet");
    redLayer.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());

    const cover = redLayer.animate(
      [
        { transform: "translateX(125%) skewX(-9deg)" },
        { transform: "translateX(0%) skewX(-9deg)" }
      ],
      { duration: 340, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }
    );
    orbit.animate(
      [
        { transform: "scale(1.8) rotate(-45deg)", opacity: 0 },
        { transform: "scale(.72) rotate(15deg)", opacity: 1 }
      ],
      { duration: 760, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
    );
    caption.animate(
      [
        { opacity: 0, transform: "translateY(14px) scale(.96)" },
        { opacity: 1, transform: "translateY(0) scale(1)" }
      ],
      { duration: 480, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
    );
    sheets.forEach((sheet, index) => {
      sheet.animate(
        [
          { translate: `${index % 2 ? -55 : 55}vw ${index === 1 ? 45 : -45}vh`, rotate: `${index * 28}deg` },
          { translate: "0 0", rotate: "0deg" }
        ],
        { duration: 520 + index * 80, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
      );
    });

    await cover.finished;
    change();
    await wait(45);
    const reveal = redLayer.animate(
      [
        { transform: "translateX(0%) skewX(-9deg)" },
        { transform: "translateX(-125%) skewX(-9deg)" }
      ],
      { duration: 430, easing: "cubic-bezier(.76,0,.24,1)", fill: "forwards" }
    );
    await reveal.finished;
    redLayer.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  }

  async function flashCut(change) {
    if (reducedMotion.matches) {
      change();
      return;
    }
    whiteLayer.hidden = false;
    await wait(45);
    change();
    await wait(45);
    whiteLayer.hidden = true;
  }

  async function negativeFlip(element, change) {
    if (reducedMotion.matches) {
      change();
      return;
    }
    element.getAnimations().forEach((animation) => animation.cancel());
    const close = element.animate(
      [{ transform: "scaleX(1)" }, { transform: "scaleX(.015)" }],
      { duration: 145, easing: "cubic-bezier(.7,0,.9,.4)", fill: "forwards" }
    );
    await close.finished;
    change();
    const open = element.animate(
      [{ transform: "scaleX(.015)" }, { transform: "scaleX(1)" }],
      { duration: 185, easing: "cubic-bezier(.2,.7,.2,1)", fill: "forwards" }
    );
    await open.finished;
    close.cancel();
    open.cancel();
  }

  function activateScreen(id) {
    state.current = id;
    document.body.dataset.screen = id;

    document.querySelectorAll(".screen").forEach((screen) => {
      const active = screen.id === id;
      screen.hidden = !active;
      screen.classList.toggle("is-active", active);
    });

    document.querySelectorAll("[data-go]").forEach((button) => {
      if (button.closest(".chapter-nav")) {
        if (button.dataset.go === id) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      }
    });

    const index = SCREEN_ORDER.indexOf(id);
    $("prev-screen").disabled = index === 0;
    $("next-screen").disabled = index === SCREEN_ORDER.length - 1;
    $("next-screen").innerHTML = id === "test" ? "生成结案卡 <span aria-hidden=\"true\">→</span>" : "下一章 <span aria-hidden=\"true\">→</span>";
    $("current-chapter").textContent = `${String(index).padStart(2, "0")} / ${SCREEN_NAMES[id]}`;
    $("screen-announcement").textContent = `已进入${SCREEN_NAMES[id]}`;
    if (id === "verdict") updateVerdict();

    window.scrollTo(0, 0);
    window.requestAnimationFrame(() => {
      const heading = $(id).querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });
  }

  async function navigate(id, transition = "redWipe") {
    if (!SCREEN_ORDER.includes(id) || id === state.current || isTransitioning) return;
    isTransitioning = true;
    const change = () => activateScreen(id);
    try {
      if (transition === "flash") await flashCut(change);
      else await redWipe(id, change);
    } finally {
      isTransitioning = false;
    }
  }

  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => navigate(button.dataset.go));
  });

  $("enter-case").addEventListener("click", () => navigate("cycle", "redWipe"));
  $("prev-screen").addEventListener("click", () => {
    const index = SCREEN_ORDER.indexOf(state.current);
    if (index > 0) navigate(SCREEN_ORDER[index - 1], "flash");
  });
  $("next-screen").addEventListener("click", () => {
    if (state.current === "test") {
      finishTest();
      return;
    }
    const index = SCREEN_ORDER.indexOf(state.current);
    if (index < SCREEN_ORDER.length - 1) navigate(SCREEN_ORDER[index + 1], "redWipe");
  });

  document.addEventListener("keydown", (event) => {
    if (!event.altKey) return;
    const index = SCREEN_ORDER.indexOf(state.current);
    if (event.key === "ArrowRight" && index < SCREEN_ORDER.length - 1) {
      event.preventDefault();
      if (state.current === "test") finishTest();
      else navigate(SCREEN_ORDER[index + 1]);
    }
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      navigate(SCREEN_ORDER[index - 1], "flash");
    }
  });

  // 第一章：睡眠阶段
  const stages = [
    {
      name: "N1 · 入睡过渡",
      description: "从清醒迈向睡眠的短暂过渡，肌肉逐渐放松，也更容易被唤醒。",
      tag: "线索：入睡不是瞬间断电",
      aria: "N1 入睡过渡"
    },
    {
      name: "N2 · 浅睡主体",
      description: "体温与心率继续下降。N2 通常占据一夜睡眠的较大比例，其中出现的睡眠纺锤波与部分记忆过程有关。",
      tag: "线索：浅睡并不等于“没睡好”",
      aria: "N2 浅睡主体"
    },
    {
      name: "N3 · 深睡阶段",
      description: "此时通常更难被唤醒。深睡与身体恢复、部分代谢调节相关，前半夜往往占比更多。",
      tag: "线索：前半夜的深睡尤其密集",
      aria: "N3 深睡阶段"
    },
    {
      name: "REM · 快速眼动",
      description: "脑活动更活跃、梦境更鲜明，身体大部分骨骼肌处于暂时性低张力状态。后半夜 REM 往往更长。",
      tag: "线索：晚睡可能优先截断后半夜 REM",
      aria: "REM 快速眼动阶段"
    }
  ];

  const stageWaves = [
    "M35 224h90v-34h90v42h90v-70h90v69h90v-30h90v23h90",
    "M35 224h75l22-54 28 108 28-108 27 54h90v-62h90v94h90V98h90v130h90",
    "M35 224h90V92h90v132h90V62h90v162h90V98h90v126h90",
    "M35 224h90v-62h90v94h90V98h90v130h90V61h90v163h90"
  ];

  function updateStage(index) {
    state.stage = Number(index);
    const stage = stages[state.stage];
    $("stage-slider").value = String(state.stage);
    $("stage-slider").setAttribute("aria-valuetext", stage.aria);
    $("stage-index").textContent = `0${state.stage + 1} / 04`;
    $("stage-name").textContent = stage.name;
    $("stage-description").textContent = stage.description;
    $("stage-tag").textContent = stage.tag;
    document.querySelector(".paper-roll").dataset.stage = String(state.stage);
    document.querySelector(".paper-roll svg > path:first-child").setAttribute("d", stageWaves[state.stage]);
    document.querySelectorAll(".stage-tab").forEach((button) => {
      const active = Number(button.dataset.stage) === state.stage;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  document.querySelectorAll(".stage-tab").forEach((button) => {
    button.addEventListener("click", () => {
      if (Number(button.dataset.stage) === state.stage) return;
      negativeFlip(document.querySelector(".stage-note"), () => updateStage(button.dataset.stage));
    });
  });
  $("stage-slider").addEventListener("input", (event) => updateStage(event.target.value));

  // 第二章：证据卡
  function updateEvidenceCount() {
    const count = state.evidence.size;
    $("evidence-count").textContent = String(count);
    $("evidence-hint").textContent = count === 6
      ? "六条证据已交叉归档，可以进入反转章节"
      : `还剩 ${6 - count} 张证物卡未查验`;
  }

  document.querySelectorAll(".evidence-card").forEach((card) => {
    card.addEventListener("click", () => {
      negativeFlip(card, () => {
        const flipped = !card.classList.contains("is-flipped");
        card.classList.toggle("is-flipped", flipped);
        card.setAttribute("aria-pressed", String(flipped));
        if (flipped) state.evidence.add(card.dataset.evidence);
        else state.evidence.delete(card.dataset.evidence);
        updateEvidenceCount();
      });
    });
  });

  // 第三章：补觉悖论
  const plans = {
    weekend: {
      title: "总时长接近，节律仍然错位",
      description: "周末延长睡眠可能缓解部分困倦，但不一定完全逆转工作日睡眠不足带来的影响；起床时间大幅漂移，还可能让周日夜间入睡更困难。",
      variation: "约 4 小时",
      gap: "仍然存在",
      leftCaption: "工作日 / 6h × 5",
      rightCaption: "周末 / 10h × 2"
    },
    steady: {
      title: "时长更稳定，昼夜信号更一致",
      description: "每天 7.5 小时只是便于比较的示例，并非人人适用的硬性标准。相对固定的起床时间，通常比在工作日与周末之间大幅切换更有利于稳定节律。",
      variation: "接近 0 小时",
      gap: "本例中未形成",
      leftCaption: "每天 / 7.5h",
      rightCaption: "昼夜节律 / 相对对齐"
    }
  };

  function barPath(startX, count, width, gap, height, baseline) {
    const parts = [];
    for (let index = 0; index < count; index += 1) {
      const x = startX + index * (width + gap);
      const y = baseline - height;
      parts.push(`M${x} ${y}h${width}v${height}h-${width}Z`);
    }
    return parts.join("");
  }

  function updatePlan(plan) {
    state.plan = plan;
    const data = plans[plan];
    const steady = plan === "steady";

    document.querySelectorAll(".option-btn").forEach((button) => {
      const active = button.dataset.plan === plan;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    $("paradox-figure").classList.toggle("is-steady", steady);
    $("left-bars").firstElementChild.setAttribute("d", steady
      ? barPath(67, 7, 30, 14, 112, 290)
      : barPath(75, 5, 30, 20, 70, 290));
    $("right-bars").firstElementChild.setAttribute("d", steady
      ? barPath(590, 7, 30, 14, 112, 290)
      : barPath(610, 2, 54, 20, 150, 290));
    $("sleep-gap").style.display = steady ? "none" : "block";
    $("sleep-gap").nextElementSibling.style.display = steady ? "none" : "block";

    $("plan-title").textContent = data.title;
    $("plan-description").textContent = data.description;
    $("plan-variation").textContent = data.variation;
    $("plan-gap").textContent = data.gap;
    $("left-caption").textContent = data.leftCaption;
    $("right-caption").textContent = data.rightCaption;
  }

  document.querySelectorAll(".option-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.plan === state.plan) return;
      negativeFlip($("paradox-figure"), () => updatePlan(button.dataset.plan));
    });
  });

  // 第四章：跨午夜自测与可拖动钟表
  const bedInput = $("bed-time");
  const wakeInput = $("wake-time");
  const clock = $("sleep-clock");
  let activeHand = null;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function formatTime(minutes) {
    return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
  }

  function formatDuration(minutes) {
    return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
  }

  function handAngle(minutes) {
    return ((minutes % 720) / 720) * 360;
  }

  function polarPoint(radius, angle) {
    const radians = (angle - 90) * Math.PI / 180;
    return {
      x: 220 + radius * Math.cos(radians),
      y: 220 + radius * Math.sin(radians)
    };
  }

  function sleepArc(startAngle, endAngle) {
    const delta = (endAngle - startAngle + 360) % 360;
    if (delta === 0) return "";
    const start = polarPoint(138, startAngle);
    const end = polarPoint(138, endAngle);
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A 138 138 0 ${delta > 180 ? 1 : 0} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }

  function updateClock() {
    const bedAngle = handAngle(state.bed);
    const wakeAngle = handAngle(state.wake);
    $("bed-hand").setAttribute("transform", `rotate(${bedAngle} 220 220)`);
    $("wake-hand").setAttribute("transform", `rotate(${wakeAngle} 220 220)`);
    $("sleep-arc").setAttribute("d", sleepArc(bedAngle, wakeAngle));
  }

  function updateTest() {
    state.bed = Number(bedInput.value);
    state.wake = Number(wakeInput.value);
    state.duration = (state.wake - state.bed + 1440) % 1440;
    state.cycles = Math.floor(state.duration / 90);

    const hours = Math.floor(state.duration / 60);
    const minutes = state.duration % 60;
    const debt = Math.max(0, 480 - state.duration);
    const card = $("result-card");

    $("bed-time-output").textContent = formatTime(state.bed);
    $("wake-time-output").textContent = formatTime(state.wake);
    $("duration-hours").textContent = String(hours);
    $("duration-minutes").textContent = pad(minutes);
    $("cycle-count").textContent = String(state.cycles);
    $("sleep-debt").textContent = formatDuration(debt);
    $("midnight-flag").textContent = state.wake < state.bed ? "是" : "否";

    card.classList.remove("is-risk", "is-warning", "is-normal");
    if (state.duration < 360) {
      card.classList.add("is-risk");
      $("risk-label").textContent = "不足 6 小时，出现明显风险信号";
      $("risk-advice").textContent = "先尝试把入睡时间提前 30 分钟，并保持起床时间相对稳定。若白天困倦影响安全，请避免驾驶或高风险操作。";
    } else if (state.duration < 420) {
      card.classList.add("is-warning");
      $("risk-label").textContent = "介于 6—7 小时，仍需留意";
      $("risk-advice").textContent = "这可能低于部分成人的常见需求。观察白天专注与困倦情况，尝试逐渐增加可获得的睡眠时间。";
    } else if (state.duration <= 540) {
      card.classList.add("is-normal");
      $("risk-label").textContent = "睡眠时长在常见建议范围";
      $("risk-advice").textContent = "保持相对固定的入睡与起床时间，比偶尔一次“补到很久”更值得优先尝试。";
    } else {
      card.classList.add("is-warning");
      $("risk-label").textContent = "超过 9 小时，也需关注质量";
      $("risk-advice").textContent = "睡眠时间并非越长越好。若长期睡眠时间很长仍明显疲惫，建议结合作息、情绪与身体状况咨询专业人员。";
    }
    updateClock();
  }

  bedInput.addEventListener("input", updateTest);
  wakeInput.addEventListener("input", updateTest);

  function buildClockTicks() {
    const namespace = "http://www.w3.org/2000/svg";
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 60; index += 1) {
      const major = index % 5 === 0;
      const angle = index * 6;
      const outer = polarPoint(185, angle);
      const inner = polarPoint(major ? 168 : 176, angle);
      const line = document.createElementNS(namespace, "line");
      line.setAttribute("x1", inner.x.toFixed(2));
      line.setAttribute("y1", inner.y.toFixed(2));
      line.setAttribute("x2", outer.x.toFixed(2));
      line.setAttribute("y2", outer.y.toFixed(2));
      line.setAttribute("stroke", index % 15 === 0 ? "#B20D1C" : "#080808");
      line.setAttribute("stroke-width", major ? "5" : "2");
      fragment.appendChild(line);
    }
    $("clock-ticks").appendChild(fragment);
  }

  function pointerAngle(event) {
    const rect = clock.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 440 - 220;
    const y = ((event.clientY - rect.top) / rect.height) * 440 - 220;
    return (Math.atan2(y, x) * 180 / Math.PI + 450) % 360;
  }

  function angleDistance(a, b) {
    return Math.abs(((a - b + 540) % 360) - 180);
  }

  function circularMinuteDistance(a, b) {
    const direct = Math.abs(a - b) % 1440;
    return Math.min(direct, 1440 - direct);
  }

  function updateTimeFromPointer(event) {
    const angle = pointerAngle(event);
    const base = Math.round((angle / 360 * 720) / 15) * 15 % 720;
    const current = activeHand === "bed" ? state.bed : state.wake;
    const candidates = [base, base + 720];
    const value = candidates.sort((a, b) => circularMinuteDistance(a, current) - circularMinuteDistance(b, current))[0];
    if (activeHand === "bed") bedInput.value = String(value);
    if (activeHand === "wake") wakeInput.value = String(value);
    updateTest();
  }

  clock.addEventListener("pointerdown", (event) => {
    const angle = pointerAngle(event);
    activeHand = angleDistance(angle, handAngle(state.bed)) <= angleDistance(angle, handAngle(state.wake)) ? "bed" : "wake";
    clock.setPointerCapture(event.pointerId);
    updateTimeFromPointer(event);
  });
  clock.addEventListener("pointermove", (event) => {
    if (activeHand) updateTimeFromPointer(event);
  });
  clock.addEventListener("pointerup", (event) => {
    if (clock.hasPointerCapture(event.pointerId)) clock.releasePointerCapture(event.pointerId);
    activeHand = null;
  });
  clock.addEventListener("pointercancel", () => { activeHand = null; });

  function finishTest() {
    updateTest();
    updateVerdict();
    navigate("verdict", "flash");
  }
  $("make-verdict").addEventListener("click", finishTest);

  // 第五章：结案清单
  function updateVerdict() {
    const hours = Math.floor(state.duration / 60);
    const minutes = state.duration % 60;
    $("verdict-time").textContent = `${formatTime(state.bed)} — ${formatTime(state.wake)}`;
    $("verdict-duration").textContent = `${hours} 小时 ${pad(minutes)} 分钟`;
    $("verdict-cycles").textContent = String(state.cycles);
  }

  function updateChecklist() {
    const count = state.checks.size;
    $("check-count").textContent = String(count);
    document.querySelectorAll(".check-item").forEach((button) => {
      const checked = state.checks.has(button.dataset.check);
      button.classList.toggle("is-checked", checked);
      button.setAttribute("aria-pressed", String(checked));
    });

    const complete = count === 6;
    const stamp = $("case-stamp");
    stamp.classList.toggle("is-complete", complete);
    stamp.querySelector("strong").textContent = complete ? "已结案" : "待结案";
    $("closing-message").textContent = complete
      ? "六项行动已确认。把清单留在今晚，而不是留在收藏夹。"
      : `再选择 ${6 - count} 项可执行动作，即可完成本次结案。`;
  }

  document.querySelectorAll(".check-item").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.check;
      if (state.checks.has(id)) state.checks.delete(id);
      else state.checks.add(id);
      updateChecklist();
    });
  });

  $("reset-checklist").addEventListener("click", () => {
    state.checks.clear();
    updateChecklist();
  });

  $("restart-case").addEventListener("click", () => {
    state.checks.clear();
    state.evidence.clear();
    document.querySelectorAll(".evidence-card").forEach((card) => {
      card.classList.remove("is-flipped");
      card.setAttribute("aria-pressed", "false");
    });
    updateChecklist();
    updateEvidenceCount();
    navigate("intro", "redWipe");
  });

  // 镜头视差：指针移动时给不同深度的图层施加微量位移
  let parallaxRaf = null;
  document.addEventListener("pointermove", (event) => {
    if (parallaxRaf) return;
    parallaxRaf = window.requestAnimationFrame(() => {
      parallaxRaf = null;
      const cx = (event.clientX / window.innerWidth - 0.5) * 2;
      const cy = (event.clientY / window.innerHeight - 0.5) * 2;
      document.querySelectorAll(".screen.is-active .camera-layer").forEach((layer, index) => {
        const depth = (index % 3) * 0.5 + 0.4;
        layer.style.translate = `${(cx * depth * 10).toFixed(2)}px ${(cy * depth * 7).toFixed(2)}px`;
      });
    });
  });
  document.addEventListener("pointerleave", () => {
    document.querySelectorAll(".camera-layer").forEach((layer) => {
      layer.style.translate = "";
    });
  });

  buildClockTicks();
  updateStage(0);
  updatePlan("weekend");
  updateTest();
  updateEvidenceCount();
  updateChecklist();
})();
