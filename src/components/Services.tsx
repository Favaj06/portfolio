import { motion } from 'framer-motion';
import { BrainCircuit, LayoutDashboard, MonitorSmartphone, ServerCog } from 'lucide-react';
import { services, type Service } from '../data/portfolio';
import { SectionHeading, staggerChild, staggerParent } from './Motion';

const ICONS: Record<Service['icon'], typeof MonitorSmartphone> = {
  web: MonitorSmartphone,
  app: LayoutDashboard,
  api: ServerCog,
  ai: BrainCircuit,
};

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="02 · What I do"
          title={<>Services for <span className="text-gradient">growing businesses.</span></>}
          subtitle="From a polished website to a complete business application, I take projects from idea to deployment and stay with you afterwards."
        />
        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.div
                key={s.title}
                variants={staggerChild}
                whileHover={{ y: -6 }}
                className="card group relative overflow-hidden p-7 sm:p-8"
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent-500/0 blur-3xl transition-colors duration-500 group-hover:bg-accent-500/20" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/20 to-cyan-400/20 text-cyan-300 ring-1 ring-white/10 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-sm text-slate-600">0{i + 1}</span>
                  </div>
                  <h3 className="text-xl">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{s.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
