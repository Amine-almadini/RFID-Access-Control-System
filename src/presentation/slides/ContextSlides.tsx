import {
  AlertTriangle,
  BookOpen,
  CreditCard,
  DoorOpen,
  FileX,
  HelpCircle,
  KeyRound,
  Radio,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Target,
  Timer,
  UserCheck,
} from 'lucide-react';
import { Callout } from '../../components/ui/Callout';
import { InfoCard } from '../../components/ui/InfoCard';
import { useI18n } from '../../i18n';
import {
  SlideBody,
  SlideGrid,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

const problemIcons = [KeyRound, UserCheck, FileX, Timer];
const rfidIcons = [CreditCard, ScanLine, Radio];

export function SituationScenarioSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="situation">
      <SlideHeader
        sectionId="situation"
        title={t.situation.title}
        lead={t.situation.lead}
      />
      <SlideBody>
        <div className="scenario-panel">
          <span className="scenario-panel__icon" aria-hidden="true">
            <DoorOpen size={28} strokeWidth={1.6} />
          </span>
          <div>
            <h2 className="scenario-panel__title">
              {t.situation.scenarioTitle}
            </h2>
            <p>{t.situation.scenarioText}</p>
          </div>
        </div>

        <div className="deck-split">
          <div className="need-panel">
            <span className="need-panel__icon" aria-hidden="true">
              <ScanLine size={24} strokeWidth={1.7} />
            </span>
            <div>
              <h2 className="block-title">{t.situation.needTitle}</h2>
              <p className="need-panel__text">{t.situation.needText}</p>
            </div>
          </div>

          <div className="question-panel">
            <span className="question-panel__icon" aria-hidden="true">
              <HelpCircle size={24} strokeWidth={1.7} />
            </span>
            <h2 className="question-panel__title">
              {t.situation.questionTitle}
            </h2>
            <p>{t.situation.questionText}</p>
          </div>
        </div>
      </SlideBody>
    </SlideShell>
  );
}

export function SituationProblemsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="situation">
      <SlideHeader
        sectionId="situation"
        title={t.situation.problemTitle}
        lead={t.situation.lead}
      />
      <SlideBody>
        <SlideGrid cols={4}>
          {t.situation.problems.map((problem, index) => {
            const Icon = problemIcons[index] ?? AlertTriangle;
            return (
              <InfoCard key={problem.title} icon={Icon} title={problem.title}>
                <p>{problem.text}</p>
              </InfoCard>
            );
          })}
        </SlideGrid>
      </SlideBody>
    </SlideShell>
  );
}

export function SituationLimitsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="situation">
      <SlideHeader
        sectionId="situation"
        title={t.situation.limitsTitle}
        lead={t.situation.lead}
      />
      <SlideBody>
        <div className="limits-panel">
          <div className="limits-panel__head">
            <span className="limits-panel__icon" aria-hidden="true">
              <ShieldAlert size={22} strokeWidth={1.7} />
            </span>
            <h2 className="block-title">{t.situation.limitsTitle}</h2>
          </div>
          <ul className="limits-list">
            {t.situation.limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </div>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.situation.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}

export function IntroductionDefinitionSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="introduction">
      <SlideHeader
        sectionId="introduction"
        title={t.introduction.title}
        lead={t.introduction.lead}
      />
      <SlideBody>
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

        <SlideGrid cols={3}>
          {t.introduction.rfidPoints.map((point, index) => {
            const Icon = rfidIcons[index] ?? Radio;
            return (
              <InfoCard key={point.title} icon={Icon} title={point.title}>
                <p>{point.text}</p>
              </InfoCard>
            );
          })}
        </SlideGrid>
      </SlideBody>
    </SlideShell>
  );
}

export function IntroductionAccessSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="introduction">
      <SlideHeader
        sectionId="introduction"
        title={t.introduction.accessTermsTitle}
        lead={t.introduction.lead}
      />
      <SlideBody className="deck-intro-merge">
        <div className="deck-intro-merge__column">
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

        <div className="deck-intro-merge__column">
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

          <Callout variant="warning" title={t.introduction.scopeTitle}>
            <p>{t.introduction.scopeText}</p>
          </Callout>
        </div>
      </SlideBody>
    </SlideShell>
  );
}
