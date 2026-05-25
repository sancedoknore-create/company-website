"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { planetNav, site } from "@/data/site";

/* ===== Real solar system palettes (Mercury→Neptune) ===== */
const realPlanets: { base: number[][]; atmo: string; ring?: boolean; cloudAmt?: number; bandFreq?: number }[] = [
  { base: [[60,58,55],[105,100,95],[140,135,128],[180,175,168]], atmo: "rgba(180,175,168,0.15)", cloudAmt: 0 },
  { base: [[140,110,60],[190,165,100],[220,200,140],[240,225,180]], atmo: "rgba(230,210,150,0.35)", cloudAmt: 0.7, bandFreq: 6 },
  { base: [[15,40,90],[25,80,160],[30,130,80],[60,160,60],[160,140,90],[240,235,220]], atmo: "rgba(100,180,255,0.4)", cloudAmt: 0.45 },
  { base: [[100,40,20],[160,70,30],[190,100,50],[210,140,80]], atmo: "rgba(210,140,80,0.2)", cloudAmt: 0.05 },
  { base: [[140,110,75],[190,160,110],[210,170,100],[160,100,60],[120,80,50],[200,180,140]], atmo: "rgba(200,170,120,0.3)", cloudAmt: 0.15, bandFreq: 12 },
  { base: [[170,155,110],[200,185,140],[220,205,160],[195,175,125]], atmo: "rgba(210,195,150,0.3)", ring: true, cloudAmt: 0.1, bandFreq: 10 },
  { base: [[140,200,210],[160,220,225],[120,190,200],[170,230,235]], atmo: "rgba(160,220,230,0.35)", ring: true, cloudAmt: 0.08 },
  { base: [[30,50,160],[50,80,200],[40,65,180],[70,110,220]], atmo: "rgba(60,90,210,0.4)", cloudAmt: 0.12, bandFreq: 8 },
];

/* ===== noise ===== */
function makeNoise(seed: number) {
  function hash(x: number, y: number) {
    let h = seed; h = ((h << 5) - h + x) | 0; h = ((h << 5) - h + y) | 0;
    h = Math.sin(h * 12.9898 + 78.233) * 43758.5453; return h - Math.floor(h);
  }
  function noise(nx: number, ny: number) {
    const ix = Math.floor(nx), iy = Math.floor(ny), fx = nx - ix, fy = ny - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return hash(ix, iy) * (1 - u) * (1 - v) + hash(ix + 1, iy) * u * (1 - v) + hash(ix, iy + 1) * (1 - u) * v + hash(ix + 1, iy + 1) * u * v;
  }
  function fbm(x: number, y: number, oct = 5) {
    let v = 0, a = 0.5, f = 1;
    for (let i = 0; i < oct; i++) { v += noise(x * f, y * f) * a; a *= 0.5; f *= 2.1; }
    return v;
  }
  return { fbm };
}

/* ===== Pre-render a wide equirectangular texture strip ===== */
function renderTextureStrip(
  texW: number, texH: number,
  pal: typeof realPlanets[0], seed: number,
): ImageData {
  const { fbm } = makeNoise(seed);
  const cols = pal.base;
  const bf = pal.bandFreq || 0;
  const ca = pal.cloudAmt || 0;
  const imgData = new ImageData(texW, texH);
  const d = imgData.data;

  for (let ty = 0; ty < texH; ty++) {
    const lat = ((ty / texH) - 0.5) * Math.PI; // -PI/2 .. PI/2
    for (let tx = 0; tx < texW; tx++) {
      const lon = (tx / texW) * Math.PI * 2; // 0 .. 2PI

      let n = fbm(lon * 1.5 + seed, lat * 1.5);
      if (bf > 0) n = n * 0.6 + (Math.sin(lat * bf) * 0.5 + 0.5) * 0.4;
      n = Math.max(0, Math.min(0.999, n));

      const ci = Math.min(cols.length - 2, Math.floor(n * (cols.length - 1)));
      const cf = n * (cols.length - 1) - ci;
      const c0 = cols[ci], c1 = cols[Math.min(ci + 1, cols.length - 1)];
      let cr = c0[0] + (c1[0] - c0[0]) * cf;
      let cg = c0[1] + (c1[1] - c0[1]) * cf;
      let cb = c0[2] + (c1[2] - c0[2]) * cf;

      if (ca > 0) {
        const cloud = fbm(lon * 2 + seed * 2 + 10, lat * 2.5 + 5);
        if (cloud > (1 - ca)) {
          const ci2 = (cloud - (1 - ca)) / ca;
          cr += (255 - cr) * ci2 * 0.55; cg += (255 - cg) * ci2 * 0.55; cb += (255 - cb) * ci2 * 0.55;
        }
      }

      const idx = (ty * texW + tx) * 4;
      d[idx] = cr; d[idx + 1] = cg; d[idx + 2] = cb; d[idx + 3] = 255;
    }
  }
  return imgData;
}

