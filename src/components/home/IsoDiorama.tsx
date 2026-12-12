import { ReactNode, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { PageId, PROJECTS, ProjectItem, SECTORS_META, SectorCategory } from '../../data/ekdsData';
import { EASE_OUT, MaskLines } from '../fx';

/* ------------------------------------------------------------------ */
/* Projection isométrique                                              */
/* ------------------------------------------------------------------ */
const S = 22;
const C = Math.cos(Math.PI / 6);
const OX = 560;
const OY = 120;
const EDGE = '#0B2E1A';

type Pt = [number, number];
const iso = (x: number, y: number, z = 0): Pt => [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
const pts = (...p: Pt[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');

interface BoxProps {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  t?: string;
  l?: string;
  r?: string;
}
function Box({ x, y, z = 0, w, d, h, t = '#F7F9F5', l = '#D9E2DA', r = '#BCCABF' }: BoxProps) {
  return (
    <g stroke={EDGE} strokeWidth={0.6} strokeLinejoin="round">
      <polygon points={pts(iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={l} />
      <polygon points={pts(iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h))} fill={r} />
      <polygon points={pts(iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h))} fill={t} />
    </g>
  );
}

function Roof({ x, y, z, w, d, rh, back = '#C04E10', front = '#E8631A', gable = '#D9E2DA' }: {
  x: number; y: number; z: number; w: number; d: number; rh: number; back?: string; front?: string; gable?: string;
}) {
  const m = y + d / 2;
  return (
    <g stroke={EDGE} strokeWidth={0.6} strokeLinejoin="round">
      <polygon points={pts(iso(x, y, z), iso(x + w, y, z), iso(x + w, m, z + rh), iso(x, m, z + rh))} fill={back} />
      <polygon points={pts(iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, m, z + rh), iso(x, m, z + rh))} fill={front} />
      <polygon points={pts(iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, m, z + rh))} fill={gable} />
    </g>
  );
}

function Cyl({ x, y, z = 0, r, h, side = '#BCCABF', top = '#F7F9F5' }: {
  x: number; y: number; z?: number; r: number; h: number; side?: string; top?: string;
}) {
  const [bx, by] = iso(x, y, z);
  const [tx, ty] = iso(x, y, z + h);
  const rx = r * S * 1.2247;
  const ry = r * S * 0.7071;
  return (
    <g stroke={EDGE} strokeWidth={0.6}>
      <path d={`M${bx - rx} ${by} A${rx} ${ry} 0 0 0 ${bx + rx} ${by} L${tx + rx} ${ty} L${tx - rx} ${ty} Z`} fill={side} />
      <ellipse cx={tx} cy={ty} rx={rx} ry={ry} fill={top} />
    </g>
  );
}

function Tile({ x, y, w, d, z = 0, fill, stroke = 'none', dash }: {
  x: number; y: number; w: number; d: number; z?: number; fill: string; stroke?: string; dash?: string;
}) {
  return (
    <polygon
      points={pts(iso(x, y, z), iso(x + w, y, z), iso(x + w, y + d, z), iso(x, y + d, z))}
      fill={fill}
      stroke={stroke}
      strokeDasharray={dash}
      strokeWidth={0.8}
    />
  );
}

function Seg({ a, b, stroke = EDGE, width = 1.2, dash }: { a: Pt; b: Pt; stroke?: string; width?: number; dash?: string }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={stroke} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />;
}

function House({ x, y, w = 2, d = 1.5, h = 1, lit = false }: { x: number; y: number; w?: number; d?: number; h?: number; lit?: boolean }) {
  const win = iso(x + w, y + d * 0.35, h * 0.35);
  return (
    <g>
      <Box x={x} y={y} w={w} d={d} h={h} />
      {lit && <rect x={win[0] - 2} y={win[1] - 6} width={5} height={6} fill="#E8631A" />}
      <Roof x={x} y={y} z={h} w={w} d={d} rh={0.6} />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Données des pôles                                                   */
/* ------------------------------------------------------------------ */
interface Spot {
  id: string;
  n: string;
  label: string;
  projectId: string;
  at: [number, number, number];
}

const SPOTS: Record<SectorCategory, Spot[]> = {
  batiment: [
    { id: 'palais', n: '01', label: 'Palais de Justice — San Pédro', projectId: 'bat-palais-justice-sanpedro', at: [4, 3, 3.6] },
    { id: 'usine', n: '02', label: 'Usine Anacarde — Yamoussoukro', projectId: 'bat-usine-anacarde', at: [4, 8.5, 2.6] },
    { id: 'cites', n: '03', label: 'Cité Kopéragui — Soubré', projectId: 'bat-cite-koperagui', at: [9, 3.3, 2.2] },
  ],
  tp: [
    { id: 'boulevard', n: '01', label: 'Boulevard Alassane OUATTARA — Korhogo', projectId: 'tp-boulevard-ado-korhogo', at: [21, 9, 0.4] },
    { id: 'pont', n: '02', label: 'Pont et rampe d’accès — Kpéhiri', projectId: 'tp-pont-kpehiri', at: [19, 4.5, 1.8] },
    { id: 'engins', n: '03', label: 'Route Okrouyo–Mabéhiri–Grébo 2 — Guéyo', projectId: 'tp-route-gueyo', at: [15.6, 7, 1.8] },
  ],
  electricite: [
    { id: 'poste', n: '01', label: 'Poste HTA/BT — Cité Ouvrière, Soubré', projectId: 'elec-cite-ouvriere-soubre', at: [4, 16, 2] },
    { id: 'ligne', n: '02', label: 'Réseau HTA/BT — Cité Exploitation, Soubré', projectId: 'elec-cite-exploitation-soubre', at: [4.5, 21, 4.4] },
    { id: 'eclairage', n: '03', label: 'Éclairage public des cités du barrage', projectId: 'elec-cite-ouvriere-soubre', at: [10.6, 20, 2.8] },
  ],
  aep: [
    { id: 'chateau', n: '01', label: 'Château d’eau & réservoirs', projectId: 'aep-bornes-fontaines-reseaux', at: [17, 17, 5.4] },
    { id: 'conduites', n: '02', label: 'Canalisations PEHD/PVC', projectId: 'aep-bornes-fontaines-reseaux', at: [17, 20, 0.3] },
    { id: 'borne', n: '03', label: 'Bornes-fontaines communautaires', projectId: 'aep-bornes-fontaines-reseaux', at: [21.5, 21, 1.4] },
  ],
};

const ZONE_CENTER: Record<SectorCategory, [number, number, number]> = {
  batiment: [5.5, 5.5, 1.2],
  tp: [18.5, 5.5, 0.8],
  electricite: [5.5, 18.5, 1.2],
  aep: [18.5, 18.5, 2],
};

const ZONE_RECT: Record<SectorCategory, [number, number]> = {
  batiment: [0, 0],
  tp: [13, 0],
  electricite: [0, 13],
  aep: [13, 13],
};

function ZoneLayer({ opacity, children }: { opacity: number; children: ReactNode }) {
  return (
    <motion.g initial={false} animate={{ opacity }} transition={{ duration: 0.6 }}>
      {children}
    </motion.g>
  );
}

/** Cadrage « caméra » : le contenu est centré dans la zone non couverte par la fiche (desktop). */
function camera(zone: SectorCategory | null, isLg: boolean) {
  const ratio = isLg ? 1.9 : 1.4;
  const focusX = isLg ? 0.645 : 0.5;
  if (!zone) {
    const h = isLg ? 720 : 680;
    const w = h * ratio;
    return { ratio, x: 560 - focusX * w, y: 388 - h / 2, w, h };
  }
  const w = isLg ? 760 : 520;
  const h = w / ratio;
  const [cx, cy] = iso(...ZONE_CENTER[zone]);
  return { ratio, x: cx - focusX * w, y: cy - h / 2, w, h };
}

function useIsLg() {
  const [lg, setLg] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setLg(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return lg;
}

/* ------------------------------------------------------------------ */
/* Composant                                                           */
/* ------------------------------------------------------------------ */
interface IsoDioramaProps {
  go: (page: PageId) => void;
  onSelectProject: (p: ProjectItem) => void;
}

export function IsoDiorama({ go, onSelectProject }: IsoDioramaProps) {
  const [zone, setZone] = useState<SectorCategory | null>(null);
  const [spot, setSpot] = useState<string | null>(null);
  const isLg = useIsLg();

  useEffect(() => setSpot(null), [zone]);

  const vb = useMemo(() => camera(zone, isLg), [zone, isLg]);
  const spotR = isLg ? 9 : 13;

  const meta = zone ? SECTORS_META.find((s) => s.id === zone)! : null;
  const zoneProjects = zone ? PROJECTS.filter((p) => p.category === zone) : [];

  const op = (z: SectorCategory) => (!zone || zone === z ? 1 : 0.28);

  const asphalt = '#37473B';
  const dash = '#E8631A';

  // Lampadaires (pôle électricité)
  const lamps = [14, 17, 20, 23].map((y) => {
    const base = iso(10.6, y, 0);
    const top = iso(10.6, y, 2.4);
    return { y, base, top };
  });
  // Poteaux HTA
  const poles = [1, 4.5, 8].map((x) => ({ x, base: iso(x, 21, 0), top: iso(x, 21, 4) }));

  return (
    <section className="relative bg-[#F7F9F5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8631A]">Diorama interactif</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-[#0B2E1A]">
              <MaskLines lines={['Quatre pôles,', <span key="t" className="text-ekds-green">un territoire.</span>]} />
            </h2>
          </div>
          <div role="group" aria-label="Choisir un pôle" className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
            {SECTORS_META.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={zone === s.id}
                onClick={() => setZone(zone === s.id ? null : s.id)}
                className={`rounded-md border px-3 py-2 text-xs font-semibold transition-colors ${
                  zone === s.id
                    ? 'border-[#0B2E1A] bg-[#0B2E1A] text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-[#0B2E1A] hover:text-[#0B2E1A]'
                }`}
              >
                <span className="font-mono text-[#E8631A]">{s.number}</span> {s.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-xl border border-slate-200 bg-white [background-image:linear-gradient(#EBF0EB_1px,transparent_1px),linear-gradient(90deg,#EBF0EB_1px,transparent_1px)] [background-size:28px_28px]">
          <motion.svg
            initial={false}
            animate={{ viewBox: `${vb.x} ${vb.y} ${vb.w} ${vb.h}` }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
            className="block h-auto w-full"
            style={{ aspectRatio: `${vb.ratio}` }}
            role="group"
            aria-label="Diorama isométrique des quatre pôles EKDS Nouvelle"
          >
            {/* Socle */}
            <Box x={0} y={0} z={-0.8} w={24} d={24} h={0.8} t="#D9E2DA" l="#8FA294" r="#66796B" />
            {(Object.keys(ZONE_RECT) as SectorCategory[]).map((z) => {
              const [x, y] = ZONE_RECT[z];
              return (
                <g
                  key={z}
                  onClick={() => setZone(z)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={-1}
                  aria-label={`Zoomer sur ${SECTORS_META.find((s) => s.id === z)!.shortTitle}`}
                >
                  <Tile
                    x={x + 0.3}
                    y={y + 0.3}
                    w={10.4}
                    d={10.4}
                    fill={zone === z ? '#FFE4D1' : '#F7F9F5'}
                    stroke={zone === z ? '#E8631A' : '#BCCABF'}
                    dash="4 3"
                  />
                </g>
              );
            })}

            {/* Voirie structurante */}
            <Tile x={11} y={0} w={2} d={24} fill={asphalt} />
            <Tile x={0} y={11} w={24} d={2} fill={asphalt} />
            <Seg a={iso(12, 0)} b={iso(12, 24)} stroke={dash} width={1.2} dash="8 8" />
            <Seg a={iso(0, 12)} b={iso(24, 12)} stroke={dash} width={1.2} dash="8 8" />

            {/* ---------- 01 BÂTIMENT ---------- */}
            <ZoneLayer opacity={op('batiment')}>
              {/* Palais de Justice */}
              <Box x={1} y={1} w={6} d={4} h={0.4} t="#D9E2DA" />
              <Box x={1.5} y={1.5} z={0.4} w={4} d={3} h={2.3} />
              {[1.8, 2.5, 3.2, 3.9].map((cy) => (
                <Box key={cy} x={5.9} y={cy} z={0.4} w={0.25} d={0.25} h={2.2} t="#F7F9F5" l="#F7F9F5" r="#D9E2DA" />
              ))}
              <Box x={1.5} y={1.5} z={2.6} w={5} d={3} h={0.35} t="#D9E2DA" />
              <polygon
                points={pts(iso(6.5, 1.5, 2.95), iso(6.5, 4.5, 2.95), iso(6.5, 3, 3.75))}
                fill="#F7F9F5"
                stroke={EDGE}
                strokeWidth={0.6}
              />
              {/* Cités */}
              <House x={8} y={1} />
              <House x={8} y={3.4} lit />
              {/* Usine */}
              <Box x={1} y={7} w={6} d={3} h={1.6} />
              <Roof x={1} y={7} z={1.6} w={6} d={3} rh={0.8} back="#66796B" front="#8FA294" gable="#BCCABF" />
              <Box x={7.5} y={7.5} w={2.5} d={2} h={1} t="#D9E2DA" />
              <Cyl x={8.6} y={8.5} z={1} r={0.32} h={3.2} side="#8FA294" top="#4B5D50" />
            </ZoneLayer>

            {/* ---------- 02 TRAVAUX PUBLICS ---------- */}
            <ZoneLayer opacity={op('tp')}>
              <Tile x={13} y={3.6} w={11} d={1.8} fill="#7DD3FC" />
              <Seg a={iso(14, 4.3)} b={iso(17, 4.3)} stroke="#E0F2FE" width={1} />
              <Seg a={iso(20.5, 4.8)} b={iso(23, 4.8)} stroke="#E0F2FE" width={1} />
              {/* Boulevard bitumé */}
              <Tile x={13} y={8} w={11} d={2} fill={asphalt} />
              <Seg a={iso(13, 9)} b={iso(24, 9)} stroke="#F7F9F5" width={1} dash="6 6" />
              {/* Culées + tablier */}
              <Box x={18.2} y={2.4} w={1.6} d={1.2} h={0.9} t="#D9E2DA" />
              <Box x={18.2} y={5.4} w={1.6} d={1.2} h={0.9} t="#D9E2DA" />
              <Box x={18} y={2.4} z={0.9} w={2} d={4.2} h={0.3} t="#BCCABF" l="#8FA294" r="#66796B" />
              <Seg a={iso(18, 2.4, 1.5)} b={iso(18, 6.6, 1.5)} stroke="#4B5D50" width={0.9} />
              <Seg a={iso(20, 2.4, 1.5)} b={iso(20, 6.6, 1.5)} stroke="#4B5D50" width={0.9} />
              {/* Bouteur */}
              <Box x={15} y={6.6} w={1.4} d={0.9} h={0.6} t="#F47A2E" l="#E8631A" r="#C04E10" />
              <Box x={15.2} y={6.7} z={0.6} w={0.7} d={0.7} h={0.6} t="#F47A2E" l="#E8631A" r="#C04E10" />
              <Box x={16.45} y={6.4} w={0.15} d={1.3} h={0.5} t="#66796B" l="#4B5D50" r="#37473B" />
              {/* Pelle hydraulique */}
              <Box x={21.5} y={1} w={1.4} d={1.1} h={0.7} t="#F47A2E" l="#E8631A" r="#C04E10" />
              <Seg a={iso(22.6, 1.5, 0.9)} b={iso(23.6, 1.5, 2)} stroke="#C04E10" width={3} />
              <Seg a={iso(23.6, 1.5, 2)} b={iso(24, 1.5, 0.5)} stroke="#C04E10" width={2.5} />
              {/* Compacteur en mouvement */}
              <motion.g
                animate={{ x: [0, 4 * C * S, 0], y: [0, 4 * 0.5 * S, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Box x={16} y={8.3} w={1.2} d={0.8} h={0.6} t="#F47A2E" l="#E8631A" r="#C04E10" />
                <Box x={17.25} y={8.25} w={0.45} d={0.9} h={0.5} t="#4B5D50" l="#37473B" r="#183A26" />
              </motion.g>
            </ZoneLayer>

            {/* ---------- 03 ÉLECTRICITÉ ---------- */}
            <ZoneLayer opacity={op('electricite')}>
              <Tile x={2} y={15} w={4} d={3} z={0.02} fill="#D9E2DA" stroke="#8FA294" dash="2 2" />
              <Box x={2.4} y={17} w={3.2} d={0.8} h={1.3} />
              <Box x={2.6} y={15.4} w={1.2} d={1} h={1.2} t="#4B5D50" l="#37473B" r="#183A26" />
              <Box x={4.2} y={15.4} w={1.2} d={1} h={1.2} t="#4B5D50" l="#37473B" r="#183A26" />
              <circle cx={iso(3.2, 15.9, 1.2)[0]} cy={iso(3.2, 15.9, 1.2)[1]} r={2.5} fill="#E8631A" />
              <circle cx={iso(4.8, 15.9, 1.2)[0]} cy={iso(4.8, 15.9, 1.2)[1]} r={2.5} fill="#E8631A" />
              {poles.map((p) => (
                <g key={p.x}>
                  <Seg a={p.base} b={p.top} width={1.6} />
                  <Seg a={iso(p.x, 20.4, 3.8)} b={iso(p.x, 21.6, 3.8)} width={1.4} />
                </g>
              ))}
              {poles.slice(0, -1).map((p, i) => {
                const q = poles[i + 1];
                const a = iso(p.x, 20.5, 3.8);
                const b = iso(q.x, 20.5, 3.8);
                const a2 = iso(p.x, 21.5, 3.8);
                const b2 = iso(q.x, 21.5, 3.8);
                return (
                  <g key={p.x} fill="none" stroke="#4B5D50" strokeWidth={0.8}>
                    <path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 8} ${b[0]} ${b[1]}`} />
                    <path d={`M${a2[0]} ${a2[1]} Q${(a2[0] + b2[0]) / 2} ${(a2[1] + b2[1]) / 2 + 8} ${b2[0]} ${b2[1]}`} />
                  </g>
                );
              })}
              {(() => {
                const a = iso(4.5, 20.5, 3.8);
                const b = iso(4, 17.4, 1.3);
                return <path d={`M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + 10} ${b[0]} ${b[1]}`} fill="none" stroke="#4B5D50" strokeWidth={0.8} />;
              })()}
              <House x={7} y={14.6} lit={zone === 'electricite'} />
              <House x={7} y={17} lit={zone === 'electricite'} />
              {lamps.map((l) => (
                <g key={l.y}>
                  <Seg a={l.base} b={l.top} stroke="#4B5D50" width={1.3} />
                  <motion.circle
                    cx={l.top[0]}
                    cy={l.top[1]}
                    r={10}
                    fill="#F47A2E"
                    animate={{ opacity: zone === 'electricite' ? [0.25, 0.5, 0.25] : 0.12 }}
                    transition={{ duration: 2, repeat: zone === 'electricite' ? Infinity : 0 }}
                  />
                  <circle cx={l.top[0]} cy={l.top[1]} r={2.6} fill="#E8631A" />
                </g>
              ))}
            </ZoneLayer>

            {/* ---------- 04 AEP ---------- */}
            <ZoneLayer opacity={op('aep')}>
              {(() => {
                const path = [iso(17, 17, 0.05), iso(17, 21, 0.05), iso(21.5, 21, 0.05)];
                const d = `M${path.map((p) => p.join(' ')).join(' L')}`;
                return (
                  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d={d} stroke="#0284C7" strokeWidth={4} />
                    <motion.path
                      d={d}
                      stroke="#E0F2FE"
                      strokeWidth={1.4}
                      strokeDasharray="5 9"
                      animate={{ strokeDashoffset: [0, -56] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
                    />
                  </g>
                );
              })()}
              <House x={19.5} y={14.4} />
              <House x={19.5} y={16.8} lit />
              <Cyl x={17} y={17} r={0.55} h={3.3} side="#BCCABF" top="#D9E2DA" />
              <Cyl x={17} y={17} z={3.3} r={1.8} h={1.5} side="#F7F9F5" top="#D9E2DA" />
              <Cyl x={17} y={17} z={3.75} r={1.82} h={0.3} side="#38BDF8" top="#38BDF8" />
              <Cyl x={17} y={17} z={4.8} r={1.8} h={0.05} side="#D9E2DA" top="#EBF0EB" />
              <Box x={21.2} y={20.7} w={0.6} d={0.6} h={0.9} t="#66796B" l="#4B5D50" r="#37473B" />
              <motion.circle
                cx={iso(21.9, 21, 0.6)[0]}
                cy={iso(21.9, 21, 0.6)[1]}
                r={2}
                fill="#0284C7"
                animate={{ y: [0, 10], opacity: [1, 0] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeIn' }}
              />
            </ZoneLayer>

            {/* Points d'intérêt */}
            <AnimatePresence>
              {zone &&
                SPOTS[zone].map((s, i) => {
                  const [x, y] = iso(...s.at);
                  const on = spot === s.id;
                  return (
                    <motion.g
                      key={`${zone}-${s.id}`}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.7 + i * 0.12, duration: 0.4 }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Point ${s.n} : ${s.label}`}
                      aria-pressed={on}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSpot(on ? null : s.id);
                      }}
                      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSpot(on ? null : s.id))}
                      className="cursor-pointer outline-none"
                    >
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={spotR}
                        fill="none"
                        stroke="#E8631A"
                        strokeWidth={1.4}
                        animate={{ scale: [1, 2], opacity: [0.8, 0] }}
                        transition={{ duration: 1.6, repeat: Infinity }}
                        style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' }}
                      />
                      <circle cx={x} cy={y} r={spotR} fill={on ? '#E8631A' : '#0B2E1A'} stroke="#F7F9F5" strokeWidth={2} />
                      <text x={x} y={y + 3} textAnchor="middle" fontSize={8} fontWeight={700} fill="#F7F9F5" fontFamily="JetBrains Mono, monospace">
                        {s.n}
                      </text>
                    </motion.g>
                  );
                })}
            </AnimatePresence>
          </motion.svg>

          {/* Fiche flottante */}
          <div className="border-t border-slate-200 bg-white p-5 lg:absolute lg:left-5 lg:top-5 lg:w-[340px] lg:rounded-lg lg:border lg:shadow-[0_24px_48px_-24px_#0B2E1A55]">
            <AnimatePresence mode="wait">
              {!meta ? (
                <motion.div key="intro" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">Vue d’ensemble</p>
                  <p className="mt-2 font-display text-xl font-bold text-[#0B2E1A]">Un interlocuteur unique pour vos ouvrages</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    Touchez une zone du territoire ou un pôle pour zoomer, allumer ses points d’intérêt et voir nos réalisations.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {SECTORS_META.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setZone(s.id)}
                        className="rounded-md bg-[#F7F9F5] px-3 py-2 text-left text-xs font-semibold text-[#0B2E1A] ring-1 ring-slate-200 transition-colors hover:ring-[#E8631A]"
                      >
                        <span className="block font-mono text-[#E8631A]">{s.number}</span>
                        {s.shortTitle}
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div key={meta.id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.35 }}>
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E8631A]">
                      Pôle {meta.number} · {zoneProjects.length} réalisation{zoneProjects.length > 1 ? 's' : ''}
                    </p>
                    <button
                      type="button"
                      onClick={() => setZone(null)}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-medium text-slate-600 hover:text-[#0B2E1A]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" /> Vue d’ensemble
                    </button>
                  </div>
                  <p className="mt-2 font-display text-xl font-bold leading-tight text-[#0B2E1A]">{meta.title}</p>
                  <p className="mt-1 text-sm text-slate-700">{meta.tagline}</p>

                  <ul className="mt-4 space-y-1.5">
                    {SPOTS[meta.id].map((s) => {
                      const project = PROJECTS.find((p) => p.id === s.projectId);
                      const on = spot === s.id;
                      return (
                        <li key={s.id}>
                          <div
                            className={`flex items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors ${
                              on ? 'bg-amber-50 ring-1 ring-[#E8631A]' : 'bg-[#F7F9F5] ring-1 ring-slate-200'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => setSpot(on ? null : s.id)}
                              className="flex flex-1 items-center gap-2 text-left text-slate-800"
                            >
                              <span className="font-mono text-xs font-bold text-[#E8631A]">{s.n}</span>
                              <span className="leading-snug">{s.label}</span>
                            </button>
                            {project && (
                              <button
                                type="button"
                                onClick={() => onSelectProject(project)}
                                aria-label={`Voir le dossier : ${project.title}`}
                                className="rounded p-1 text-slate-400 hover:bg-white hover:text-[#E8631A]"
                              >
                                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => go(meta.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0B2E1A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                    >
                      Explorer le pôle <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => go('contacts')}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#E8631A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-500"
                    >
                      Demander un devis
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
