import { ReactNode } from 'react';
import { motion, SVGMotionProps } from 'motion/react';

/**
 * Schémas de principe (coupes et élévations) des ouvrages EKDS.
 * ViewBox commun : 0 0 480 320. Les traits se « dessinent » via pathLength.
 */

const INK = '#0F172A';
const AMBER = '#D97706';
const WATER = '#38BDF8';

let order = 0;
function draw(i: number) {
  return {
    initial: { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { pathLength: { duration: 0.9, delay: 0.05 + i * 0.06, ease: 'easeInOut' }, opacity: { duration: 0.2, delay: 0.05 + i * 0.06 } },
  } as const;
}

type P = SVGMotionProps<SVGPathElement> & { i?: number };
function Path({ i, ...rest }: P) {
  return <motion.path fill="none" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" {...draw(i ?? order++)} {...rest} />;
}

function Fill({ children, delay = 0.6 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay }}>
      {children}
    </motion.g>
  );
}

function Dim({ x1, y1, x2, y2, label, vertical = false }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <Fill delay={1}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={AMBER} strokeWidth={0.9} />
      {vertical ? (
        <>
          <line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} stroke={AMBER} strokeWidth={0.9} />
          <line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} stroke={AMBER} strokeWidth={0.9} />
          <text x={mx + 7} y={my + 3} fontSize={9} fill={AMBER} fontFamily="JetBrains Mono, monospace">
            {label}
          </text>
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} stroke={AMBER} strokeWidth={0.9} />
          <line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} stroke={AMBER} strokeWidth={0.9} />
          <text x={mx} y={my - 5} fontSize={9} textAnchor="middle" fill={AMBER} fontFamily="JetBrains Mono, monospace">
            {label}
          </text>
        </>
      )}
    </Fill>
  );
}

function Hatch({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="#94A3B8" strokeWidth="1" />
      </pattern>
    </defs>
  );
}

/* 01 — Dalot 2x4x3 (coupe transversale) */
export function DalotSchematic() {
  order = 0;
  return (
    <>
      <Hatch id="h-dalot" />
      <Fill delay={0.3}>
        <path d="M10 250 L60 120 L420 120 L470 250 Z" fill="url(#h-dalot)" opacity={0.55} />
        <rect x={60} y={112} width={360} height={8} fill={INK} />
        <rect x={132} y={210} width={104} height={28} fill={WATER} opacity={0.35} />
        <rect x={248} y={210} width={104} height={28} fill={WATER} opacity={0.35} />
      </Fill>
      <Path d="M0 250 L480 250" strokeWidth={1} stroke="#64748B" />
      <Path d="M10 250 L60 120 L420 120 L470 250" />
      <Path d="M120 140 H360 V250 H120 Z" fill="#F8FAFC" />
      <Path d="M110 250 H370 V262 H110 Z" stroke={AMBER} strokeWidth={1.6} />
      <Path d="M132 152 H236 V238 H132 Z" fill="#F8FAFC" />
      <Path d="M248 152 H352 V238 H248 Z" fill="#F8FAFC" />
      <Path d="M110 262 L104 276 M370 262 L376 276" />
      <Fill delay={0.9}>
        <rect x={132} y={214} width={104} height={24} fill={WATER} opacity={0.3} />
        <rect x={248} y={214} width={104} height={24} fill={WATER} opacity={0.3} />
        <path d="M140 222 q10 -4 20 0 t20 0 t20 0 t20 0 M256 222 q10 -4 20 0 t20 0 t20 0 t20 0" stroke={WATER} fill="none" strokeWidth={1.2} />
      </Fill>
      <Dim x1={132} y1={296} x2={236} y2={296} label="4,00 m" />
      <Dim x1={248} y1={296} x2={352} y2={296} label="4,00 m" />
      <Dim x1={386} y1={152} x2={386} y2={238} label="3,00 m" vertical />
      <Fill delay={1.1}>
        <text x={240} y={98} textAnchor="middle" fontSize={10} fill={INK} fontFamily="JetBrains Mono, monospace">
          CHAUSSÉE BITUMÉE — REMBLAI
        </text>
      </Fill>
    </>
  );
}

/* 02 — Pont & rampe d'accès (élévation) */
export function PontSchematic() {
  order = 0;
  return (
    <>
      <Hatch id="h-pont" />
      <Fill delay={0.3}>
        <path d="M0 200 L120 200 L150 290 L0 290 Z" fill="url(#h-pont)" opacity={0.55} />
        <path d="M480 200 L360 200 L330 290 L480 290 Z" fill="url(#h-pont)" opacity={0.55} />
        <path d="M150 250 H330 V290 H150 Z" fill={WATER} opacity={0.25} />
      </Fill>
      <Path d="M0 200 L120 200 L150 290 M480 200 L360 200 L330 290" />
      <Path d="M150 290 H330" stroke="#64748B" />
      <Path d="M10 214 L118 172 M470 214 L362 172" strokeWidth={2} />
      <Path d="M128 172 V262 H162 V172 M318 172 V262 H352 V172" fill="#F8FAFC" />
      <Path d="M136 262 V308 M154 262 V308 M326 262 V308 M344 262 V308" strokeDasharray="4 3" stroke={AMBER} />
      <Path d="M112 158 H368 V172 H112 Z" fill="#F8FAFC" strokeWidth={1.8} />
      <Path d="M112 142 H368 M10 200 L112 142 M470 200 L368 142" stroke="#64748B" />
      <Fill delay={1}>
        {Array.from({ length: 13 }, (_, k) => 112 + k * 21.3).map((x) => (
          <line key={x} x1={x} y1={142} x2={x} y2={158} stroke="#64748B" strokeWidth={1} />
        ))}
        <path d="M160 262 q12 -5 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" stroke={WATER} fill="none" strokeWidth={1.2} />
        <text x={240} y={128} textAnchor="middle" fontSize={10} fill={INK} fontFamily="JetBrains Mono, monospace">
          TABLIER BÉTON ARMÉ
        </text>
      </Fill>
      <Dim x1={128} y1={316} x2={352} y2={316} label="Franchissement" />
    </>
  );
}

