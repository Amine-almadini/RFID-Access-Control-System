import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { SectionIntro } from '../components/ui/SectionIntro';
import { FastDiagram } from '../components/diagrams/FastDiagram';

export function FastSection() {
  const { t } = useI18n();

  return (
    <section className="section-page" aria-labelledby="fast-title">
      <SectionIntro
        number={sectionNumber('fast')}
        title={t.fast.title}
        lead={t.fast.lead}
      />

      <FastDiagram />

      <div className="reading-panel">
        <h2 className="block-title">{t.fast.readingTitle}</h2>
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
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.fast.note}</p>
      </Callout>
    </section>
  );
}
