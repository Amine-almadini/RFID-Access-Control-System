import {
  Box,
  CircuitBoard,
  GitBranch,
  Layers,
  Workflow,
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Callout } from '../../components/ui/Callout';
import { DataTable } from '../../components/ui/DataTable';
import { useI18n } from '../../i18n';
import {
  SlideBody,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

const stepIcons = [Layers, CircuitBoard, GitBranch, Box, Workflow];

export function InternalFunctionsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="internal">
      <SlideHeader
        sectionId="internal"
        title={t.internal.title}
        lead={t.internal.lead}
      />
      <SlideBody>
        <div className="method-panel">
          <span className="method-panel__icon" aria-hidden="true">
            <Layers size={24} strokeWidth={1.7} />
          </span>
          <div>
            <h2 className="block-title">{t.internal.methodTitle}</h2>
            <p>{t.internal.methodText}</p>
          </div>
        </div>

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
      </SlideBody>
    </SlideShell>
  );
}

export function InternalStepsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="internal">
      <SlideHeader
        sectionId="internal"
        title={t.internal.stepsTitle}
        lead={t.internal.functionsLead}
      />
      <SlideBody>
        <div className="analysis-steps">
          {t.internal.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? Layers;
            return (
              <article className="analysis-step" key={step.number}>
                <span className="analysis-step__number">{step.number}</span>
                <span className="analysis-step__icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <div className="analysis-step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            );
          })}
        </div>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.internal.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