/* 03 — Réseaux HTA/BT & éclairage public */
export function HtaSchematic() {
  order = 0;
  return (
    <>
      <Hatch id="h-hta" />
      <Fill delay={0.3}>
        <rect x={0} y={260} width={480} height={50} fill="url(#h-hta)" opacity={0.45} />
      </Fill>
      <Path d="M0 260 H480" stroke="#64748B" />
      {/* Poteaux HTA */}
      <Path d="M40 260 V80 M24 92 H56 M120 260 V80 M104 92 H136" strokeWidth={1.8} />
      <Path d="M0 98 Q20 104 24 92 M24 92 Q80 108 104 92 M56 92 Q90 104 136 92 M136 92 Q160 120 178 190" stroke={INK} />
      {/* Poste de transformation */}
      <Path d="M170 190 H252 V260 H170 Z" fill="#F8FAFC" strokeWidth={1.8} />
      <Path d="M170 190 L211 172 L252 190" />
      <Fill delay={0.8}>
        <circle cx={203} cy={225} r={13} fill="none" stroke={AMBER} strokeWidth={1.8} />
        <circle cx={219} cy={225} r={13} fill="none" stroke={AMBER} strokeWidth={1.8} />
        <text x={211} y={252} textAnchor="middle" fontSize={8} fill={INK} fontFamily="JetBrains Mono, monospace">
          HTA/BT
        </text>
      </Fill>
      {/* Câble souterrain */}
      <Path d="M252 252 V285 H470" strokeDasharray="5 4" stroke={AMBER} strokeWidth={1.6} />
      {/* Poteaux BT + maisons */}
      <Path d="M300 260 V150 M290 158 H310 M440 260 V150 M430 158 H450" strokeWidth={1.6} />
      <Path d="M252 196 Q280 172 300 158 M310 158 Q370 180 430 158" />
      <Path d="M335 260 V228 L355 212 L375 228 V260 Z M385 260 V228 L405 212 L425 228 V260 Z" fill="#F8FAFC" />
      {/* Lampadaires */}
      <Path d="M300 200 Q300 186 318 186 M440 200 Q440 186 458 186" stroke="#64748B" />
      <Fill delay={1.1}>
        {[318, 458].map((x) => (
          <g key={x}>
            <circle cx={x} cy={190} r={14} fill={AMBER} opacity={0.18} />
            <circle cx={x} cy={189} r={4} fill={AMBER} />
          </g>
        ))}
        <rect x={348} y={236} width={8} height={8} fill={AMBER} opacity={0.8} />
        <rect x={398} y={236} width={8} height={8} fill={AMBER} opacity={0.8} />
      </Fill>
    </>
  );
}

/* 04 — Adduction d'eau potable */
export function AepSchematic() {
  order = 0;
  return (
    <>
      <Hatch id="h-aep" />
      <Fill delay={0.3}>
        <rect x={0} y={230} width={480} height={80} fill="url(#h-aep)" opacity={0.45} />
        <path d="M58 72 H152 V104 Q105 122 58 104 Z" fill={WATER} opacity={0.35} />
      </Fill>
      <Path d="M0 230 H480" stroke="#64748B" />
      {/* Château d'eau */}
      <Path d="M92 230 L98 112 H112 L118 230" fill="#F8FAFC" strokeWidth={1.6} />
      <Path d="M50 52 H160 V104 Q105 126 50 104 Z" fill="none" strokeWidth={1.8} />
      <Path d="M50 52 L105 30 L160 52" />
      {/* Conduite */}
      <Path d="M105 230 V270 H380 V230" stroke={WATER} strokeWidth={5} strokeLinecap="round" />
      <motion.path
        d="M105 230 V270 H380 V230"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth={1.6}
        strokeDasharray="6 10"
        initial={{ strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -64 }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
      />
      {/* Vanne */}
      <Path d="M232 260 L248 280 V260 L232 280 Z" fill="#F8FAFC" stroke={AMBER} strokeWidth={1.6} />
      {/* Borne-fontaine */}
      <Path d="M370 230 V180 H396 V230" fill="#F8FAFC" strokeWidth={1.6} />
      <Path d="M396 192 H410 V200" />
      <Fill delay={1}>
        <motion.circle
          cx={410}
          cy={210}
          r={3}
          fill={WATER}
          animate={{ y: [0, 16], opacity: [1, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeIn' }}
        />
        <text x={105} y={20} textAnchor="middle" fontSize={9} fill={INK} fontFamily="JetBrains Mono, monospace">
          RÉSERVOIR
        </text>
        <text x={300} y={296} textAnchor="middle" fontSize={9} fill={INK} fontFamily="JetBrains Mono, monospace">
          PEHD / PVC
        </text>
      </Fill>
      <Path d="M420 230 V200 L440 186 L460 200 V230 Z" fill="#F8FAFC" />
    </>
  );
}
