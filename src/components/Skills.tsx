import { motion } from 'framer-motion';
import { skillGroups } from '../data/portfolio';
import { SectionHeading, staggerChild, staggerParent } from './Motion';

const MARQUEE = ['React', 'Next.js', 'TypeScript', 'Spring Boot', 'Java', 'Python', 'Flask', 'FastAPI', 'PostgreSQL', 'MySQL',
  'Tailwind CSS', 'Ant Design', 'Zustand', 'React Query', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'NLP', 'Git', 'Postman'];

export default function Skills() {
  return (
    <section id="skills" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow="05 · Toolbox"
          title={<>The stack I <span className="text-gradient">build with.</span></>}
          subtitle="Comfortable across the whole stack, and I pick the right tool for the problem rather than the trendiest one."
        />
      </div>

      {/* Infinite marquee */}
      <div className="relative mb-16 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
          {[...MARQUEE, ...MARQUEE].map((s, i) => (
            <span key={i} className="glass whitespace-nowrap rounded-full px-6 py-3 font-mono text-sm text-slate-200">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="container-x">
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillGroups.map((g) => (
            <motion.div key={g.title} variants={staggerChild} className="card p-6">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-cyan-300">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <motion.span key={s} whileHover={{ scale: 1.08, y: -2 }} className="chip cursor-default hover:border-accent-400/50 hover:text-white">
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
