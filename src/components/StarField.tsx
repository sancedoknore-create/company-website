"use client";

import { useEffect, useRef } from "react";

interface Star { x: number; y: number; vx: number; vy: number; r: number; o: number; }
interface BigStar { x: number; y: number; r: number; phase: number; speed: number; color: string; }
interface Meteor { x: number; y: number; vx: number; vy: number; len: number; o: number; life: number; max: number; }
interface Nebula { x: number; y: number; rx: number; ry: number; color: [number,number,number]; phase: number; speed: number; rot: number; }

export function StarField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0, w = 0, h = 0, t = 0;
    const mouse = { x: -9999, y: -9999 };

    // layers
    const dustA: Star[] = [];   // far dust — tiny, slow
    const dustB: Star[] = [];   // mid dust — slightly bigger
    const dustC: Star[] = [];   // near dust — bigger, faster
    const big: BigStar[] = [];
    const meteors: Meteor[] = [];
    const nebulae: Nebula[] = [];

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      c.width = w; c.height = h;
    }

    function makeStar(count: number, rMin: number, rMax: number, sMin: number, sMax: number, oMin: number, oMax: number): Star[] {
      const arr: Star[] = [];
      for (let i = 0; i < count; i++) arr.push({
        x: Math.random()*w, y: Math.random()*h,
        vx: (Math.random()-0.5)*sMax + (Math.random()-0.5)*sMin,
        vy: (Math.random()-0.5)*sMax + (Math.random()-0.5)*sMin,
        r: Math.random()*(rMax-rMin)+rMin,
        o: Math.random()*(oMax-oMin)+oMin,
      });
      return arr;
    }

    function init() {
      dustA.length = dustB.length = dustC.length = big.length = nebulae.length = 0;
      dustA.push(...makeStar(280, 0.2, 0.8, 0.02, 0.06, 0.15, 0.4));
      dustB.push(...makeStar(120, 0.6, 1.4, 0.04, 0.12, 0.25, 0.55));
      dustC.push(...makeStar(40, 1.2, 2.2, 0.08, 0.2, 0.4, 0.75));

      const colors = ["165,243,252","103,232,249","196,181,253","249,168,212","253,230,138","255,255,255","147,197,253","252,211,77"];
      for (let i = 0; i < 25; i++) big.push({
        x: Math.random()*w, y: Math.random()*h,
        r: Math.random()*2.5+1.8, phase: Math.random()*6.28,
        speed: Math.random()*0.04+0.025,
        color: colors[Math.floor(Math.random()*colors.length)],
      });

      const nc: [number,number,number][] = [[34,211,238],[124,58,237],[236,72,153],[14,165,233],[88,28,135],[6,182,212],[167,139,250]];
      for (let i = 0; i < 7; i++) nebulae.push({
        x: Math.random()*w, y: Math.random()*h*0.9,
        rx: Math.random()*320+200, ry: Math.random()*200+120,
        color: nc[i%nc.length], phase: Math.random()*6.28,
        speed: Math.random()*0.002+0.001, rot: Math.random()*Math.PI,
      });
    }

    function drawNebulae() {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (const n of nebulae) {
        const pulse = (Math.sin(n.phase + t*n.speed)+1)/2*0.4+0.6;
        const a = 0.055 * pulse;
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.rotate(n.rot);
        const g = ctx.createRadialGradient(0,0,0, 0,0,n.rx);
        g.addColorStop(0, `rgba(${n.color},${a*1.2})`);
        g.addColorStop(0.3, `rgba(${n.color},${a*0.7})`);
        g.addColorStop(0.6, `rgba(${n.color},${a*0.25})`);
        g.addColorStop(1, `rgba(${n.color},0)`);
        ctx.fillStyle = g;
        ctx.scale(1, n.ry/n.rx);
        ctx.beginPath(); ctx.arc(0,0,n.rx,0,Math.PI*2); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    function moveStar(s: Star) {
      const dx = s.x-mouse.x, dy = s.y-mouse.y;
      const d = Math.sqrt(dx*dx+dy*dy);
      if (d < 100 && d > 0) { const f=(100-d)/100*0.4; s.vx+=dx/d*f; s.vy+=dy/d*f; }
      s.vx*=0.985; s.vy*=0.985;
      s.x+=s.vx; s.y+=s.vy;
      if(s.x<-5)s.x=w+5; if(s.x>w+5)s.x=-5;
      if(s.y<-5)s.y=h+5; if(s.y>h+5)s.y=-5;
    }

    function drawDust(arr: Star[], colorBase: string) {
      for (const s of arr) {
        moveStar(s);
        // tiny twinkle
        const tw = (Math.sin(t*0.02+s.x*0.1+s.y*0.1)+1)/2*0.3+0.7;
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(${colorBase},${s.o*tw})`;
        ctx.fill();
      }
    }

    function drawBig() {
      for (const s of big) {
        const b = (Math.sin(s.phase+t*s.speed)+1)/2;
        const a = b*0.65+0.3;
        const r = s.r*(0.85+b*0.3);
        ctx.save(); ctx.translate(s.x,s.y);
        // outer glow
        const g = ctx.createRadialGradient(0,0,0,0,0,r*5);
        g.addColorStop(0,`rgba(${s.color},${a*0.45})`);
        g.addColorStop(0.4,`rgba(${s.color},${a*0.12})`);
        g.addColorStop(1,`rgba(${s.color},0)`);
        ctx.fillStyle=g;
        ctx.beginPath(); ctx.arc(0,0,r*5,0,Math.PI*2); ctx.fill();
        // core
        ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2);
        ctx.fillStyle=`rgba(${s.color},${a})`; ctx.fill();
        // bright center
        ctx.beginPath(); ctx.arc(0,0,r*0.4,0,Math.PI*2);
        ctx.fillStyle=`rgba(255,255,255,${a*0.8})`; ctx.fill();
        ctx.restore();
      }
    }

    function spawnMeteor() {
      const a = (Math.random()*40+20)*Math.PI/180;
      const sp = Math.random()*8+10;
      meteors.push({
        x: Math.random()*w*1.3, y:-30,
        vx: -Math.cos(a)*sp, vy: Math.sin(a)*sp,
        len: Math.random()*120+80, o:1,
        life:0, max: Math.random()*50+35,
      });
    }

    function drawMeteors() {
      for (let i=meteors.length-1;i>=0;i--) {
        const m=meteors[i]; m.x+=m.vx; m.y+=m.vy; m.life++;
        const p=m.life/m.max;
        m.o = p<0.2? p/0.2 : 1-(p-0.2)/0.8;
        const speed=Math.sqrt(m.vx*m.vx+m.vy*m.vy);
        const tx=m.x-(m.vx/speed)*m.len, ty=m.y-(m.vy/speed)*m.len;
        const g=ctx.createLinearGradient(m.x,m.y,tx,ty);
        g.addColorStop(0,`rgba(255,255,255,${m.o})`);
        g.addColorStop(0.15,`rgba(165,243,252,${m.o*0.8})`);
        g.addColorStop(0.5,`rgba(103,232,249,${m.o*0.3})`);
        g.addColorStop(1,`rgba(103,232,249,0)`);
        ctx.beginPath(); ctx.strokeStyle=g; ctx.lineWidth=2;
        ctx.moveTo(m.x,m.y); ctx.lineTo(tx,ty); ctx.stroke();
        // head
        const hg=ctx.createRadialGradient(m.x,m.y,0,m.x,m.y,4);
        hg.addColorStop(0,`rgba(255,255,255,${m.o})`);
        hg.addColorStop(1,`rgba(165,243,252,0)`);
        ctx.fillStyle=hg; ctx.fillRect(m.x-4,m.y-4,8,8);
        if(m.life>=m.max||m.x<-200||m.y>h+200) meteors.splice(i,1);
      }
    }

    // --- pre-rendered galaxy textures ---
    interface GalaxyTex { img: HTMLCanvasElement; x: number; y: number; rot: number; size: number; }
    const galaxyTextures: GalaxyTex[] = [];

    function hashG(x: number, y: number, s: number) {
      let h = s; h=((h<<5)-h+x)|0; h=((h<<5)-h+y)|0;
      h=Math.sin(h*12.9898+78.233)*43758.5453; return h-Math.floor(h);
    }
    function noiseG(nx: number, ny: number, s: number) {
      const ix=Math.floor(nx),iy=Math.floor(ny),fx=nx-ix,fy=ny-iy;
      const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy);
      return hashG(ix,iy,s)*(1-u)*(1-v)+hashG(ix+1,iy,s)*u*(1-v)+hashG(ix,iy+1,s)*(1-u)*v+hashG(ix+1,iy+1,s)*u*v;
    }
    function fbmG(x: number,y: number,s: number) {
      let v=0,a=0.5,f=1;
      for(let i=0;i<4;i++){v+=noiseG(x*f,y*f,s)*a;a*=0.5;f*=2;}
      return v;
    }

    function renderGalaxyTexture(size: number, color: [number,number,number], seed: number): HTMLCanvasElement {
      const cv = document.createElement("canvas");
      const s = size * 2;
      cv.width = s; cv.height = s;
      const gctx = cv.getContext("2d")!;
      const imgData = gctx.createImageData(s, s);
      const d = imgData.data;
      const cx = s/2, cy = s/2;
      const arms = 2 + (seed % 2); // 2 or 3 arms
      const twist = 2.5 + (seed % 3) * 0.5;

      for (let py = 0; py < s; py++) {
        for (let px = 0; px < s; px++) {
          const dx = px - cx, dy = (py - cy) * 1.6; // elongate to ellipse
          const dist = Math.sqrt(dx*dx + dy*dy);
          const maxR = s * 0.45;
          if (dist > maxR) continue;

          const angle = Math.atan2(dy, dx);
          const r = dist / maxR; // 0..1

          // spiral arm pattern
          let armVal = 0;
          for (let a = 0; a < arms; a++) {
            const armAngle = (a / arms) * Math.PI * 2;
            // logarithmic spiral: expected angle at this radius
            const spiralAngle = armAngle + r * twist * Math.PI;
            // angular distance to nearest arm
            let diff = angle - spiralAngle;
            diff = Math.atan2(Math.sin(diff), Math.cos(diff)); // wrap to -PI..PI
            // arm width narrows with radius
            const armWidth = 0.5 * (1 - r * 0.4);
            const armBrightness = Math.exp(-(diff * diff) / (2 * armWidth * armWidth));
            armVal = Math.max(armVal, armBrightness);
          }

          // noise perturbation
          const n = fbmG(px * 0.03, py * 0.03, seed);
          armVal *= (0.6 + n * 0.8);

          // radial falloff — bright center, fade out
          const radial = Math.exp(-r * 2.5);
          // core bulge
          const core = Math.exp(-r * r * 20) * 1.5;

          let brightness = (armVal * (1 - r * 0.3) + core) * radial;
          brightness = Math.min(1, brightness);

          // scatter stars in arms
          const starNoise = hashG(px * 7, py * 13, seed + 99);
          const starThreshold = 0.997 - armVal * 0.01;
          const hasStar = starNoise > starThreshold && brightness > 0.02;

          // color: bluer in arms, yellower in core
          const coreBlend = Math.min(1, core * 2);
          const cr = color[0] * (1 - coreBlend * 0.3) + 255 * coreBlend * 0.3;
          const cg = color[1] * (1 - coreBlend * 0.2) + 240 * coreBlend * 0.2;
          const cb = color[2] * (1 - coreBlend * 0.5) + 200 * coreBlend * 0.5;

          const alpha = brightness * 0.12; // keep it subtle / distant
          const idx = (py * s + px) * 4;

          if (hasStar) {
            // tiny bright star
            d[idx] = 255; d[idx+1] = 255; d[idx+2] = 255;
            d[idx+3] = Math.round(Math.min(255, brightness * 80));
          } else {
            d[idx] = Math.min(255, cr);
            d[idx+1] = Math.min(255, cg);
            d[idx+2] = Math.min(255, cb);
            d[idx+3] = Math.round(Math.min(255, alpha * 255));
          }
        }
      }
      gctx.putImageData(imgData, 0, 0);

      // bright core glow overlay
      gctx.save();
      gctx.globalCompositeOperation = "screen";
      const coreG = gctx.createRadialGradient(cx, cy, 0, cx, cy, s * 0.08);
      coreG.addColorStop(0, `rgba(255,240,200,0.25)`);
      coreG.addColorStop(0.5, `rgba(${color},0.1)`);
      coreG.addColorStop(1, "transparent");
      gctx.fillStyle = coreG;
      gctx.beginPath(); gctx.arc(cx, cy, s * 0.08, 0, Math.PI * 2); gctx.fill();
      gctx.restore();

      return cv;
    }

    function initGalaxies() {
      galaxyTextures.length = 0;
      galaxyTextures.push({
        img: renderGalaxyTexture(140, [130,180,255], 17),
        x: w * 0.1, y: h * 0.22, rot: 0.4, size: 140,
      });
      galaxyTextures.push({
        img: renderGalaxyTexture(110, [200,170,255], 31),
        x: w * 0.88, y: h * 0.68, rot: 2.0, size: 110,
      });
      if (w > 900) {
        galaxyTextures.push({
          img: renderGalaxyTexture(80, [180,220,255], 53),
          x: w * 0.65, y: h * 0.12, rot: 1.2, size: 80,
        });
      }
    }

    function drawGalaxies() {
      for (const g of galaxyTextures) {
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rot + t * 0.00015);
        const s = g.size;
        ctx.drawImage(g.img, -s, -s, s * 2, s * 2);
        ctx.restore();
      }
    }

    function animate() {
      t++;
      ctx.clearRect(0,0,w,h);
      // deep space gradient base
      const bg = ctx.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,"rgba(2,6,23,0.4)");
      bg.addColorStop(0.5,"rgba(15,3,30,0.3)");
      bg.addColorStop(1,"rgba(2,6,23,0.4)");
      ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);

      drawNebulae();
      drawGalaxies();
      drawDust(dustA, "180,200,230");
      drawDust(dustB, "200,220,245");
      drawDust(dustC, "220,235,255");
      drawBig();
      drawMeteors();
      if(Math.random()<0.012) spawnMeteor();
      raf=requestAnimationFrame(animate);
    }

    const onMove = (e: MouseEvent) => { mouse.x=e.clientX; mouse.y=e.clientY; };
    const onLeave = () => { mouse.x=-9999; mouse.y=-9999; };

    resize(); init(); initGalaxies(); animate();
    const onResize = () => { resize(); init(); initGalaxies(); };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize",onResize); window.removeEventListener("mousemove",onMove); window.removeEventListener("mouseleave",onLeave); };
  }, []);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />;
}
