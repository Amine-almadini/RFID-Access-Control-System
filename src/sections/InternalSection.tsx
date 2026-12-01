import {
  ArrowRight,
  Box,
  CircuitBoard,
  GitBranch,
  Layers,
  Workflow,
} from 'lucide-react';
import {
  internalAnalysisTargets,
  sectionNumber,
} from '../data/sections';
import { useI18n } from '../i18n';
import { useNavigation } from '../navigation/NavigationContext';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { DataTable } from '../components/ui/DataTable';
import { SectionIntro } from '../components/ui/SectionIntro';

const stepIcons = [Layers, CircuitBoard, GitBranch, Box, Workflow];

export function InternalSection() {
  const { t } = useI18n();
  const { goTo } = useNavigation();

  return (
    <section className="section-page" aria-labelledby="internal-title">
      <SectionIntro
        number={sectionNumber('internal')}
        title={t.internal.title}
        lead={t.internal.lead}
      />

      <div className="method-panel">
        <span className="method-panel__icon" aria-hidden="true">
          <Layers size={24} strokeWidth={1.7} />
        </span>
        <div>
          <h2 className="block-title">{t.internal.methodTitle}</h2>
          <p>{t.internal.methodText}</p>
        </div>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.internal.functionsTitle}</h2>
        <p className="block-lead">{t.internal.functionsLead}</p>
        <DataTable
          caption={t.internal.functionsTitle}
          hint={t.common.tableHint}
          rows={t.internal.functions}
          getRowKey={(row) => row.ref}
          columns={[
            {
              header: t.internal.columns.ref,
              className: 'cell-ref',
              render: (row) => <Badge variant="blue">{row.ref}</Badge>,
            },
            {
              header: t.internal.columns.function,
              render: (row) => row.title,
            },
            {
              header: t.internal.columns.role,
              render: (row) => row.role,
            },
            {
              header: t.internal.columns.solution,
              render: (row) => row.solution,
            },
            {
              header: t.internal.columns.element,
              render: (row) => row.element,
            },
          ]}
        />
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.internal.stepsTitle}</h2>
        <div className="analysis-steps">
          {t.internal.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? Layers;
            const target = internalAnalysisTargets[index];
            const isCurrent = target === 'internal';

            return (
              <article className="analysis-step" key={step.number}>
                <span className="analysis-step__number">{step.number}</span>
                <span className="analysis-step__icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <div className="analysis-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  {isCurrent ? (
                    <Badge variant="neutral">{t.header.currentSection}</Badge>
                  ) : (
                    <button
                      type="button"
                      className="text-link"
                      onClick={() => goTo(target)}
                    >
                      {t.common.seeSection}
                      <ArrowRight
                        size={15}
                        strokeWidth={2}
                        className="icon-directional"
                        aria-hidden="true"
                      />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.internal.note}</p>
      </Callout>
    </section>
  );
}
