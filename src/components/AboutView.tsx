import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  COMPANY_INFO,
  IMAGES,
  MILESTONES,
  PageId,
  QUALITY_PILLARS,
} from '../data/ekdsData';
import { SafeImage } from './SafeImage';

interface AboutViewProps {
  mode: 'nous-connaitre' | 'politique-qualite';
  onNavigate: (page: PageId) => void;
}

export function AboutView({ mode, onNavigate }: AboutViewProps) {
  return (
    <div className="bg-slate-50">
      {/* Page Header Banner */}
      <section className="bg-slate-950 text-white border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-amber-400 tracking-wide">
                {COMPANY_INFO.fullName} · {COMPANY_INFO.legalForm}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mt-2 text-balance">
                {mode === 'nous-connaitre'
                  ? 'Nous Connaître — Histoire, Gouvernance & Matériel'
                  : 'Politique Qualité EKDS Nouvelle'}
              </h1>
              <p className="text-sm sm:text-base text-slate-300 mt-3 max-w-2xl leading-relaxed">
                {mode === 'nous-connaitre'
                  ? "Une entreprise familiale ivoirienne devenue Société Anonyme Unipersonnelle, rayonnant depuis Korhogo et Abidjan sur toute la Côte d'Ivoire."
                  : 'Diversification des activités, professionnalisation des métiers, internalisation des services connexes et certification de notre système de management.'}
              </p>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Sous-sections institutionnelles"
              className="inline-flex items-center p-1 bg-slate-900 border border-slate-800 rounded-lg self-start shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'nous-connaitre'}
                onClick={() => onNavigate('nous-connaitre')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'nous-connaitre'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Nous Connaître
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'politique-qualite'}
                onClick={() => onNavigate('politique-qualite')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  mode === 'politique-qualite'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Politique Qualité
              </button>
            </div>
          </div>
        </div>
      </section>

      {mode === 'nous-connaitre' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
          {/* Historique & Gouvernance */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-amber-700 tracking-wide">
                01. Historique & Gouvernance
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
                De l’entreprise personnelle de 1997 à la SAU d’envergure nationale
              </h2>
              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                {COMPANY_INFO.historiqueParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-lg p-6 divide-y divide-slate-200">
              {MILESTONES.map((item) => (
                <div key={item.year} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-lg font-bold text-amber-700 tabular-nums">
                      {item.year}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <h3 className="font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Mot du Directeur Général */}
          <section className="bg-slate-900 text-white rounded-lg p-8 sm:p-10">
            <p className="text-xs font-semibold text-amber-400 tracking-wide">
              02. Mot du Directeur Général
            </p>
            <blockquote className="font-display text-xl sm:text-2xl font-semibold text-white leading-snug mt-4 max-w-4xl text-balance">
              « {COMPANY_INFO.dgQuote} »
            </blockquote>
            <p className="text-sm text-slate-300 mt-5 max-w-3xl leading-relaxed">
              Aujourd’hui, cette vision fondatrice s’illustre sur le terrain par des routes bitumées, des édifices judiciaires, des usines agro-industrielles, des cités d’habitation et des réseaux d’eau potable et d’électricité bâtis par une expertise ivoirienne reconnue.
            </p>
          </section>

          {/* Notre Entreprise & Notre Matériel */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-700 tracking-wide">
                  03. Notre Entreprise
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900 mt-2">
                  Une organisation structurée entre Korhogo et Abidjan
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                  {COMPANY_INFO.notreEntrepriseParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-200 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-slate-500">Siège social</p>
                  <p className="font-semibold text-slate-900 mt-0.5">Korhogo Commerce</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Direction Générale</p>
                  <p className="font-semibold text-slate-900 mt-0.5">
                    Cocody Deux Plateaux, Abidjan
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col">
              <div className="h-56 bg-slate-900">
                <SafeImage
                  src={IMAGES.materiel}
                  alt="Notre parc matériel et engins BTP EKDS Nouvelle"
                  fallbackTitle="Parc Matériel EKDS Nouvelle"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold text-amber-700 tracking-wide">
                    04. Notre Matériel
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mt-2">
                    Un parc d’engins lourds autonome et réactif
                  </h2>
                  <div className="space-y-3 text-sm text-slate-600 leading-relaxed mt-3">
                    {COMPANY_INFO.notreMaterielParagraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* Politique Qualité View */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-amber-700 tracking-wide">
                  Engagement de la Direction
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mt-2 text-balance">
                  Figurer au rang des meilleures entreprises sous-régionales du BTP
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-4">
                  {COMPANY_INFO.ambitionText}
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('tp')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-slate-800 transition-colors"
                >
                  Voir nos chantiers certifiés
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contacts')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold border border-slate-300 text-slate-800 rounded-md hover:bg-slate-50 transition-colors"
                >
                  Contacter le service Qualité
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-lg overflow-hidden bg-slate-900 min-h-[280px]">
              <SafeImage
                src={IMAGES.materiel}
                alt="Engagement qualité et parc matériel EKDS Nouvelle"
                fallbackTitle="Politique Qualité EKDS Nouvelle"
                className="w-full h-full object-cover"
              />
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-bold text-slate-900 mb-6">
              Les quatre axes de notre démarche qualité
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {QUALITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="bg-white border border-slate-200 rounded-lg p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-amber-700 tabular-nums">
                      Axe {pillar.number}
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-slate-400" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
