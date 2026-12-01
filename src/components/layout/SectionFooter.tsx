import { ChevronLeft, ChevronRight } from 'lucide-react';
import { sections, sectionIndexById } from '../../data/sections';
import { useI18n } from '../../i18n';
import { useNavigation } from '../../navigation/NavigationContext';

export function SectionFooter() {
  const { t } = useI18n();
  const { current, mode, goTo } = useNavigation();

  if (mode !== 'presentation') {
    return null;
  }

  const index = sectionIndexById.get(current) ?? 0;
  const previous = index > 0 ? sections[index - 1] : undefined;
  const next = index < sections.length - 1 ? sections[index + 1] : undefined;

  return (
    <nav className="section-footer" aria-label={t.common.presentationMode}>
      <button
        type="button"
        className="button button--secondary"
        onClick={() => previous && goTo(previous.id)}
        disabled={!previous}
      >
        <ChevronLeft
          size={17}
          strokeWidth={2}
          className="icon-directional"
          aria-hidden="true"
        />
        <span>{t.common.previous}</span>
        {previous ? (
          <span className="sr-only">: {t.nav.items[previous.id]}</span>
        ) : null}
      </button>

      <div className="section-footer__position">
        <span className="section-footer__value">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="section-footer__separator">/</span>
        <span className="section-footer__total">
          {String(sections.length).padStart(2, '0')}
        </span>
      </div>

      <button
        type="button"
        className="button button--primary"
        onClick={() => next && goTo(next.id)}
        disabled={!next}
      >
        {next ? (
          <span className="sr-only">{t.nav.items[next.id]} : </span>
        ) : null}
        <span>{t.common.next}</span>
        <ChevronRight
          size={17}
          strokeWidth={2}
          className="icon-directional"
          aria-hidden="true"
        />
      </button>
    </nav>
  );
}
