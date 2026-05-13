import { useCallback } from 'react';
import { Topbar } from './components/Topbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Work } from './components/Work';
import { Stack } from './components/Stack';
import { Experience } from './components/Experience';
import { Notes } from './components/Notes';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useTheme } from './hooks/useTheme';
import type { SectionId } from './types';


const SECTIONS: readonly SectionId[] = [
  'hero',
  'about',
  'work',
  'stack',
  'experience',
  'notes',
  'contact',
];

export function App() {
  const active = useScrollSpy(SECTIONS);
  const [theme, , toggleTheme] = useTheme();

  const handleJump = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Topbar active={active} onJump={handleJump} onToggleTheme={toggleTheme} theme={theme} />
      <main className="flex-1 px-14 max-[880px]:px-6">
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Stack />
        <Experience />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
