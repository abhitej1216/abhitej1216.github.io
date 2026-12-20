import { CursorSpotlight } from './components/CursorSpotlight';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { SkillsBento } from './components/SkillsBento';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-[#F5F5F7]">
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <ExperienceTimeline />
        <SkillsBento />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
