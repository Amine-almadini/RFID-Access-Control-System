import { ScanLine, ShieldCheck } from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { DataTable } from '../components/ui/DataTable';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionIntro } from '../components/ui/SectionIntro';
import { PieuvreDiagram } from '../components/diagrams/PieuvreDiagram';

export function ExternalSection() {
  const { t } = useI18n();

  return (
    <section className="section-page" aria-labelledby="external-title">
      <SectionIntro
        number={sectionNumber('external')}
        title={t.external.title}
        lead={t.external.lead}
      />

      <PieuvreDiagram />

      <div className="section-block">
        <h2 className="block-title">{t.external.functionsTitle}</h2>
        <p className="block-lead">{t.external.functionsLead}</p>

        <div className="function-grid">
          {t.external.fp.map((item) => (
            <InfoCard
              key={item.ref}
              icon={ScanLine}
              eyebrow={item.ref}
              title={item.title}
            >
              <p>{item.text}</p>
            </InfoCard>
          ))}
        </div>

        <div className="function-grid function-grid--constraints">
          {t.external.fc.map((item) => (
            <InfoCard
              key={item.ref}
              icon={ShieldCheck}
              eyebrow={item.ref}
              title={item.title}
            >
              <p>{item.text}</p>
            </InfoCard>
          ))}
        </div>
      </div>

      <Callout variant="info" title={t.external.distinctionTitle}>
        <p>{t.external.distinctionText}</p>
      </Callout>

      <div className="section-block">
        <h2 className="block-title">{t.external.cdcTitle}</h2>
        <p className="block-lead">{t.external.cdcLead}</p>

        <DataTable
          caption={t.external.cdcTitle}
          hint={t.common.tableHint}
          rows={t.external.cdcRows}
          getRowKey={(row) => row.ref}
          columns={[
            {
              header: t.external.cdcColumns.ref,
              className: 'cell-ref',
              render: (row) => (
                <Badge
                  variant={row.ref.startsWith('FP') ? 'blue' : 'neutral'}
                >
                  {row.ref}
                </Badge>
              ),
            },
            {
              header: t.external.cdcColumns.designation,
              render: (row) => row.designation,
            },
            {
              header: t.external.cdcColumns.criteria,
              render: (row) => row.criteria,
            },
            {
              header: t.external.cdcColumns.level,
              render: (row) => row.level,
            },
            {
              header: t.external.cdcColumns.flexibility,
              className: 'cell-flexibility',
              render: (row) => row.flexibility,
            },
          ]}
        />

        <div className="cdc-legend">
          <h3>{t.external.cdcLegendTitle}</h3>
          <p>{t.external.cdcLegend}</p>
        </div>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.external.cdcNote}</p>
        </Callout>
      </div>
    </section>
  );
}
