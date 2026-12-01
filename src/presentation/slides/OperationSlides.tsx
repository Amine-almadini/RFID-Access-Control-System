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
import { Callout } from '../../components/ui/Callout';
import { RfidDemo } from '../../components/demo/RfidDemo';
import { useI18n } from '../../i18n';
import {
  SlideBody,
  SlideFootnote,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

const stepIcons = [
  CreditCard,
  ScanLine,
  Cpu,
  ListChecks,
  GitBranch,
  Lightbulb,
  DoorOpen,
];

export function OperationStepsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="operation">
      <SlideHeader
        sectionId="operation"
        title={t.operation.title}
        lead={t.operation.lead}
      />
      <SlideBody>
        <ol className="deck-timeline">
          {t.operation.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? ScanLine;
            return (
              <li className="deck-timeline__item" key={step.number}>
                <span className="deck-timeline__number">{step.number}</span>
                <div className="deck-timeline__body">
                  <h3>
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    {step.title}
                  </h3>
                  <p>{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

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
      </SlideBody>
    </SlideShell>
  );
}

export function OperationDemoSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="operation">
      <SlideHeader
        sectionId="operation"
        title={t.operation.demo.title}
        lead={t.operation.demo.lead}
      />
      <SlideBody>
        <Callout variant="warning" title={t.operation.identityTitle}>
          <p>{t.operation.identityText}</p>
        </Callout>

        <RfidDemo />

        <SlideFootnote>{t.operation.demo.disclaimer}</SlideFootnote>
      </SlideBody>
    </SlideShell>
  );
}
