import { OFFICES, PROJECTS } from '../../data/ekdsData';
import { Counter, Reveal } from '../fx';

const LOCALITES = ['Korhogo', 'Abidjan', 'Soubré', 'San Pédro', 'Yamoussoukro', 'Guéyo', 'Grand-Bassam'];

function Marquee({ items, reverse = false, className }: { items: string[]; reverse?: boolean; className: string }) {
  const row = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden="true">
      <div className={`flex w-max gap-10 py-4 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap">
            {item}
            <span className="inline-block h-2 w-2 rotate-45 bg-current opacity-60" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function KpiBand() {
  const years = new Date().getFullYear() - 1997;
  const kpis = [
    { value: 1997, from: 1960, label: 'Création à Korhogo', sub: 'SARL en 2004 · SAU en 2006' },
    { value: 4, pad: 2, label: 'Pôles métiers intégrés', sub: 'Bâtiment · TP · Électricité · AEP' },
    { value: PROJECTS.length, suffix: '+', label: 'Ouvrages livrés', sub: `Dans ${LOCALITES.length} localités du pays` },
    { value: OFFICES.length, pad: 2, label: 'Implantations', sub: 'Korhogo · Cocody · Treichville' },
  ];

  return (
    <section aria-label="Chiffres clés">
      <div className="bg-[#F7F9F5]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {kpis.map((k, i) => (
            <Reveal
              key={k.label}
              delay={i * 0.08}
              className={`border-slate-200 py-10 lg:py-14 ${i % 2 === 1 ? 'border-l pl-5' : 'pr-5'} ${
                i > 1 ? 'border-t lg:border-t-0' : ''
              } ${i === 2 ? 'lg:border-l lg:pl-6' : ''} ${i > 0 ? 'lg:px-6' : ''}`}
            >
              <p className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-none tracking-tight text-[#0B2E1A]">
                <Counter value={k.value} from={k.from ?? 0} pad={k.pad} suffix={k.suffix} />
              </p>
              <p className="mt-3 text-sm font-semibold text-[#0B2E1A]">{k.label}</p>
              <p className="mt-1 text-xs text-slate-600">{k.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Marquee
        className="bg-[#E8631A] font-display text-[clamp(1.25rem,3vw,2.25rem)] font-extrabold uppercase tracking-tight text-[#0B2E1A]"
        items={['Bâtiment', 'Travaux Publics', 'Électricité', 'Adduction d’Eau Potable', `${years} ans d’expertise`]}
      />
      <Marquee
        reverse
        className="bg-slate-800 font-mono text-xs uppercase tracking-[0.3em] text-slate-300"
        items={LOCALITES}
      />
    </section>
  );
}
