import {
  ArrowRight,
  Check,
  CircuitBoard,
  Code2,
  FlaskConical,
  GitBranch,
  ShieldCheck,
  Target,
  AlertTriangle,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionIntro } from '../components/ui/SectionIntro';

export function ConclusionSection() {
  const { t } = useI18n();
  const skillIcons = [GitBranch, CircuitBoard, Code2, FlaskConical];

  return (
    <section className="section-page" aria-labelledby="conclusion-title">
      <SectionIntro
        number={sectionNumber('conclusion')}
        title={t.conclusion.title}
        lead={t.conclusion.lead}
      />

      <div className="conclusion-grid">
        <article className="conclusion-card">
          <span className="conclusion-card__icon" aria-hidden="true">
            <Target size={22} strokeWidth={1.8} />
          </span>
          <h2>{t.conclusion.problemTitle}</h2>
          <p>{t.conclusion.problemText}</p>
        </article>
        <article className="conclusion-card">
          <span className="conclusion-card__icon" aria-hidden="true">
            <ShieldCheck size={22} strokeWidth={1.8} />
          </span>
          <h2>{t.conclusion.solutionTitle}</h2>
          <p>{t.conclusion.solutionText}</p>
        </article>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.conclusion.functionsTitle}</h2>
        <ul className="check-list">
          {t.conclusion.functions.map((item) => (
            <li key={item}>
              <span className="check-list__icon" aria-hidden="true">
                <Check size={15} strokeWidth={2.2} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.conclusion.skillsTitle}</h2>
        <div className="card-grid card-grid--4">
          {t.conclusion.skills.map((skill, index) => {
            const Icon = skillIcons[index] ?? GitBranch;
            return (
              <InfoCard key={skill.title} icon={Icon} title={skill.title}>
                <p>{skill.text}</p>
              </InfoCard>
            );
          })}
        </div>
      </div>

      <div className="section-block">
        <div className="two-panels">
          <article className="list-panel list-panel--limits">
            <div className="list-panel__head">
              <span className="list-panel__icon" aria-hidden="true">
                <AlertTriangle size={20} strokeWidth={1.8} />
              </span>
              <h2>{t.conclusion.limitsTitle}</h2>
            </div>
            <ul>
              {t.conclusion.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="list-panel list-panel--improvements">
            <div className="list-panel__head">
              <span className="list-panel__icon" aria-hidden="true">
                <ArrowRight
                  size={20}
                  strokeWidth={1.8}
                  className="icon-directional"
                />
              </span>
              <h2>{t.conclusion.improvementsTitle}</h2>
            </div>
            <p className="list-panel__lead">
              {t.conclusion.improvementsLead}
            </p>
            <ul>
              {t.conclusion.improvements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>

      <div className="final-panel">
        <h2>{t.conclusion.finalTitle}</h2>
        <p>{t.conclusion.finalText}</p>
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.conclusion.note}</p>
      </Callout>
    </section>
  );
}
