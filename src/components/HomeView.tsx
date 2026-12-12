import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, IMAGES, OFFICES, PROJECTS, PageId, ProjectItem } from '../data/ekdsData';
import { SafeImage } from './SafeImage';
import { EASE_OUT, MaskLines, Reveal } from './fx';
import { Hero } from './home/Hero';
import { KpiBand } from './home/KpiBand';
import { EngineeringStory } from './home/EngineeringStory';
import { NationalReach } from './home/NationalReach';
import { IsoDiorama } from './home/IsoDiorama';
import { DirectorStory } from './home/DirectorStory';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const FEATURED_IDS = [
  'tp-boulevard-ado-korhogo',
  'bat-palais-justice-sanpedro',
  'tp-route-gueyo',
  'bat-cite-koperagui',
  'tp-koute-yopougon',
  'elec-cite-ouvriere-soubre',
];

export function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
  const featured = FEATURED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter((p): p is ProjectItem => Boolean(p));

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1 · Ouverture plein écran — sombre */}
      <Hero go={go} />

      {/* 2 · Chiffres clés — clair + bandeaux ambre / acier */}
      <KpiBand />

      {/* 3 · Scrollytelling technique — clair structuré */}
      <EngineeringStory onSelectProject={onSelectProject} />

      {/* 4 · Rayonnement national — sombre */}
      <NationalReach onSelectProject={onSelectProject} />

      {/* 5 · Diorama isométrique — clair */}
      <IsoDiorama go={go} onSelectProject={onSelectProject} />

      {/* 6 · Mot du DG & historique — sombre */}
      <DirectorStory go={go} />

      {/* 7 · Réalisations marquantes — clair */}
      <section className="bg-[#F7F9F5] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 className="font-display text-[clamp(2.5rem,6.5vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.03em] text-[#0B2E1A]">
              <MaskLines lines={['Réalisations', <span key="m" className="text-slate-400">marquantes.</span>]} />
            </h2>
            <button
              type="button"
              onClick={() => go('batiment')}
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#0B2E1A] hover:text-[#E8631A]"
            >
              Voir tous les projets
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <motion.button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                initial={{ opacity: 0, y: 48 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: EASE_OUT }}
                className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white text-left transition-colors hover:border-[#0B2E1A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8631A] ${
                  i % 3 === 1 ? 'lg:translate-y-12' : ''
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B2E1A]">
                  <motion.div
                    className="h-full w-full"
                    initial={{ scale: 1.25 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: EASE_OUT }}
                  >
                    <SafeImage
                      src={project.image}
                      alt={`${project.title} — ${project.location}`}
                      fallbackTitle={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </motion.div>
                  <span className="absolute left-3 top-3 rounded bg-[#0B2E1A]/85 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-400">
                    {project.categoryLabel}
                  </span>
                </div>
                <div className="flex w-full flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-slate-500">
                      {project.location} · <span className="font-mono tabular-nums">{project.photoCount} photos</span>
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0B2E1A] transition-colors group-hover:text-[#E8631A]">
                      {project.title}
                    </h3>
                    {project.subtitle && <p className="mt-1 line-clamp-2 text-sm text-slate-600">{project.subtitle}</p>}
                  </div>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B2E1A]">
                    Consulter le dossier
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Politique qualité & matériel — acier */}
      <section className="bg-slate-200/70 py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal x={-60} y={0} className="min-h-[300px] overflow-hidden rounded-lg bg-[#0B2E1A] lg:col-span-6">
            <SafeImage
              src={IMAGES.materiel}
              alt="Parc matériel et engins de chantier EKDS Nouvelle"
              fallbackTitle="Parc matériel EKDS Nouvelle"
              className="h-full w-full object-cover"
            />
          </Reveal>
          <div className="flex flex-col justify-between py-2 lg:col-span-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#E8631A]">Politique qualité & moyens matériels</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#0B2E1A]">
                <MaskLines lines={['L’exigence d’exécution,', 'l’ambition sous-régionale.']} />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 text-base leading-relaxed text-slate-700">{COMPANY_INFO.ambitionText}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{COMPANY_INFO.notreMaterielParagraphs[1]}</p>
              </Reveal>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => go('politique-qualite')}
                className="inline-flex items-center gap-2 rounded-md bg-[#0B2E1A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Notre Politique Qualité
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go('contacts')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-400 px-5 py-3 text-sm font-semibold text-[#0B2E1A] transition-colors hover:bg-white"
              >
                Prendre rendez-vous
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9 · Appel à l'action — ambre */}
      <section className="relative overflow-hidden bg-[#E8631A] py-20 text-[#0B2E1A] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(2.75rem,8vw,7.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
            <MaskLines lines={['Votre prochain', 'ouvrage commence', <span key="i" className="text-[#F7F9F5]">ici.</span>]} />
          </h2>
          <div className="mt-12 grid gap-8 border-t border-[#0B2E1A]/20 pt-8 lg:grid-cols-12 lg:items-end">
            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              {OFFICES.map((o, i) => (
                <Reveal key={o.id} delay={i * 0.08}>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em]">{o.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-display text-lg font-bold">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    {o.city.replace('ABIDJAN — ', '')}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm tabular-nums">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {o.phone}
                  </p>
                </Reveal>
              ))}
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => go('contacts')}
                className="group inline-flex items-center gap-2 rounded-md bg-[#0B2E1A] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Demander un devis
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
