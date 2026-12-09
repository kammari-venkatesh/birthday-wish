import * as i from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { cfg } from '../config';
const x = { motion }, _ = { useAnimationControls }, C_y = AnimatePresence;

  let b = cfg.notes,
    S = (e, t) => e + Math.random() * (t - e);
  function w(e, t, i = 60) {
    return {
      x: S(i, Math.max(i + 1, e - i)),
      y: S(i, Math.max(i + 1, t - i))
    };
  }
  let M = (e, t, i) => Math.min(i, Math.max(t, e));
  function T({
    side: e,
    idPrefix: i,
    accent: n,
    flapMs: r,
    delay: a
  }) {
    let s = `${i}-grad-${e}`,
      o = "left" === e;
    return <x.motion.svg viewBox="0 0 84 120" style={{
      position: "absolute",
      left: o ? void 0 : "50%",
      right: o ? "50%" : void 0,
      top: 0,
      width: 42,
      height: 60,
      transformOrigin: o ? "100% 18%" : "0% 18%",
      overflow: "visible",
      transform: o ? "scaleX(-1)" : void 0
    }} animate={{
      rotateY: [10, 62, 10],
      rotateZ: [0, -4, 0]
    }} transition={{
      duration: r / 1e3,
      repeat: 1 / 0,
      ease: "easeInOut",
      delay: a
    }}><defs><linearGradient id={s} x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={n} stopOpacity={0.85} /><stop offset="100%" stopColor={n} stopOpacity={0.42} /></linearGradient></defs><path d="M4 18 C 18 4, 44 2, 62 14 C 76 23, 78 40, 66 48 C 54 55, 34 52, 20 44 C 10 38, 3 28, 4 18 Z" fill={`url(#${s})`} stroke={n} strokeOpacity={0.35} strokeWidth={0.6} /><g stroke="rgba(15,12,10,0.32)" strokeWidth={0.7} fill="none" strokeLinecap="round"><path d="M6 20 C 24 16, 42 14, 60 17" /><path d="M6 22 C 22 24, 40 26, 58 28" /><path d="M8 30 C 22 32, 36 36, 50 42" /></g><path d="M4 42 C 6 56, 16 70, 32 76 C 42 80, 50 74, 48 64 C 46 56, 36 52, 26 50 C 16 48, 6 46, 4 42 Z" fill={`url(#${s})`} opacity={0.92} stroke={n} strokeOpacity={0.3} strokeWidth={0.6} /><g stroke="rgba(15,12,10,0.28)" strokeWidth={0.6} fill="none" strokeLinecap="round"><path d="M8 46 C 18 52, 26 58, 34 66" /><path d="M6 44 C 14 50, 20 58, 24 68" /></g><circle cx="30" cy="63" r="3.4" fill="none" stroke={n} strokeOpacity={0.55} strokeWidth={0.7} /><circle cx="30" cy="63" r="1.2" fill={n} fillOpacity={0.6} /></x.motion.svg>;
  }
  function E({
    idPrefix: e,
    accent: i,
    flapMs: n
  }) {
    return <div style={{
      width: 60,
      height: 60,
      perspective: 320,
      position: "relative"
    }}><T side="right" idPrefix={e} accent={i} flapMs={n} delay={0} /><T side="left" idPrefix={e} accent={i} flapMs={n} delay={0} /><div style={{
        position: "absolute",
        left: "50%",
        top: "10%",
        width: 4,
        height: 8,
        borderRadius: "50%",
        background: "rgba(18,15,13,0.85)",
        transform: "translateX(-50%)"
      }} /><div style={{
        position: "absolute",
        left: "50%",
        top: "17%",
        width: 3,
        height: 26,
        borderRadius: "40%",
        background: "linear-gradient(180deg, rgba(18,15,13,0.85), rgba(18,15,13,0.5))",
        transform: "translateX(-50%)"
      }} /><svg viewBox="0 0 40 24" style={{
        position: "absolute",
        left: "50%",
        top: "-14%",
        width: 26,
        height: 16,
        transform: "translateX(-50%)",
        overflow: "visible"
      }}><path d="M20 20 C 14 12, 8 8, 4 4" stroke="rgba(18,15,13,0.75)" strokeWidth={1} fill="none" strokeLinecap="round" /><path d="M20 20 C 26 12, 32 8, 36 4" stroke="rgba(18,15,13,0.75)" strokeWidth={1} fill="none" strokeLinecap="round" /><circle cx="4" cy="4" r="1.4" fill="rgba(18,15,13,0.8)" /><circle cx="36" cy="4" r="1.4" fill="rgba(18,15,13,0.8)" /></svg></div>;
  }
  function A({
    note: e,
    bounds: n,
    onOpen: r
  }) {
    let a = (0, _.useAnimationControls)(),
      s = (0, i.useRef)(S(260, 420)).current,
      o = (0, i.useRef)(!0),
      [l, u] = (0, i.useState)(!1),
      [c, h] = (0, i.useState)(!1);
    return (0, i.useEffect)(() => {
      o.current = !0;
      let e = !1;
      return async function () {
        let t = w(n.width, n.height);
        for (a.set({
          x: t.x,
          y: t.y,
          rotate: 0,
          opacity: 1
        }); !e && o.current;) {
          let i = w(n.width, n.height),
            r = function (e, t, i, n = 40) {
              let r = Math.hypot(t.x - e.x, t.y - e.y),
                a = t.x - e.x,
                s = t.y - e.y,
                o = -s,
                l = Math.hypot(o, a) || 1,
                u = r > 380 ? Math.round(S(4, 6)) : r > 160 ? Math.round(S(2, 4)) : 1,
                c = Math.random(),
                h = c < 0.25 ? S(0.05, 0.1) : c < 0.7 ? S(0.12, 0.26) : S(0.28, 0.42),
                d = 0.5 > Math.random(),
                p = [e];
              for (let t = 1; t < u; t++) {
                let c = t / u,
                  f = e.x + a * c,
                  m = e.y + s * c,
                  g = (d ? t % 2 == 0 ? 1 : -1 : 1) * S(0.6, 1) * h * r * Math.sin(Math.PI * c);
                p.push({
                  x: M(f + o / l * g, n, i.width - n),
                  y: M(m + a / l * g, n, i.height - n)
                });
              }
              return p.push(t), p;
            }(t, i, n),
            s = r.map(() => S(70, 130)),
            l = [];
          for (let e = 1; e < r.length; e++) l.push(Math.hypot(r[e].x - r[e - 1].x, r[e].y - r[e - 1].y));
          let u = l.map((e, t) => Math.max(0.35, e / s[t])),
            c = M(u.reduce((e, t) => e + t, 0), 1.4, 7),
            d = 0,
            p = [0];
          for (let e of u) d += e, p.push(d / u.reduce((e, t) => e + t, 0));
          let f = r.map((e, t) => {
            if (0 === t || t === r.length - 1) return 0;
            let i = r[t - 1],
              n = r[t + 1] ?? e,
              a = Math.atan2(e.y - i.y, e.x - i.x);
            return M(0.6 * ((Math.atan2(n.y - e.y, n.x - e.x) - a) * 180 / Math.PI), -16, 16);
          });
          if (await a.start({
            x: r.map(e => e.x),
            y: r.map(e => e.y),
            rotate: f,
            transition: {
              duration: c,
              ease: "easeInOut",
              times: p
            }
          }), t = i, !e && o.current) {
            let i = Math.random();
            if (i < 0.22) {
              let i = Math.round(S(2, 4));
              for (let n = 0; n < i && !e && o.current; n++) await a.start({
                x: t.x + S(-6, 6),
                y: t.y + S(-6, 6),
                rotate: S(-4, 4),
                transition: {
                  duration: S(0.3, 0.5),
                  ease: "easeInOut"
                }
              });
            } else if (i < 0.47) {
              await a.start({
                opacity: 0,
                transition: {
                  duration: S(0.5, 0.9),
                  ease: "easeInOut"
                }
              }), h(!0);
              let i = 0.3 > Math.random() ? S(3200, 6500) : S(600, 2e3);
              if (await new Promise(e => setTimeout(e, i)), e || !o.current) return;
              let r = w(n.width, n.height);
              a.set({
                x: r.x,
                y: r.y
              }), t = r, h(!1), await a.start({
                opacity: 1,
                transition: {
                  duration: S(0.6, 1),
                  ease: "easeOut"
                }
              });
            }
          }
        }
      }(), () => {
        e = !0, o.current = !1;
      };
    }, [a]), <x.motion.div layoutId={`note-${e.id}`} onClick={() => {
      o.current = !1, r(e.id);
    }} onHoverStart={() => u(!0)} onHoverEnd={() => u(!1)} animate={a} style={{
      position: "absolute",
      top: 0,
      left: 0,
      pointerEvents: c ? "none" : "auto",
      cursor: "pointer",
      willChange: "transform"
    }} whileHover={{
      scale: 1.12
    }} whileTap={{
      scale: 0.94
    }}><x.motion.div animate={{
        y: [0, -4, 0]
      }} transition={{
        duration: 2.4,
        repeat: 1 / 0,
        ease: "easeInOut"
      }} style={{
        filter: l ? "drop-shadow(0 2px 6px rgba(0,0,0,0.45))" : "drop-shadow(0 1px 3px rgba(0,0,0,0.3))",
        transition: "filter 0.3s ease"
      }}><E idPrefix={e.id} accent={e.accent} flapMs={s} /></x.motion.div></x.motion.div>;
  }
  function C({
    note: e,
    onClose: i
  }) {
    return <x.motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} transition={{
      duration: 0.25
    }} onClick={i} style={{
      position: "fixed",
      inset: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "rgba(12,10,9,0.6)",
      backdropFilter: "blur(4px)",
      pointerEvents: "auto"
    }}><x.motion.div layoutId={`note-${e.id}`} onClick={e => e.stopPropagation()} transition={{
        type: "spring",
        stiffness: 240,
        damping: 26
      }} className="fn-card" style={{
        width: "min(380px, 88vw)",
        padding: "2.4rem 2.1rem 2rem",
        background: "#1E1A17",
        position: "relative",
        clipPath: "polygon(0% 1.5%,3% 0%,9% 1.2%,16% 0%,24% 1.4%,32% 0.2%,40% 1.1%,48% 0%,56% 1.3%,64% 0.1%,72% 1.2%,80% 0%,88% 1%,94% 0.2%,100% 1.4%,100% 98.5%,96% 100%,90% 98.7%,83% 100%,75% 98.6%,67% 100%,59% 98.8%,51% 100%,43% 98.7%,35% 100%,27% 98.6%,19% 100%,11% 98.8%,4% 100%,0% 98.6%)",
        boxShadow: "0 24px 60px -18px rgba(0,0,0,0.7)"
      }}><svg style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          mixBlendMode: "overlay",
          pointerEvents: "none"
        }} width="100%" height="100%"><filter id="fn-grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#fn-grain)" /></svg><div style={{
          position: "absolute",
          top: "34%",
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 20%, rgba(255,255,255,0.08) 80%, transparent)",
          pointerEvents: "none"
        }} /><x.motion.div initial={{
          opacity: 0,
          y: 6
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.15,
          duration: 0.35
        }} style={{
          position: "relative"
        }}><div style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginBottom: "1.1rem"
          }}><span style={{
              fontFamily: "'JetBrains Mono', ui-monospace, monospace",
              fontSize: "0.72rem",
              letterSpacing: "0.02em",
              color: e.accent
            }}>{"N°"}{e.title}</span><span style={{
              flex: 1,
              height: 1,
              background: "rgba(255,255,255,0.12)"
            }} /></div><p style={{
            fontFamily: "'Newsreader', ui-serif, Georgia, serif",
            fontWeight: 400,
            fontSize: "1.2rem",
            lineHeight: 1.6,
            color: "#EDE6DA",
            margin: 0,
            letterSpacing: "0.005em"
          }}>{e.text}</p></x.motion.div><button onClick={i} aria-label="Close note" style={{
          position: "absolute",
          top: 16,
          right: 18,
          border: "none",
          background: "transparent",
          color: "rgba(237,230,218,0.55)",
          cursor: "pointer",
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          fontSize: "0.85rem",
          lineHeight: 1
        }}>{"close"}</button></x.motion.div></x.motion.div>;
  }
  export default (function FlyingNotes({
    notes: e = b
  }) {
    let n = (0, i.useRef)(null),
      [r, a] = (0, i.useState)({
        width: 1200,
        height: 800
      }),
      [s, o] = (0, i.useState)(null),
      [l, u] = (0, i.useState)(0);
    (0, i.useEffect)(() => {
      let e = n.current;
      if (!e) return;
      let t = new ResizeObserver(([e]) => {
        let {
          width: t,
          height: i
        } = e.contentRect;
        t > 0 && i > 0 && a({
          width: t,
          height: i
        });
      });
      return t.observe(e), () => t.disconnect();
    }, []);
    let c = (0, i.useMemo)(() => e.find(e => e.id === s) || null, [e, s]);
    return <div ref={n} className="fn-root" style={{
      position: "absolute",
      inset: 0,
      zIndex: 5,
      pointerEvents: "none"
    }}><style>{`
        @import url('https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=JetBrains+Mono:wght@400;500&display=swap');
      `}</style>{e.map(e => e.id === s ? null : <A note={e} bounds={r} onOpen={o} key={`${e.id}-${l}`} />)}<C_y>{c && <C note={c} onClose={() => {
          o(null), u(e => e + 1);
        }} key={c.id} />}</C_y></div>;
  });
