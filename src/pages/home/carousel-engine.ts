const CC = { tilt: -10, perspective: 1500, spread: 1.45, speed: 10, momentum: 0.6, parallax: 0.3, stretch: 0.5, depthFade: 0.55, spring: 118, settle: 9, threshold: 5, intro: 1400 };
const TO_RAD = Math.PI / 180;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const wrap = (degrees: number) => ((((degrees + 180) % 360) + 360) % 360) - 180;
const easeOutQuint = (t: number) => 1 - Math.pow(1 - t, 5);

export interface CarouselParts {
  root: HTMLElement;
  view: HTMLElement;
  stage: HTMLElement;
  camera: HTMLElement;
  ring: HTMLElement;
  slots: HTMLElement[];
  cards: HTMLElement[];
}

export interface CarouselControl {
  step: (direction: number) => void;
  setStopped: (stopped: boolean) => void;
  destroy: () => void;
}

interface Press {
  id: number;
  x: number;
  y: number;
  angle: number;
  moved: boolean;
  origin: number;
  samples: { time: number; angle: number }[];
}

export function mountCarousel({ root, view, stage, camera, ring, slots, cards }: CarouselParts, gap: number, onActive: (index: number) => void): CarouselControl {
  const count = slots.length;
  const step = 360 / count;
  const cardW = cards[0]?.offsetWidth ?? 340;
  const cardH = Math.max(...cards.map((card) => card.offsetHeight));
  for (const card of cards) card.style.height = `${cardH}px`;
  const n = Math.max(count, 3);
  const radius = Math.max(((cardW + gap) * CC.spread) / (2 * Math.sin(Math.PI / n)), cardW * 0.6);

  const st = {
    angle: 0,
    velocity: 0,
    target: null as number | null,
    dir: -1,
    press: null as Press | null,
    drag: false,
    hover: false,
    focused: false,
    stopped: false,
    pointer: { inside: false, x: 0, y: 0 },
    yaw: 0,
    pitch: 0,
    introStart: null as number | null,
    introDone: false,
    holdUntil: 0,
    suppressClick: false,
    fit: 1,
    drop: 0,
    last: 0,
    active: -1,
  };
  let raf = 0;
  let visible = false;
  let started = false;
  const nearest = (angle: number) => Math.round(angle / step) * step;

  function measure() {
    const rect = view.getBoundingClientRect();
    if (!rect.width) return;
    const P = CC.perspective;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    const corners = [[-cardW / 2, -cardH / 2], [cardW / 2, -cardH / 2], [-cardW / 2, cardH / 2], [cardW / 2, cardH / 2]] as const;
    const tilt = CC.tilt * TO_RAD;
    for (let a = -180; a <= 180; a += 7.5) {
      const r = a * TO_RAD;
      const cx0 = radius * Math.sin(r);
      const cz0 = radius * Math.cos(r);
      for (const [cx, cy] of corners) {
        const x = cx0 + cx;
        const y = cy * Math.cos(tilt) - cz0 * Math.sin(tilt);
        const z = cy * Math.sin(tilt) + cz0 * Math.cos(tilt) - radius;
        if (z >= P * 0.95) continue;
        const k = P / (P - z);
        minX = Math.min(minX, x * k);
        maxX = Math.max(maxX, x * k);
        minY = Math.min(minY, y * k);
        maxY = Math.max(maxY, y * k);
      }
    }
    const fit = Math.min(1, (rect.width * 0.94) / (maxX - minX), (rect.height * 0.92) / (maxY - minY));
    st.fit = fit;
    st.drop = (rect.height / fit) * 0.55 + cardH;
    stage.style.perspective = `${P}px`;
    stage.style.transform = `translate3d(0, ${-((minY + maxY) / 2) * fit}px, 0) scale(${fit})`;
  }

  function advance(dt: number, now: number): boolean {
    if (started && !st.introDone) {
      if (st.introStart === null) st.introStart = now;
      if (now - st.introStart >= CC.intro) {
        st.introStart = null;
        st.introDone = true;
      }
    }
    const paused = st.hover || st.focused || st.stopped || st.drag || now < st.holdUntil;
    const cruise = !paused && st.introDone ? CC.speed * st.dir : 0;
    let busy = st.introStart !== null || st.drag || !st.introDone;
    if (st.drag || st.introStart !== null) {
      if (!st.drag) st.velocity = 0;
    } else if (st.target !== null) {
      let remaining = dt;
      const damp = 2 * Math.sqrt(CC.spring);
      while (remaining > 0) {
        const h = Math.min(remaining, 1 / 240);
        st.velocity += (CC.spring * (st.target - st.angle) - damp * st.velocity) * h;
        st.angle += st.velocity * h;
        remaining -= h;
      }
      if (Math.abs(st.target - st.angle) < 0.004 && Math.abs(st.velocity) < 0.03) {
        st.angle = st.target;
        st.velocity = 0;
        st.target = null;
      }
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

  function render(now: number) {
    const elapsed = st.introStart === null ? 0 : now - st.introStart;
    const R = radius * (1 + CC.stretch * 0.12 * Math.min(1, Math.abs(st.velocity) / 420));
    camera.style.transform = `translate3d(0, 0, ${-R}px) rotateX(${CC.tilt + st.pitch}deg) rotateY(${st.yaw}deg)`;
    ring.style.transform = `rotateY(${st.angle}deg)`;
    slots.forEach((slot, index) => {
      const base = index * step;
      const world = wrap(base + st.angle);
      let lift = 0;
      if (!st.introDone) {
        const progress = st.introStart === null ? 0 : easeOutQuint(clamp((elapsed - (Math.abs(world) / 180) * 480) / 900, 0, 1));
        lift = (1 - progress) * st.drop;
      }
      slot.style.transform = `rotateY(${base}deg) translateZ(${R}px) rotateY(${-(base + st.angle)}deg)${lift ? ` translateY(${lift}px)` : ""}`;
      const facing = Math.cos(world * TO_RAD);
      slot.style.setProperty("--cc-depth", (CC.depthFade * Math.pow((1 - facing) / 2, 1.25)).toFixed(3));
    });
    const index = ((Math.round(-st.angle / step) % count) + count) % count || 0;
    if (index !== st.active) {
      st.active = index;
      onActive(index);
    }
  }

  function frame(now: number) {
    raf = 0;
    const dt = st.last ? Math.min((now - st.last) / 1000, 0.05) : 1 / 60;
    st.last = now;
    const busy = advance(dt, now);
    render(now);
    if (busy && visible && !document.hidden) raf = requestAnimationFrame(frame);
    else st.last = 0;
  }

  const wake = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };

  const focusIndex = (index: number) => {
    let target = -index * step;
    target += 360 * Math.round((st.angle - target) / 360);
    st.target = target;
    st.holdUntil = performance.now() + 2800;
    wake();
  };

  const stepBy = (direction: number) => {
    st.target = (st.target ?? nearest(st.angle)) - direction * step;
    st.holdUntil = performance.now() + 2800;
    wake();
  };

  const resize = new ResizeObserver(() => {
    measure();
    wake();
  });
  resize.observe(root);
  const intersection = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      visible = entry.isIntersecting;
      if (visible && entry.intersectionRatio > 0.25) started = true;
      if (visible) wake();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
        st.last = 0;
      }
    },
    { threshold: [0, 0.25] },
  );
  intersection.observe(root);
  const onVisibility = () => {
    if (!document.hidden) wake();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const onPointerDown = (event: PointerEvent) => {
    st.suppressClick = false;
    if (event.button !== 0 || (event.target instanceof Element && event.target.closest(".gal-btn"))) return;
    st.press = { id: event.pointerId, x: event.clientX, y: event.clientY, angle: st.angle, moved: false, origin: 0, samples: [{ time: performance.now(), angle: st.angle }] };
  };
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      const rect = root.getBoundingClientRect();
      st.pointer.inside = true;
      st.pointer.x = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      st.pointer.y = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
    }
    const press = st.press;
    if (!press || press.id !== event.pointerId) {
      wake();
      return;
    }
    const delta = event.clientX - press.x;
    if (!press.moved) {
      if (Math.abs(delta) < CC.threshold) return;
      if (Math.abs(event.clientY - press.y) > Math.abs(delta) * 1.2 && event.pointerType !== "mouse") {
        st.press = null;
        return;
      }
      press.moved = true;
      press.origin = delta;
      st.drag = true;
      st.target = null;
      st.velocity = 0;
      root.dataset.dragging = "";
      view.setPointerCapture(event.pointerId);
    }
    st.angle = press.angle + (delta - press.origin) * (180 / (Math.PI * radius * st.fit));
    const now = performance.now();
    press.samples.push({ time: now, angle: st.angle });
    while (press.samples.length > 2 && now - (press.samples[0]?.time ?? now) > 110) press.samples.shift();
    wake();
  };
  const onRelease = (event: PointerEvent) => {
    const press = st.press;
    if (!press || press.id !== event.pointerId) return;
    st.press = null;
    if (!press.moved) return;
    st.drag = false;
    delete root.dataset.dragging;
    st.suppressClick = true;
    const first = press.samples[0];
    const last = press.samples[press.samples.length - 1];
    const span = first && last ? (last.time - first.time) / 1000 : 0;
    const velocity = first && last && span > 0.008 ? clamp((last.angle - first.angle) / span, -1400, 1400) : 0;
    st.velocity = velocity;
    if (Math.abs(velocity) > 60) st.dir = Math.sign(velocity);
    if (st.hover && event.pointerType === "mouse") st.target = Math.round((st.angle + velocity * (0.18 + CC.momentum * 1.5) * 0.55) / step) * step;
    wake();
  };
  const onEnter = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      st.hover = true;
      wake();
    }
  };
  const onLeave = (event: PointerEvent) => {
    if (event.pointerType === "mouse") {
      st.hover = false;
      st.pointer.inside = false;
    }
    wake();
  };
  const onClick = (event: MouseEvent) => {
    if (st.suppressClick) {
      st.suppressClick = false;
      event.preventDefault();
      return;
    }
    const slot = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cc-index]") : null;
    if (!slot) return;
    const index = Number(slot.dataset.ccIndex);
    if (index !== st.active) {
      event.preventDefault();
      event.stopPropagation();
      focusIndex(index);
    }
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.target instanceof Element && event.target.closest(".gal")) return;
    if (event.key === "ArrowRight") stepBy(1);
    else if (event.key === "ArrowLeft") stepBy(-1);
    else return;
    event.preventDefault();
  };

  const onFocusIn = (event: FocusEvent) => {
    if (!(event.target instanceof Element) || !event.target.matches(":focus-visible")) return;
    st.focused = true;
    wake();
  };
  const onFocusOut = (event: FocusEvent) => {
    if (event.relatedTarget instanceof Node && root.contains(event.relatedTarget)) return;
    st.focused = false;
    wake();
  };

  view.addEventListener("pointerdown", onPointerDown);
  view.addEventListener("pointermove", onPointerMove);
  view.addEventListener("pointerup", onRelease);
  view.addEventListener("pointercancel", onRelease);
  view.addEventListener("pointerenter", onEnter);
  view.addEventListener("pointerleave", onLeave);
  view.addEventListener("click", onClick, true);
  root.addEventListener("keydown", onKey);
  root.addEventListener("focusin", onFocusIn);
  root.addEventListener("focusout", onFocusOut);

  measure();
  render(performance.now());

  return {
    step: stepBy,
    setStopped(stopped) {
      st.stopped = stopped;
      wake();
    },
    destroy() {
      cancelAnimationFrame(raf);
      resize.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      view.removeEventListener("pointerdown", onPointerDown);
      view.removeEventListener("pointermove", onPointerMove);
      view.removeEventListener("pointerup", onRelease);
      view.removeEventListener("pointercancel", onRelease);
      view.removeEventListener("pointerenter", onEnter);
      view.removeEventListener("pointerleave", onLeave);
      view.removeEventListener("click", onClick, true);
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      for (const card of cards) card.style.height = "";
    },
  };
}
