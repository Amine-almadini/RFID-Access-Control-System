import {
  AlertTriangle,
  ArrowRight,
  Check,
  CircuitBoard,
  Code2,
  FlaskConical,
  GitBranch,
  ShieldCheck,
  Target,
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

const skillIcons = [GitBranch, CircuitBoard, Code2, FlaskConical];

export function ConclusionOverviewSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="conclusion">
      <SlideHeader
        sectionId="conclusion"
        title={t.conclusion.title}
        lead={t.conclusion.lead}
      />
      <SlideBody>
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

        <div className="deck-panel">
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
      </SlideBody>
    </SlideShell>
  );
}

export function ConclusionSkillsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="conclusion">
      <SlideHeader
        sectionId="conclusion"
        title={t.conclusion.skillsTitle}
        lead={t.conclusion.lead}
      />
      <SlideBody>
        <div className="deck-split deck-split--wide">
          <SlideGrid cols={2}>
            {t.conclusion.skills.map((skill, index) => {
              const Icon = skillIcons[index] ?? GitBranch;
              return (
                <InfoCard key={skill.title} icon={Icon} title={skill.title}>
                  <p>{skill.text}</p>
                </InfoCard>
              );
            })}
          </SlideGrid>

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
        </div>
      </SlideBody>
    </SlideShell>
  );
}

export function ConclusionPerspectivesSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="conclusion">
      <SlideHeader
        sectionId="conclusion"
        title={t.conclusion.improvementsTitle}
        lead={t.conclusion.improvementsLead}
      />
      <SlideBody>
        <div className="deck-split">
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
            <ul>
              {t.conclusion.improvements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <div className="final-panel">
            <h2>{t.conclusion.finalTitle}</h2>
            <p>{t.conclusion.finalText}</p>
          </div>
        </div>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.conclusion.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
