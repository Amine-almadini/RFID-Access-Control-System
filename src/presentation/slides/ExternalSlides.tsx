import { ScanLine, ShieldCheck } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Callout } from '../../components/ui/Callout';
import { DataTable } from '../../components/ui/DataTable';
import { InfoCard } from '../../components/ui/InfoCard';
import { useI18n } from '../../i18n';
import { PieuvreDiagramWide } from '../PieuvreDiagramWide';
import {
  SlideBody,
  SlideFootnote,
  SlideGrid,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

export function ExternalEnvironmentSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="external">
      <SlideHeader
        sectionId="external"
        title={t.external.environmentTitle}
        lead={t.external.environmentText}
      />
      <SlideBody>
        <PieuvreDiagramWide />
      </SlideBody>
    </SlideShell>
  );
}

export function ExternalFunctionsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="external">
      <SlideHeader
        sectionId="external"
        title={t.external.functionsTitle}
        lead={t.external.functionsLead}
      />
      <SlideBody>
        <SlideGrid cols={3}>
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
        </SlideGrid>

        <Callout variant="info" title={t.external.distinctionTitle}>
          <p>{t.external.distinctionText}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}

export function ExternalConstraintsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="external">
      <SlideHeader
        sectionId="external"
        title={t.external.constraintsTitle}
        lead={t.external.functionsLead}
      />
      <SlideBody>
        <SlideGrid cols={3}>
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
        </SlideGrid>
      </SlideBody>
    </SlideShell>
  );
}

export function ExternalRequirementsSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="external">
      <SlideHeader
        sectionId="external"
        title={t.external.cdcTitle}
        lead={t.external.cdcLead}
      />
      <SlideBody>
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

        <SlideFootnote>{t.external.cdcNote}</SlideFootnote>
      </SlideBody>
    </SlideShell>
  );
}
