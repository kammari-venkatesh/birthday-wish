import * as r from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { cfg } from '../config';
const n = r, a = { createPortal }, nV = gsap;
const s = { useRouter: () => ({ push: (u) => window.location.assign(u) }) };
const target = new Date(cfg.gate.targetISO).getTime();
async function nH() {
  const diff = target - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 };
  const t = Math.floor(diff / 1000);
  return { total: t, days: Math.floor(t / 86400), hours: Math.floor((t % 86400) / 3600), minutes: Math.floor((t % 3600) / 60), seconds: t % 60 };
}

  export default (function Showtime({
    tickerText: e = "SAVE THE DATE · NOV 11 ·",
    marqueeTitle: t = "NOW SHOWING",
    marqueeSub: i = "a Pipi production, live NOV 11th",
    doorsText: o = "doors open at midnight, IST",
    songSrc: l,
    songVolume: u = 0.6,
    redirectTo: c,
    children: h,
    showPreviewButton: d = !0
  }) {
    let p = (0, s.useRouter)(),
      [f, m] = (0, r.useState)(!0),
      [g, v] = (0, r.useState)(!1),
      [y, x] = (0, r.useState)(!0),
      _ = (0, r.useRef)(null),
      b = (0, r.useRef)(null),
      S = (0, r.useRef)(null),
      w = (0, r.useRef)(null),
      M = (0, r.useRef)(null),
      T = (0, r.useRef)(null),
      E = (0, r.useRef)(null),
      A = (0, r.useRef)(null),
      C = (0, r.useRef)(null),
      P = (0, r.useRef)(null),
      R = (0, r.useRef)(null),
      I = (0, r.useRef)(null),
      L = (0, r.useRef)(null),
      N = (0, r.useRef)({
        days: !1,
        hours: !1,
        minutes: !1,
        seconds: !1
      }),
      D = (0, r.useRef)(!1),
      O = (0, r.useRef)(!1),
      k = (0, r.useRef)(null),
      KD = (0, r.useRef)(null),
      PASSED = (0, r.useRef)(Date.now() >= target),
      T0 = (0, r.useRef)(Date.now());
    (0, r.useEffect)(() => {
      requestAnimationFrame(() => document.getElementById('curtain-splash')?.remove()), O.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches, x(!0);
    }, []), (0, r.useEffect)(() => {
      if (g) return;
      let e = document.body.style.overflow;
      return document.body.style.overflow = "hidden", () => {
        document.body.style.overflow = e;
      };
    }, [g]), (0, r.useEffect)(() => {
      if (g || !y) return;
      let e = (e, t) => {
        if (e) {
          e.innerHTML = "";
          for (let i = 0; i < t; i++) {
            let t = document.createElement("span");
            t.className = "bulb-dot", e.appendChild(t);
          }
        }
      };
      e(E.current, 22), e(A.current, 22);
    }, [g, y]), (0, r.useEffect)(() => {
      if (g || !y || O.current) return;
      let e = _.current?.querySelectorAll(".bulb-dot"),
        t = e ? nV.to(e, {
          opacity: 1,
          scale: 1.5,
          duration: 0.5,
          ease: "power1.inOut",
          stagger: {
            each: 0.045,
            repeat: -1,
            yoyo: !0
          }
        }) : null,
        i = !1;
      return !function e() {
        i || nV.to(S.current, {
          opacity: () => 0.045 * Math.random(),
          duration: () => 0.06 + 0.18 * Math.random(),
          ease: "power1.inOut",
          onComplete: e
        });
      }(), () => {
        i = !0, t?.kill(), S.current && nV.killTweensOf(S.current);
      };
    }, [g, y]), (0, r.useEffect)(() => {
      if (g || !l || !y) return;
      let e = C.current;
      if (!e) return;
      e.volume = u;
      let t = () => {
        e.play().catch(() => {});
      };
      return t(), window.addEventListener("pointerdown", t, {
        once: !0
      }), () => {
        window.removeEventListener("pointerdown", t), e.pause(), e.currentTime = 0;
      };
    }, [g, l, u, y]);
    let U = (0, r.useCallback)((e, t) => {
        for (let i of (e.innerHTML = "", t)) {
          let t = document.createElement("span");
          t.className = "od-col";
          let i = document.createElement("span");
          i.className = "od-strip";
          for (let e = 0; e < 10; e++) {
            let t = document.createElement("span");
            t.className = "od-digit", t.textContent = String(e), i.appendChild(t);
          }
          t.appendChild(i), e.appendChild(t);
        }
      }, []),
      F = (0, r.useCallback)((e, t, i) => {
        [...e.children].forEach((e, n) => {
          let r = e.getBoundingClientRect().height,
            a = e.querySelector(".od-strip");
          a && (i && !O.current ? nV.to(a, {
            y: -t[n] * r,
            duration: 0.5,
            ease: "power3.out"
          }) : nV.set(a, {
            y: -t[n] * r
          }));
        });
      }, []),
      z = (0, r.useCallback)((e, t, i) => {
        if (!e) return;
        let n = i.split("").map(Number);
        if (!N.current[t]) {
          U(e, n), N.current[t] = !0, requestAnimationFrame(() => F(e, n, !1));
          return;
        }
        F(e, n, !0);
      }, [U, F]),
      B = (0, r.useCallback)(() => {
        if (D.current) return;
        D.current = !0, k.current && (clearInterval(k.current), k.current = null), nV.killTweensOf(_.current?.querySelectorAll(".bulb-dot") ?? []), S.current && nV.killTweensOf(S.current);
        // Tell the embedded age screen what the curtain is doing.
        const announce = state => {
          window.__curtainState = state;
          document.querySelectorAll("iframe").forEach(fr => {
            try {
              fr.contentWindow.postMessage({ type: "curtain", state }, "*");
            } catch (err) {}
          });
        };
        const finish = () => {
          announce("opened");
          c ? p.push(c) : v(!0);
        };
        // Countdown is separate from the curtain: a passed date skips the wait,
        // but the closed curtain is always shown briefly and always opens.
        const HOLD_MS = 1300, READY_MAX_MS = 8000;
        const assetsReady = new Promise(resolve => {
          const t0 = Date.now();
          (function poll() {
            if (window.__ageReady || Date.now() - t0 > READY_MAX_MS) return resolve();
            setTimeout(poll, 50);
          })();
        }).then(() => document.fonts && document.fonts.ready);
        const hold = new Promise(resolve => setTimeout(resolve, Math.max(0, HOLD_MS - (Date.now() - T0.current))));
        Promise.all([assetsReady, hold]).then(() => {
          const t = w.current, i = M.current;
          if (O.current || !t || !i) {
            announce("opening");
            nV.to(_.current, { opacity: 0, duration: 0.5, ease: "power1.out", onComplete: finish });
            return;
          }
          C.current && !C.current.paused && nV.to(C.current, { volume: 0, duration: 1.1, ease: "power1.in" });
          announce("opening");
          const tl = nV.timeline({ onComplete: finish });
          if (!PASSED.current) tl.to(T.current, { opacity: 0, y: -10, duration: 0.35, ease: "power2.inOut" });
          tl.addLabel("open", PASSED.current ? "+=0" : "+=0.05").to(t, {
            xPercent: -100,
            duration: 1,
            ease: "power3.inOut",
            force3D: !0
          }, "open").to(i, {
            xPercent: 100,
            duration: 1,
            ease: "power3.inOut",
            force3D: !0
          }, "open").to(b.current, { opacity: 0, duration: 0.6, ease: "power2.out" }, "open")
            .to(KD.current, { opacity: 0, duration: 0.6, ease: "power2.out" }, "open")
            .to(_.current.querySelector(".preview-btn") || {}, { opacity: 0, duration: 0.3 }, "open");
        });
      }, [c, p]);
    (0, r.useEffect)(() => {
      if (!g) return e(), k.current = setInterval(e, 1e3), () => {
        k.current && (clearInterval(k.current), k.current = null);
      };
      async function e() {
        let e = await nH();
        z(P.current, "days", String(Math.min(e.days, 99)).padStart(2, "0")), z(R.current, "hours", String(e.hours).padStart(2, "0")), z(I.current, "minutes", String(e.minutes).padStart(2, "0")), z(L.current, "seconds", String(e.seconds).padStart(2, "0")), e.total <= 0 && B();
      }
    }, [g, z, B]);
    let V = <div className="showtime-root " ref={_}><div className="curtain-backdrop" ref={KD} /><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Caveat:wght@500;600&family=JetBrains+Mono:wght@500;700&display=swap" />{l && <audio ref={C} src={l} loop={!0} preload="auto" />}<div ref={b}><div className="rail left" /><div className="rail right" /><div className="flicker" ref={S} /><div className="vignette" /><div className="spotlight" /><div className="grain" /></div>{d && !PASSED.current && <button type="button" className="preview-btn" onClick={B}>{"Preview"}</button>}<div className="lock"><div className="curtain-l" ref={w} /><div className="curtain-r" ref={M} /><div className="screen"><span className="corner corner-tl" aria-hidden="true">{"✦"}</span><span className="corner corner-tr" aria-hidden="true">{"✦"}</span><span className="corner corner-bl" aria-hidden="true">{"✦"}</span><span className="corner corner-br" aria-hidden="true">{"✦"}</span><div className="lock-content" ref={T} style={PASSED.current ? { opacity: 0 } : void 0}><div className="bulb-rail top" ref={E} /><div className="ticker"><div className="ticker-track"><span>{e}</span><span>{e}</span><span>{e}</span><span>{e}</span></div></div><div className="bulb-rail bottom" ref={A} /><h1 className="marquee-title"><span className="marquee-title-star" aria-hidden="true">{"✦"}</span>{t}<span className="marquee-title-star" aria-hidden="true">{"✦"}</span></h1><p className="marquee-sub">{i}</p><div className="hero-days"><div className="od-number" ref={P} /><div className="hero-caption">{"days to curtain"}</div></div><div className="rest-row"><div className="bulb-tile"><div className="od-number" ref={R} /><span className="bulb-label">{"hrs"}</span></div><div className="bulb-tile"><div className="od-number" ref={I} /><span className="bulb-label">{"min"}</span></div><div className="bulb-tile"><div className="od-number" ref={L} /><span className="bulb-label">{"sec"}</span></div></div><div className="perforation" aria-hidden="true" /><p className="lock-foot">{o}</p></div></div></div><style>{`
        .showtime-root {
          --bg: #120d0a;
          --bg-2: #1b140d;
          --cream: #f3e6cf;
          --amber: #f0a83c;
          --amber-glow: rgba(240, 168, 60, 0.55);
          --maroon: #6e1f24;
          --maroon-2: #8c2a30;
          --muted: #a8957a;
          --film: #241a10;
          --font-display: 'Bebas Neue', sans-serif;
          --font-marquee: 'Anton', 'Bebas Neue', sans-serif;
          --font-script: 'Caveat', cursive;
          --font-mono: 'JetBrains Mono', monospace;
          --gold: #d4af6a;
          --rail: 26px;

          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          height: 100dvh;
          z-index: 999;
          color: var(--cream);
          font-family: var(--font-mono);
          -webkit-font-smoothing: antialiased;
          overflow: hidden;
          isolation: isolate;
        }
        .showtime-root * {
          box-sizing: border-box;
        }
        .showtime-root .curtain-backdrop {
          position: absolute;
          inset: 0;
          z-index: -1;
          background: radial-gradient(120% 90% at 50% 40%, var(--bg-2) 0%, var(--bg) 70%);
        }

        .showtime-root .rail {
          position: absolute;
          top: 0;
          bottom: 0;
          width: var(--rail);
          z-index: 3;
          background-color: var(--film);
          background-image: radial-gradient(circle, var(--bg) 5px, transparent 5.6px);
          background-size: 100% 30px;
          background-position: center;
        }
        .showtime-root .rail.left {
          left: 0;
        }
        .showtime-root .rail.right {
          right: 0;
        }

        .showtime-root .flicker {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: #fff;
          opacity: 0;
          pointer-events: none;
          mix-blend-mode: overlay;
        }

        /* Soft dark corners so the frame reads like it's lit by a single
           projector beam rather than flat-lit edge to edge. */
        .showtime-root .vignette {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
          background: radial-gradient(120% 85% at 50% 42%, transparent 45%, rgba(0, 0, 0, 0.55) 100%);
        }

        /* A slow, faint beam sweeping past the title — the one bit of
           ambient motion that reads as "cinema" rather than "loading". */
        .showtime-root .spotlight {
          position: absolute;
          top: -20%;
          left: -30%;
          width: 60%;
          height: 140%;
          z-index: 4;
          pointer-events: none;
          background: linear-gradient(
            100deg,
            transparent 0%,
            rgba(240, 168, 60, 0.05) 45%,
            rgba(240, 168, 60, 0.09) 50%,
            rgba(240, 168, 60, 0.05) 55%,
            transparent 100%
          );
          animation: showtime-sweep 9s ease-in-out infinite;
          mix-blend-mode: screen;
        }
        @keyframes showtime-sweep {
          0% { transform: translateX(0); }
          50% { transform: translateX(220%); }
          100% { transform: translateX(0); }
        }

        /* Very light grain so the amber/maroon gradients don't band on
           flat panels. */
        .showtime-root .grain {
          position: absolute;
          inset: 0;
          z-index: 5;
          pointer-events: none;
          opacity: 0.05;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>");
          background-size: 160px 160px;
        }

        .showtime-root .preview-btn {
          position: absolute;
          top: max(14px, env(safe-area-inset-top));
          right: max(14px, env(safe-area-inset-right));
          z-index: 1000;
          font-family: var(--font-display);
          font-size: 12px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold);
          background: rgba(18, 13, 10, 0.55);
          border: 1px solid rgba(212, 175, 106, 0.4);
          border-radius: 999px;
          padding: 6px 14px;
          cursor: pointer;
          backdrop-filter: blur(2px);
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .showtime-root .preview-btn:hover {
          background: rgba(212, 175, 106, 0.16);
          border-color: var(--gold);
          color: var(--cream);
        }

        .showtime-root .lock {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: calc(var(--rail) + 10px);
        }

        /* The actual "projector screen" — a real 16:9 box, centered, so the
           ticker and text are framed instead of stretching across whatever
           width the monitor happens to be. Shrinks by height on short
           screens and by width on narrow ones, whichever runs out first. */

      .showtime-root .screen {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  container-type: size;
  box-shadow: inset 0 0 0 1px rgba(212, 175, 106, 0.16), inset 0 0 40px rgba(0, 0, 0, 0.4);
}

        .showtime-root .corner {
          position: absolute;
          z-index: 15;
          font-size: clamp(10px, 1.8cqw, 14px);
          color: var(--gold);
          opacity: 0.55;
          text-shadow: 0 0 6px var(--amber-glow);
          pointer-events: none;
        }
        .showtime-root .corner-tl { top: 10px; left: 12px; }
        .showtime-root .corner-tr { top: 10px; right: 12px; }
        .showtime-root .corner-bl { bottom: 10px; left: 12px; }
        .showtime-root .corner-br { bottom: 10px; right: 12px; }

        .showtime-root .curtain-l,
        .showtime-root .curtain-r {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 52%;
          z-index: 1;
          will-change: transform;
          transform: translateZ(0);
          backface-visibility: hidden;
          /* Wide, soft-edged stripes instead of a tight hard-edged repeat —
             tight repeating patterns shimmer/moir\xe9 under transform on most
             displays, which is what read as a "glitch" during the curtain
             animation. */
          background-image:
            radial-gradient(140% 55% at 50% -8%, rgba(255, 255, 255, 0.1), transparent 60%),
            linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 12%, rgba(0,0,0,0) 88%, rgba(0,0,0,0.3) 100%),
            repeating-linear-gradient(
            90deg,
            var(--maroon) 0,
            var(--maroon) 26px,
            var(--maroon-2) 34px,
            var(--maroon-2) 60px,
            var(--maroon) 68px
          );
          box-shadow: 0 0 60px rgba(0, 0, 0, 0.6) inset;
        }
        .showtime-root .curtain-l {
          left: 0;
          transform-origin: left;
        }
        .showtime-root .curtain-r {
          right: 0;
          transform-origin: right;
        }

    .showtime-root .lock-content {
  position: relative;
  z-index: 10;
  width: 100%;
  height: 100%;
  padding: 24px 0 3cqh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
}

        .showtime-root .bulb-rail {
          display: flex;
          justify-content: space-between;
          padding: 0 4px;
          width: 100%;
        }
        .showtime-root .bulb-rail.top {
          margin-bottom: 7px;
        }
        .showtime-root .bulb-rail.bottom {
          margin-top: 7px;
          margin-bottom: 24px;
        }
        .showtime-root .bulb-rail .bulb-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--amber);
          opacity: 0.25;
          box-shadow: 0 0 4px var(--amber-glow);
        }

        .showtime-root .ticker {
          width: 100%;
          overflow: hidden;
          border-top: 1px solid var(--amber-glow);
          border-bottom: 1px solid var(--amber-glow);
          padding: 1.4cqh 0;
          /* Fade the scrolling text at both edges instead of a hard cut. */
          -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
          mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
        }
        .showtime-root .ticker-track {
          display: flex;
          white-space: nowrap;
          animation: showtime-scroll 16s linear infinite;
        }
        .showtime-root .ticker-track span {
          font-family: var(--font-display);
          font-size: clamp(11px, 2.4cqw, 15px);
          letter-spacing: 0.22em;
          color: var(--amber);
          padding-right: 2.4em;
        }
        @keyframes showtime-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .showtime-root .marquee-title {
          font-family: var(--font-marquee);
          font-weight: 400;
          font-size: clamp(1.6rem, 7.8cqw, 4.8rem);
          letter-spacing: 0.01em;
          color: var(--cream);
          line-height: 0.95;
          text-shadow:
            0 1px 0 rgba(0, 0, 0, 0.5),
            0 2px 0 rgba(0, 0, 0, 0.35),
            0 0 22px var(--amber-glow),
            0 0 60px rgba(240, 168, 60, 0.22);
          margin-top: 2.2cqh;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: nowrap;
          max-width: 96%;
          gap: 0.3em;
          animation: showtime-title-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .showtime-root .marquee-title-star {
          font-size: 0.32em;
          color: var(--amber);
          opacity: 0.8;
          flex-shrink: 0;
          animation: showtime-twinkle 2.4s ease-in-out infinite;
        }
        .showtime-root .marquee-title-star:last-child {
          animation-delay: 1.1s;
        }
        @keyframes showtime-title-in {
          from { opacity: 0; transform: translateY(10px) scale(0.97); letter-spacing: 0.16em; }
          to { opacity: 1; transform: translateY(0) scale(1); letter-spacing: 0.03em; }
        }
        @keyframes showtime-twinkle {
          0%, 100% { opacity: 0.35; transform: scale(0.85); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        .showtime-root .marquee-sub {
          font-family: var(--font-script);
          font-size: clamp(0.95rem, 2.8cqw, 1.4rem);
          color: var(--gold);
          margin: 0.8cqh 0 0;
          text-shadow: 0 0 14px rgba(212, 175, 106, 0.3);
          max-width: 90%;
        }

        .showtime-root .hero-days {
          position: relative;
          margin: 2.4cqh 0 0.5cqh;
        }
        .showtime-root .hero-days::before {
          content: '';
          position: absolute;
          inset: -14% -10%;
          z-index: -1;
          background: radial-gradient(50% 60% at 50% 45%, rgba(240, 168, 60, 0.16) 0%, transparent 75%);
          filter: blur(2px);
        }
        .showtime-root .hero-days .od-col {
          width: clamp(28px, 8cqw, 64px);
          height: clamp(42px, 11cqw, 92px);
        }
        .showtime-root .hero-days .od-digit {
          height: clamp(42px, 11cqw, 92px);
          font-size: clamp(1.8rem, 6.8cqw, 4.4rem);
        }
        .showtime-root .hero-days .od-number {
          display: inline-flex;
          gap: 2px;
        }
        .showtime-root .hero-caption {
          font-family: var(--font-display);
          font-size: clamp(9px, 1.8cqw, 13px);
          letter-spacing: 0.26em;
          color: var(--muted);
        }

        .showtime-root .rest-row {
          display: flex;
          gap: clamp(6px, 1.4cqw, 14px);
          margin-top: 2cqh;
          flex-wrap: wrap;
          justify-content: center;
        }
        .showtime-root .bulb-tile {
          position: relative;
          background: linear-gradient(180deg, var(--bg-2) 0%, rgba(18, 13, 10, 0.9) 100%);
          border: 1px solid rgba(243, 230, 207, 0.14);
          border-radius: 8px;
          padding: 1.2cqh 1.2cqw 0.8cqh;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5cqh;
          box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.7), inset 0 1px 0 rgba(243, 230, 207, 0.06);
          overflow: hidden;
        }
        .showtime-root .bulb-tile::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--amber), transparent);
          opacity: 0.65;
        }
        .showtime-root .bulb-tile .od-number {
          display: flex;
          gap: 1px;
        }
        .showtime-root .bulb-label {
          font-family: var(--font-display);
          font-size: clamp(8.5px, 1.5cqw, 10.5px);
          letter-spacing: 0.22em;
          color: var(--muted);
        }

        .showtime-root .od-col {
          position: relative;
          width: clamp(16px, 4.2cqw, 26px);
          height: clamp(26px, 6.5cqw, 40px);
          overflow: hidden;
          display: inline-block;
          border-radius: 3px;
          background: linear-gradient(180deg, #1a130d 0%, #0d0906 100%);
          box-shadow: inset 0 0 0 1px rgba(212, 175, 106, 0.18), inset 0 2px 4px rgba(0, 0, 0, 0.6);
        }
        .showtime-root .od-col::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
          background: rgba(0, 0, 0, 0.55);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.03);
          z-index: 1;
          pointer-events: none;
        }
        .showtime-root .od-strip {
          display: flex;
          flex-direction: column;
        }
        .showtime-root .od-digit {
          height: clamp(26px, 6.5cqw, 40px);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: clamp(1rem, 2.9cqw, 1.7rem);
          font-variant-numeric: tabular-nums;
          color: var(--amber);
          text-shadow: 0 0 10px var(--amber-glow);
        }

        .showtime-root .perforation {
          width: min(220px, 60%);
          height: 1px;
          margin-top: 2cqh;
          background-image: radial-gradient(circle, rgba(212, 175, 106, 0.5) 1.1px, transparent 1.2px);
          background-size: 9px 1px;
          background-repeat: repeat-x;
          opacity: 0.7;
        }
        .showtime-root .lock-foot {
          margin-top: 1cqh;
          font-size: clamp(8.5px, 1.5cqw, 10.5px);
          letter-spacing: 0.14em;
          color: var(--gold);
          text-transform: uppercase;
        }

        @media (max-width: 640px) {
          .showtime-root {
            --rail: 8px;
          }
          .showtime-root .lock {
            padding: calc(var(--rail) + 6px);
          }
          .showtime-root .lock-content {
            padding: 10px 0 14px;
            justify-content: flex-start;
          }
          .showtime-root .bulb-rail.top {
            margin-bottom: 6px;
          }
          .showtime-root .bulb-rail.bottom {
            margin-top: 6px;
            margin-bottom: 0;
          }
          .showtime-root .marquee-title {
            margin-top: auto;
          }
          .showtime-root .lock-foot {
            margin-bottom: auto;
          }
          .showtime-root .preview-btn {
            top: max(10px, env(safe-area-inset-top));
            right: max(10px, env(safe-area-inset-right));
            padding: 5px 11px;
            font-size: 11px;
          }
        }

        @media (max-height: 520px) {
          .showtime-root .bulb-rail.top,
          .showtime-root .ticker,
          .showtime-root .corner {
            display: none;
          }
          .showtime-root .marquee-title {
            margin-top: 1cqh;
          }
        }


        @media (prefers-reduced-motion: reduce) {
          .showtime-root .ticker-track {
            animation: none !important;
          }
          .showtime-root .spotlight,
          .showtime-root .marquee-title,
          .showtime-root .marquee-title-star {
            animation: none !important;
          }
        }
      `}</style></div>;
    return <n.Fragment>{f && !c && h}{!g && y && (0, a.createPortal)(V, document.body)}</n.Fragment>;
  });

