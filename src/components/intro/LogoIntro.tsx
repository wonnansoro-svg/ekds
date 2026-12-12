import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT } from '../fx';
import { playIntroSound } from './introSound';

export const LOGO_SRC = '/brand/logo-ekds.jpg';

const GREEN = '#1F8B3B';
const ORANGE = '#E8631A';
const INK = '#0B2E1A';

/** Durée de la séquence animée avant le lever de rideau (s). */
const PLAY_DURATION = 3;

interface LogoIntroProps {
  /** Appelé au début du lever de rideau : le site peut être monté dessous. */
  onReveal: () => void;
  /** Appelé quand le rideau a quitté l'écran. */
  onDone: () => void;
}

export function LogoIntro({ onReveal, onDone }: LogoIntroProps) {
  const [stage, setStage] = useState<'play' | 'exit'>('play');
  const reduce = useReducedMotion();
  const timer = useRef<number | undefined>(undefined);

  // L'animation démarre dès l'arrivée sur le site.
  useEffect(() => {
    playIntroSound();
    timer.current = window.setTimeout(
      () => {
        setStage('exit');
        onReveal();
      },
      (reduce ? 0.8 : PLAY_DURATION) * 1000,
    );
    return () => window.clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const exiting = stage === 'exit';
  const curtain = (delay: number) => ({
    initial: { y: '0%' },
    animate: { y: exiting ? '-100%' : '0%' },
    transition: { duration: 0.9, delay: exiting ? delay : 0, ease: [0.76, 0, 0.24, 1] as const },
  });

  return (
    <div className="fixed inset-0 z-[100]" aria-live="polite">
      {/* Rideaux colorés (orange, vert) qui suivent le panneau blanc */}
      <motion.div className="absolute inset-0" style={{ background: ORANGE }} {...curtain(0.16)} onAnimationComplete={() => exiting && onDone()} />
      <motion.div className="absolute inset-0" style={{ background: GREEN }} {...curtain(0.08)} />

      <motion.div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-white px-6" {...curtain(0)}>
            <motion.div className="flex flex-col items-center text-center" animate={{ opacity: exiting ? 0 : 1 }} transition={{ duration: 0.3 }}>
              <div className="relative w-[min(72vw,360px)]">
                {/* Ondes de choc à l'impact */}
                {[GREEN, ORANGE].map((c, i) => (
                  <motion.span
                    key={c}
                    aria-hidden="true"
                    className="absolute z-10 left-1/2 top-[44%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px]"
                    style={{ borderColor: c }}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: [0.6, 1, 1.9], opacity: [0, 0.9, 0] }}
                    transition={{ duration: 1.1, delay: 0.9 + i * 0.14, ease: 'easeOut', times: [0, 0.15, 1] }}
                  />
                ))}

                {/* Anneau qui se trace */}
                <svg viewBox="0 0 100 100" className="absolute z-10 left-1/2 top-[44%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="47"
                    fill="none"
                    stroke={GREEN}
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, rotate: -90 }}
                    animate={{ pathLength: 1, rotate: 270 }}
                    transition={{ duration: 1.1, ease: EASE_OUT }}
                    style={{ transformOrigin: '50px 50px' }}
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="43.5"
                    fill="none"
                    stroke={ORANGE}
                    strokeWidth="0.6"
                    strokeDasharray="1 2.2"
                    initial={{ opacity: 0, rotate: 0 }}
                    animate={{ opacity: 1, rotate: 120 }}
                    transition={{ opacity: { delay: 0.6, duration: 0.4 }, rotate: { duration: 3, ease: 'linear' } }}
                    style={{ transformOrigin: '50px 50px' }}
                  />
                </svg>

                {/* Logo : arrivée, atterrissage, reflet */}
                <motion.div
                  className="relative overflow-hidden"
                  initial={{ scale: 0.45, opacity: 0, rotate: -10 }}
                  animate={{ scale: [0.45, 1.06, 1], opacity: [0, 1, 1], rotate: [-10, 0, 0] }}
                  transition={{ duration: 1.25, times: [0, 0.72, 1], ease: EASE_OUT }}
                >
                  <img
                    src={LOGO_SRC}
                    alt="Logo EKDS Nouvelle — Entreprise Koné Daouda Soukpafolo Nouvelle"
                    className="block h-auto w-full select-none"
                    draggable={false}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    initial={{ x: '0%' }}
                    animate={{ x: '520%' }}
                    transition={{ duration: 0.9, delay: 1.3, ease: 'easeInOut' }}
                  />
                </motion.div>
              </div>

              <div className="mt-6 overflow-hidden">
                <motion.p
                  className="font-display text-lg font-bold sm:text-xl"
                  style={{ color: INK }}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 1.35, ease: EASE_OUT }}
                >
                  Bâtir la Côte d’Ivoire <span style={{ color: ORANGE }}>depuis 1997</span>
                </motion.p>
              </div>

              {/* Barre de progression tricolore */}
              <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className="h-full origin-left"
                  style={{ background: `linear-gradient(90deg, ${ORANGE}, #FFFFFF, ${GREEN})` }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: reduce ? 0.8 : PLAY_DURATION, ease: 'linear' }}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  window.clearTimeout(timer.current);
                  setStage('exit');
                  onReveal();
                }}
                className="mt-6 text-xs font-medium text-slate-400 underline-offset-4 hover:text-slate-700 hover:underline"
              >
                Passer l’intro
              </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
