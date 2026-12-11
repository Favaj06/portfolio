import { motion } from 'framer-motion';
import { Award, BadgeCheck, Globe2, GraduationCap, Medal, Trophy } from 'lucide-react';
import { achievements, certifications, education } from '../data/portfolio';
import { Reveal, SectionHeading, staggerChild, staggerParent } from './Motion';

const ICONS = { trophy: Trophy, medal: Medal, globe: Globe2 };

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="06 · Recognition" title={<>Hackathons, learning <span className="text-gradient">& milestones.</span></>} />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 md:grid-cols-3"
        >
          {achievements.map((a) => {
            const Icon = ICONS[a.icon];
            return (
              <motion.div key={a.title} variants={staggerChild} whileHover={{ y: -6 }} className="card group p-7">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/20 to-orange-500/20 text-amber-300 ring-1 ring-amber-300/20 transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg leading-snug">{a.title}</h3>
                <p className="mt-1 text-sm font-medium text-accent-300">{a.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{a.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2.5 text-xl"><GraduationCap className="h-5 w-5 text-cyan-300" /> Education</h3>
            <div className="space-y-4">
              {education.map((e) => (
                <div key={e.school} className="card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <p className="font-semibold text-white">{e.school}</p>
                    <span className="font-mono text-xs text-slate-500">{e.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-400">{e.degree}</p>
                  <span className="chip mt-3 border-cyan-300/20 text-cyan-200">{e.score}</span>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="mb-6 flex items-center gap-2.5 text-xl"><Award className="h-5 w-5 text-cyan-300" /> Certifications</h3>
            <div className="card divide-y divide-white/[0.06]">
              {certifications.map((c) => (
                <div key={c.name} className="flex items-start gap-3 p-5">
                  <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
                  <div>
                    <p className="font-medium text-slate-200">{c.name}</p>
                    <p className="text-sm text-slate-500">{c.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
