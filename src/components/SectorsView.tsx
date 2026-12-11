import { useMemo, useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import {
  PROJECTS,
  PageId,
  ProjectItem,
  SECTORS_META,
  SectorCategory,
} from '../data/ekdsData';
import { SafeImage } from './SafeImage';

interface SectorsViewProps {
  activeSector: SectorCategory;
  onChangeSector: (sector: SectorCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
  onNavigate: (page: PageId) => void;
}

export function SectorsView({
  activeSector,
  onChangeSector,
  onSelectProject,
  onNavigate,
}: SectorsViewProps) {
  const [cityFilter, setCityFilter] = useState<string>('Toutes');

  const currentMeta =
    SECTORS_META.find((s) => s.id === activeSector) || SECTORS_META[0];

  const sectorProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === activeSector),
    [activeSector]
  );

  const cities = useMemo(() => {
    const unique = Array.from(new Set(sectorProjects.map((p) => p.city)));
    return ['Toutes', ...unique];
  }, [sectorProjects]);

  const filteredProjects = useMemo(() => {
    if (cityFilter === 'Toutes') return sectorProjects;
    return sectorProjects.filter((p) => p.city === cityFilter);
  }, [sectorProjects, cityFilter]);

  const handleSectorSwitch = (sector: SectorCategory) => {
    setCityFilter('Toutes');
    onChangeSector(sector);
  };

  return (
    <div className="bg-slate-50">
      {/* Header & Division Switcher */}
      <section className="bg-slate-950 text-white border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold text-amber-400 tracking-wide">
            Métiers & Réalisations · EKDS Nouvelle
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 text-balance">
            {currentMeta.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
            {currentMeta.description}
          </p>

          {/* Segmented Control for the 4 Divisions */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            {SECTORS_META.map((sec) => {
              const count = PROJECTS.filter((p) => p.category === sec.id).length;
              const isActive = sec.id === activeSector;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSectorSwitch(sec.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                  }`}
                >
                  {sec.shortTitle}{' '}
                  <span className="font-mono opacity-80 tabular-nums">({count})</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Sector Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        {/* Sector Overview Split */}
        <section className="bg-white border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[240px] bg-slate-900">
            <SafeImage
              src={currentMeta.image}
              alt={currentMeta.title}
              fallbackTitle={currentMeta.shortTitle}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-amber-700 tracking-wide">
                {currentMeta.number}. Savoir-faire technique
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-2">
                {currentMeta.tagline}
              </h2>
              <ul className="mt-5 space-y-2.5">
                {currentMeta.highlights.map((item) => (
                  <li key={item} className="text-sm text-slate-700 flex items-start gap-2.5">
                    <span className="text-amber-600 font-bold" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-500">
                Ambition EKDS Nouvelle : diversification, professionnalisation et certification qualité.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors whitespace-nowrap shrink-0"
              >
                Demander une étude {currentMeta.shortTitle}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* City Filter + Project Grid */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Projets réalisés — {currentMeta.shortTitle}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Cliquez sur un chantier pour ouvrir son dossier technique et ses vues.
              </p>
            </div>

            {cities.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {cities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setCityFilter(city)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      cityFilter === city
                        ? 'bg-slate-900 text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                <div className="aspect-[4/3] w-full bg-slate-900 overflow-hidden">
                  <SafeImage
                    src={project.image}
                    alt={`${project.title} — ${project.location}`}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
                        {project.location}
                      </span>
                      <span className="font-mono tabular-nums text-slate-500">
                        1/{project.photoCount}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 mt-2 group-hover:text-amber-700 transition-colors">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm font-medium text-slate-700 mt-1">
                        {project.subtitle}
                      </p>
                    )}
                    <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-900">
                    <span>Ouvrir le dossier chantier</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
