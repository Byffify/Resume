const prefersReduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

function animatedContent(el, o = {}) {
  const opt = { distance: 100, direction: "vertical", reverse: false, duration: 0.8, ease: "power3.out", initialOpacity: 0, scale: 1, blur: 0, threshold: 0.1, delay: 0, stagger: 0, ...o };
  gsap.set(el, { visibility: "visible" });
  if (prefersReduce) return;
  const targets = opt.stagger > 0 && el.children.length ? Array.from(el.children) : [el];
  const axis = opt.direction === "horizontal" ? "x" : "y";
  const sign = opt.reverse ? -1 : 1;
  const from = { [axis]: opt.distance * sign, scale: opt.scale, opacity: opt.initialOpacity };
  const to = { [axis]: 0, scale: 1, opacity: 1, duration: opt.duration, ease: opt.ease };
  if (opt.blur > 0) { from.filter = `blur(${opt.blur}px)`; to.filter = "blur(0px)"; }
  if (opt.stagger > 0) to.stagger = { each: opt.stagger };
  const tl = gsap.timeline({ paused: true, onComplete: () => gsap.set(targets, { clearProps: "filter,transform" }) });
  tl.fromTo(targets, from, to, Math.max(opt.delay, 0));
  ScrollTrigger.create({ trigger: el, start: `top ${(1 - opt.threshold) * 100}%`, once: true, onEnter: () => tl.play() });
}

function gradualBlur(parent, o = {}) {
  const opt = { position: "bottom", target: "parent", height: "6rem", strength: 2, layers: 8, exponential: true, tint: "transparent", autoHide: false, zIndex: 1000, ...o };
  const dir = { top: "to top", bottom: "to bottom", left: "to left", right: "to right" }[opt.position];
  const vertical = opt.position === "top" || opt.position === "bottom";
  const count = Math.min(Math.max(Math.round(opt.layers), 1), 16);
  const maxBlur = Math.max(opt.strength, 0) * 12;
  const level = (u) => maxBlur * (opt.exponential ? (Math.pow(2, 4 * u) - 1) / 15 : u);
  const root = document.createElement("div");
  root.className = "gradual-blur";
  root.setAttribute("aria-hidden", "true");
  Object.assign(root.style, {
    position: opt.target === "page" ? "fixed" : "absolute", zIndex: opt.zIndex, pointerEvents: "none",
    left: opt.position === "right" ? "" : "0", right: opt.position === "left" ? "" : "0",
    top: opt.position === "bottom" ? "" : "0", bottom: opt.position === "top" ? "" : "0",
    [vertical ? "height" : "width"]: opt.height,
  });
  for (let i = 0; i < count; i++) {
    const a = level(i / count), b = level((i + 1) / count);
    const radius = Math.sqrt(Math.max(b * b - a * a, 0));
    const layer = document.createElement("div");
    const mask = `linear-gradient(${dir}, transparent ${(i / count) * 100}%, #000 ${((i + 1) / count) * 100}%)`;
    const filter = `blur(calc(${radius.toFixed(3)}px * var(--gradual-blur-reveal, 1)))`;
    Object.assign(layer.style, { position: "absolute", inset: "0", backdropFilter: filter, webkitBackdropFilter: filter, maskImage: mask, webkitMaskImage: mask });
    root.appendChild(layer);
  }
  if (opt.tint !== "transparent") {
    const stops = Array.from({ length: 9 }, (_, k) => { const t = k / 8; const al = t * t * t * (t * (t * 6 - 15) + 10); return `rgba(0,0,0,${al.toFixed(3)}) ${(t * 100).toFixed(1)}%`; }).join(", ");
    const wash = document.createElement("div");
    Object.assign(wash.style, { position: "absolute", inset: "0", background: opt.tint, maskImage: `linear-gradient(${dir}, ${stops})`, webkitMaskImage: `linear-gradient(${dir}, ${stops})`, opacity: "var(--gradual-blur-reveal, 1)", transition: "opacity 0.3s ease-out" });
    root.appendChild(wash);
  }
  parent.appendChild(root);
  if (opt.autoHide && opt.target === "page") {
    const update = () => {
      const limit = document.documentElement.scrollHeight - innerHeight;
      const room = limit - scrollY;
      root.style.setProperty("--gradual-blur-reveal", Math.min(Math.max(room / root.offsetHeight, 0), 1).toFixed(3));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
  }
  return root;
}

gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll("[data-ac]").forEach((el) => animatedContent(el, JSON.parse(el.dataset.ac || "{}")));
gradualBlur(document.body, { target: "page", height: "6rem", strength: 2, layers: 8, tint: "rgba(246, 245, 244, 0.6)", autoHide: true, zIndex: 40 });
document.querySelectorAll("[data-blur]").forEach((el) => gradualBlur(el, { height: "5rem", strength: 1.5, layers: 8, tint: "rgba(255, 255, 255, 0.7)", zIndex: 2 }));
