import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../data/ekdsData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isBtpActive = activePage === 'batiment' || activePage === 'tp';
  const isEnergyActive = activePage === 'electricite' || activePage === 'aep';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('accueil')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600 rounded"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="4" fill="#0F172A" />
            <path d="M7 23V9H15.5V12.2H10.6V14.4H14.8V17.4H10.6V19.8H15.8V23H7Z" fill="#F8FAFC" />
            <path d="M18 9H21.6V14.9L25.4 9H29.4L24.8 15.6L29.6 23H25.5L21.6 16.9V23H18V9Z" fill="#D97706" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            EKDS Nouvelle
          </span>
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNav('accueil')}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activePage === 'accueil'
                ? 'border-amber-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => handleNav('nous-connaitre')}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activePage === 'nous-connaitre'
                ? 'border-amber-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Nous Connaître
          </button>
          <button
            type="button"
            onClick={() => handleNav('politique-qualite')}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              activePage === 'politique-qualite'
                ? 'border-amber-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Politique Qualité
          </button>
          <button
            type="button"
            onClick={() => handleNav('batiment')}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isBtpActive
                ? 'border-amber-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Bâtiment & TP
          </button>
          <button
            type="button"
            onClick={() => handleNav('electricite')}
            className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isEnergyActive
                ? 'border-amber-600 text-slate-900'
                : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Électricité & AEP
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('contacts')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'contacts'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            Contacts
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Progression de lecture */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#D97706]"
        style={{ scaleX: progress }}
      />

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav aria-label="Menu mobile" className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'accueil', label: 'Accueil' },
                { id: 'nous-connaitre', label: 'Nous Connaître' },
                { id: 'politique-qualite', label: 'Politique Qualité' },
                { id: 'batiment', label: 'Bâtiment' },
                { id: 'tp', label: 'Travaux Publics' },
                { id: 'electricite', label: 'Électricité' },
                { id: 'aep', label: 'AEP' },
                { id: 'contacts', label: 'Contacts' },
              ] as { id: PageId; label: string }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`px-3 py-2.5 text-left text-sm font-medium rounded-md transition-colors ${
                  activePage === item.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
