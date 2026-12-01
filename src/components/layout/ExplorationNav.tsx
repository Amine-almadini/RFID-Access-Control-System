import { X } from 'lucide-react';
import { sections, sectionIndexById } from '../../data/sections';
import { useI18n } from '../../i18n';
import { useNavigation } from '../../navigation/NavigationContext';

export function ExplorationNav() {
  const { t } = useI18n();
  const { current, mode, menuOpen, goTo, closeMenu } = useNavigation();

  if (mode !== 'exploration') {
    return null;
  }

  const index = sectionIndexById.get(current) ?? 0;

  return (
    <>
      <button
        type="button"
        className={`nav-backdrop${menuOpen ? ' is-open' : ''}`}
        onClick={closeMenu}
        aria-label={t.common.closeMenu}
        tabIndex={menuOpen ? 0 : -1}
      />
      <aside
        id="section-nav"
        className={`exploration-nav${menuOpen ? ' is-open' : ''}`}
        aria-label={t.common.menuTitle}
      >
        <div className="exploration-nav__head">
          <div>
            <p className="exploration-nav__kicker">
              {t.header.currentSection} · {String(index + 1).padStart(2, '0')}
            </p>
            <h2 className="exploration-nav__title">{t.common.menuTitle}</h2>
            <p className="exploration-nav__hint">{t.header.navHint}</p>
          </div>
          <button
            type="button"
            className="icon-button exploration-nav__close"
            onClick={closeMenu}
            aria-label={t.common.closeMenu}
          >
            <X size={18} strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <ol className="exploration-nav__list">
          {sections.map((section) => {
            const Icon = section.icon;
            const active = section.id === current;

            return (
              <li key={section.id}>
                <button
                  type="button"
                  className={active ? 'is-active' : undefined}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => {
                    goTo(section.id);
                    closeMenu();
                  }}
                >
                  <span className="exploration-nav__num">
                    {String(section.number).padStart(2, '0')}
                  </span>
                  <Icon
                    size={16}
                    strokeWidth={1.8}
                    className="exploration-nav__icon"
                    aria-hidden="true"
                  />
                  <span className="exploration-nav__label">
                    {t.nav.items[section.id]}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="exploration-nav__footer">
          <span className="exploration-nav__progress-label">
            {t.common.progress}
          </span>
          <span className="exploration-nav__progress-value">
            {String(index + 1).padStart(2, '0')} /{' '}
            {String(sections.length).padStart(2, '0')}
          </span>
        </div>
      </aside>
    </>
  );
}
