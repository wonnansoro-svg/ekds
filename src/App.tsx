/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProjectLightbox } from './components/ProjectLightbox';
import { SectorsView } from './components/SectorsView';
import { LogoIntro } from './components/intro/LogoIntro';
import { PageId, ProjectItem, SectorCategory } from './data/ekdsData';

const INTRO_KEY = 'ekds-intro-vue';

function introAlreadySeen(): boolean {
  try {
    return sessionStorage.getItem(INTRO_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  // 'intro' : logo seul · 'revealing' : site monté sous le rideau · 'done' : intro retirée
  const [introPhase, setIntroPhase] = useState<'intro' | 'revealing' | 'done'>(() =>
    introAlreadySeen() ? 'done' : 'intro',
  );
  const [activePage, setActivePage] = useState<PageId>('accueil');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [quoteProject, setQuoteProject] = useState<ProjectItem | null>(null);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'contacts') {
      setQuoteProject(null);
    }
  };

  const handleRequestQuoteFromProject = (project: ProjectItem) => {
    setSelectedProject(null);
    setQuoteProject(project);
    setActivePage('contacts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isSectorPage = (page: PageId): page is SectorCategory =>
    page === 'batiment' ||
    page === 'tp' ||
    page === 'electricite' ||
    page === 'aep';

  return (
    <MotionConfig reducedMotion="user">
    {introPhase !== 'done' && (
      <LogoIntro
        onReveal={() => {
          setIntroPhase('revealing');
          try {
            sessionStorage.setItem(INTRO_KEY, '1');
          } catch {
            /* stockage indisponible : l'intro sera rejouée, sans gravité */
          }
        }}
        onDone={() => setIntroPhase('done')}
      />
    )}
    {introPhase !== 'intro' && (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'accueil' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectProject={setSelectedProject}
          />
        )}

        {(activePage === 'nous-connaitre' || activePage === 'politique-qualite') && (
          <AboutView mode={activePage} onNavigate={handleNavigate} />
        )}

        {isSectorPage(activePage) && (
          <SectorsView
            activeSector={activePage}
            onChangeSector={(sector) => handleNavigate(sector)}
            onSelectProject={setSelectedProject}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'contacts' && (
          <ContactView
            preselectedProject={quoteProject}
            onClearPreselectedProject={() => setQuoteProject(null)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={handleRequestQuoteFromProject}
      />
    </div>
    )}
    </MotionConfig>
  );
}
