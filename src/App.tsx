import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Header } from './components/layout/Header';
import { ExplorationNav } from './components/layout/ExplorationNav';
import { SectionFooter } from './components/layout/SectionFooter';
import { SiteFooter } from './components/layout/SiteFooter';
import {
  isSectionId,
  type SectionId,
} from './data/sections';
import { useI18n } from './i18n';
import {
  NavigationContext,
  type NavigationMode,
} from './navigation/NavigationContext';
import { PresentationDeck } from './presentation/PresentationDeck';
import { sectionComponents } from './sections';

function readSectionFromHash(): SectionId {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return isSectionId(raw) ? raw : 'home';
}

export default function App() {
  const { t } = useI18n();
  const [current, setCurrent] = useState<SectionId>(readSectionFromHash);
  const [mode, setMode] = useState<NavigationMode>('exploration');
  const [menuOpen, setMenuOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  const modeRef = useRef<NavigationMode>('exploration');
  const activeSectionRef = useRef<SectionId>(current);
  const fullscreenRequestedRef = useRef(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/home');
    }

    const onHashChange = () => {
      setCurrent(readSectionFromHash());
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMenuOpen(false);

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    mainRef.current?.focus({ preventScroll: true });
  }, [current]);

  useEffect(() => {
    document.title =
      current === 'home'
        ? `${t.meta.title} — ${t.meta.subject}`
        : `${t.nav.items[current]} — ${t.meta.title}`;
  }, [current, t]);

  const goTo = useCallback((id: SectionId) => {
    const targetHash = `#/${id}`;

    if (window.location.hash === targetHash) {
      setCurrent(id);
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    window.location.hash = targetHash;
  }, []);

  const exitPresentation = useCallback(
    (sectionId?: SectionId) => {
      const wasPresentation = modeRef.current === 'presentation';
      modeRef.current = 'exploration';
      setMode('exploration');

      const target = sectionId ?? activeSectionRef.current;
      activeSectionRef.current = target;

      if (wasPresentation || sectionId) {
        goTo(target);
      }

      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {
          // La sortie du plein écran peut être refusée : le mode reste cohérent.
        });
      }
    },
    [goTo],
  );

  const enterPresentation = useCallback(() => {
    modeRef.current = 'presentation';
    setMode('presentation');
    setMenuOpen(false);

    const element = document.documentElement;

    if (element.requestFullscreen) {
      element.requestFullscreen().catch(() => {
        // Le diaporama reste utilisable en fenêtre si le plein écran est refusé.
      });
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        fullscreenRequestedRef.current = true;
        return;
      }

      if (!fullscreenRequestedRef.current) {
        return;
      }

      fullscreenRequestedRef.current = false;

      if (modeRef.current === 'presentation') {
        exitPresentation();
      }
    };

    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () =>
      document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, [exitPresentation]);

  const changeMode = useCallback(
    (nextMode: NavigationMode) => {
      if (nextMode === 'presentation') {
        enterPresentation();
      } else {
        exitPresentation();
      }
    },
    [enterPresentation, exitPresentation],
  );

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const handleActiveSection = useCallback((sectionId: SectionId) => {
    activeSectionRef.current = sectionId;
  }, []);
  const handleDeckExit = useCallback(
    (sectionId: SectionId) => {
      exitPresentation(sectionId);
    },
    [exitPresentation],
  );

  const navigationValue = useMemo(
    () => ({
      current,
      mode,
      menuOpen,
      setMode: changeMode,
      goTo,
      openMenu,
      closeMenu,
    }),
    [current, mode, menuOpen, changeMode, goTo, openMenu, closeMenu],
  );

  if (mode === 'presentation') {
    return (
      <PresentationDeck
        startSection={current}
        onExit={handleDeckExit}
        onActiveSectionChange={handleActiveSection}
      />
    );
  }

  const SectionComponent = sectionComponents[current];

  return (
    <NavigationContext.Provider value={navigationValue}>
      <a className="skip-link" href="#main">
        {t.common.skipToContent}
      </a>

      <Header />

      <div className="app-body has-sidebar">
        <ExplorationNav />

        <main
          id="main"
          className="main-area"
          ref={mainRef}
          tabIndex={-1}
        >
          <div className="section-transition" key={current}>
            <SectionComponent />
            <SectionFooter />
          </div>
        </main>
      </div>

      <SiteFooter />
    </NavigationContext.Provider>
  );
}
