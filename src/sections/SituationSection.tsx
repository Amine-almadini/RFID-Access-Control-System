import {
  AlertTriangle,
  DoorOpen,
  FileX,
  HelpCircle,
  KeyRound,
  ScanLine,
  ShieldAlert,
  Timer,
  UserCheck,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionIntro } from '../components/ui/SectionIntro';

export function SituationSection() {
  const { t } = useI18n();
  const problemIcons = [KeyRound, UserCheck, FileX, Timer];

  return (
    <section className="section-page" aria-labelledby="situation-title">
      <SectionIntro
        number={sectionNumber('situation')}
        title={t.situation.title}
        lead={t.situation.lead}
      />

      <div className="scenario-panel">
        <span className="scenario-panel__icon" aria-hidden="true">
          <DoorOpen size={28} strokeWidth={1.6} />
        </span>
        <div>
          <h2 className="scenario-panel__title">{t.situation.scenarioTitle}</h2>
          <p>{t.situation.scenarioText}</p>
        </div>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.situation.problemTitle}</h2>
        <div className="card-grid card-grid--4">
          {t.situation.problems.map((problem, index) => {
            const Icon = problemIcons[index] ?? AlertTriangle;
            return (
              <InfoCard key={problem.title} icon={Icon} title={problem.title}>
                <p>{problem.text}</p>
              </InfoCard>
            );
          })}
        </div>
      </div>

      <div className="section-block">
        <div className="split-panel">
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
      </div>

      <div className="section-block">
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
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.situation.note}</p>
      </Callout>
    </section>
  );
}
