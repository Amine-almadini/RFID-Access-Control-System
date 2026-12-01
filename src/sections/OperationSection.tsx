import {
  CheckCircle2,
  CreditCard,
  Cpu,
  DoorOpen,
  GitBranch,
  Lightbulb,
  ListChecks,
  ScanLine,
  XCircle,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { SectionIntro } from '../components/ui/SectionIntro';
import { RfidDemo } from '../components/demo/RfidDemo';

const stepIcons = [
  CreditCard,
  ScanLine,
  Cpu,
  ListChecks,
  GitBranch,
  Lightbulb,
  DoorOpen,
];

export function OperationSection() {
  const { t } = useI18n();

  return (
    <section className="section-page" aria-labelledby="operation-title">
      <SectionIntro
        number={sectionNumber('operation')}
        title={t.operation.title}
        lead={t.operation.lead}
      />

      <ol className="timeline">
        {t.operation.steps.map((step, index) => {
          const Icon = stepIcons[index] ?? ScanLine;
          return (
            <li className="timeline__item" key={step.number}>
              <span className="timeline__number">{step.number}</span>
              <div className="timeline__body">
                <div className="timeline__head">
                  <span className="timeline__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <h2>{step.title}</h2>
                </div>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="section-block">
        <h2 className="block-title">{t.operation.decisionTitle}</h2>
        <div className="decision-grid">
          <article className="decision-card decision-card--authorized">
            <span className="decision-card__icon" aria-hidden="true">
              <CheckCircle2 size={22} strokeWidth={1.9} />
            </span>
            <h3>{t.operation.authorizedTitle}</h3>
            <p>{t.operation.authorizedText}</p>
          </article>
          <article className="decision-card decision-card--denied">
            <span className="decision-card__icon" aria-hidden="true">
              <XCircle size={22} strokeWidth={1.9} />
            </span>
            <h3>{t.operation.deniedTitle}</h3>
            <p>{t.operation.deniedText}</p>
          </article>
        </div>
      </div>

      <Callout variant="warning" title={t.operation.identityTitle}>
        <p>{t.operation.identityText}</p>
      </Callout>

      <RfidDemo />
    </section>
  );
}
