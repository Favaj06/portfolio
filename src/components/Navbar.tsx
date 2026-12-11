import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '../data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <nav
        className={`container-x flex h-14 items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? 'glass shadow-2xl shadow-black/40' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-mono text-sm font-medium text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-cyan-400 text-xs font-bold">
            MF
          </span>
          <span className="hidden sm:inline">
            favaj<span className="text-cyan-300">.dev</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="relative rounded-full px-4 py-2 text-sm text-slate-300 transition hover:text-white">
                {active === id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/[0.08]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
                )}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="btn-primary hidden !px-5 !py-2 sm:inline-flex">
            Resume
          </a>
          <button onClick={() => setOpen(true)} className="rounded-full p-2 text-white md:hidden" aria-label="Open menu">
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink-950/95 px-6 pt-6 backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} className="rounded-full p-2 text-white" aria-label="Close menu">
                <X className="h-7 w-7" />
              </button>
            </div>
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.06 } } }}
              className="mt-10 flex flex-col gap-2"
            >
              {navLinks.map(({ id, label }) => (
                <motion.li key={id} variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } }}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-3xl font-bold text-white">
                    {label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            <a href={profile.resume} download className="btn-primary mt-10">
              Download resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
