import * as React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { Scene, PerspectiveCamera, WebGLRenderer, BufferGeometry, BufferAttribute, PointsMaterial, Points } from 'three';
import { Download, Heart, X } from 'lucide-react';
import { cfg } from '../config';
const C = Object.assign({}, React, { default: React }), A = C;
const C_hi = Canvas, C_hp = OrbitControls, C_hM = Html, cS = useFrame, C_hD = Download, C_hO = Heart, C_hk = X;
const to = Scene, a4 = PerspectiveCamera, uF = WebGLRenderer, t5 = BufferGeometry, tH = BufferAttribute, nH = PointsMaterial, nY = Points;
const meshOf = (kind) => React.forwardRef(({ args, children, ...r }, ref) => React.createElement('mesh', { ref, ...r }, React.createElement(kind + 'Geometry', { attach: 'geometry', args }), children));
const C_hE = meshOf('sphere'), C_hA = meshOf('plane');

  function hU() {
    try {
      let e = document.createElement("canvas"),
        t = {
          failIfMajorPerformanceCaveat: !1
        };
      if (e.getContext("webgl2", t)) return "webgl2";
      if (e.getContext("webgl", t) || e.getContext("experimental-webgl", t)) return "webgl";
      return null;
    } catch (e) {
      return console.warn("WebGL detection threw (likely Brave Shields):", e), null;
    }
  }
  let hF = (0, C.createContext)(void 0);
  function hz() {
    let e = (0, C.useContext)(hF);
    if (!e) throw Error("useCard must be used within CardProvider");
    return e;
  }
  function C_hB({
    children: e
  }) {
    let [t, i] = (0, C.useState)(null);
    return <hF.Provider value={{
      selectedCard: t,
      setSelectedCard: i,
      cards: cfg.sphere.cards
    }}>{e}</hF.Provider>;
  }
  function C_hV() {
    let e = (0, C.useRef)(null);
    return (0, C.useEffect)(() => {
      if (!e.current) return;
      if (!hU()) return void console.warn("WebGL not available — skipping 3D starfield, using CSS fallback");
      let t = null,
        i = 0,
        n = null,
        r = null;
      try {
        let a = new to(),
          s = new a4(75, window.innerWidth / window.innerHeight, 0.1, 2e3);
        t = new uF({
          antialias: !0,
          alpha: !0,
          failIfMajorPerformanceCaveat: !1,
          powerPreference: "default"
        });
        let o = e.current.clientWidth || window.innerWidth,
          l = e.current.clientHeight || window.innerHeight;
        t.setSize(o, l), t.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)), t.setClearColor(0, 1), e.current.appendChild(t.domElement), n = new t5();
        let u = new Float32Array(3e4);
        for (let e = 0; e < 1e4; e++) u[3 * e] = (Math.random() - 0.5) * 2e3, u[3 * e + 1] = (Math.random() - 0.5) * 2e3, u[3 * e + 2] = (Math.random() - 0.5) * 2e3;
        n.setAttribute("position", new tH(u, 3)), r = new nH({
          color: 0xffffff,
          size: 0.7,
          sizeAttenuation: !0
        });
        let c = new nY(n, r);
        a.add(c), s.position.z = 10;
        let h = () => {
          i = requestAnimationFrame(h), c.rotation.y += 1e-4, c.rotation.x += 5e-5, t.render(a, s);
        };
        h();
        let d = () => {
          if (!e.current || !t) return;
          let i = e.current.clientWidth || window.innerWidth,
            n = e.current.clientHeight || window.innerHeight;
          s.aspect = i / n, s.updateProjectionMatrix(), t.setSize(i, n);
        };
        return window.addEventListener("resize", d), () => {
          window.removeEventListener("resize", d), cancelAnimationFrame(i), e.current && t?.domElement && e.current.removeChild(t.domElement), t?.dispose(), n?.dispose(), r?.dispose();
        };
      } catch (e) {
        console.warn("WebGL renderer init failed, using CSS fallback:", e);
      }
    }, []), <div ref={e} className="absolute inset-0 w-full h-full z-0 overflow-hidden" style={{
      background: "radial-gradient(ellipse at center, #0d0d2b 0%, #000000 100%)"
    }} />;
  }
  function C_hj({
    card: e,
    position: t
  }) {
    let i = (0, C.useRef)(null),
      n = (0, C.useRef)(null),
      [r, a] = (0, C.useState)(!1),
      {
        setSelectedCard: s
      } = hz();
    return cS(({
      camera: e
    }) => {
      n.current && n.current.lookAt(e.position);
    }), <group ref={n} position={[t.x, t.y, t.z]}><C_hA ref={i} args={[4.5, 6]} onClick={t => {
        t.stopPropagation(), s(e);
      }} onPointerOver={e => {
        e.stopPropagation(), a(!0), document.body.style.cursor = "pointer";
      }} onPointerOut={e => {
        e.stopPropagation(), a(!1), document.body.style.cursor = "auto";
      }}><meshBasicMaterial transparent={!0} opacity={0} /></C_hA><C_hM transform={!0} distanceFactor={10} position={[0, 0, 0.01]} style={{
        transition: "all 0.3s ease",
        transform: r ? "scale(1.15)" : "scale(1)",
        pointerEvents: "none"
      }}><div className="w-40 h-52 rounded-lg overflow-hidden shadow-2xl bg-[#1F2121] p-3 select-none" style={{
          boxShadow: r ? "0 25px 50px rgba(49, 184, 198, 0.5), 0 0 30px rgba(49, 184, 198, 0.3)" : "0 15px 30px rgba(0, 0, 0, 0.6)",
          border: r ? "2px solid rgba(49, 184, 198, 0.5)" : "1px solid rgba(255, 255, 255, 0.1)"
        }}><img src={e.imageUrl || "/placeholder.svg"} alt={e.alt} className="w-full h-40 object-cover rounded-md" loading="lazy" draggable={!1} /><div className="mt-1 text-center"><p className="text-white text-xs font-medium truncate">{e.title}</p></div></div></C_hM></group>;
  }
  function C_hH() {
    let {
        selectedCard: e,
        setSelectedCard: t
      } = hz(),
      [i, n] = (0, C.useState)(!1),
      r = (0, C.useRef)(null);
    if (!e) return null;
    let a = () => t(null);
    return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto" onClick={e => {
      e.target === e.currentTarget && a();
    }}><div className="relative max-w-xs sm:max-w-md w-full my-auto"><button onClick={a} aria-label="Close modal" className="absolute -top-11 right-0 text-white/90 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-1.5 backdrop-blur-md transition-colors z-20"><C_hk className="w-5 h-5 sm:w-6 sm:h-6" /></button><div style={{
          perspective: "1000px"
        }} className="w-full"><div ref={r} className="relative rounded-[16px] bg-[#1F2121] p-3.5 sm:p-4 transition-all duration-500 ease-out w-full border border-white/10" style={{
            transformStyle: "preserve-3d",
            boxShadow: "rgba(0, 0, 0, 0.01) 0px 520px 146px 0px, rgba(0, 0, 0, 0.04) 0px 333px 133px 0px, rgba(0, 0, 0, 0.26) 0px 83px 83px 0px, rgba(0, 0, 0, 0.29) 0px 21px 46px 0px"
          }} onMouseMove={e => {
            if (!r.current) return;
            let t = r.current.getBoundingClientRect(),
              i = e.clientX - t.left,
              n = e.clientY - t.top,
              a = t.width / 2,
              s = t.height / 2;
            r.current.style.transform = `perspective(1000px) rotateX(${(n - s) / 15}deg) rotateY(${(a - i) / 15}deg)`;
          }} onMouseEnter={() => {}} onMouseLeave={() => {
            r.current && (r.current.style.transition = "transform 0.5s ease-out", r.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)");
          }}><div className="relative w-full mb-3.5" style={{
              aspectRatio: "3 / 4"
            }}><img loading="lazy" className="absolute inset-0 h-full w-full rounded-[14px] bg-[#000000] object-cover" alt={e.alt} src={e.imageUrl || "/placeholder.svg"} style={{
                boxShadow: "rgba(0, 0, 0, 0.05) 0px 5px 6px 0px",
                opacity: 1
              }} /></div><h3 className="text-white text-base sm:text-lg font-semibold mb-3.5 text-center">{e.title}</h3><div className="flex gap-2"><button type="button" onClick={() => {
                if (!e?.imageUrl) return;
                let t = document.createElement("a");
                t.href = e.imageUrl, t.download = `${e.title || "memory"}.jpg`, document.body.appendChild(t), t.click(), t.remove();
              }} className="inline-flex h-9 flex-1 items-center justify-center rounded-lg text-sm sm:text-base font-medium text-black outline-none transition duration-300 ease-out hover:opacity-85 active:scale-[0.97] cursor-pointer" style={{
                backgroundColor: "#31b8c6"
              }}><div className="flex items-center gap-1.5"><C_hD className="h-4 w-4" strokeWidth={1.8} /><span>{"Download"}</span></div></button><button type="button" onClick={() => n(e => !e)} aria-label="Favorite" className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-black outline-none transition duration-300 ease-out hover:opacity-85 active:scale-[0.97] cursor-pointer" style={{
                backgroundColor: "#31b8c6"
              }}><C_hO className="h-4 w-4" strokeWidth={1.8} fill={i ? "currentColor" : "none"} /></button></div></div></div></div></div>;
  }
  function C_hG() {
    let {
        cards: e
      } = hz(),
      t = (0, C.useMemo)(() => {
        let t = [],
          i = e.length,
          n = (1 + Math.sqrt(5)) / 2;
        for (let e = 0; e < i; e++) {
          let r = 1 - e / (i - 1) * 2,
            a = Math.sqrt(1 - r * r),
            s = 2 * Math.PI * e / n,
            o = Math.cos(s) * a,
            l = Math.sin(s) * a,
            u = 12 + e % 3 * 4;
          t.push({
            x: o * u,
            y: r * u,
            z: l * u,
            rotationX: Math.atan2(l, Math.sqrt(o * o + r * r)),
            rotationY: Math.atan2(o, l),
            rotationZ: (Math.random() - 0.5) * 0.2
          });
        }
        return t;
      }, [e.length]);
    return <A.Fragment><C_hE args={[2, 32, 32]} position={[0, 0, 0]}><meshStandardMaterial color="#1a1a2e" transparent={!0} opacity={0.15} wireframe={!0} /></C_hE><C_hE args={[12, 32, 32]} position={[0, 0, 0]}><meshStandardMaterial color="#31b8c6" transparent={!0} opacity={0.05} wireframe={!0} /></C_hE><C_hE args={[16, 32, 32]} position={[0, 0, 0]}><meshStandardMaterial color="#31b8c6" transparent={!0} opacity={0.03} wireframe={!0} /></C_hE><C_hE args={[20, 32, 32]} position={[0, 0, 0]}><meshStandardMaterial color="#31b8c6" transparent={!0} opacity={0.02} wireframe={!0} /></C_hE>{e.map((e, i) => <C_hj card={e} position={t[i]} key={e.id} />)}</A.Fragment>;
  }
  class C_hW extends C.default.Component {
    constructor(e) {
      super(e), this.state = {
        hasError: !1
      };
    }
    static getDerivedStateFromError() {
      return {
        hasError: !0
      };
    }
    componentDidCatch(e) {
      console.warn("Canvas render error (falling back):", e);
    }
    render() {
      return this.state.hasError ? this.props.fallback : this.props.children;
    }
  }
  export default (function SphereSection() {
    let [e, t] = (0, C.useState)(!1),
      [i, n] = (0, C.useState)(!1),
      r = (0, C.useRef)(!1),
      a = (0, C.useRef)(null),
      s = (0, C.useRef)(null),
      o = () => {
        let e = document.getElementById("section-6");
        if (e) e.scrollIntoView({
          behavior: "smooth"
        });else {
          let e = document.getElementById("main-scroll-container");
          e && e.scrollBy({
            top: window.innerHeight,
            behavior: "smooth"
          });
        }
      },
      l = () => {
        let e = document.getElementById("section-4");
        if (e) e.scrollIntoView({
          behavior: "smooth"
        });else {
          let e = document.getElementById("main-scroll-container");
          e && e.scrollBy({
            top: -window.innerHeight,
            behavior: "smooth"
          });
        }
      };
    return ((0, C.useEffect)(() => {
      n(!!hU()), t(!0);
    }, []), e) ? <C_hB><div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-black select-none" onWheel={e => {
        !r.current && Math.abs(e.deltaY) > 30 && (r.current = !0, e.deltaY > 0 ? o() : l(), setTimeout(() => {
          r.current = !1;
        }, 800));
      }} onTouchStart={e => {
        1 === e.touches.length && (a.current = e.touches[0].clientY, s.current = e.touches[0].clientX);
      }} onTouchEnd={e => {
        if (null === a.current || null === s.current) return;
        let t = e.changedTouches[0].clientY,
          i = e.changedTouches[0].clientX,
          n = t - a.current,
          r = i - s.current;
        Math.abs(n) > 45 && Math.abs(n) > 1.3 * Math.abs(r) && (n < 0 ? o() : l()), a.current = null, s.current = null;
      }}><C_hV />{i ? <C_hW fallback={<div className="absolute inset-0 z-10 flex items-center justify-center"><p className="text-white/50 text-sm">{"3D view not available in this browser"}</p></div>}><C_hi camera={{
            position: [0, 0, 15],
            fov: 60
          }} className="absolute inset-0 z-10" gl={{
            antialias: !0,
            alpha: !0,
            failIfMajorPerformanceCaveat: !1,
            powerPreference: "default"
          }} onCreated={({
            gl: e
          }) => {
            e.domElement.style.pointerEvents = "auto";
          }}><C.Suspense fallback={null}><ambientLight intensity={0.8} /><directionalLight position={[10, 10, 10]} intensity={1.2} /><pointLight position={[-10, -10, -10]} intensity={0.5} /><C_hG /><C_hp enablePan={!0} enableZoom={!1} enableRotate={!0} minDistance={5} maxDistance={40} autoRotate={!1} rotateSpeed={0.5} zoomSpeed={1.2} panSpeed={0.8} target={[0, 0, 0]} /></C.Suspense></C_hi></C_hW> : <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none"><div className="text-center px-6 max-w-sm"><p className="text-white/60 text-sm">{"3D view didn't load."}</p><p className="text-white/40 text-xs mt-2">{'If you\'re on Brave, click the Shields icon in the address bar, open "Advanced Controls," and set "Block Fingerprinting" to Standard (or add a site exception) — Strict mode disables WebGL by default.'}</p></div></div>}<div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-auto"><button onClick={o} type="button" aria-label="Scroll to next section" className="group flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/25 backdrop-blur-md text-white/95 hover:text-white font-medium text-xs sm:text-sm tracking-wide shadow-[0_4px_24px_rgba(0,0,0,0.6)] transition-all cursor-pointer select-none"><span>{"Scroll Down"}</span></button></div><div className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 pointer-events-auto flex flex-col items-center gap-2 py-3 px-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 shadow-2xl"><button onClick={l} type="button" aria-label="Scroll to previous section" className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/15 transition cursor-pointer"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6" /></svg></button><div className="w-1 h-9 bg-white/20 rounded-full relative overflow-hidden my-0.5"><div className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-4 bg-amber-400 rounded-full shadow-[0_0_8px_#fbbf24]" /></div><button onClick={o} type="button" aria-label="Scroll to next section" className="p-1.5 rounded-full text-white/70 hover:text-white hover:bg-white/15 transition cursor-pointer"><svg className="w-4 h-4 text-amber-300 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg></button></div><C_hH /></div></C_hB> : <div className="w-full h-screen bg-black" />;
  });
