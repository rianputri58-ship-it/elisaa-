const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const photo = (fig, p, i) => {
  fig.textContent = `Elisa, Photo ${i + 1}`;
  const img = make("img"); img.alt = `Foto Elisa ${i + 1}`; img.draggable = false;
  img.onerror = () => img.remove(); img.src = p.src; fig.append(img);
};

// galeri + lightbox
let current = 0, dragged = false;
const show = i => {
  const n = CONFIG.gallery.length; current = (i + n) % n; const p = CONFIG.gallery[current];
  $("big").src = p.src; $("big").alt = `Elisa, Photo ${current + 1}`; $("cap").textContent = p.caption;
};
CONFIG.gallery.forEach((p, i) => {
  const b = make("button", "shot " + p.orientation), f = make("figure");
  photo(f, p, i); b.append(f, make("span", "", p.caption));
  b.onclick = () => { if (!dragged) { show(i); $("box").showModal(); } };
  $("strip").append(b);
});
photo($("hero"), CONFIG.gallery[0], 0);
let startX = null, startScroll = 0;
$("strip").onpointerdown = e => { dragged = false; if (e.pointerType === "mouse") { startX = e.clientX; startScroll = $("strip").scrollLeft; } };
addEventListener("pointermove", e => { if (startX === null) return; const d = e.clientX - startX; if (Math.abs(d) > 5) dragged = true; $("strip").scrollLeft = startScroll - d; });
addEventListener("pointerup", () => startX = null);
$("prev").onclick = () => show(current - 1); $("next").onclick = () => show(current + 1);
let swipe = 0;
$("big").ontouchstart = e => swipe = e.touches[0].clientX;
$("big").ontouchend = e => { const d = e.changedTouches[0].clientX - swipe; if (Math.abs(d) > 40) show(current + (d < 0 ? 1 : -1)); };
addEventListener("keydown", e => { if (!$("box").open) return; if (e.key === "ArrowLeft") show(current - 1); if (e.key === "ArrowRight") show(current + 1); });

// kartu, surat, teks
CONFIG.cards.forEach(([title, text], i) => {
  const c = make("button", "card"), d = make("div"), front = make("span", "", `0${i + 1} / ${title}`), back = make("span", "", text);
  front.append(make("small", "", "Ketuk untuk membalik")); back.setAttribute("aria-hidden", "true");
  d.append(front, back); c.append(d);
  c.onclick = () => { const f = c.classList.toggle("flip"); front.setAttribute("aria-hidden", f); back.setAttribute("aria-hidden", !f); };
  $("cards").append(c);
});
$("letterText").textContent = CONFIG.letter; $("endText").textContent = CONFIG.ending; $("sign").textContent = CONFIG.signature;
$("noteBtn").onclick = $("again").onclick = () => $("letter").showModal();

// pesan acak tanpa pengulangan langsung
const last = {};
const say = (el, list, key) => { let t; do t = list[Math.random() * list.length | 0]; while (list.length > 1 && t === last[key]); last[key] = el.textContent = t; };
Object.entries(CONFIG.picks).forEach(([name, list]) => { const b = make("button", "btn", name); b.onclick = () => say($("pickMsg"), list, name); $("picks").append(b); });
$("smile").onclick = () => say($("smileMsg"), CONFIG.smiles, "smile");
let wishTimer;
$("go").onclick = () => {
  $("star").classList.add("fly"); $("wish").style.opacity = 0; $("wishMsg").textContent = "";
  clearTimeout(wishTimer);
  wishTimer = setTimeout(() => { $("wish").value = ""; $("wish").style.opacity = 1; $("star").classList.remove("fly"); $("wishMsg").textContent = "I hope something good finds its way to you."; }, 2200);
};

// konstelasi
const cv = $("stars"), ctx = cv.getContext("2d");
const stars = CONFIG.stars.map((m, i) => ({ m, x: .08 + (i % 5) * .2 + Math.random() * .06, y: (i < 5 ? .18 : .6) + Math.random() * .2 }));
let mx = -999, my = -999, picked = [], n = 0;
const pos = (s, t) => [s.x * cv.width, s.y * cv.height + (calm ? 0 : Math.sin(t / 900 + s.x * 9) * 5)];
function sky(t) {
  if (cv.width !== cv.clientWidth) { cv.width = cv.clientWidth; cv.height = cv.clientHeight; }
  ctx.clearRect(0, 0, cv.width, cv.height); ctx.strokeStyle = "#D4AF7788"; ctx.beginPath();
  picked.forEach((s, i) => ctx[i ? "lineTo" : "moveTo"](...pos(s, t))); ctx.stroke();
  stars.forEach(s => { const [x, y] = pos(s, t), near = Math.hypot(x - mx, y - my) < 30; ctx.fillStyle = near || picked.includes(s) ? "#F5F0E8" : "#D4AF77"; ctx.beginPath(); ctx.arc(x, y, near ? 7 : 4, 0, 7); ctx.fill(); });
}
const choose = s => { picked = picked.filter(p => p !== s).concat(s); $("starMsg").textContent = s.m; };
cv.onpointermove = e => { mx = e.offsetX; my = e.offsetY; };
cv.onclick = e => { const s = stars.find(s => { const [x, y] = pos(s, performance.now()); return Math.hypot(x - e.offsetX, y - e.offsetY) < 26; }); if (s) choose(s); };
cv.onkeydown = e => { if (e.key === "Enter") choose(stars[n++ % stars.length]); };

