import * as i from 'react';
import { PageFlip } from 'page-flip';
import { cfg } from '../config';
const photo = (n) => cfg.book.photos[n % cfg.book.photos.length];
const n = { PageFlip };
const r = { default: Img };
const BG_PHOTO_IDS = [1,2,4,5,7,8,10,9];
function Img({ src, alt, fill, priority, className, ...rest }) {
  return <img alt={alt} src={src} decoding="async" className={className} style={fill ? { position: 'absolute', height: '100%', width: '100%', inset: 0, color: 'transparent' } : undefined} {...rest} />;
}

  function C_a() {
    let e = (0, i.useRef)(null),
      a = (0, i.useRef)(null),
      [s, o] = (0, i.useState)(0),
      [l, u] = (0, i.useState)(0);
    return (0, i.useEffect)(() => {
      if (!e.current) return;
      let t = window.matchMedia("(min-width: 768px)").matches,
        i = new n.PageFlip(e.current, {
          width: 400,
          height: 500,
          size: "fixed",
          autoSize: !0,
          showCover: !0,
          drawShadow: !0,
          maxShadowOpacity: 0.5,
          usePortrait: !t,
          mobileScrollSupport: !1,
          swipeDistance: 20,
          startPage: 0
        });
      return a.current = i, i.on("flip", e => {
        o(e.data);
      }), i.on("init", () => {
        u(i.getPageCount());
      }), i.loadFromHTML(e.current.querySelectorAll(".book-page")), () => {
        i.destroy(), a.current = null;
      };
    }, []), <div className="flex flex-col items-center justify-center"><div ref={e} className="md:w-[800px] md:h-[500px]"><div className="book-page bg-blue-700 text-white" data-density="hard" style={{
          width: 200,
          height: 700
        }}><r.default src="/assets/pages/front.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-130 translate-x-3 pointer-events-none select-none" /><div className="flex h-full items-center justify-center text-5xl font-bold" /></div><div className="  book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/left.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain  pointer-events-none select-none" /><r.default src="/assets/elements/fwine.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain  -rotate-12  -translate-x-34 -translate-y-33 scale-35   " /><r.default src="/assets/elements/side3.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain   -translate-x-23 -translate-y-14 scale-78   " /><r.default src="/assets/elements/mouse.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain   z-50 translate-x-20 translate-y-46 scale-55   " /><r.default src="/assets/elements/butter.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-45 rotate-30  -translate-x-28 translate-y-32 " /><r.default src={photo(1)} alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-33  rotate-10  translate-x-14 -translate-y-23 " /><r.default src="/assets/elements/frame10.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-65 rotate-10  translate-x-14 -translate-y-20 " /><r.default src="/assets/elements/text1.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-45   translate-x-10 translate-y-15 " /></div><div className="relative overflow-hidden book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/right.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain  pointer-events-none select-none" /><r.default src="/assets/elements/paper.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain rotate-90 shadow-black   translate-x-18 translate-y-38  scale-50   " /><r.default src="/assets/elements/starB.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black  -rotate-50 -translate-x-17 translate-y-30  scale-50   " /><r.default src={photo(1)} alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-20  translate-x-19 -translate-y-22  scale-22   " /><r.default src={photo(2)} alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-20  translate-x-26 -translate-y-43  scale-22   " /><r.default src={photo(3)} alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-20  translate-x-11 translate-y-1  scale-22   " /><r.default src="/assets/elements/frame9.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-12  translate-x-18 -translate-y-20  scale-80   " /><r.default src="/assets/elements/text2.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-0 -translate-x-13 -translate-y-40  scale-60   " /><r.default src="/assets/elements/kit.png" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain shadow-black rotate-0 -translate-x-13 -translate-y-16  scale-60   " /></div><div className="relative overflow-hidden book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/left.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain pointer-events-none select-none" /><r.default src="/assets/elements/billa6.png" alt="Lyrics" fill={!0} priority={!0} draggable={!1} className="object-contain scale-55 rotate-1 -translate-x-30 -translate-y-10" /><r.default src="/assets/elements/side1.png" alt="Wine" fill={!0} priority={!0} draggable={!1} className="object-contain scale-50 rotate-180 -translate-x-26 translate-y-31" /><r.default src="/assets/elements/starem.png" alt="Tape" fill={!0} priority={!0} draggable={!1} className="object-contain scale-16 -rotate-18 translate-x-18 -translate-y-56 z-20" /><r.default src={photo(4)} alt="Frame" fill={!0} priority={!0} draggable={!1} className="object-contain scale-33 rotate-17 translate-x-13 -translate-y-21 z-30" /><r.default src="/assets/elements/frame11.png" alt="Frame" fill={!0} priority={!0} draggable={!1} className="object-contain scale-75 rotate-18 translate-x-10 -translate-y-11 z-30" /><r.default src="/assets/elements/moon.png" alt="Recorder" fill={!0} priority={!0} draggable={!1} className="object-contain scale-34 -rotate-14 -translate-x-20 translate-y-30 z-40" /><r.default src="/assets/elements/fits.png" alt="Recorder" fill={!0} priority={!0} draggable={!1} className="object-contain scale-44 -rotate-14 -translate-x-30 -translate-y-50 z-40" /><r.default src="/assets/elements/note1.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68 -rotate-7 z-50 translate-x-14 translate-y-38 " /><r.default src="/assets/elements/lovetape.png" alt="Old Paper" fill={!0} priority={!0} draggable={!1} className="object-contain scale-19 rotate-0 z-50 translate-x-10 translate-y-24" /></div><div className="relative overflow-hidden book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/right.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain pointer-events-none select-none" /><r.default src="/assets/elements/side2.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 translate-x-16 translate-y-23 " /><r.default src="/assets/elements/billa.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-38  rotate-0 z-50 -translate-x-14 -translate-y-28 " /><r.default src="/assets/elements/boqey.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-48  rotate-0 z-50 -translate-x-14 translate-y-28 " /><r.default src={photo(5)} alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-32  rotate-0 z-50 translate-x-19 -translate-y-32 " /><r.default src="/assets/frames/frame5.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 translate-x-18 -translate-y-28 " /><r.default src="/assets/elements/miss.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-48  rotate-18 z-50 translate-x-28 translate-y-4 " /></div><div className="relative overflow-hidden book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/left.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain pointer-events-none select-none" /><r.default src="/assets/elements/side4.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 -translate-x-22 translate-y-23 " /><r.default src="/assets/elements/disk.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 -translate-x-50 -translate-y-15 " /><r.default src="/assets/elements/disk.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 -translate-x-50 -translate-y-15 " /><r.default src="/assets/elements/billa5.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 translate-x-19 translate-y-33 " /><r.default src={photo(4)} alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-26  -rotate-11 z-50 translate-x-4 -translate-y-12 " /><r.default src={photo(10)} alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-26  rotate-11 z-50 translate-x-16 -translate-y-40 " /><r.default src="/assets/elements/frame8.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 translate-x-10 -translate-y-25 " /><r.default src="/assets/elements/twoStar.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-38  rotate-0 z-50 -translate-x-14 translate-y-20 " /><r.default src="/assets/elements/text3.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-48  rotate-0 z-50 -translate-x-22 -translate-y-48 " /></div><div className="relative overflow-hidden book-page bg-amber-50 text-black" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/right.jpg" alt="Front Cover" fill={!0} priority={!0} draggable={!1} className="object-contain pointer-events-none select-none" /><r.default src="/assets/elements/side5.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-78  rotate-0 z-50 translate-x-22 translate-y-14 " /><r.default src="/assets/elements/text4.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-58  rotate-0 z-50 -translate-x-6 -translate-y-40 " /><r.default src={photo(9)} alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-28  -rotate-4 z-50 -translate-x-18 -translate-y-16 " /><r.default src={photo(8)} alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-27  rotate-10 z-50 -translate-x-11 translate-y-13 " /><r.default src="/assets/elements/frame7.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-68  rotate-0 z-50 -translate-x-14 translate-y-1 " /><r.default src="/assets/elements/billa4.png" alt="Disk" fill={!0} priority={!0} draggable={!1} className="object-contain scale-58  rotate-0 z-50 -translate-x-17 translate-y-40 " /></div><div className="relative overflow-hidden book-page bg-blue-700 text-white" data-density="hard" style={{
          width: 600,
          height: 500
        }}><r.default src="/assets/pages/back.png" alt="Back Cover" fill={!0} priority={!0} draggable={!1} className="object-contain scale-130 translate-x-3 pointer-events-none select-none" /></div></div><div className="flex items-center justify-center gap-3 mt-4 z-30 select-none"><button type="button" aria-label="Previous Page" onClick={() => a.current?.flipPrev()} className="px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-md transition-all cursor-pointer shadow-sm">{"‹ Prev"}</button><span className="text-[11px] font-mono text-white/60 tracking-widest px-2">{s + 1}{" / "}{l || 7}</span><button type="button" aria-label="Next Page" onClick={() => a.current?.flipNext()} className="px-3.5 py-1.5 text-xs font-medium tracking-wider uppercase rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 border border-white/15 backdrop-blur-md transition-all cursor-pointer shadow-sm">{"Next ›"}</button></div></div>;
  }
  function s(e) {
    return function () {
      e |= 0;
      let t = Math.imul((e = e + 0x6d2b79f5 | 0) ^ e >>> 15, 1 | e);
      return (((t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t) ^ t >>> 14) >>> 0) / 0x100000000;
    };
  }
  function o(e, t, i) {
    return e > i.excludeTop[0] && e < i.excludeTop[1] && t > i.excludeLeft[0] && t < i.excludeLeft[1];
  }
  let l = BG_PHOTO_IDS.map(photo);
  function C_u({
    src: e,
    top: i,
    left: n,
    size: r,
    rotate: a,
    delay: s
  }) {
    return <div className="bg-photo" style={{
      top: i,
      left: n,
      width: r,
      height: r,
      "--rot": `${a}deg`,
      "--delay": `${s}s`
    }}><img src={e} alt="" draggable={!1} onError={e => {
        e.currentTarget.style.display = "none";
      }} /></div>;
  }
  let c = e => <svg viewBox="0 0 100 90" {...e}><path d="M50 82C22 62 6 44 6 26 6 12 17 3 30 3c9 0 17 5 20 13 3-8 11-13 20-13 13 0 24 9 24 23 0 18-16 36-44 56z" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
    h = e => <svg viewBox="0 0 100 100" {...e}><g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M50 78C28 62 15 47 15 32c0-12 9-20 19-20 7 0 13 4 16 10 3-6 9-10 16-10 10 0 19 8 19 20 0 15-13 30-35 46z" /><path d="M10 12l80 76" /><path d="M78 78l12 10M88 88l10-12" /></g></svg>,
    d = e => <svg viewBox="0 0 100 100" {...e}><g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M38 66C22 54 12 43 12 31c0-9 7-15 15-15 5 0 10 3 12 8 2-5 7-8 12-8 8 0 15 6 15 15 0 5-2 9-5 13" /><path d="M62 84C46 72 36 61 36 49c0-9 7-15 15-15 5 0 10 3 12 8 2-5 7-8 12-8 8 0 15 6 15 15 0 12-13 24-28 35z" /></g></svg>,
    p = [c, c, h, d, c, e => <svg viewBox="0 0 100 100" {...e}><g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M50 50c0-16-8-28-4-40 8 6 14 20 12 34" /><path d="M50 50c14-6 22-18 34-18-2 10-12 22-26 26" /><path d="M50 50c8 14 6 28 14 38-10-2-22-14-24-28" /><path d="M50 50c-14 6-20 20-32 22 4-10 12-22 26-26" /><path d="M50 50c-8-12-4-26-12-36 10 2 20 12 22 26" /><circle cx="50" cy="50" r="5" /></g></svg>, h, e => <svg viewBox="0 0 100 100" {...e}><path d="M50 8c3 16 8 26 14 32 12 3 22 8 28 10-10 4-20 9-28 12-6 10-11 22-14 30-3-8-8-20-14-30-8-3-18-8-28-12 10-2 20-7 28-10 6-6 11-16 14-32z" fill="none" strokeWidth="2.5" strokeLinejoin="round" /></svg>, d];
  export default (function BookSection() {
    let e = (0, i.useMemo)(() => function (e, t, i) {
        let n = [],
          r = [];
        for (let a = 0; a < t; a++) {
          let t = null,
            a = 1 / 0;
          for (let r = 0; r < 60; r++) {
            let r = i.minTop + e() * (i.maxTop - i.minTop),
              s = i.minLeft + e() * (i.maxLeft - i.minLeft),
              l = Math.round(i.minSize + e() * (i.maxSize - i.minSize)),
              u = Math.round(i.minRot + e() * (i.maxRot - i.minRot));
            if (o(r, s, i)) continue;
            let c = {
                top: r,
                left: s,
                size: l
              },
              h = n.reduce((e, t) => Math.max(e, function (e, t) {
                let i = e.left - t.left,
                  n = e.top - t.top,
                  r = Math.sqrt(i * i + n * n);
                return 0.11 * e.size / 2 + 0.11 * t.size / 2 - r;
              }(c, t)), -1 / 0),
              d = 0 === n.length ? -1 / 0 : h;
            if (d < a && (a = d, t = {
              top: r,
              left: s,
              size: l,
              rotate: u
            }), d <= 0) break;
          }
          let s = t ?? {
            top: i.minTop + e() * (i.maxTop - i.minTop),
            left: i.minLeft + e() * (i.maxLeft - i.minLeft),
            size: Math.round(i.minSize + e() * (i.maxSize - i.minSize)),
            rotate: Math.round(i.minRot + e() * (i.maxRot - i.minRot))
          };
          n.push({
            top: s.top,
            left: s.left,
            size: s.size
          }), r.push({
            top: `${s.top.toFixed(1)}%`,
            left: `${s.left.toFixed(1)}%`,
            rotate: s.rotate,
            size: s.size,
            delay: Number((0.5 * e()).toFixed(2))
          });
        }
        return r;
      }(s(7), l.length, {
        minTop: 3,
        maxTop: 90,
        minLeft: 3,
        maxLeft: 86,
        minSize: 130,
        maxSize: 205,
        minRot: -18,
        maxRot: 18,
        excludeTop: [30, 70],
        excludeLeft: [30, 70]
      }).map((e, t) => ({
        ...e,
        src: l[t]
      })), []),
      n = (0, i.useMemo)(() => {
        let e = s(21),
          t = s(33);
        return function (e, t) {
          let i = [];
          for (let n = 0; n < 14; n++) {
            let n = 0,
              r = 0,
              a = 0;
            do n = t.minTop + e() * (t.maxTop - t.minTop), r = t.minLeft + e() * (t.maxLeft - t.minLeft), a++; while (o(n, r, t) && a < 25);
            i.push({
              top: `${n.toFixed(1)}%`,
              left: `${r.toFixed(1)}%`,
              rotate: Math.round(t.minRot + e() * (t.maxRot - t.minRot)),
              size: Math.round(t.minSize + e() * (t.maxSize - t.minSize)),
              delay: Number((0.5 * e()).toFixed(2))
            });
          }
          return i;
        }(e, {
          minTop: 2,
          maxTop: 94,
          minLeft: 2,
          maxLeft: 92,
          minSize: 36,
          maxSize: 68,
          minRot: -24,
          maxRot: 24,
          excludeTop: [34, 66],
          excludeLeft: [34, 66]
        }).map(e => ({
          ...e,
          Comp: p[Math.floor(t() * p.length)]
        }));
      }, []);
    return <div className="stage"><style>{`
        .stage {
          --bg-ink: #0E0B09;
          --bg-ink-2: #1A1512;
          --bg-amber: #E7C687;
          --bg-hair: rgba(255,255,255,0.07);

          position: relative;
          min-height: 100dvh;
          width: 100%;
          overflow: hidden;
          background: var(--bg-ink);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stage__ground {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(60% 50% at 50% 8%, var(--bg-ink-2) 0%, transparent 70%),
            radial-gradient(120% 90% at 50% 100%, #050403 0%, var(--bg-ink) 60%);
        }

        .stage__spotlight {
          position: absolute;
          top: -18%;
          left: 50%;
          width: 62vmax;
          height: 62vmax;
          transform: translateX(-50%);
          border-radius: 50%;
          background: radial-gradient(circle, rgba(231,198,135,0.14) 0%, transparent 62%);
          filter: blur(40px);
          opacity: 0;
          animation: fade-in 1.8s ease-out forwards;
        }

        .stage__ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: min(72vmin, 640px);
          height: min(72vmin, 640px);
          transform: translate(-50%, -50%);
          border-radius: 50%;
          border: 1px solid var(--bg-hair);
          box-shadow: 0 0 0 1px rgba(0,0,0,0.4) inset;
          opacity: 0;
          animation: fade-in 2s ease-out forwards;
          animation-delay: 0.2s;
        }

        /* background traces: photos + doodles, pushed back together */
        .stage__traces {
          position: absolute;
          inset: 0;
          /* one dial for "how present the background texture is" */
          opacity: 0.5;
        }

        .bg-photo {
          position: absolute;
          overflow: hidden;
          border-radius: 1.1rem;
          opacity: 0;
          filter: grayscale(0.35) saturate(0.75) brightness(0.6) contrast(1.02) blur(0.6px);
          box-shadow: 0 14px 30px -18px rgba(0,0,0,0.7);
          transform: rotate(var(--rot)) scale(0.94);
          animation: bg-in 1.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          animation-delay: var(--delay);
        }
        .bg-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .bg-photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(160deg, rgba(0,0,0,0.05) 0%, rgba(14,11,9,0.55) 100%);
        }

        .bg-doodle {
          position: absolute;
          opacity: 0;
          color: var(--bg-hair);
          transform: rotate(var(--rot));
          animation: bg-doodle-in 1.1s ease-out forwards;
          animation-delay: var(--delay);
        }
        .bg-doodle svg { width: 100%; height: 100%; stroke: currentColor; display: block; }

        .stage__grain {
          position: absolute;
          inset: -10%;
          opacity: 0.045;
          mix-blend-mode: overlay;
          pointer-events: none;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
        }

        .stage__vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(120% 100% at 50% 55%, transparent 34%, rgba(0,0,0,0.68) 100%);
          pointer-events: none;
        }

        .stage__book {
          position: relative;
          z-index: 5;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          max-width: 100vw;
        }

        .stage__book-shadow {
          position: absolute;
          bottom: -2%;
          left: 50%;
          width: 56%;
          height: 44px;
          transform: translateX(-50%);
          background: radial-gradient(ellipse at center, rgba(0,0,0,0.6), transparent 72%);
          filter: blur(10px);
          pointer-events: none;
        }

        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes bg-in {
          from { opacity: 0; transform: rotate(var(--rot)) scale(0.94); }
          to   { opacity: 1; transform: rotate(var(--rot)) scale(1); }
        }
        @keyframes bg-doodle-in { from { opacity: 0; } to { opacity: 1; } }

        @media (max-width: 860px) {
          .stage__book {
            transform: scale(min(0.64, calc((100vw - 44px) / 480)));
            transform-origin: center center;
          }
        }

        @media (max-width: 520px) {
          .stage__book {
            transform: scale(min(0.54, calc((100vw - 36px) / 520)));
            transform-origin: center center;
          }
        }

        @media (max-width: 640px) {
          .stage__traces { transform: scale(0.55); transform-origin: 50% 40%; opacity: 0.3; }
        }


        @media (prefers-reduced-motion: reduce) {
          .stage__spotlight, .stage__ring, .bg-photo, .bg-doodle { animation: none; opacity: 1; }
        }
      `}</style><div className="stage__ground" /><div className="stage__spotlight" /><div className="stage__ring" /><div className="stage__traces">{e.map((e, i) => <C_u {...e} key={i} />)}{n.map(({
          Comp: C_e,
          top: i,
          left: n,
          size: r,
          rotate: a,
          delay: s
        }, o) => <div className="bg-doodle" style={{
          top: i,
          left: n,
          width: r,
          height: r,
          "--rot": `${a}deg`,
          "--delay": `${s}s`
        }} key={o}><C_e /></div>)}</div><div className="stage__grain" /><div className="stage__vignette" /><div className="stage__book"><div className="stage__book-shadow" /><C_a /></div></div>;
  });
