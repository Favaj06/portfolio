import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { profile, projects } from '../data/portfolio';
import { Reveal, SectionHeading, TiltCard } from './Motion';
import { GithubIcon } from './BrandIcons';

export default function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="04 · Selected work"
          title={<>Projects that <span className="text-gradient">solve real problems.</span></>}
          subtitle="Full-stack platforms and AI systems built during internships, hackathons and personal projects, every one of them built to actually work."
        />

        {/* Featured project */}
        <Reveal>
          <TiltCard className="card group relative mb-6 overflow-hidden p-7 sm:p-10">
            <div className={`absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${featured.accent} opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40`} />
            <div className="relative grid gap-8 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <span className="chip mb-5 border-accent-400/30 text-accent-300">★ Featured project</span>
                <h3 className="text-3xl sm:text-4xl">{featured.title}</h3>
                <p className="mt-1 text-lg text-slate-300">{featured.subtitle}</p>
                <p className="mt-5 leading-relaxed text-slate-400">{featured.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {featured.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
                {featured.github && (
                  <a href={featured.github} target="_blank" rel="noreferrer" className="btn-ghost mt-8">
                    <GithubIcon className="h-4 w-4" /> View source <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
              <ul className="space-y-3 self-center">
                {featured.highlights.map((h, i) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="glass flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm text-slate-200"
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${featured.accent}`}>
                      <Check className="h-3.5 w-3.5 text-white" />
                    </span>
                    {h}
                  </motion.li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.1} className="h-full">
              <TiltCard className="card group relative flex h-full flex-col overflow-hidden p-7">
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${p.accent} opacity-70`} />
                <div className={`absolute -right-20 -top-20 h-52 w-52 rounded-full bg-gradient-to-br ${p.accent} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25`} />
                <div className="relative flex flex-1 flex-col">
                  {p.badge && <span className="chip mb-4 self-start border-amber-300/30 text-amber-200">{p.badge}</span>}
                  <h3 className="text-2xl">{p.title}</h3>
                  <p className="mt-1 text-sm font-medium text-slate-300">{p.subtitle}</p>
                  <p className="mt-4 flex-1 leading-relaxed text-slate-400">{p.description}</p>
                  <ul className="mt-5 space-y-1.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2 text-sm text-slate-400">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" /> {h}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                  </div>
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-300 hover:text-white">
                      Source code <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <GithubIcon className="h-4 w-4" /> More on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
