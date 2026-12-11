import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Typewriter } from './Motion';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

const ease = [0.22, 1, 0.36, 1] as const;
const item = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease, delay },
});

const CODE = [
  { t: 'const', c: 'text-violet-300' },
  { t: ' developer ', c: 'text-white' },
  { t: '= {', c: 'text-slate-400' },
];

export default function Hero() {
  const { scrollY } = useScroll();
  const yCard = useTransform(scrollY, [0, 600], [0, -80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const displayName = profile.name.replace(/\s+M$/, ''); // "Mohamed Al Favaj"

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-32">
      {/* Background */}
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="absolute -left-40 top-20 h-[420px] w-[420px] animate-blob rounded-full bg-accent-600/30 blur-[120px]" />
      <div className="absolute -right-32 bottom-10 h-[380px] w-[380px] animate-blob rounded-full bg-cyan-400/20 blur-[120px] [animation-delay:-6s]" />

      <motion.div style={{ opacity }} className="container-x relative grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div {...item(0.1)} className="glass mb-8 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-slate-200">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.div>

          <motion.p {...item(0.2)} className="mb-3 font-mono text-sm text-cyan-300">
            Hi, I’m
          </motion.p>
          <motion.h1 {...item(0.3)} className="text-5xl leading-[1.05] sm:text-7xl">
            {displayName}
            <span className="text-accent-400">.</span>
          </motion.h1>
          <motion.h2 {...item(0.45)} className="mt-4 min-h-[1.3em] text-2xl font-semibold text-slate-300 sm:text-4xl">
            <Typewriter words={profile.roles} />
          </motion.h2>
          <motion.p {...item(0.6)} className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div {...item(0.75)} className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#projects" className="btn-primary group">
              View my work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="btn-ghost">Hire me</a>
            <a href={profile.resume} download className="btn-ghost">
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>

          <motion.div {...item(0.9)} className="mt-10 flex items-center gap-5 text-slate-400">
            <a href={profile.github} target="_blank" rel="noreferrer" className="transition hover:-translate-y-0.5 hover:text-white" aria-label="GitHub">
              <GithubIcon className="h-6 w-6" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition hover:-translate-y-0.5 hover:text-white" aria-label="LinkedIn">
              <LinkedinIcon className="h-6 w-6" />
            </a>
            <span className="h-px w-10 bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-sm"><MapPin className="h-4 w-4" />{profile.location}</span>
          </motion.div>
        </div>

        {/* Code card */}
        <motion.div
          style={{ y: yCard }}
          initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.5 }}
          className="relative hidden lg:block"
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-accent-500/40 to-cyan-400/30 opacity-60 blur-2xl" />
          <div className="glass relative overflow-hidden rounded-3xl bg-ink-900/70 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-5 py-3.5">
              <span className="h-3 w-3 rounded-full bg-rose-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 font-mono text-xs text-slate-500">favaj.ts</span>
            </div>
            <pre className="overflow-hidden px-6 py-6 font-mono text-[13px] leading-7">
              <code>
                {CODE.map((p) => <span key={p.t} className={p.c}>{p.t}</span>)}
                {'\n'}
                <Line k="name" v={`'${profile.name}'`} />
                <Line k="role" v="'Full Stack Developer'" />
                <Line k="frontend" v="['React', 'Next.js', 'TypeScript']" />
                <Line k="backend" v="['Spring Boot', 'Flask', 'FastAPI']" />
                <Line k="ai" v="['ML', 'NLP', 'Computer Vision']" />
                <Line k="basedIn" v="'Dindigul, India'" />
                <Line k="openToWork" v="true" bool />
                <span className="text-slate-400">{'};'}</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-500 [@media(min-width:1024px)_and_(min-height:820px)]:flex"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 pt-1.5">
          <motion.span animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="h-2 w-1 rounded-full bg-cyan-300" />
        </span>
      </motion.a>
    </section>
  );
}

function Line({ k, v, bool }: { k: string; v: string; bool?: boolean }) {
  return (
    <>
      {'  '}
      <span className="text-cyan-300">{k}</span>
      <span className="text-slate-400">: </span>
      <span className={bool ? 'text-amber-300' : 'text-emerald-300'}>{v}</span>
      <span className="text-slate-400">,</span>
      {'\n'}
    </>
  );
}