/* ===== Project texture onto sphere with rotation ===== */
// uses a shared offscreen canvas to avoid putImageData overwriting alpha
let _tmpCv: HTMLCanvasElement | null = null;
function getTmpCanvas(s: number) {
  if (!_tmpCv) _tmpCv = document.createElement("canvas");
  if (_tmpCv.width !== s || _tmpCv.height !== s) { _tmpCv.width = s; _tmpCv.height = s; }
  return _tmpCv;
}

function drawSphereFromTexture(
  ctx: CanvasRenderingContext2D, s: number,
  texData: Uint8ClampedArray, texW: number, texH: number,
  lonOffset: number, atmo: string,
) {
  const cx = s / 2, cy = s / 2, r = s * 0.42;

  // render sphere pixels to temp canvas
  const tmp = getTmpCanvas(s);
  const tmpCtx = tmp.getContext("2d")!;
  const imgData = tmpCtx.createImageData(s, s);
  const d = imgData.data;

  for (let py = 0; py < s; py++) {
    for (let px = 0; px < s; px++) {
      const dx = px - cx, dy = py - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > r) continue;

      const nx = dx / r, ny = dy / r;
      const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));

      let lon = Math.atan2(nx, nz) + lonOffset;
      const lat = Math.asin(ny);
      lon = ((lon % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);

      const tu = Math.floor((lon / (Math.PI * 2)) * texW) % texW;
      const tv = Math.max(0, Math.min(texH - 1, Math.floor(((lat / Math.PI) + 0.5) * texH)));
      const ti = (tv * texW + tu) * 4;

      let cr = texData[ti], cg = texData[ti + 1], cb = texData[ti + 2];

      const lx = -0.5, ly = -0.4, lz = 0.76;
      const lit = 0.1 + Math.max(0, nx * lx + ny * ly + nz * lz) * 0.9;
      cr *= lit; cg *= lit; cb *= lit;

      const hx = lx, hy = ly, hz = lz + 1;
      const hl = Math.sqrt(hx * hx + hy * hy + hz * hz);
      const spec = Math.pow(Math.max(0, (nx * hx / hl + ny * hy / hl + nz * hz / hl)), 50);
      cr = Math.min(255, cr + spec * 100); cg = Math.min(255, cg + spec * 100); cb = Math.min(255, cb + spec * 100);

      const limb = Math.pow(1 - nz, 3) * 0.4;
      cr = Math.min(255, cr + limb * 60); cg = Math.min(255, cg + limb * 100); cb = Math.min(255, cb + limb * 160);

      const aa = Math.max(0, Math.min(1, (r - dist) * 2));
      const idx = (py * s + px) * 4;
      d[idx] = cr; d[idx + 1] = cg; d[idx + 2] = cb; d[idx + 3] = Math.round(255 * aa);
    }
  }
  tmpCtx.clearRect(0, 0, s, s);
  tmpCtx.putImageData(imgData, 0, 0);

  // draw atmosphere glow first on main canvas, then composite sphere on top
  ctx.clearRect(0, 0, s, s);
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const ag = ctx.createRadialGradient(cx, cy, r * 0.9, cx, cy, r * 1.15);
  ag.addColorStop(0, "transparent"); ag.addColorStop(0.5, atmo); ag.addColorStop(1, "transparent");
  ctx.fillStyle = ag;
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.15, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.drawImage(tmp, 0, 0);
}

