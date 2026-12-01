import { Menu, Presentation, Compass, RadioTower } from 'lucide-react';
import { sections, sectionIndexById } from '../../data/sections';
import { interpolate, useI18n } from '../../i18n';
import { useNavigation } from '../../navigation/NavigationContext';

export function Header() {
  const { t, language, setLanguage } = useI18n();
  const { current, mode, menuOpen, setMode, goTo, openMenu } = useNavigation();
  const index = sectionIndexById.get(current) ?? 0;
  const total = sections.length;
  const progress = ((index + 1) / total) * 100;

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          type="button"
          className="brand"
          onClick={() => goTo('home')}
          aria-label={t.header.homeLink}
        >
          <span className="brand__mark" aria-hidden="true">
            <RadioTower size={22} strokeWidth={1.8} />
          </span>
          <span className="brand__text">
            <span className="brand__title">{t.meta.title}</span>
            <span className="brand__subtitle">{t.header.brandSubtitle}</span>
          </span>
        </button>

        <div className="header-tools">
          <div className="header-counter" aria-label={interpolate(
            t.header.sectionPosition,
            { current: index + 1, total },
          )}>
            <span className="header-counter__label">{t.common.section}</span>
            <span className="header-counter__value">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(total).padStart(2, '0')}
            </span>
          </div>

          <div
            className="segmented"
            role="group"
            aria-label={t.header.modeLabel}
          >
            <button
              type="button"
              aria-pressed={mode === 'presentation'}
              aria-label={t.common.presentationMode}
              onClick={() => setMode('presentation')}
            >
              <Presentation size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{t.common.presentation}</span>
            </button>
            <button
              type="button"
              aria-pressed={mode === 'exploration'}
              aria-label={t.common.explorationMode}
              onClick={() => setMode('exploration')}
            >
              <Compass size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{t.common.exploration}</span>
            </button>
          </div>

          <div
            className="segmented segmented--language"
            role="group"
            aria-label={t.header.languageLabel}
          >
            <button
              type="button"
              lang="fr"
              aria-pressed={language === 'fr'}
              onClick={() => setLanguage('fr')}
            >
              Français
            </button>
            <button
              type="button"
              lang="ar"
              aria-pressed={language === 'ar'}
              onClick={() => setLanguage('ar')}
            >
              العربية
            </button>
          </div>

          {mode === 'exploration' ? (
            <button
              type="button"
              className="icon-button header-menu"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-controls="section-nav"
              aria-label={t.common.openMenu}
            >
              <Menu size={19} strokeWidth={1.9} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
    </header>
  );
}
