const CC = { tilt: -10, perspective: 1500, spread: 1.45, speed: 10, momentum: 0.6, parallax: 0.3, stretch: 0.5, depthFade: 0.55, spring: 118, settle: 9, threshold: 5, intro: 1400 };
const TO_RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const wrap = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

function circularCarousel(root) {
  root.classList.add("is-3d");
  const cards = [...root.querySelectorAll(":scope > .cc-card")];
  const count = cards.length;
  const step = 360 / count;
  const cardW = cards[0].offsetWidth;
  const cardH = Math.max(...cards.map((c) => c.offsetHeight));
  const gap = Number(root.dataset.gap || 25);
  const n = Math.max(count, 3);
  const radius = Math.max(((cardW + gap) * CC.spread) / (2 * Math.sin(Math.PI / n)), cardW * 0.6);

  const view = document.createElement("div");
  view.className = "cc-view";
  view.innerHTML = '<div class="cc-stage"><div class="cc-camera"><div class="cc-ring"></div></div></div>';
  const stage = view.firstChild, camera = stage.firstChild, ring = camera.firstChild;
  const slots = cards.map((card, i) => {
    const slot = document.createElement("div");
    slot.className = "cc-slot";
    slot.dataset.ccIndex = i;
    card.style.height = `${cardH}px`;
    slot.appendChild(card);
    ring.appendChild(slot);
    return slot;
  });
  const bar = document.createElement("div");
  bar.className = "cc-bar";
  bar.innerHTML = '<button type="button" class="gal-btn" data-d="-1" aria-label="Previous card"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg></button><span class="cc-count" aria-live="polite"></span><button type="button" class="gal-btn" data-d="1" aria-label="Next card"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg></button>';
  root.append(view, bar);
  root.tabIndex = 0;
  const counter = bar.querySelector(".cc-count");

  const st = { angle: 0, velocity: 0, target: null, dir: -1, press: null, drag: false, hover: false, pointer: { inside: false, x: 0, y: 0 }, yaw: 0, pitch: 0, intro: null, introDone: false, holdUntil: 0, suppressClick: false, fit: 1, drop: 0, last: 0, active: -1 };
  let raf = 0, visible = false, started = false;
  const nearest = (a) => Math.round(a / step) * step;

  function measure() {
    const rect = view.getBoundingClientRect();
    if (!rect.width) return;
    const P = CC.perspective;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const corners = [[-cardW / 2, -cardH / 2], [cardW / 2, -cardH / 2], [-cardW / 2, cardH / 2], [cardW / 2, cardH / 2]];
    for (let a = -180; a <= 180; a += 7.5) {
      for (const [cx, cy] of corners) {
        const r = a * TO_RAD;
        const c = [radius * Math.sin(r), 0, radius * Math.cos(r)];
        const t = CC.tilt * TO_RAD;
        const y0 = cy, z0 = c[2];
        const p = [c[0] + cx, y0 * Math.cos(t) - z0 * Math.sin(t), y0 * Math.sin(t) + z0 * Math.cos(t) - radius];
        if (p[2] >= P * 0.95) continue;
        const k = P / (P - p[2]);
        minX = Math.min(minX, p[0] * k); maxX = Math.max(maxX, p[0] * k);
        minY = Math.min(minY, p[1] * k); maxY = Math.max(maxY, p[1] * k);
      }
    }
    const fit = Math.min(1, (rect.width * 0.94) / (maxX - minX), (rect.height * 0.92) / (maxY - minY));
    st.fit = fit;
    st.drop = (rect.height / fit) * 0.55 + cardH;
    stage.style.perspective = `${P}px`;
    stage.style.transform = `translate3d(0, ${-((minY + maxY) / 2) * fit}px, 0) scale(${fit})`;
  }

  function advance(dt, now) {
    if (started && !st.introDone) {
      if (!st.intro) st.intro = { start: now };
      if (now - st.intro.start >= CC.intro) { st.intro = null; st.introDone = true; }
    }
    const paused = st.hover || st.drag || now < st.holdUntil;
    const cruise = !paused && st.introDone ? CC.speed * st.dir : 0;
    let busy = Boolean(st.intro) || st.drag || !st.introDone;
    if (st.drag || st.intro) {
      if (!st.drag) st.velocity = 0;
    } else if (st.target !== null) {
      let rem = dt;
      const damp = 2 * Math.sqrt(CC.spring);
      while (rem > 0) {
        const h = Math.min(rem, 1 / 240);
        st.velocity += (CC.spring * (st.target - st.angle) - damp * st.velocity) * h;
        st.angle += st.velocity * h;
        rem -= h;
      }
      if (Math.abs(st.target - st.angle) < 0.004 && Math.abs(st.velocity) < 0.03) { st.angle = st.target; st.velocity = 0; st.target = null; }
      busy = true;
    } else {
      const tau = 0.18 + CC.momentum * 1.5;
      st.velocity += (cruise - st.velocity) * (1 - Math.exp(-dt / tau));
      st.angle += st.velocity * dt;
      if (cruise === 0 && Math.abs(st.velocity) < CC.settle) st.target = nearest(st.angle);
      busy = busy || cruise !== 0 || Math.abs(st.velocity) > 0.01 || st.target !== null;
    }
    if (now < st.holdUntil) busy = true;
    const ease = 1 - Math.exp(-dt / 0.35);
    const aimYaw = st.pointer.inside ? st.pointer.x * CC.parallax * 9 : 0;
    const aimPitch = st.pointer.inside ? -st.pointer.y * CC.parallax * 6 : 0;
    st.yaw += (aimYaw - st.yaw) * ease;
    st.pitch += (aimPitch - st.pitch) * ease;
    if (Math.abs(aimYaw - st.yaw) > 0.01 || Math.abs(aimPitch - st.pitch) > 0.01) busy = true;
    return busy;
  }

  function render(now) {
    const elapsed = st.intro ? now - st.intro.start : 0;
    const R = radius * (1 + CC.stretch * 0.12 * Math.min(1, Math.abs(st.velocity) / 420));
    camera.style.transform = `translate3d(0, 0, ${-R}px) rotateX(${CC.tilt + st.pitch}deg) rotateY(${st.yaw}deg)`;
    ring.style.transform = `rotateY(${st.angle}deg)`;
    slots.forEach((slot, i) => {
      const base = i * step;
      const world = wrap(base + st.angle);
      let lift = 0;
      if (!st.introDone) {
        const p = st.intro ? easeOutQuint(clamp((elapsed - (Math.abs(world) / 180) * 480) / 900, 0, 1)) : 0;
        lift = (1 - p) * st.drop;
      }
      slot.style.transform = `rotateY(${base}deg) translateZ(${R}px) rotateY(${-(base + st.angle)}deg)${lift ? ` translateY(${lift}px)` : ""}`;
      const facing = Math.cos(world * TO_RAD);
      slot.style.setProperty("--cc-depth", (CC.depthFade * Math.pow((1 - facing) / 2, 1.25)).toFixed(3));
    });
    const index = ((Math.round(-st.angle / step) % count) + count) % count || 0;
    if (index !== st.active) {
      st.active = index;
      slots.forEach((s, i) => s.classList.toggle("on", i === index));
      counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
    }
  }

  function frame(now) {
    raf = 0;
    const dt = st.last ? Math.min((now - st.last) / 1000, 0.05) : 1 / 60;
    st.last = now;
    const busy = advance(dt, now);
    render(now);
    if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    else st.last = 0;
  }
  const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

  const focusIndex = (i) => {
    let t = -i * step;
    t += 360 * Math.round((st.angle - t) / 360);
    st.target = t;
    st.holdUntil = performance.now() + 2800;
    wake();
  };
  const stepBy = (d) => {
    st.target = (st.target ?? nearest(st.angle)) - d * step;
    st.holdUntil = performance.now() + 2800;
    wake();
  };

  new ResizeObserver(() => { measure(); wake(); }).observe(root);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && e.intersectionRatio > 0.25) started = true;
    if (visible) wake(); else { cancelAnimationFrame(raf); raf = 0; st.last = 0; }
  }, { threshold: [0, 0.25] }).observe(root);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });

  view.addEventListener("pointerdown", (e) => {
    st.suppressClick = false;
    if (e.button !== 0 || e.target.closest(".gal-btn")) return;
    st.press = { id: e.pointerId, x: e.clientX, y: e.clientY, angle: st.angle, moved: false, origin: 0, samples: [{ time: performance.now(), angle: st.angle }] };
  });
  view.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      const r = root.getBoundingClientRect();
      st.pointer.inside = true;
      st.pointer.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      st.pointer.y = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    }
    const p = st.press;
    if (!p || p.id !== e.pointerId) { wake(); return; }
    const delta = e.clientX - p.x;
    if (!p.moved) {
      if (Math.abs(delta) < CC.threshold) return;
      if (Math.abs(e.clientY - p.y) > Math.abs(delta) * 1.2 && e.pointerType !== "mouse") { st.press = null; return; }
      p.moved = true; p.origin = delta; st.drag = true; st.target = null; st.velocity = 0;
      root.dataset.dragging = "";
      try { view.setPointerCapture(e.pointerId); } catch {}
    }
    st.angle = p.angle + (delta - p.origin) * (180 / (Math.PI * radius * st.fit));
    const now = performance.now();
    p.samples.push({ time: now, angle: st.angle });
    while (p.samples.length > 2 && now - p.samples[0].time > 110) p.samples.shift();
    wake();
  });
  const release = (e) => {
    const p = st.press;
    if (!p || p.id !== e.pointerId) return;
    st.press = null;
    if (!p.moved) return;
    st.drag = false;
    delete root.dataset.dragging;
    st.suppressClick = true;
    const a = p.samples[0], b = p.samples[p.samples.length - 1];
    const span = (b.time - a.time) / 1000;
    const v = span > 0.008 ? clamp((b.angle - a.angle) / span, -1400, 1400) : 0;
    st.velocity = v;
    if (Math.abs(v) > 60) st.dir = Math.sign(v);
    if (st.hover && e.pointerType === "mouse") st.target = Math.round((st.angle + v * (0.18 + CC.momentum * 1.5) * 0.55) / step) * step;
    wake();
  };
  view.addEventListener("pointerup", release);
  view.addEventListener("pointercancel", release);
  view.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { st.hover = true; wake(); } });
  view.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { st.hover = false; st.pointer.inside = false; } wake(); });
  view.addEventListener("click", (e) => {
    if (st.suppressClick) { st.suppressClick = false; e.preventDefault(); return; }
    const slot = e.target.closest("[data-cc-index]");
    if (!slot) return;
    const i = Number(slot.dataset.ccIndex);
    if (i !== st.active) { e.preventDefault(); e.stopPropagation(); focusIndex(i); }
  }, true);
  bar.addEventListener("click", (e) => { const b = e.target.closest("[data-d]"); if (b) stepBy(Number(b.dataset.d)); });
  root.addEventListener("keydown", (e) => {
    if (e.target.closest(".gal")) return;
    if (e.key === "ArrowRight") stepBy(1); else if (e.key === "ArrowLeft") stepBy(-1); else return;
    e.preventDefault();
  });

  measure();
  render(performance.now());
}

if (matchMedia("(min-width: 900px)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("[data-cc]").forEach(circularCarousel);
}
