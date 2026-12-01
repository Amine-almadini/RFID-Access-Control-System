import { Check, Quote, Target, Users } from 'lucide-react';
import { Callout } from '../../components/ui/Callout';
import { useI18n } from '../../i18n';
import { SlideBody, SlideHeader, SlideShell } from '../SlideKit';

const captureIcons = [Users, Target, Check];

export function NeedCaptureSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="need">
      <SlideHeader
        sectionId="need"
        title={t.need.captureTitle}
        lead={t.need.captureLead}
      />
      <SlideBody>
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
      </SlideBody>
    </SlideShell>
  );
}

export function NeedStatementSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="need">
      <SlideHeader
        sectionId="need"
        title={t.need.statementTitle}
        lead={t.need.statementText}
      />
      <SlideBody>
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
      </SlideBody>
    </SlideShell>
  );
}

export function NeedValidationSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="need">
      <SlideHeader
        sectionId="need"
        title={t.need.validationTitle}
        lead={t.need.validationLead}
      />
      <SlideBody>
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

        <Callout variant="warning" title={t.common.note}>
          <p>{t.need.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
