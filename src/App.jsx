import Showtime from './components/Showtime.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import CardsSection from './components/CardsSection.jsx';
import FlyingNotes from './components/FlyingNotes.jsx';
import BookSection from './components/BookSection.jsx';
import SphereSection from './components/SphereSection.jsx';
import { cfg } from './config';

const sec = 'h-[100dvh] min-h-[100dvh] w-full snap-start snap-always shrink-0 overflow-hidden relative z-10';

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
        <section id="section-5" className={sec}><SphereSection /></section>
        <section id="section-6" className={sec}>
          <iframe src="/last.html" title="Birthday Finale Message" className="w-full h-full border-none block" allow="autoplay" />
        </section>
      </div>
    </Showtime>
  );
}
