import { motion } from 'framer-motion';
import { about, profile } from '../data/portfolio';
import { Counter, Reveal, SectionHeading, staggerChild, staggerParent } from './Motion';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="01 · About me" title={<>Engineer by training, <span className="text-gradient">builder by habit.</span></>} />

        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-base leading-relaxed text-slate-400 sm:text-lg">
            {about.paragraphs.map((p, i) => (
              <Reveal key={p} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.3}>
              <div className="flex flex-wrap gap-2 pt-3">
                {['English', 'Tamil', 'Hindi'].map((l) => <span key={l} className="chip">{l}</span>)}
                <span className="chip">📍 {profile.location}</span>
              </div>
            </Reveal>
          </div>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="grid grid-cols-2 gap-4 self-start"
          >
            {about.stats.map((s) => (
              <motion.div key={s.label} variants={staggerChild} className="card group p-6">
                <p className="text-4xl font-extrabold text-white sm:text-5xl">
                  <span className="text-gradient"><Counter to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} /></span>
                </p>
                <p className="mt-2 text-sm text-slate-400">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
