import { Check, Quote, Target, Users } from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { SectionIntro } from '../components/ui/SectionIntro';

export function NeedSection() {
  const { t } = useI18n();
  const captureIcons = [Users, Target, Check];

  return (
    <section className="section-page" aria-labelledby="need-title">
      <SectionIntro
        number={sectionNumber('need')}
        title={t.need.title}
        lead={t.need.lead}
      />

      <div className="step-panel">
        <div className="step-panel__head">
          <span className="step-panel__number">01</span>
          <h2>{t.need.captureTitle.replace(/^1\.\s*/, '')}</h2>
        </div>
        <p className="step-panel__lead">{t.need.captureLead}</p>
        <div className="capture-grid">
          {t.need.captureCards.map((card, index) => {
            const Icon = captureIcons[index] ?? Target;
            return (
              <article className="capture-card" key={card.label}>
                <span className="capture-card__icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <h3>{card.label}</h3>
                <p>{card.text}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="step-panel">
        <div className="step-panel__head">
          <span className="step-panel__number">02</span>
          <h2>{t.need.statementTitle.replace(/^2\.\s*/, '')}</h2>
        </div>
        <p className="step-panel__lead">{t.need.statementText}</p>
        <div className="statement-quote">
          <Quote size={22} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <p className="statement-quote__label">
              {t.need.statementFormulaTitle}
            </p>
            <p className="statement-quote__text">
              {t.need.statementFormula}
            </p>
          </div>
        </div>
      </div>

      <div className="step-panel">
        <div className="step-panel__head">
          <span className="step-panel__number">03</span>
          <h2>{t.need.validationTitle.replace(/^3\.\s*/, '')}</h2>
        </div>
        <p className="step-panel__lead">{t.need.validationLead}</p>
        <div className="validation-grid">
          {t.need.validationItems.map((item) => (
            <article className="validation-card" key={item.title}>
              <span className="validation-card__icon" aria-hidden="true">
                <Check size={16} strokeWidth={2.2} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <Callout variant="info" title={t.common.method}>
          <p>{t.need.validationConclusion}</p>
        </Callout>
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.need.note}</p>
      </Callout>
    </section>
  );
}
