import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  MotionValue,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

/** Courbe « expo out » partagée par toutes les révélations du site. */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

/* ------------------------------------------------------------------ */
/* Reveal : fondu + translation (GPU : transform & opacity uniquement) */
/* ------------------------------------------------------------------ */
interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Direction d'entrée : décalage en px. */
  x?: number;
  y?: number;
  as?: 'div' | 'li' | 'article' | 'section';
}

export function Reveal({ children, className, delay = 0, x = 0, y = 32, as = 'div' }: RevealProps) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
    >
      {children}
    </Comp>
  );
}

/* ------------------------------------------------------------------ */
/* MaskLines : titres monumentaux révélés ligne par ligne              */
/* ------------------------------------------------------------------ */
interface MaskLinesProps {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Anime à l'apparition dans le viewport plutôt qu'au montage. */
  onView?: boolean;
}

export function MaskLines({
  lines,
  className,
  lineClassName = '',
  delay = 0,
  stagger = 0.12,
  onView = true,
}: MaskLinesProps) {
  // Le déclencheur est porté par le conteneur : les lignes masquées (overflow hidden)
  // ne sont jamais « visibles » pour l'IntersectionObserver.
  const trigger = onView
    ? { whileInView: 'show', viewport: { once: true, amount: 0.3 } }
    : { animate: 'show' };
  return (
    <motion.span className={`block ${className ?? ''}`} initial="hidden" {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block will-change-transform ${lineClassName}`}
            variants={{
              hidden: { y: '110%' },
              show: { y: '0%', transition: { duration: 1.1, delay: delay + i * stagger, ease: EASE_OUT } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* Counter : compteur animé, relance l'animation quand `value` change  */
/* ------------------------------------------------------------------ */
interface CounterProps {
  value: number;
  from?: number;
  duration?: number;
  pad?: number;
  suffix?: string;
  className?: string;
}

export function Counter({ value, from = 0, duration = 1.6, pad = 0, suffix = '', className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : from);
  const current = useRef(reduce ? value : from);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      current.current = value;
      setDisplay(value);
      return;
    }
    const controls = animate(current.current, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (v) => {
        current.current = v;
        setDisplay(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ''}`}>
      {String(display).padStart(pad, '0')}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* SplitFlap : texte façon tableau d'affichage (palettes rotatives)    */
/* ------------------------------------------------------------------ */
interface SplitFlapProps {
  text: string;
  length?: number;
  className?: string;
  cellClassName?: string;
}

export function SplitFlap({ text, length, className = '', cellClassName = '' }: SplitFlapProps) {
  const upper = text.toUpperCase();
  const chars = (length ? upper.padEnd(length, ' ').slice(0, length) : upper).split('');
  return (
    <span className={`inline-flex flex-wrap gap-[3px] [perspective:600px] ${className}`} aria-label={text} role="text">
      {chars.map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`relative inline-flex items-center justify-center overflow-hidden rounded-[3px] bg-slate-800 font-mono font-semibold text-slate-50 ${cellClassName}`}
        >
          <motion.span
            key={`${upper}-${i}`}
            className="block will-change-transform [backface-visibility:hidden]"
            initial={{ rotateX: -90, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: i * 0.028, ease: EASE_OUT }}
          >
            {ch === ' ' ? ' ' : ch}
          </motion.span>
          <span className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-slate-950/70" />
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollWords : citation révélée mot par mot au défilement            */
/* ------------------------------------------------------------------ */
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {children}
    </motion.span>
  );
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
