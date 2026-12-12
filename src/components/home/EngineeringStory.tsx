import { ComponentType, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/ekdsData';
import { EASE_OUT, MaskLines } from '../fx';
import { AepSchematic, DalotSchematic, HtaSchematic, PontSchematic } from './schematics';

interface Hotspot {
  n: string;
  label: string;
  detail: string;
  /** Position dans le viewBox 480×320. */
  x: number;
  y: number;
}

interface Ouvrage {
  id: string;
  plate: string;
  kind: string;
  title: string;
  place: string;
  projectId: string;
  lead: string;
  Schematic: ComponentType;
  hotspots: Hotspot[];
}

const OUVRAGES: Ouvrage[] = [
  {
    id: 'dalot',
    plate: '01',
    kind: 'Coupe transversale',
    title: 'Dalot 2x4x3',
    place: 'Route Okrouyo–Mabéhiri–Grébo 2 · Guéyo',
    projectId: 'tp-route-gueyo',
    lead: 'Ouvrage hydraulique à double cellule en béton armé, construit sous la chaussée pour le franchissement durable des cours d’eau, puis recouvert par le bitumage de l’axe.',
    Schematic: DalotSchematic,
    hotspots: [
      { n: '01', label: 'Chaussée bitumée', detail: 'Terrassement, couche de base et bitumage de la voirie au-dessus de l’ouvrage.', x: 240, y: 116 },
      { n: '02', label: 'Double cellule 4 × 3 m', detail: 'Deux cellules de 4,00 m × 3,00 m en béton armé : le « 2x4x3 » du dalot.', x: 184, y: 182 },
      { n: '03', label: 'Radier & parafouilles', detail: 'Dalle inférieure en béton armé assurant l’assise et la continuité de l’écoulement.', x: 240, y: 256 },
    ],
  },
  {
    id: 'pont',
    plate: '02',
    kind: 'Élévation',
    title: 'Pont et rampe d’accès',
    place: 'Kpéhiri · Soubré',
    projectId: 'tp-pont-kpehiri',
    lead: 'Pont en béton armé et rampes d’accès aménagées qui désenclavent durablement les quartiers de Kpéhiri.',
    Schematic: PontSchematic,
    hotspots: [
      { n: '01', label: 'Fondations profondes & culées', detail: 'Culées en béton armé fondées en profondeur de part et d’autre du cours d’eau.', x: 145, y: 288 },
      { n: '02', label: 'Tablier en béton armé', detail: 'Tablier coulé en place reprenant le trafic entre les deux culées.', x: 240, y: 165 },
      { n: '03', label: 'Rampes d’accès & garde-corps', detail: 'Rampes raccordant la voirie existante, garde-corps de sécurité sur toute la longueur.', x: 64, y: 178 },
    ],
  },
  {
    id: 'hta',
    plate: '03',
    kind: 'Schéma de réseau',
    title: 'Réseaux HTA/BT',
    place: 'Cités Ouvrière & Exploitation · Barrage de Soubré',
    projectId: 'elec-cite-ouvriere-soubre',
    lead: 'Étude et réalisation complète de la distribution électrique des cités du barrage : moyenne tension, transformation, basse tension et éclairage public.',
    Schematic: HtaSchematic,
    hotspots: [
      { n: '01', label: 'Postes de transformation', detail: 'Postes HTA/BT abaissant la moyenne tension pour la distribution résidentielle.', x: 211, y: 206 },
      { n: '02', label: 'Réseaux aériens et souterrains', detail: 'Lignes aériennes sur poteaux et câbles enterrés jusqu’aux coffrets de comptage.', x: 80, y: 100 },
      { n: '03', label: 'Éclairage public', detail: 'Candélabres d’éclairage public le long des voies des cités.', x: 458, y: 172 },
    ],
  },
  {
    id: 'aep',
    plate: '04',
    kind: 'Schéma hydraulique',
    title: 'Adduction d’Eau Potable',
    place: 'Korhogo & localités de l’intérieur',
    projectId: 'aep-bornes-fontaines-reseaux',
    lead: 'Du réservoir à la borne-fontaine : pose de conduites, vannes et compteurs pour sécuriser l’accès à l’eau potable des localités et des cités.',
    Schematic: AepSchematic,
    hotspots: [
      { n: '01', label: 'Château d’eau & réservoirs', detail: 'Raccordement des réservoirs surélevés qui mettent le réseau en pression.', x: 105, y: 80 },
      { n: '02', label: 'Canalisations PEHD/PVC', detail: 'Conduites d’adduction et de distribution, vannes et compteurs de sectorisation.', x: 240, y: 252 },
      { n: '03', label: 'Bornes-fontaines', detail: 'Points d’eau communautaires au cœur des quartiers et des villages.', x: 383, y: 166 },
    ],
  },
];

const projectById = (id: string) => PROJECTS.find((p) => p.id === id);

function DraftPanel({ ouvrage }: { ouvrage: Ouvrage }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => setActive(null), [ouvrage.id]);
  const current = ouvrage.hotspots.find((h) => h.n === active);
  const { Schematic } = ouvrage;

  return (
    <div className="relative flex flex-col overflow-hidden rounded-lg border border-slate-300 bg-white shadow-[0_1px_0_#0B2E1A0D,0_24px_48px_-24px_#0B2E1A40]">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
        <span>Planche {ouvrage.plate}/04 · {ouvrage.kind}</span>
        <span className="hidden sm:inline">Schéma de principe</span>
      </div>

      <div className="relative [background-image:linear-gradient(#D9E2DA_1px,transparent_1px),linear-gradient(90deg,#D9E2DA_1px,transparent_1px)] [background-size:20px_20px]">
        <div className="relative w-full">
          <div className="relative w-full" style={{ aspectRatio: '480 / 320' }}>
            <svg key={ouvrage.id} viewBox="0 0 480 320" className="absolute inset-0 h-full w-full" role="img" aria-label={`Schéma : ${ouvrage.title}`}>
              <Schematic />
            </svg>
            {ouvrage.hotspots.map((h, i) => (
              <motion.button
                key={`${ouvrage.id}-${h.n}`}
                type="button"
                onClick={() => setActive(active === h.n ? null : h.n)}
                onMouseEnter={() => setActive(h.n)}
                aria-pressed={active === h.n}
                aria-label={`Repère ${h.n} : ${h.label}`}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 1.1 + i * 0.12, type: 'spring', stiffness: 380, damping: 20 }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 grid h-8 w-8 place-items-center rounded-full font-mono text-[11px] font-bold ring-4 transition-colors ${
                  active === h.n ? 'bg-[#E8631A] text-white ring-amber-200' : 'bg-[#0B2E1A] text-white ring-white hover:bg-[#E8631A]'
                }`}
                style={{ left: `${(h.x / 480) * 100}%`, top: `${(h.y / 320) * 100}%` }}
              >
                {h.n}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="min-h-[76px] border-t border-slate-200 bg-[#F7F9F5] px-4 py-3">
        <AnimatePresence mode="wait">
          {current ? (
            <motion.div key={current.n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
              <p className="text-sm font-semibold text-[#0B2E1A]">
                <span className="font-mono text-[#E8631A]">{current.n}</span> — {current.label}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{current.detail}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-2 text-xs text-slate-600">
              Touchez ou survolez les repères <span className="font-mono text-[#0B2E1A]">01 · 02 · 03</span> pour lire le détail technique.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Step({
  ouvrage,
  onActive,
  isActive,
  onSelectProject,
}: {
  ouvrage: Ouvrage;
  onActive: () => void;
  isActive: boolean;
  onSelectProject: (p: ProjectItem) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);
  const project = projectById(ouvrage.projectId);

  return (
    <div ref={ref} className="flex min-h-[auto] flex-col justify-center py-10 lg:min-h-[82vh] lg:py-0">
      <motion.div
        animate={{ opacity: isActive ? 1 : 0.35 }}
        transition={{ duration: 0.4 }}
        className="max-lg:!opacity-100"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8631A]">
          Planche {ouvrage.plate} · {ouvrage.place}
        </p>
        <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.25rem)] font-extrabold leading-[0.95] tracking-tight text-[#0B2E1A]">
          {ouvrage.title}
        </h3>
        <p className="mt-4 max-w-md text-base leading-relaxed text-slate-700">{ouvrage.lead}</p>

        <div className="mt-6 lg:hidden">
          <DraftPanel ouvrage={ouvrage} />
        </div>

        <ol className="mt-6 space-y-3 border-l border-slate-300 pl-5">
          {ouvrage.hotspots.map((h) => (
            <li key={h.n} className="text-sm text-slate-700">
              <span className="mr-2 font-mono font-bold text-[#E8631A]">{h.n}</span>
              {h.label}
            </li>
          ))}
        </ol>

        {project && (
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="group mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2E1A] underline decoration-[#E8631A] decoration-2 underline-offset-4 hover:text-[#E8631A]"
          >
            Consulter le dossier chantier
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        )}
      </motion.div>
    </div>
  );
}

export function EngineeringStory({ onSelectProject }: { onSelectProject: (p: ProjectItem) => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const callbacks = useRef(OUVRAGES.map((_, i) => () => setActiveIdx(i)));
  const active = OUVRAGES[activeIdx];

  return (
    <section id="ingenierie" className="relative bg-[#F7F9F5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#E8631A]">Scrollytelling technique</p>
            <h2 className="mt-4 font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-[#0B2E1A]">
              <MaskLines lines={['L’ingénierie EKDS', <span key="d" className="text-ekds-green">en détail.</span>]} />
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-700 lg:col-span-4">
            Coupes et schémas de principe de quatre de nos ouvrages. Faites défiler : chaque planche se dessine, et ses repères numérotés s’ouvrent au toucher.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12">
          {/* Planche collante (desktop) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-24">
              <div className="mb-3 flex gap-1.5" aria-hidden="true">
                {OUVRAGES.map((o, i) => (
                  <motion.span
                    key={o.id}
                    className="h-1 flex-1 origin-left rounded-full bg-slate-300"
                    animate={{ backgroundColor: i <= activeIdx ? '#E8631A' : '#BCCABF' }}
                    transition={{ duration: 0.4, ease: EASE_OUT }}
                  />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                >
                  <DraftPanel ouvrage={active} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Récit défilant */}
          <div className="divide-y divide-slate-200 lg:col-span-5 lg:divide-y-0">
            {OUVRAGES.map((o, i) => (
              <Step
                key={o.id}
                ouvrage={o}
                isActive={i === activeIdx}
                onActive={callbacks.current[i]}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
