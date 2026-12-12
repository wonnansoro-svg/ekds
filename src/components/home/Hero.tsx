import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { IMAGES, OFFICES, PageId } from '../../data/ekdsData';
import { SafeImage } from '../SafeImage';
import { EASE_OUT, MaskLines } from '../fx';

interface HeroProps {
  go: (page: PageId) => void;
}

export function Hero({ go }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '22%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1.08 : 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-28%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE_OUT },
  });

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[600px] h-[calc(100svh-76px)] flex-col overflow-hidden bg-[#0B2E1A] text-[#F7F9F5]"
    >
      {/* Image en parallaxe */}
      <motion.div className="absolute inset-0 -z-10 will-change-transform" style={{ y: imgY, scale: imgScale }}>
        <SafeImage
          src={IMAGES.hero}
          alt="Ouvrage d'art et voirie réalisés par EKDS Nouvelle en Côte d'Ivoire"
          fallbackTitle="EKDS Nouvelle — BTP Côte d'Ivoire"
          className="h-full w-full object-cover opacity-90"
        />
      </motion.div>
      {/* Voile côté texte seulement : la photo reste lisible à droite */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B2E1A]/95 via-[#0B2E1A]/65 to-[#0B2E1A]/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B2E1A] via-[#0B2E1A]/20 to-transparent" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(#F7F9F5_1px,transparent_1px),linear-gradient(90deg,#F7F9F5_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-10 pt-16 sm:px-6 lg:px-8 lg:pb-14"
      >
        <motion.p {...fadeUp(0.05)} className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-amber-500 sm:text-xs">
          EKDS Nouvelle · SAU · Bâtisseur ivoirien depuis 1997
        </motion.p>

        <h1 className="mt-5 font-display font-extrabold leading-[0.88] tracking-[-0.04em] text-[clamp(3.25rem,14vw,10.5rem)]">
          <MaskLines
            onView={false}
            delay={0.15}
            stagger={0.13}
            lines={[
              'Bâtir',
              'la Côte',
              <span key="ci" className="text-[#E8631A]">
                d’Ivoire.
              </span>,
            ]}
          />
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <motion.p {...fadeUp(0.7)} className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg lg:col-span-6">
            Bâtiment, Travaux Publics, Électricité et Adduction d’Eau Potable : près de trente ans d’ouvrages d’envergure,
            de notre siège de Korhogo jusqu’à Abidjan et sur tout le territoire national.
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="flex flex-wrap gap-3 lg:col-span-6 lg:justify-end">
            <button
              type="button"
              onClick={() => go('tp')}
              className="group inline-flex items-center gap-2 rounded-md bg-[#E8631A] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-amber-500"
            >
              Découvrir nos réalisations
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go('contacts')}
              className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              Demander un devis
            </button>
          </motion.div>
        </div>

        <motion.div
          {...fadeUp(1)}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-slate-400"
        >
          <ul className="flex flex-wrap gap-x-6 gap-y-1 font-mono uppercase tracking-wider">
            {OFFICES.map((o) => (
              <li key={o.id}>
                <span className="text-amber-500">●</span> {o.city.replace('ABIDJAN — ', '')}
              </li>
            ))}
          </ul>
          <span className="hidden items-center gap-2 font-mono uppercase tracking-wider sm:inline-flex">
            Défiler
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.span>
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
