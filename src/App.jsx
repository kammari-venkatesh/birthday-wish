import React from 'react';
import Showtime from './components/Showtime.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import CardsSection from './components/CardsSection.jsx';
import FlyingNotes from './components/FlyingNotes.jsx';
import BookSection from './components/BookSection.jsx';
import SphereSection from './components/SphereSection.jsx';
import { cfg } from './config';

const sec = 'h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10';


// Mounts children once the section is within one screen of the viewport. The 3D sphere
// otherwise renders every frame behind the curtain/age intro and makes those animations stutter.
function LazyMount({ children }) {
  const ref = React.useRef(null);
  const [on, setOn] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || on) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { rootMargin: '100% 0px 100% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [on]);
  return <div ref={ref} className="h-full w-full">{on ? children : null}</div>;
}

export default function App() {
  return (
    <Showtime showPreviewButton={true} {...cfg.gate.props}>
      <div id="main-scroll-container" className="h-full min-h-[100dvh] w-full overflow-x-hidden overflow-y-scroll snap-y snap-mandatory bg-zinc-50 dark:bg-black select-none scroll-smooth">
        <section id="section-1" className={sec}>
          <iframe src="/birthday.html" title="Birthday Reveal" className="w-full h-full border-none block" allow="autoplay" />
        </section>
        <section id="section-2" className={sec}><HeroSection /></section>
        <section id="section-3" className={sec}><FlyingNotes /><CardsSection /></section>
        <section id="section-4" className={sec}><BookSection /></section>
        <section id="section-5" className={sec}><LazyMount><SphereSection /></LazyMount></section>
        <section id="section-6" className={sec}>
          <iframe src="/last.html" title="Birthday Finale Message" className="w-full h-full border-none block" allow="autoplay" />
        </section>
      </div>
    </Showtime>
  );
}
