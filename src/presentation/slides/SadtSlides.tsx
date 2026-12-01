import { Cpu, ListChecks } from 'lucide-react';
import { Callout } from '../../components/ui/Callout';
import { useI18n } from '../../i18n';
import { SadtDiagramWide } from '../SadtDiagramWide';
import { SlideBody, SlideHeader, SlideShell } from '../SlideKit';

export function SadtDiagramSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="sadt">
      <SlideHeader
        sectionId="sadt"
        title={t.sadt.title}
        lead={t.sadt.lead}
      />
      <SlideBody>
        <SadtDiagramWide />
      </SlideBody>
    </SlideShell>
  );
}

export function SadtDistinctionSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="sadt">
      <SlideHeader
        sectionId="sadt"
        title={t.sadt.distinctionTitle}
        lead={t.sadt.distinctionText}
      />
      <SlideBody>
        <div className="distinction-grid">
          <article className="distinction-card">
            <span className="distinction-card__icon" aria-hidden="true">
              <ListChecks size={19} strokeWidth={1.8} />
            </span>
            <h3>{t.sadt.controlsLabel}</h3>
            <ul>
              {t.sadt.controls.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="distinction-card">
            <span className="distinction-card__icon" aria-hidden="true">
              <Cpu size={19} strokeWidth={1.8} />
            </span>
            <h3>{t.sadt.mechanismsLabel}</h3>
            <ul>
              {t.sadt.mechanisms.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.sadt.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