/* ===== RotatingPlanet ===== */
function RotatingPlanet({ palIndex, seed, size }: { palIndex: number; seed: number; size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const texRef = useRef<{ data: Uint8ClampedArray; w: number; h: number } | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const s = size * 2;
    cv.width = s; cv.height = s;
    const ctx = cv.getContext("2d")!;
    const pal = realPlanets[palIndex];

    // pre-render texture once
    if (!texRef.current) {
      const texW = 256, texH = 128;
      const tex = renderTextureStrip(texW, texH, pal, seed);
      texRef.current = { data: tex.data, w: texW, h: texH };
    }

    let raf = 0, lon = 0, lastTime = 0;
    const speed = 0.008 + (seed % 5) * 0.003;
    const FRAME_INTERVAL = 1000 / 30; // cap at 30fps

    function draw(timestamp: number) {
      if (timestamp - lastTime >= FRAME_INTERVAL) {
        lastTime = timestamp;
        lon += speed;
        const t = texRef.current!;
        drawSphereFromTexture(ctx, s, t.data, t.w, t.h, lon, pal.atmo);
      }
      raf = requestAnimationFrame(draw);
    }
    draw(0);
    return () => cancelAnimationFrame(raf);
  }, [palIndex, seed, size]);

  return <canvas ref={canvasRef} style={{ width: size, height: size }} className="relative" />;
}

/* ===== Sun (static, no rotation needed) ===== */
function RotatingSun({ size }: { size: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const s = size * 2;
    cv.width = s; cv.height = s;
    const ctx = cv.getContext("2d")!;
    const cx = s / 2, cy = s / 2, r = s * 0.42;
    const { fbm } = makeNoise(42);

    // render sphere to a temp canvas to avoid putImageData overwriting
    const tmpCv = document.createElement("canvas");
    tmpCv.width = s; tmpCv.height = s;
    const tmpCtx = tmpCv.getContext("2d")!;
    const imgData = tmpCtx.createImageData(s, s);
    const d = imgData.data;
    for (let py = 0; py < s; py++) {
      for (let px = 0; px < s; px++) {
        const dx = px - cx, dy = py - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > r) continue;
        const nx2 = dx / r, ny2 = dy / r;
        const lon = Math.atan2(nx2, Math.sqrt(Math.max(0, 1 - nx2 * nx2 - ny2 * ny2)));
        const lat = Math.asin(ny2);
        const n = fbm(lon * 4, lat * 4, 4);
        const aa = Math.max(0, Math.min(1, (r - dist) * 2));
        const idx = (py * s + px) * 4;
        d[idx] = 255; d[idx + 1] = Math.min(255, 180 + n * 80); d[idx + 2] = Math.min(255, 30 + n * 60); d[idx + 3] = Math.round(255 * aa);
      }
    }
    tmpCtx.putImageData(imgData, 0, 0);

    // draw corona first on main canvas
    ctx.clearRect(0, 0, s, s);
    ctx.save(); ctx.globalCompositeOperation = "screen";
    for (let i = 3; i >= 1; i--) {
      const gr = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r * (1 + i * 0.3));
      gr.addColorStop(0, `rgba(255,220,50,${0.1 / i})`); gr.addColorStop(0.6, `rgba(255,160,20,${0.04 / i})`); gr.addColorStop(1, "transparent");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(cx, cy, r * (1 + i * 0.3), 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // composite sphere on top
    ctx.drawImage(tmpCv, 0, 0);
  }, [size]);

  return <canvas ref={canvasRef} style={{ width: size, height: size }} className="relative" />;
}

const sizeValues = { lg: 100, md: 84, sm: 68 };

