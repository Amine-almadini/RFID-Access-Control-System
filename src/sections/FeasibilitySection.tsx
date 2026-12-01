import {
  ArrowRight,
  FileText,
  Gauge,
  GraduationCap,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { useNavigation } from '../navigation/NavigationContext';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { SectionIntro } from '../components/ui/SectionIntro';

export function FeasibilitySection() {
  const { t } = useI18n();
  const { goTo } = useNavigation();
  const axisIcons = [Gauge, FileText, GraduationCap];

  return (
    <section className="section-page" aria-labelledby="feasibility-title">
      <SectionIntro
        number={sectionNumber('feasibility')}
        title={t.feasibility.title}
        lead={t.feasibility.lead}
      />

      <div className="feasibility-steps">
        {t.feasibility.steps.map((step) => (
          <article className="feasibility-step" key={step.number}>
            <span className="feasibility-step__number">{step.number}</span>
            <div className="feasibility-step__body">
              <h2>{step.title}</h2>
              <p>{step.text}</p>
              <p className="feasibility-step__deliverable">
                {step.deliverable}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="feasibility-link">
        <p>{t.feasibility.stepsNote}</p>
        <button
          type="button"
          className="text-link"
          onClick={() => goTo('external')}
        >
          {t.common.seeSection}: {t.nav.items.external}
          <ArrowRight
            size={16}
            strokeWidth={2}
            className="icon-directional"
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.feasibility.axesTitle}</h2>
        <div className="card-grid card-grid--3">
          {t.feasibility.axes.map((axis, index) => {
            const Icon = axisIcons[index] ?? Gauge;
            return (
              <article className="axis-card" key={axis.title}>
                <span className="axis-card__icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                <h3>{axis.title}</h3>
                <Badge variant={index === 1 ? 'warning' : 'blue'}>
                  {axis.status}
                </Badge>
                <p>{axis.text}</p>
              </article>
            );
          })}
        </div>
      </div>

      <Callout variant="info" title={t.feasibility.conclusionTitle}>
        <p>{t.feasibility.conclusionText}</p>
      </Callout>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.feasibility.note}</p>
      </Callout>
    </section>
  );
}
