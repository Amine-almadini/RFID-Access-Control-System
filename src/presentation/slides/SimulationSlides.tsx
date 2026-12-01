import { CheckCircle2, Code2, XCircle } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Callout } from '../../components/ui/Callout';
import { DataTable } from '../../components/ui/DataTable';
import { ImageSlot } from '../../components/ui/ImageSlot';
import { buildArduinoCode } from '../../data/arduinoCode';
import { useI18n } from '../../i18n';
import { SlideBody, SlideHeader, SlideShell } from '../SlideKit';

export function SimulationProteusSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="simulation">
      <SlideHeader
        sectionId="simulation"
        title={t.simulation.title}
        lead={t.simulation.lead}
      />
      <SlideBody>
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
      </SlideBody>
    </SlideShell>
  );
}

export function SimulationCircuitSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="simulation">
      <SlideHeader
        sectionId="simulation"
        title={t.simulation.circuitTitle}
        lead={t.simulation.circuitLead}
      />
      <SlideBody>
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
      </SlideBody>
    </SlideShell>
  );
}

export function SimulationCodeSlide() {
  const { t } = useI18n();
  const lines = buildArduinoCode(t.simulation.codeComments);
  const half = Math.ceil(lines.length / 2);

  return (
    <SlideShell sectionId="simulation">
      <SlideHeader
        sectionId="simulation"
        title={t.simulation.codeTitle}
        lead={t.simulation.codeLead}
      />
      <SlideBody>
        <div className="deck-code">
          <div className="deck-code__panel">
            <div className="deck-code__head">
              <span className="code-panel__language">
                <Code2 size={16} strokeWidth={1.9} aria-hidden="true" />
                Arduino C++
              </span>
              <Badge variant="warning">{t.simulation.codeStatus}</Badge>
            </div>

            <div className="deck-code__columns" dir="ltr">
              <pre className="code-block">
                <code>{lines.slice(0, half).join('\n')}</code>
              </pre>
              <pre className="code-block">
                <code>{lines.slice(half).join('\n')}</code>
              </pre>
            </div>

            <p className="deck-code__note">{t.simulation.codeNote}</p>
          </div>

          <div className="deck-code__steps">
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
      </SlideBody>
    </SlideShell>
  );
}

export function SimulationResultsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="simulation">
      <SlideHeader
        sectionId="simulation"
        title={t.simulation.resultTitle}
        lead={t.simulation.resultLead}
      />
      <SlideBody>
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

        <Callout variant="warning" title={t.common.note}>
          <p>{t.simulation.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