export function PlanetNav() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8">
      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-400/15 text-2xl text-cyan-300 shadow-lg shadow-cyan-400/10 ring-1 ring-cyan-300/30 [font-family:HYShangWeiShouShu,serif]">叁</span>
          <span className="text-sm font-semibold tracking-[0.18em] text-white sm:text-base">{site.name}</span>
        </div>
        <Link href="#contact" className="rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg shadow-cyan-950/20 transition hover:border-cyan-200 hover:bg-cyan-300/10">获取方案</Link>
      </div>

      {/* orbit rings */}
      {[320, 480, 640].map((d) => (
        <div key={d} className="orbit-ring hidden lg:block" style={{ width: d, height: d }} />
      ))}

      {/* center sun */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative">
          <div className="absolute rounded-full" style={{
            inset: -36, background: "radial-gradient(circle, rgba(251,191,36,0.18) 0%, rgba(245,158,11,0.05) 55%, transparent 75%)",
            animation: "pulse-glow 4s ease-in-out infinite",
          }} />
          <div className="absolute rounded-full" style={{
            inset: -20, background: "radial-gradient(circle, rgba(253,224,71,0.22) 0%, rgba(251,191,36,0.06) 60%, transparent 80%)",
            animation: "pulse-glow 3s ease-in-out infinite 0.6s",
          }} />
          <RotatingSun size={144} />
          <span className="absolute inset-0 grid place-items-center text-4xl text-amber-900/60 drop-shadow-[0_0_12px_rgba(254,240,138,0.5)] [font-family:HYShangWeiShouShu,serif] sm:text-5xl">叁</span>
        </div>
        <p className="mt-6 text-center text-base font-medium tracking-wide text-white/90 sm:text-lg">{site.tagline}</p>
        <p className="mt-2 max-w-md text-center text-sm text-slate-400">{site.description}</p>
      </div>

      {/* desktop orbital planets */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="relative mx-auto h-full w-full max-w-5xl">
          {planetNav.map((p, i) => {
            const size = sizeValues[p.size];
            const pal = realPlanets[i];
            const rad = (p.angle * Math.PI) / 180;
            const rx = 300, ry = 230;
            const left = `calc(50% + ${Math.cos(rad) * rx}px)`;
            const top = `calc(50% + ${Math.sin(rad) * ry}px)`;
            const dur = 3 + (p.angle % 5) * 0.4;

            return (
              <Link key={p.href} href={p.href}
                className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 group"
                style={{ left, top, animation: `float ${dur}s ease-in-out infinite ${(p.angle % 7) * 0.3}s` }}
              >
                <div className="absolute rounded-full opacity-40 transition-all duration-500 group-hover:opacity-80" style={{
                  inset: -size * 0.25, background: `radial-gradient(circle, ${pal.atmo} 0%, transparent 70%)`, filter: "blur(8px)",
                }} />
                <div className="transition-transform duration-300 group-hover:scale-[1.15]">
                  <RotatingPlanet palIndex={i} seed={(i + 1) * 137} size={size} />
                </div>
                {pal.ring && (
                  <div className="absolute left-1/2 top-1/2 pointer-events-none" style={{
                    width: size * 1.7, height: size * 0.4, border: `2px solid ${pal.atmo}`, borderRadius: "50%",
                    transform: "translate(-50%, -50%) rotateX(72deg)",
                    boxShadow: `0 0 10px ${pal.atmo}, inset 0 0 6px ${pal.atmo}`, opacity: 0.45,
                  }} />
                )}
                <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-white/70 transition-all duration-300 group-hover:text-white group-hover:-bottom-8">
                  {p.label}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* mobile grid */}
      <div className="mt-10 grid grid-cols-3 gap-5 lg:hidden">
        {planetNav.map((p, i) => {
          const pal = realPlanets[i];
          const mSize = p.size === "lg" ? 76 : p.size === "md" ? 66 : 56;
          return (
            <Link key={p.href} href={p.href} className="group flex flex-col items-center gap-2">
              <div className="relative transition-transform duration-300 group-hover:scale-110"
                style={{ animation: `float ${3 + (p.angle % 4) * 0.5}s ease-in-out infinite ${(p.angle % 5) * 0.3}s` }}>
                <div className="absolute rounded-full" style={{
                  inset: -mSize * 0.15, background: `radial-gradient(circle, ${pal.atmo} 0%, transparent 70%)`, filter: "blur(4px)", opacity: 0.4,
                }} />
                <RotatingPlanet palIndex={i} seed={(i + 1) * 137} size={mSize} />
              </div>
              <span className="text-center text-xs font-medium text-slate-300 transition-colors group-hover:text-white">{p.label}</span>
            </Link>
          );
        })}
      </div>

      {/* scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400"
        style={{ animation: "scroll-hint 2.5s ease-in-out infinite" }}>
        <span className="text-xs tracking-widest">探索更多</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-cyan-300">
          <path d="M10 4v12M5 11l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}
