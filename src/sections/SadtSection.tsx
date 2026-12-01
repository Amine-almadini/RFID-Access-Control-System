import { Cpu, ListChecks } from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { SectionIntro } from '../components/ui/SectionIntro';
import { SadtDiagram } from '../components/diagrams/SadtDiagram';

export function SadtSection() {
  const { t } = useI18n();

  return (
    <section className="section-page" aria-labelledby="sadt-title">
      <SectionIntro
        number={sectionNumber('sadt')}
        title={t.sadt.title}
        lead={t.sadt.lead}
      />

      <SadtDiagram />

      <div className="distinction-panel">
        <h2 className="block-title">{t.sadt.distinctionTitle}</h2>
        <p className="block-lead">{t.sadt.distinctionText}</p>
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
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.sadt.note}</p>
      </Callout>
    </section>
  );
}
