import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import { CursorGlow, ScrollProgress } from './components/Motion';
import { GithubIcon, LinkedinIcon } from './components/BrandIcons';
import { profile } from './data/portfolio';

export default function App() {
  return (
    <>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-8 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}. Designed & built with React, TypeScript & Framer Motion.</p>
          <div className="flex items-center gap-4">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><GithubIcon /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><LinkedinIcon /></a>
            <a href="#top" className="glass flex h-9 w-9 items-center justify-center rounded-full hover:text-white" aria-label="Back to top"><ArrowUp className="h-4 w-4" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}
