import { Callout } from '../../components/ui/Callout';
import { useI18n } from '../../i18n';
import { FastDiagramWide } from '../FastDiagramWide';
import { SlideBody, SlideHeader, SlideShell } from '../SlideKit';

export function FastDiagramSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="fast">
      <SlideHeader
        sectionId="fast"
        title={t.fast.title}
        lead={t.fast.lead}
      />
      <SlideBody>
        <FastDiagramWide />
        <div className="deck-legend">
          <span className="legend-item">
            <span className="legend-line legend-line--solid" aria-hidden="true" />
            {t.fast.functionsLabel}
          </span>
          <span className="legend-item">
            <span className="legend-line legend-line--solution" aria-hidden="true" />
            {t.fast.solutionsLabel}
          </span>
        </div>
      </SlideBody>
    </SlideShell>
  );
}

export function FastReadingSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="fast">
      <SlideHeader
        sectionId="fast"
        title={t.fast.readingTitle}
        lead={t.fast.lead}
      />
      <SlideBody>
        <ol className="reading-list">
          {t.fast.reading.map((item, index) => (
            <li key={item}>
              <span className="reading-list__number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p>{item}</p>
            </li>
          ))}
        </ol>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.fast.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
