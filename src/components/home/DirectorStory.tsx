import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, MILESTONES, OFFICES, PageId, PROJECTS, SECTORS_META } from '../../data/ekdsData';
import { Counter, EASE_OUT, MaskLines, ScrollWords } from '../fx';

interface DirectorStoryProps {
  go?: (page: PageId) => void;
}

/** Directions d'entrée asymétriques pour chaque jalon. */
const ENTRIES = [
  { x: -80, y: 0 },
  { x: 0, y: 90 },
  { x: 80, y: 0 },
];
const OFFSETS = ['lg:mt-0', 'lg:mt-28', 'lg:mt-56'];

export function DirectorStory({ go }: DirectorStoryProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timelineRef, offset: ['start 0.8', 'end 0.6'] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const years = new Date().getFullYear() - 1997;

  const indicators = [
    { value: years, label: 'Années d’expérience' },
    { value: PROJECTS.length, suffix: '+', label: 'Ouvrages livrés' },
    { value: SECTORS_META.length, pad: 2, label: 'Pôles métiers' },
    { value: OFFICES.length, pad: 2, label: 'Implantations' },
  ];

  return (
    <section className="relative overflow-hidden bg-[#0B2E1A] py-20 text-[#F7F9F5] lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Mot du DG */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8631A]">Mot du Directeur Général</p>
            <motion.span
              aria-hidden="true"
              className="mt-6 block origin-left font-display text-[9rem] font-extrabold leading-[0.6] text-[#E8631A]"
              initial={{ scale: 0.4, opacity: 0, rotate: -12 }}
              whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
              «
            </motion.span>
          </div>
          <div className="lg:col-span-9">
            <ScrollWords
              text={COMPANY_INFO.dgQuote}
              className="font-display text-[clamp(1.75rem,3.8vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.02em]"
            />
            <p className="mt-8 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">— La Direction Générale, {COMPANY_INFO.shortName}</p>
          </div>
        </div>

        {/* Micro-indicateurs */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-slate-800 lg:grid-cols-4">
          {indicators.map((k, i) => (
            <motion.div
              key={k.label}
              className="bg-[#0B2E1A] p-5 sm:p-6"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: EASE_OUT }}
            >
              <p className="font-display text-4xl font-extrabold text-[#F7F9F5] sm:text-5xl">
                <Counter value={k.value} pad={k.pad} suffix={k.suffix} />
              </p>
              <p className="mt-2 flex items-center gap-2 text-xs text-slate-300">
                <motion.span
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#E8631A]"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                />
                {k.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Historique cinétique */}
        <div className="mt-24 lg:mt-32">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em]">
              <MaskLines lines={['De Korhogo', <span key="n" className="text-ekds-green-light">à la nation.</span>]} />
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">{COMPANY_INFO.historiqueParagraphs[2]}</p>
          </div>

          <div ref={timelineRef} className="relative mt-14">
            <div className="absolute left-0 right-0 top-[3.25rem] hidden h-px bg-slate-800 lg:block" aria-hidden="true">
              <motion.div className="h-full origin-left bg-[#E8631A]" style={{ scaleX: lineScale }} />
            </div>

            <ol className="grid gap-12 lg:grid-cols-3 lg:gap-8">
              {MILESTONES.map((m, i) => (
                <motion.li
                  key={m.year}
                  className={`relative ${OFFSETS[i]}`}
                  initial={{ opacity: 0, ...ENTRIES[i] }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1, delay: i * 0.12, ease: EASE_OUT }}
                >
                  <p
                    className={`font-display text-[clamp(4.5rem,10vw,8.5rem)] font-extrabold leading-none tracking-[-0.05em] ${
                      i === MILESTONES.length - 1 ? 'text-[#E8631A]' : 'text-transparent [-webkit-text-stroke:1.5px_#F7F9F5]'
                    }`}
                  >
                    {m.year}
                  </p>
                  <div className="mt-4 border-l-2 border-[#E8631A] pl-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300">
                      Étape {String(i + 1).padStart(2, '0')}
                      {i < MILESTONES.length - 1 && <span className="ml-2 text-[#E8631A]">→</span>}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{m.detail}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>

        {go && (
          <div className="mt-16 lg:mt-8">
            <button
              type="button"
              onClick={() => go('nous-connaitre')}
              className="group inline-flex items-center gap-2 rounded-md bg-[#E8631A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-500"
            >
              Nous connaître & voir notre matériel
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
