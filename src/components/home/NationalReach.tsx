import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem, SECTORS_META, SectorCategory } from '../../data/ekdsData';
import { Counter, EASE_OUT, MaskLines, SplitFlap } from '../fx';

interface City {
  id: string;
  name: string;
  lon: number;
  lat: number;
  role?: string;
  /** Position de l'étiquette par rapport au point. */
  label: { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' };
}

const CITIES: City[] = [
  { id: 'korhogo', name: 'Korhogo', lon: -5.63, lat: 9.46, role: 'Siège social', label: { dx: 10, dy: 4, anchor: 'start' } },
  { id: 'yamoussoukro', name: 'Yamoussoukro', lon: -5.28, lat: 6.82, label: { dx: 10, dy: 4, anchor: 'start' } },
  { id: 'soubre', name: 'Soubré', lon: -6.59, lat: 5.79, label: { dx: -10, dy: -4, anchor: 'end' } },
  { id: 'gueyo', name: 'Guéyo', lon: -6.07, lat: 5.69, label: { dx: 6, dy: 16, anchor: 'start' } },
  { id: 'san-pedro', name: 'San Pédro', lon: -6.64, lat: 4.75, label: { dx: -10, dy: 4, anchor: 'end' } },
  { id: 'abidjan', name: 'Abidjan', lon: -4.01, lat: 5.33, role: 'Direction Générale', label: { dx: -8, dy: -10, anchor: 'end' } },
  { id: 'grand-bassam', name: 'Grand-Bassam', lon: -3.74, lat: 5.21, label: { dx: 8, dy: 14, anchor: 'start' } },
];

/** Contour simplifié de la Côte d'Ivoire (lon, lat). */
const OUTLINE: [number, number][] = [
  [-8.2, 10.1], [-7.6, 10.45], [-6.9, 10.3], [-6.2, 10.55], [-5.5, 10.45], [-4.8, 9.85], [-4.3, 9.65],
  [-3.6, 9.9], [-2.7, 9.4], [-2.75, 8.6], [-2.5, 8.15], [-3.0, 7.3], [-3.2, 6.6], [-3.0, 5.6], [-3.1, 5.1],
  [-4.0, 5.25], [-5.0, 5.15], [-6.0, 4.78], [-6.6, 4.68], [-7.5, 4.36], [-7.6, 5.0], [-7.4, 5.8], [-8.0, 6.3],
  [-8.5, 7.1], [-8.3, 7.6], [-8.0, 8.3], [-8.2, 9.0], [-7.8, 9.5],
];

const K = 50;
const proj = (lon: number, lat: number): [number, number] => [(lon + 8.8) * K, (10.9 - lat) * K];
const OUTLINE_D = 'M' + OUTLINE.map(([lo, la]) => proj(lo, la).map((n) => n.toFixed(1)).join(' ')).join(' L') + ' Z';

const CODE: Record<SectorCategory, string> = { batiment: 'BAT', tp: 'TP', electricite: 'ÉLEC', aep: 'AEP' };

const projectsFor = (city: City) => PROJECTS.filter((p) => p.city.startsWith(city.name));

interface NationalReachProps {
  onSelectProject: (p: ProjectItem) => void;
}

export function NationalReach({ onSelectProject }: NationalReachProps) {
  const [cityId, setCityId] = useState('soubre');
  const city = CITIES.find((c) => c.id === cityId)!;
  const projects = useMemo(() => projectsFor(city), [city]);
  const poles = SECTORS_META.filter((s) => projects.some((p) => p.category === s.id));
  const hq = proj(CITIES[0].lon, CITIES[0].lat);
  const [cx, cy] = proj(city.lon, city.lat);
  const arc = `M${hq[0]} ${hq[1]} Q${(hq[0] + cx) / 2 + 40} ${(hq[1] + cy) / 2} ${cx} ${cy}`;

  return (
    <section className="relative overflow-hidden bg-[#0B2E1A] py-20 text-[#F7F9F5] lg:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#F7F9F5_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em] lg:col-span-8">
            <MaskLines lines={['Rayonnement', <span key="n" className="text-[#E8631A]">national.</span>]} />
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-slate-300 lg:col-span-4">
            Côte d’Ivoire — sélectionnez une localité pour afficher les ouvrages livrés par EKDS Nouvelle, depuis notre siège de Korhogo.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Carte stylisée */}
          <div className="relative overflow-hidden rounded-lg border border-slate-800 bg-slate-950/60 p-4 lg:col-span-6">
            <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              <span>Côte d’Ivoire · Réseau de chantiers</span>
              <span className="text-amber-500">● Live</span>
            </div>
            <svg viewBox="-60 -10 420 360" className="mt-2 h-auto w-full" role="group" aria-label="Carte des localités d’intervention">
              {/* Graticule */}
              <g stroke="#183A26" strokeWidth={0.6}>
                {[5, 6, 7, 8, 9, 10].map((la) => (
                  <line key={la} x1={-60} x2={360} y1={proj(0, la)[1]} y2={proj(0, la)[1]} />
                ))}
                {[-8, -7, -6, -5, -4, -3].map((lo) => (
                  <line key={lo} y1={-10} y2={350} x1={proj(lo, 0)[0]} x2={proj(lo, 0)[0]} />
                ))}
              </g>
              <path d={OUTLINE_D} fill="#183A26" stroke="#4B5D50" strokeWidth={1.2} strokeLinejoin="round" />
              <text x={160} y={345} textAnchor="middle" fontSize={8} fill="#4B5D50" fontFamily="JetBrains Mono, monospace" letterSpacing={3}>
                GOLFE DE GUINÉE
              </text>

              {/* Liaisons depuis Korhogo */}
              {CITIES.slice(1).map((c) => {
                const [x, y] = proj(c.lon, c.lat);
                return (
                  <path
                    key={c.id}
                    d={`M${hq[0]} ${hq[1]} Q${(hq[0] + x) / 2 + 40} ${(hq[1] + y) / 2} ${x} ${y}`}
                    fill="none"
                    stroke="#37473B"
                    strokeWidth={0.8}
                    strokeDasharray="3 4"
                  />
                );
              })}
              {city.id !== 'korhogo' && (
                <motion.path
                  key={city.id}
                  d={arc}
                  fill="none"
                  stroke="#E8631A"
                  strokeWidth={1.8}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, ease: EASE_OUT }}
                />
              )}

              {CITIES.map((c) => {
                const [x, y] = proj(c.lon, c.lat);
                const selected = c.id === cityId;
                return (
                  <g
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selected}
                    aria-label={`${c.name} : ${projectsFor(c).length} projet(s)`}
                    onClick={() => setCityId(c.id)}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setCityId(c.id))}
                    className="cursor-pointer outline-none [&:focus-visible>circle:last-of-type]:stroke-white"
                  >
                    {selected && (
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={6}
                        fill="none"
                        stroke="#E8631A"
                        strokeWidth={1.5}
                        initial={{ scale: 1, opacity: 0.9 }}
                        animate={{ scale: 3.2, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                        style={{ transformOrigin: `${x}px ${y}px`, transformBox: 'view-box' }}
                      />
                    )}
                    <circle cx={x} cy={y} r={14} fill="transparent" />
                    <circle
                      cx={x}
                      cy={y}
                      r={selected ? 6 : 4}
                      fill={selected ? '#E8631A' : c.role ? '#F7F9F5' : '#8FA294'}
                      stroke="#0B2E1A"
                      strokeWidth={2}
                    />
                    <text
                      x={x + c.label.dx}
                      y={y + c.label.dy}
                      textAnchor={c.label.anchor}
                      fontSize={selected ? 14 : 11.5}
                      fontWeight={selected ? 700 : 500}
                      fill={selected ? "#F7F9F5" : "#BCCABF"}
                      fontFamily="DM Sans, sans-serif"
                    >
                      {c.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Tableau d'affichage */}
          <div className="flex flex-col rounded-lg border border-slate-800 bg-slate-900 p-5 sm:p-6 lg:col-span-6">
            <div role="group" aria-label="Sélecteur de localité" className="flex flex-wrap gap-2">
              {CITIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={c.id === cityId}
                  onClick={() => setCityId(c.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    c.id === cityId ? 'bg-[#E8631A] text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5" aria-live="polite">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Localité</p>
              <SplitFlap text={city.name} length={12} className="mt-2" cellClassName="h-9 w-[1.3rem] text-base sm:h-11 sm:w-8 sm:text-xl" />
              {city.role && <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-amber-500">{city.role}</p>}

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Projets livrés</p>
                  <p className="mt-1 font-display text-6xl font-extrabold leading-none text-[#F7F9F5]">
                    <Counter value={projects.length} pad={2} duration={0.9} />
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Pôles mobilisés</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {poles.map((s) => (
                      <motion.span
                        key={`${city.id}-${s.id}`}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded border border-amber-600/40 bg-amber-600/10 px-2 py-0.5 text-[11px] font-semibold text-amber-400"
                      >
                        {s.number} {s.shortTitle}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <ul className="mt-6 flex-1 divide-y divide-slate-800 border-t border-slate-800 [perspective:800px]">
              <AnimatePresence mode="popLayout" initial={false}>
                {projects.map((p, i) => (
                  <motion.li
                    key={`${city.id}-${p.id}`}
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, delay: i * 0.05, ease: EASE_OUT }}
                    className="origin-top"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectProject(p)}
                      className="group flex w-full items-center gap-3 py-2.5 text-left"
                    >
                      <span className="w-12 shrink-0 rounded bg-slate-800 py-0.5 text-center font-mono text-[10px] font-bold text-amber-500">
                        {CODE[p.category]}
                      </span>
                      <span className="flex-1 truncate text-sm text-slate-200 group-hover:text-white">{p.title}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-colors group-hover:text-amber-500" aria-hidden="true" />
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
