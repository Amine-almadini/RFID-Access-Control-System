import {
  CheckCircle2,
  Code2,
  XCircle,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { buildArduinoCode } from '../data/arduinoCode';
import { useI18n } from '../i18n';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { DataTable } from '../components/ui/DataTable';
import { ImageSlot } from '../components/ui/ImageSlot';
import { SectionIntro } from '../components/ui/SectionIntro';

export function SimulationSection() {
  const { t } = useI18n();
  const code = buildArduinoCode(t.simulation.codeComments).join('\n');

  return (
    <section className="section-page" aria-labelledby="simulation-title">
      <SectionIntro
        number={sectionNumber('simulation')}
        title={t.simulation.title}
        lead={t.simulation.lead}
      />

      <div className="simulation-status">
        <span>{t.simulation.statusLabel}</span>
        <Badge variant="warning">{t.simulation.statusValue}</Badge>
      </div>

      <div className="proteus-panel">
        <div className="proteus-panel__media">
          <ImageSlot imageId="proteus" />
        </div>
        <div className="proteus-panel__body">
          <h2 className="block-title">{t.simulation.proteusTitle}</h2>
          <p>{t.simulation.proteusText}</p>
          <Callout variant="warning" title={t.common.note}>
            <p>{t.simulation.proteusNote}</p>
          </Callout>
        </div>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.simulation.circuitTitle}</h2>
        <p className="block-lead">{t.simulation.circuitLead}</p>
        <DataTable
          caption={t.simulation.circuitTitle}
          hint={t.common.tableHint}
          rows={t.simulation.connections}
          getRowKey={(row) => `${row.from}-${row.to}`}
          columns={[
            {
              header: t.simulation.connectionsColumns.from,
              className: 'cell-ref',
              render: (row) => <code>{row.from}</code>,
            },
            {
              header: t.simulation.connectionsColumns.to,
              render: (row) => row.to,
            },
            {
              header: t.simulation.connectionsColumns.note,
              render: (row) => row.note,
            },
          ]}
        />
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.simulation.codeTitle}</h2>
        <p className="block-lead">{t.simulation.codeLead}</p>

        <div className="code-layout">
          <div className="code-panel">
            <div className="code-panel__head">
              <span className="code-panel__language">
                <Code2 size={16} strokeWidth={1.9} aria-hidden="true" />
                Arduino C++
              </span>
              <Badge variant="warning">{t.simulation.codeStatus}</Badge>
            </div>
            <pre className="code-block" dir="ltr">
              <code>{code}</code>
            </pre>
            <p className="code-panel__note">{t.simulation.codeNote}</p>
          </div>

          <div className="code-steps">
            <h3>{t.simulation.stepsTitle}</h3>
            <ol>
              {t.simulation.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="code-steps__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h4>{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="section-block">
        <h2 className="block-title">{t.simulation.resultTitle}</h2>
        <p className="block-lead">{t.simulation.resultLead}</p>
        <div className="result-grid">
          <article className="result-card result-card--authorized">
            <CheckCircle2 size={22} strokeWidth={1.9} aria-hidden="true" />
            <h3>{t.simulation.resultAuthorizedTitle}</h3>
            <p>{t.simulation.resultAuthorizedText}</p>
          </article>
          <article className="result-card result-card--denied">
            <XCircle size={22} strokeWidth={1.9} aria-hidden="true" />
            <h3>{t.simulation.resultDeniedTitle}</h3>
            <p>{t.simulation.resultDeniedText}</p>
          </article>
        </div>
      </div>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.simulation.note}</p>
      </Callout>
    </section>
  );
}
