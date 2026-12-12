import { COMPANY_INFO, OFFICES, PageId } from '../data/ekdsData';
import { LOGO_SRC } from './intro/LogoIntro';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Identity */}
          <div className="lg:col-span-4 space-y-4">
            <img
              src={LOGO_SRC}
              alt="Logo EKDS Nouvelle"
              width={120}
              height={95}
              className="h-24 w-auto rounded-xl bg-white p-2"
            />
            <div>
              <p className="font-display text-xl font-bold text-white tracking-tight">
                {COMPANY_INFO.shortName}
              </p>
              <p className="text-sm text-slate-400 mt-1">
                {COMPANY_INFO.fullName} · {COMPANY_INFO.legalForm}
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Acteur majeur du Bâtiment, des Travaux Publics, de l’Électricité et de l’Adduction d’Eau Potable en Côte d’Ivoire depuis 1997.
            </p>
            <p className="text-sm text-slate-300">
              Courriel :{' '}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-amber-400 hover:text-amber-300 underline underline-offset-4 transition-colors"
              >
                {COMPANY_INFO.email}
              </a>
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h3>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-2 text-sm">
              {(
                [
                  { id: 'accueil', label: 'Accueil' },
                  { id: 'politique-qualite', label: 'Politique Qualité' },
                  { id: 'batiment', label: 'Bâtiment' },
                  { id: 'tp', label: 'Travaux Publics (TP)' },
                  { id: 'electricite', label: 'Électricité' },
                  { id: 'aep', label: 'Adduction Eau Potable' },
                  { id: 'nous-connaitre', label: 'Nous Connaître' },
                  { id: 'contacts', label: 'Contacts' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="text-slate-400 hover:text-white transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices Summary */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Implantations en Côte d’Ivoire
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              {OFFICES.map((office) => (
                <div key={office.id} className="space-y-1">
                  <p className="font-semibold text-white">{office.city}</p>
                  <p className="text-xs text-amber-400">{office.role}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {office.addressLines[0]} · {office.addressLines[1]}
                  </p>
                  <p className="font-mono text-xs text-slate-300 tabular-nums">
                    Tél. : {office.phone}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.fullName} (EKDS Nouvelle SAU). Tous droits réservés.
          </p>
          <p>Siège social Korhogo · Direction Générale Abidjan Deux Plateaux</p>
        </div>
      </div>
    </footer>
  );
}
