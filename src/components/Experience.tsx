import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';
import { Reveal, SectionHeading } from './Motion';

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="03 · Experience" title={<>Where I’ve <span className="text-gradient">shipped code.</span></>} />

        <div ref={ref} className="relative pl-8 sm:pl-12">
          {/* Timeline track + animated fill */}
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10 sm:left-[15px]" />
          <motion.div style={{ scaleY }} className="absolute bottom-0 left-[11px] top-0 w-px origin-top bg-gradient-to-b from-accent-400 to-cyan-300 sm:left-[15px]" />

          <div className="space-y-12">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.1} className="relative">
                <span className="absolute -left-8 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink-950 ring-2 ring-accent-400 sm:-left-12 sm:h-8 sm:w-8">
                  <Briefcase className="h-3 w-3 text-cyan-300 sm:h-4 sm:w-4" />
                </span>
                <div className="card p-6 sm:p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl sm:text-2xl">{e.role}</h3>
                      <p className="mt-1 font-semibold text-accent-300">{e.company}</p>
                    </div>
                    <span className="chip self-start font-mono">{e.period}</span>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-slate-400">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {e.stack.map((s) => <span key={s} className="chip">{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