// bola kaca 3D (fallback: latar tetap gelap)
let draw3d = () => {};
try {
  const small = innerWidth < 768, c = $("sphere");
  const R = new THREE.WebGLRenderer({ canvas: c, antialias: !small, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 50); cam.position.z = 7;
  const g = new THREE.Group(); S.add(g);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(1.4, 48, 48), new THREE.MeshPhongMaterial({ color: 0xd8c5ae, transparent: true, opacity: .28, shininess: 120, specular: 0xffffff })));
  [2, 2.4, 2.8].forEach((r, i) => {
    const o = new THREE.Group(); o.rotation.set(1.2 + i * .3, i * .5, 0);
    o.add(new THREE.Mesh(new THREE.TorusGeometry(r, .006, 6, 120), new THREE.MeshBasicMaterial({ color: 0xd4af77 })));
    const m = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 16), new THREE.MeshPhongMaterial({ color: 0xd4af77 })); m.position.x = r; o.add(m); g.add(o);
  });
  const pts = Array.from({ length: (small ? 250 : 700) * 3 }, () => (Math.random() - .5) * 12);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  g.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xd4af77, size: .025 })));
  const l = new THREE.PointLight(0xfff0d0, 1.4); l.position.set(4, 3, 5); S.add(l, new THREE.AmbientLight(0x554433));
  let px = 0, py = 0;
  addEventListener("pointermove", e => { px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5; });
  draw3d = t => {
    const w = c.clientWidth, h = c.clientHeight;
    if (c.width !== Math.floor(w * R.getPixelRatio())) { R.setSize(w, h, false); cam.aspect = w / h; cam.position.z = w < h ? 9 : 7; cam.updateProjectionMatrix(); }
    g.rotation.y = (calm ? 0 : t / 9000) + px; g.rotation.x = py * .5; R.render(S, cam);
  };
} catch (e) { console.warn("WebGL tidak tersedia", e); }

// render hanya yang terlihat
const visible = new Set();
const watch = new IntersectionObserver(list => list.forEach(e => visible[e.isIntersecting ? "add" : "delete"](e.target)));
watch.observe(cv); watch.observe($("sphere"));
(function loop(t = 0) { if (visible.has(cv)) sky(t); if (visible.has($("sphere"))) draw3d(t); requestAnimationFrame(loop); })();
document.documentElement.classList.add("js");
const reveal = new IntersectionObserver(l => l.forEach(e => e.isIntersecting && e.target.parentElement.querySelector(".reveal").classList.add("in")));
reveal.observe(document.querySelector(".portrait"));

// navigasi
$("menu").onclick = () => $("menu").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
$("nav").onclick = () => { $("nav").classList.remove("open"); $("menu").setAttribute("aria-expanded", false); };
addEventListener("scroll", () => {
  $("progress").style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + "%";
  document.querySelectorAll("nav a").forEach(a => { const r = document.querySelector(a.hash).getBoundingClientRect(); a.classList.toggle("on", r.top < innerHeight / 2 && r.bottom > innerHeight / 2); });
}, { passive: true });

// musik
const audio = new Audio(); audio.loop = true; audio.preload = "none"; audio.src = CONFIG.music.src;
let target = CONFIG.music.volume, fade;
$("vol").value = target;
const setMusic = on => {
  clearInterval(fade);
  if (on) { audio.volume = 0; audio.play().then(() => $("music").textContent = "Music on").catch(() => $("music").textContent = "Musik belum ada"); }
  else $("music").textContent = "Music off";
  fade = setInterval(() => { const goal = on ? target : 0; audio.volume += Math.max(-.02, Math.min(.02, goal - audio.volume)); if (Math.abs(goal - audio.volume) < .001) { clearInterval(fade); if (!on) audio.pause(); } }, 60);
};
$("music").onclick = () => { const on = audio.paused; localStorage.setItem("mute", on ? "0" : "1"); setMusic(on); };
$("vol").oninput = e => { target = +e.target.value; audio.volume = target; };

// preloader
let shown = false;
const done = () => { if (shown) return; shown = true; $("bar").style.width = "100%"; $("pct").textContent = "100%"; setTimeout(() => $("pre").classList.add("gone"), 500); };
let loaded = 0;
CONFIG.gallery.forEach(p => { const i = new Image(); i.onload = i.onerror = () => { const v = ++loaded / CONFIG.gallery.length * 100 | 0; $("bar").style.width = v + "%"; $("pct").textContent = v + "%"; if (v === 100) done(); }; i.src = p.src; });
setTimeout(done, 5000);

// amplop
let tl;
const enter = () => { $("intro").classList.add("gone"); document.body.classList.remove("lock"); };
$("open").onclick = () => {
  if (localStorage.getItem("mute") !== "1") setMusic(true);
  if (!window.gsap || calm) return enter();
  tl = gsap.timeline({ onComplete: enter })
    .to("#open, #lines", { opacity: 0, duration: .5 })
    .set(".env", { animation: "none" })
    .to(".env", { scale: 1.15, y: 60, duration: 1, ease: "power2.out" })
    .to(".flap", { rotationX: 180, duration: 1, ease: "power2.inOut" })
    .set(".flap", { zIndex: 1 }).set(".seal", { autoAlpha: 0 })
    .to(".paper", { y: -110, duration: 1.2, ease: "power3.out" })
    .to(".env", { scale: 2.4, opacity: 0, duration: 1.3, ease: "expo.in" });
};
$("skip").onclick = () => { if (tl) tl.pause(); enter(); };
$("replay").onclick = () => {
  if (tl) tl.pause(0).kill();
  if (window.gsap) gsap.set(".env, .flap, .seal, .paper, #open, #lines", { clearProps: "all" });
  picked = []; scrollTo({ top: 0, behavior: "instant" });
  document.body.classList.add("lock"); $("intro").classList.remove("gone"); $("intro").scrollTop = 0;
};
