import * as n from 'react';
import { motion, useMotionValue, useSpring, useTransform, useVelocity, useScroll, MotionConfigContext, frame, cancelFrame } from 'framer-motion';
import { cn } from '../lib/cn';
import { cfg, photo } from '../config';
const r = { motion }, o = { useMotionValue }, $ = { useSpring }, Z = { useTransform }, J = { useVelocity }, s = { MotionConfigContext }, a = { frame, cancelFrame }, K = { cn };
const HERO_PHOTO_IDS = [0,1,2,3,4,5,6,7,8,9,10,11];
const photoList = (ids) => ids.map((id) => ({ src: photo(id) }));

  let Q = ({
      children: e,
      className: i,
      path: c,
      pathId: d,
      preserveAspectRatio: p = "xMidYMid meet",
      showPath: f = !1,
      width: m = "100%",
      height: g = "100%",
      viewBox: v = "0 0 100 100",
      baseVelocity: y = 5,
      direction: x = "normal",
      easing: _,
      slowdownOnHover: b = !1,
      slowDownFactor: S = 0.3,
      slowDownSpringConfig: w = {
        damping: 50,
        stiffness: 400
      },
      useScrollVelocity: M = !1,
      scrollAwareDirection: T = !1,
      scrollSpringConfig: E = {
        damping: 50,
        stiffness: 400
      },
      scrollContainer: A,
      repeat: C = 3,
      draggable: P = !1,
      dragSensitivity: R = 0.2,
      dragVelocityDecay: I = 0.96,
      dragAwareDirection: L = !1,
      grabCursor: N = !1,
      enableRollingZIndex: D = !0,
      zIndexBase: O = 1,
      zIndexRange: k = 10,
      cssVariableInterpolation: U = [],
      responsive: F = !1
    }) => {
      let B = (0, n.useRef)(null),
        V = (0, n.useRef)(null),
        j = (0, o.useMotionValue)(0),
        Q = (0, n.useRef)(null),
        ee = (0, n.useRef)(new Map());
      (0, n.useEffect)(() => {
        if (!F) return;
        let [,, e, t] = v.split(" ").map(Number),
          i = e || 100,
          n = t || 100,
          r = () => {
            let e = B.current,
              t = V.current;
            if (!e || !t) return;
            let r = e.clientWidth,
              a = e.clientHeight,
              s = r / i;
            t.style.width = `${i}px`, t.style.height = `${n}px`, t.style.transform = `translate(0px, ${(a - n * s) / 2}px) scale(${s})`, t.style.transformOrigin = "top left";
          };
        return r(), window.addEventListener("resize", r), () => window.removeEventListener("resize", r);
      }, [F, v]);
      let et = n.default.useMemo(() => {
          let t = n.default.Children.toArray(e);
          return t.flatMap((e, i) => Array.from({
            length: C
          }, (n, r) => {
            let a = r * t.length + i,
              s = `${i}-${r}`;
            return {
              child: e,
              childIndex: i,
              repeatIndex: r,
              itemIndex: a,
              key: s
            };
          }));
        }, [e, C]),
        ei = (0, n.useCallback)(e => {
          if (D) return Math.floor(O + e / 100 * k);
        }, [D, O, k]),
        en = (0, n.useId)(),
        er = d || `marquee-path-${en.replace(/:/g, "")}`,
        { scrollY: ea } = useScroll({
          container: A || B
        }),
        es = (0, J.useVelocity)(ea),
        eo = (0, $.useSpring)(es, E),
        el = (0, n.useRef)(!1),
        eu = (0, n.useRef)(!1),
        ec = (0, n.useRef)(0),
        eh = (0, n.useRef)("normal" === x ? 1 : -1),
        ed = (0, o.useMotionValue)(1),
        ep = (0, o.useMotionValue)(1),
        ef = (0, $.useSpring)(ed, w),
        em = (0, Z.useTransform)(M ? eo : ep, [0, 1e3], [0, 5], {
          clamp: !1
        }),
        eg = (0, n.useRef)(!0);
      (0, n.useEffect)(() => {
        let e = B.current;
        if (!e) return;
        let t = new IntersectionObserver(([e]) => {
          eg.current = e.isIntersecting;
        }, {
          threshold: 0
        });
        return t.observe(e), () => t.disconnect();
      }, []), function (e) {
        let t = (0, n.useRef)(0),
          {
            isStatic: i
          } = (0, n.useContext)(s.MotionConfigContext);
        (0, n.useEffect)(() => {
          if (i) return;
          let n = ({
            timestamp: i,
            delta: n
          }) => {
            t.current || (t.current = i), e(i - t.current, n);
          };
          return a.frame.update(n, !0), () => (0, a.cancelFrame)(n);
        }, [e]);
      }((e, t) => {
        if (!eg.current) return;
        if (eu.current && P) {
          j.set(j.get() + ec.current), ec.current *= 0.9, 0.01 > Math.abs(ec.current) && (ec.current = 0);
          return;
        }
        el.current ? ed.set(b ? S : 1) : ed.set(1);
        let i = eh.current * y * (t / 1e3) * ef.get();
        T && !eu.current && (0 > em.get() ? eh.current = -1 : em.get() > 0 && (eh.current = 1)), i += eh.current * i * em.get(), P && (i += ec.current, L && Math.abs(ec.current) > 0.1 && (eh.current = Math.sign(ec.current)), !eu.current && Math.abs(ec.current) > 0.01 ? ec.current *= I : eu.current || (ec.current = 0)), j.set(j.get() + i);
      });
      let ev = (0, n.useRef)({
          x: 0,
          y: 0
        }),
        ey = e => {
          P && (e.currentTarget.releasePointerCapture(e.pointerId), eu.current = !1, N && (e.currentTarget.style.cursor = "grab"));
        };
      return <div ref={B} onPointerDown={e => {
        P && (e.currentTarget.setPointerCapture(e.pointerId), N && (e.currentTarget.style.cursor = "grabbing"), eu.current = !0, ev.current = {
          x: e.clientX,
          y: e.clientY
        }, ec.current = 0);
      }} onPointerMove={e => {
        if (!P || !eu.current) return;
        let t = {
            x: e.clientX,
            y: e.clientY
          },
          i = t.x - ev.current.x,
          n = t.y - ev.current.y,
          r = Math.sqrt(i * i + n * n);
        ec.current = (i > 0 ? r : -r) * R, ev.current = t;
      }} onPointerUp={ey} onPointerCancel={ey} className={(0, K.cn)("relative", i)}><div ref={V} className="relative" style={{
          contain: "layout style"
        }}><svg xmlns="http://www.w3.org/2000/svg" width={m} height={g} viewBox={v} preserveAspectRatio={p} className="w-full h-full"><path id={er} d={c} stroke={f ? "currentColor" : "none"} fill="none" ref={Q} /></svg>{et.map(({
            child: e,
            repeatIndex: i,
            itemIndex: a,
            key: s
          }) => {
            let l = (0, Z.useTransform)(j, e => {
                var t;
                let i,
                  n = (t = e + 100 * a / et.length, ((t - 0) % (i = 100) + i) % i + 0);
                return `${_ ? 100 * _(n / 100) : n}%`;
              }),
              u = (0, o.useMotionValue)(0),
              h = (0, Z.useTransform)(u, e => ei(e));
            (0, n.useEffect)(() => l.on("change", e => {
              let t = e.match(/^([\d.]+)%$/);
              t && t[1] && u.set(parseFloat(t[1]));
            }), [l, u]);
            let d = Object.fromEntries((U || []).map(({
              property: e,
              from: t,
              to: i
            }) => [e, (0, Z.useTransform)(u, [0, 100], [t, i])]));
            return <r.motion.div ref={e => {
              e && ee.current.set(s, e);
            }} className={(0, K.cn)("absolute top-0 left-0", P && N && "cursor-grab")} style={{
              offsetPath: `path('${c}')`,
              offsetDistance: l,
              zIndex: D ? h : void 0,
              willChange: "offset-distance",
              backfaceVisibility: "hidden",
              ...d
            }} aria-hidden={i > 0} onMouseEnter={() => el.current = !0} onMouseLeave={() => el.current = !1} key={s}>{e}</r.motion.div>;
          })}</div></div>;
    },
    ee = "M1 209.434C58.5872 255.935 387.926 325.938 482.583 209.434C600.905 63.8051 525.516 -43.2211 427.332 19.9613C329.149 83.1436 352.902 242.723 515.041 267.302C644.752 286.966 943.56 181.94 995 156.5",
    et = cfg.hero.photos.map(src => ({ src }));
  export const HeroSection = () => <section className=" relative overflow-hidden flex min-h-[100dvh] h-[100dvh] w-full flex-col overflow-x-hidden bg-[#FAFAF7]"><style>{'@import "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Work+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap";.hero-display{font-family:Bricolage Grotesque,sans-serif}.hero-body{font-family:Work Sans,sans-serif}.hero-mono{font-family:JetBrains Mono,monospace}'}</style><div className=" hero-mono flex items-center justify-between px-6 pt-5 text-[11px] uppercase tracking-[0.25em] text-[#8A8A80] sm:px-14 sm:pt-8 z-20"><span className="">{cfg.hero.dateLabel}</span></div><div className=" px-6 pt-3 xs:pt-6 sm:px-14 sm:pt-16 z-20 relative flex flex-col flex-1 justify-between sm:justify-start pb-6 sm:pb-0"><h1 className=" hero-display text-[13.5vw] sm:text-7xl lg:text-8xl leading-[0.88] tracking-tight text-[#14140F]"><span className=" font-light">{cfg.hero.line1}</span><br className="" /><span className=" font-bold">{cfg.hero.line2}</span><br className="" /><span className=" font-bold mt-1 mb-2 text-amber-500">{cfg.hero.name}</span></h1><div className=" block sm:hidden mt-24 xs:mt-28 mb-3 w-[996px] left-1/2 -translate-x-1/2 relative overflow-visible h-[270px] pointer-events-auto -rotate-2"><Q path={ee} viewBox="0 0 996 330" width="100%" height="100%" baseVelocity={5} slowdownOnHover={!0} draggable={!0} repeat={2} dragSensitivity={0.08} dragVelocityDecay={0.98} slowDownFactor={0.05} slowDownSpringConfig={{
          damping: 60,
          stiffness: 300
        }} className="w-full h-full" responsive={!0} grabCursor={!0}>{et.map((e, i) => <div className=" h-[68px] w-[74px] overflow-hidden border border-[#14140F]/15 bg-[#14140F]/10 rounded-none transition-transform duration-300 ease-out hover:scale-105 shadow-sm" key={i}><img src={e.src} alt={`Memory ${i + 1}`} draggable={!1} className=" h-full w-full object-cover grayscale transition-[filter] duration-300 ease-out hover:grayscale-0" /></div>)}</Q></div><div className=" hidden sm:block sm:absolute sm:top-52 sm:bottom-auto sm:left-1/2 sm:w-screen sm:-rotate-10 sm:-translate-x-1/2 sm:z-10 pointer-events-auto sm:mx-0 overflow-visible h-[300px]"><Q path={ee} viewBox="0 0 996 330" width="100%" height="300" baseVelocity={5} slowdownOnHover={!0} draggable={!0} repeat={2} dragSensitivity={0.08} dragVelocityDecay={0.98} slowDownFactor={0.05} slowDownSpringConfig={{
          damping: 60,
          stiffness: 300
        }} className="w-full h-full" responsive={!0} grabCursor={!0}>{et.map((e, i) => <div className=" h-14 w-14 overflow-hidden border border-[#14140F]/15 bg-[#14140F]/5 rounded-sm transition-transform duration-300 ease-out hover:scale-105" key={i}><img src={e.src} alt={`Memory ${i + 1}`} draggable={!1} className=" h-full w-full object-cover grayscale transition-[filter] duration-300 ease-out hover:grayscale-0" /></div>)}</Q></div><div className=" mt-2 xs:mt-4 sm:mt-6"><div className=" h-px w-20 bg-[#9C7A3F]" /><p className=" hero-body mt-3 xs:mt-4 sm:mt-6 max-w-sm sm:max-w-sm text-base xs:text-lg sm:text-base leading-[1.65] text-[#2c2c26]">{cfg.hero.body}</p></div></div><div className=" mt-auto flex items-center justify-between px-6 pb-5 sm:px-14 sm:pb-8 z-20"><div className=" h-px flex-1 bg-[#14140F]/10" /><span className=" hero-mono px-4 text-[10px] uppercase tracking-[0.25em] text-[#8A8A80]">{cfg.hero.footer}</span></div></section>;
