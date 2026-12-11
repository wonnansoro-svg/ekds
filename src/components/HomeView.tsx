import { ArrowRight, MapPin, Phone } from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  MILESTONES,
  OFFICES,
  PROJECTS,
  PageId,
  ProjectItem,
  SECTORS_META,
} from '../data/ekdsData';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function HomeView({ onNavigate, onSelectProject }: HomeViewProps) {
  const featuredIds = [
    'tp-boulevard-ado-korhogo',
    'bat-palais-justice-sanpedro',
    'tp-route-gueyo',
    'bat-cite-koperagui',
    'tp-koute-yopougon',
    'elec-cite-ouvriere-soubre',
  ];

  const featuredProjects = featuredIds
    .map((id) => PROJECTS.find((p) => p.id === id))
    .filter((p): p is ProjectItem => Boolean(p));

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.hero}
            alt="Infrastructure routière et ouvrage d'art en Côte d'Ivoire — EKDS Nouvelle"
            fallbackTitle="EKDS Nouvelle — BTP Côte d'Ivoire"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium text-amber-400 tracking-wide">
              Entreprise Koné Daouda Soukpafolo Nouvelle · SAU · Fondée en 1997
            </p>
            <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold tracking-tight text-white leading-[1.08] mt-4 text-balance">
              Bâtir les infrastructures durables de la Côte d’Ivoire
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed mt-6 max-w-2xl">
              Depuis près de trente ans, EKDS Nouvelle conçoit et réalise des ouvrages d’envergure en Bâtiment, Travaux Publics, Électricité et Adduction d’Eau Potable, de son siège social à Korhogo jusqu’à Abidjan et sur l’ensemble du territoire national.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => go('tp')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-amber-600 text-white rounded-md hover:bg-amber-500 transition-colors whitespace-nowrap shrink-0"
              >
                Découvrir nos réalisations
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go('contacts')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-white/10 text-white border border-white/25 rounded-md hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full-Width 4-Column KPI Strip */}
      <section aria-label="Chiffres clés" className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="py-6 pr-4 lg:px-6 first:pl-0">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                1997
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Création à Korhogo · SAU depuis 2006
              </p>
            </div>
            <div className="py-6 pl-4 lg:px-6">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                04
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Pôles : Bâtiment, TP, Électricité, AEP
              </p>
            </div>
            <div className="py-6 pr-4 lg:px-6">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                20+
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Chantiers livrés dans 7 régions
              </p>
            </div>
            <div className="py-6 pl-4 lg:px-6 last:pr-0">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                03
              </p>
              <p className="text-sm text-slate-600 mt-1">
                Bureaux : Korhogo, Cocody, Treichville
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Grid: 4 Pôles d'Expertise */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold text-amber-700 tracking-wide">
              Domaines d’intervention
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 text-balance">
              Quatre métiers intégrés au service des grands chantiers
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Une maîtrise technique complète, du gros œuvre architectural aux ouvrages d’art routiers, réseaux électriques et hydrauliques.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SECTORS_META.map((sector) => (
            <article
              key={sector.id}
              className="group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col justify-between transition-colors hover:border-slate-300"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch h-full">
                <div className="sm:col-span-5 relative min-h-[210px] bg-slate-900 overflow-hidden">
                  <SafeImage
                    src={sector.image}
                    alt={sector.title}
                    fallbackTitle={sector.shortTitle}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-mono font-medium text-amber-700 tabular-nums">
                        {sector.number}. {sector.shortTitle}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {PROJECTS.filter((p) => p.category === sector.id).length} dossier
                        {PROJECTS.filter((p) => p.category === sector.id).length > 1 ? 's' : ''}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-slate-900 mt-2">
                      {sector.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                      {sector.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => go(sector.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors"
                    >
                      Explorer le pôle {sector.shortTitle}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Mot du Directeur Général & Historique */}
      <section className="bg-slate-900 text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-400 tracking-wide">
                  Mot du Directeur Général
                </p>
                <blockquote className="font-display text-2xl sm:text-3xl font-semibold text-white leading-snug mt-4 text-balance">
                  « {COMPANY_INFO.dgQuote} »
                </blockquote>
                <p className="text-sm text-slate-300 leading-relaxed mt-6">
                  {COMPANY_INFO.historiqueParagraphs[0]}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-3">
                  {COMPANY_INFO.historiqueParagraphs[2]}
                </p>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => go('nous-connaitre')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-amber-600 text-white rounded-md hover:bg-amber-500 transition-colors"
                >
                  Nous connaître & voir notre matériel
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-950/60 border border-slate-800 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Jalons historiques de l’entreprise
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  De Korhogo à une couverture nationale en Côte d’Ivoire
                </p>
              </div>

              <div className="mt-6 divide-y divide-slate-800">
                {MILESTONES.map((m) => (
                  <div key={m.year} className="py-5 first:pt-2 last:pb-2 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                    <div className="sm:col-span-3">
                      <span className="font-mono text-xl font-bold text-amber-400 tabular-nums">
                        {m.year}
                      </span>
                    </div>
                    <div className="sm:col-span-9">
                      <h4 className="font-display text-base font-semibold text-white">
                        {m.title}
                      </h4>
                      <p className="text-sm text-slate-300 leading-relaxed mt-1">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Réalisations Phares */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold text-amber-700 tracking-wide">
              Références chantiers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 text-balance">
              Réalisations marquantes à travers le pays
            </h2>
          </div>
          <button
            type="button"
            onClick={() => go('batiment')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-amber-700 transition-colors whitespace-nowrap shrink-0"
          >
            Voir tous les projets
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group text-left bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-slate-300 transition-colors flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              <div className="aspect-[4/3] w-full bg-slate-900 overflow-hidden relative">
                <SafeImage
                  src={project.image}
                  alt={`${project.title} — ${project.location}`}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="font-medium text-amber-700">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">1/{project.photoCount}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-2 group-hover:text-amber-700 transition-colors">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                      {project.subtitle}
                    </p>
                  )}
                </div>
                <p className="text-xs font-semibold text-slate-900 mt-4 inline-flex items-center gap-1">
                  Consulter le dossier
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Politique Qualité & Parc Matériel Split */}
      <section className="bg-white border-y border-slate-200 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 rounded-lg overflow-hidden bg-slate-900 min-h-[280px]">
              <SafeImage
                src={IMAGES.materiel}
                alt="Parc matériel et engins de chantier EKDS Nouvelle"
                fallbackTitle="Parc matériel EKDS Nouvelle"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold text-amber-700 tracking-wide">
                  Politique Qualité & Moyens Matériels
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 text-balance">
                  L’exigence d’exécution et l’ambition sous-régionale
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                  {COMPANY_INFO.ambitionText}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  {COMPANY_INFO.notreMaterielParagraphs[1]}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => go('politique-qualite')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors"
                >
                  Notre Politique Qualité
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go('contacts')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 rounded-md hover:bg-slate-50 transition-colors"
                >
                  Prendre rendez-vous
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Conversion / Coordonnées Band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="bg-slate-900 text-white rounded-lg p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-amber-400 tracking-wide">
                Contactez-nous
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2 text-balance">
                Un projet de construction, voirie, électrification ou hydraulique ?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
                Nos directions de Korhogo et d’Abidjan (Cocody Deux Plateaux et Treichville) sont à votre écoute pour vos appels d’offres, études techniques et demandes de devis.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-4">
              <button
                type="button"
                onClick={() => go('contacts')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-amber-600 text-white rounded-md hover:bg-amber-500 transition-colors whitespace-nowrap shrink-0"
              >
                Ouvrir le formulaire de contact
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  {OFFICES[1].phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  Korhogo & Abidjan
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
