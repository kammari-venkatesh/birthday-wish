import * as a from 'react';
import { motion, animate, useMotionValue, useSpring, useTransform, useVelocity, useAnimationControls } from 'framer-motion';
import { cn } from '../lib/cn';
import { cfg, photo } from '../config';
const r = { cn }, s = { motion }, o = { useMotionValue }, l = { useSpring }, u = { useTransform }, J = { useVelocity }, K = { useAnimationControls }, Z = animate;
const n = { className: 'caveat_6a1ef907-module__d3z8wG__className', style: { fontFamily: "'Caveat', 'Caveat Fallback'", fontStyle: 'normal' } };
const CARD_PHOTO_IDS = [2,3,4,5,6,7,8,9,10,11];
const photoList = (ids) => ids.map((id) => photo(id));

  let Q = ({
      className: e,
      children: i
    }) => {
      let n = (0, o.useMotionValue)(0),
        c = (0, o.useMotionValue)(0),
        h = (0, a.useRef)(null),
        d = (0, K.useAnimationControls)(),
        [p, f] = (0, a.useState)({
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }),
        m = (0, J.useVelocity)(n),
        g = (0, J.useVelocity)(c),
        v = {
          stiffness: 100,
          damping: 20,
          mass: 0.5
        },
        y = (0, l.useSpring)((0, u.useTransform)(c, [-300, 300], [25, -25]), v),
        x = (0, l.useSpring)((0, u.useTransform)(n, [-300, 300], [-25, 25]), v),
        _ = (0, l.useSpring)((0, u.useTransform)(n, [-300, 0, 300], [0.8, 1, 0.8]), v),
        b = (0, l.useSpring)((0, u.useTransform)(n, [-300, 0, 300], [0.2, 0, 0.2]), v);
      return (0, a.useEffect)(() => {
        let e = () => {
          f({
            top: -window.innerHeight / 2,
            left: -window.innerWidth / 2,
            right: window.innerWidth / 2,
            bottom: window.innerHeight / 2
          });
        };
        return e(), window.addEventListener("resize", e), () => {
          window.removeEventListener("resize", e);
        };
      }, []), <s.motion.div ref={h} drag={!0} dragConstraints={p} onDragStart={() => {
        document.body.style.cursor = "grabbing";
      }} onDragEnd={(e, t) => {
        document.body.style.cursor = "default", d.start({
          rotateX: 0,
          rotateY: 0,
          transition: {
            type: "spring",
            ...v
          }
        });
        let i = m.get(),
          n = g.get(),
          r = Math.min(0.8, Math.sqrt(i * i + n * n) / 1e3);
        Z(t.point.x, t.point.x + 0.3 * i, {
          duration: 0.8,
          ease: [0.2, 0, 0, 1],
          bounce: r,
          type: "spring",
          stiffness: 50,
          damping: 15,
          mass: 0.8
        }), Z(t.point.y, t.point.y + 0.3 * n, {
          duration: 0.8,
          ease: [0.2, 0, 0, 1],
          bounce: r,
          type: "spring",
          stiffness: 50,
          damping: 15,
          mass: 0.8
        });
      }} style={{
        rotateX: y,
        rotateY: x,
        opacity: _,
        willChange: "transform"
      }} animate={d} whileHover={{
        scale: 1.02
      }} onMouseMove={e => {
        let {
            clientX: t,
            clientY: i
          } = e,
          {
            width: r,
            height: a,
            left: s,
            top: o
          } = h.current?.getBoundingClientRect() ?? {
            width: 0,
            height: 0,
            left: 0,
            top: 0
          };
        n.set(t - (s + r / 2)), c.set(i - (o + a / 2));
      }} onMouseLeave={() => {
        n.set(0), c.set(0);
      }} className={(0, r.cn)("relative max-sm:min-h-0 max-sm:w-auto min-h-60 w-52 overflow-hidden rounded-md bg-white max-sm:p-2 p-4 shadow-2xl transform-3d cursor-grab active:cursor-grabbing", e)}>{i}<s.motion.div style={{
          opacity: b
        }} className="pointer-events-none absolute inset-0 bg-white select-none mix-blend-overlay" /></s.motion.div>;
    },
    C_ee = ({
      className: e,
      children: i
    }) => <div className={(0, r.cn)("[perspective:3000px] w-full h-full relative", e)}>{i}</div>,
    et = cfg.cards.photos,
    ei = cfg.cards.captions,
    en = ["top-[6%] left-[8%] rotate-[-11deg] sm:top-[8%] sm:left-[8%] sm:right-auto sm:bottom-auto sm:rotate-[-8deg]", "top-[10%] left-[58%] rotate-[9deg] sm:top-[15%] sm:left-[35%] sm:right-auto sm:bottom-auto sm:rotate-[6deg]", "top-[20%] left-[30%] rotate-[4deg] sm:top-[10%] sm:right-[10%] sm:left-auto sm:bottom-auto sm:rotate-[-5deg]", "top-[33%] left-[5%] rotate-[-8deg] sm:top-[45%] sm:left-[12%] sm:right-auto sm:bottom-auto sm:rotate-[7deg]", "top-[38%] left-[60%] rotate-[12deg] sm:top-[50%] sm:left-[40%] sm:right-auto sm:bottom-auto sm:rotate-[-6deg]", "top-[50%] left-[24%] rotate-[-5deg] sm:top-[40%] sm:right-[12%] sm:left-auto sm:bottom-auto sm:rotate-[10deg]", "top-[57%] left-[58%] rotate-[8deg] sm:top-auto sm:bottom-[10%] sm:left-[18%] sm:right-auto sm:rotate-[-10deg]", "top-[66%] left-[8%] rotate-[-12deg] sm:top-auto sm:bottom-[12%] sm:left-[45%] sm:right-auto sm:rotate-[5deg]", "top-[74%] left-[36%] rotate-[6deg] sm:top-auto sm:bottom-[8%] sm:right-[15%] sm:left-auto sm:rotate-[-7deg]", "top-[80%] left-[62%] rotate-[-7deg] sm:top-[28%] sm:right-[22%] sm:left-auto sm:bottom-auto sm:rotate-[4deg]"];
  export default (function CardsSection() {
    return <C_ee className=" relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-[#d9d3c7]  before:absolute before:inset-0 before:pointer-events-none before:bg-[linear-gradient(rgba(120,110,90,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(120,110,90,0.12)_1px,transparent_1px)] before:bg-[size:30px_30px] sm:before:bg-[size:40px_40px]  after:absolute after:inset-0 after:pointer-events-none after:bg-[radial-gradient(circle,transparent_30%,rgba(0,0,0,0.08))] ">{et.map((e, i) => <Q className={`
            absolute
            ${en[i % en.length]}
            bg-white
            rounded-xl
            shadow-2xl
            max-sm:rounded-lg
            max-sm:shadow-lg
            max-sm:p-1.5
            p-3
            max-sm:w-fit
            max-sm:max-w-fit
            overflow-visible
            cursor-grab
            active:cursor-grabbing
            touch-none
            select-none
            z-10
            hover:scale-[1.03]
          `} key={e}><div className="relative overflow-visible"><img src={e} alt={ei[i % ei.length]} draggable={!1} className=" h-20 w-20 xs:h-24 xs:w-24 sm:h-56 sm:w-56 rounded-md sm:rounded-lg object-cover pointer-events-none select-none " /><div className=" absolute -top-2 -right-2 sm:-top-7 sm:-right-7 text-base xs:text-lg sm:text-5xl z-50 pointer-events-none drop-shadow-md ">{"❤️"}</div><p className={`
                mt-1
                sm:mt-3
                text-center
                text-neutral-700
                text-xs
                xs:text-sm
                sm:text-3xl
                font-semibold
                ${n.className}
                pointer-events-none
                leading-tight
              `}>{ei[i % ei.length]}</p></div></Q>)}<div className=" absolute top-14 left-6 sm:top-20 sm:left-20 text-3xl sm:text-5xl opacity-30 pointer-events-none ">{"✿"}</div><div className=" absolute bottom-14 right-6 sm:bottom-20 sm:right-20 text-3xl sm:text-5xl opacity-30 pointer-events-none ">{"♡"}</div><div className=" absolute top-[45%] right-[4%] text-2xl sm:text-4xl opacity-30 pointer-events-none ">{"✨"}</div></C_ee>;
  });
