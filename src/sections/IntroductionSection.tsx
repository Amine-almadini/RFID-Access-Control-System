import {
  BookOpen,
  CreditCard,
  Radio,
  ScanLine,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionIntro } from '../components/ui/SectionIntro';

export function IntroductionSection() {
  const { t } = useI18n();
  const rfidIcons = [CreditCard, ScanLine, Radio];

  return (
    <section className="section-page" aria-labelledby="introduction-title">
      <SectionIntro
        number={sectionNumber('introduction')}
        title={t.introduction.title}
        lead={t.introduction.lead}
      />

      <div className="definition-panel">
        <span className="definition-panel__icon" aria-hidden="true">
          <BookOpen size={26} strokeWidth={1.6} />
        </span>
        <div>
          <h2 className="block-title">{t.introduction.rfidTitle}</h2>
          <p className="definition-panel__text">
            {t.introduction.rfidDefinition}
          </p>
        </div>
      </div>

      <div className="section-block">
        <div className="card-grid card-grid--3">
          {t.introduction.rfidPoints.map((point, index) => {
            const Icon = rfidIcons[index] ?? Radio;
            return (
              <InfoCard key={point.title} icon={Icon} title={point.title}>
                <p>{point.text}</p>
              </InfoCard>
            );
          })}
        </div>
      </div>

      <div className="section-block">
        <div className="split-panel">
          <article className="prose-panel">
            <span className="prose-panel__icon" aria-hidden="true">
              <ShieldCheck size={22} strokeWidth={1.7} />
            </span>
            <h2 className="block-title">{t.introduction.accessTitle}</h2>
            <p>{t.introduction.accessText}</p>
          </article>
          <article className="prose-panel prose-panel--accent">
            <span className="prose-panel__icon" aria-hidden="true">
              <Target size={22} strokeWidth={1.7} />
            </span>
            <h2 className="block-title">{t.introduction.objectiveTitle}</h2>
            <p>{t.introduction.objectiveText}</p>
          </article>
        </div>
      </div>

      <div className="section-block">
        <div className="terms-panel">
          <h2 className="block-title">{t.introduction.termsTitle}</h2>
          <dl className="terms-list">
            {t.introduction.terms.map((term) => (
              <div key={term.term}>
                <dt>{term.term}</dt>
                <dd>{term.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Callout variant="warning" title={t.introduction.scopeTitle}>
        <p>{t.introduction.scopeText}</p>
      </Callout>
    </section>
  );
}
