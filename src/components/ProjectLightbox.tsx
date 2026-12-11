import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X, ArrowRight, CheckSquare } from 'lucide-react';
import { PageId, ProjectItem } from '../data/ekdsData';
import { SafeImage } from './SafeImage';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestQuote: (project: ProjectItem) => void;
  onNavigate?: (page: PageId) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onRequestQuote,
}: ProjectLightboxProps) {
  const [slideIndex, setSlideIndex] = useState(1);

  useEffect(() => {
    setSlideIndex(1);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev >= project.photoCount ? 1 : prev + 1));
      }
      if (e.key === 'ArrowLeft') {
        setSlideIndex((prev) => (prev <= 1 ? project.photoCount : prev - 1));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const phaseLabels = [
    'Installation de chantier et implantation topographique',
    'Travaux préparatoires et terrassement général',
    'Exécution des ouvrages de génie civil et structure',
    'Contrôle qualité des matériaux et essais techniques',
    'Pose des réseaux et équipements spécialisés',
    'Travaux de finition et aménagements extérieurs',
    'Réception technique et mise en service',
  ];

  const currentPhase = phaseLabels[(slideIndex - 1) % phaseLabels.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="bg-[#F2F4F7] rounded-2xl max-w-5xl w-full overflow-hidden border border-slate-200 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual Gallery Stage */}
        <div className="lg:col-span-6 relative bg-slate-900 min-h-[280px] sm:min-h-[420px]">
          <SafeImage
            src={project.image}
            alt={`${project.title} — ${project.location}`}
            fallbackTitle={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4">
            <div className="text-white">
              <p className="font-mono text-xs text-amber-400 tabular-nums">
                Vue {slideIndex}/{project.photoCount}
              </p>
              <p className="text-xs text-slate-200 mt-0.5">{currentPhase}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) => (prev <= 1 ? project.photoCount : prev - 1))
                }
                aria-label="Vue précédente"
                className="w-10 h-10 rounded-md bg-slate-950/75 text-white hover:bg-amber-600 flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlideIndex((prev) => (prev >= project.photoCount ? 1 : prev + 1))
                }
                aria-label="Vue suivante"
                className="w-10 h-10 rounded-md bg-slate-950/75 text-white hover:bg-amber-600 flex items-center justify-center transition-colors border border-white/15"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Project Technical Sheet in Aperçu / Détails Style */}
        <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-display text-xl sm:text-2xl font-bold text-slate-900 text-balance"
                >
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-sm text-slate-600 mt-0.5">{project.subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la fiche projet"
                className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-500 hover:text-slate-900 flex items-center justify-center transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Aperçu Card */}
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 px-1">Aperçu</p>
              <div className="bg-white rounded-xl p-4 border border-slate-200/70 space-y-2.5 text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">Pôle technique</span>
                  <span className="text-slate-600 font-medium">{project.categoryLabel}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">Localité</span>
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-amber-600" aria-hidden="true" />
                    {project.location}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">Maître d’œuvre</span>
                  <span className="text-slate-600">EKDS Nouvelle SAU</span>
                </div>
              </div>
            </div>

            {/* Détails Card */}
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500 px-1">Détails</p>
              <div className="bg-white rounded-xl p-4 border border-slate-200/70 space-y-3 text-[13px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">Statut chantier</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                    <CheckSquare className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    Réalisé
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-medium text-slate-800">Dossier photos</span>
                  <span className="font-mono text-slate-600 tabular-nums">
                    {slideIndex}/{project.photoCount} vues
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-medium text-slate-800 mb-1.5">Descriptif</p>
                  <p className="text-slate-600 leading-relaxed">{project.description}</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <p className="font-medium text-slate-800 mb-1.5">Prestations exécutées</p>
                  <ul className="space-y-1 text-slate-600">
                    {project.technicalScope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="text-amber-600 font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              Réf. {project.id.toUpperCase()}
            </span>
            <button
              type="button"
              onClick={() => onRequestQuote(project)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-md hover:bg-amber-600 transition-colors whitespace-nowrap shrink-0"
            >
              Demander un devis similaire
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
