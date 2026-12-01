import { Cpu, DoorOpen, ScanLine, Send } from 'lucide-react';
import { Callout } from '../../components/ui/Callout';
import { InfoCard } from '../../components/ui/InfoCard';
import { useI18n } from '../../i18n';
import { FunctionalChain } from '../../components/diagrams/FunctionalChain';
import {
  SlideBody,
  SlideGrid,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

const explanationIcons = [ScanLine, Cpu, Send, DoorOpen];

export function ChainOverviewSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="chain">
      <SlideHeader
        sectionId="chain"
        title={t.chain.title}
        lead={t.chain.lead}
      />
      <SlideBody>
        <FunctionalChain />
      </SlideBody>
    </SlideShell>
  );
}

export function ChainExplanationSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="chain">
      <SlideHeader
        sectionId="chain"
        title={t.chain.explanationTitle}
        lead={t.chain.lead}
      />
      <SlideBody>
        <SlideGrid cols={4}>
          {t.chain.explanation.map((item, index) => {
            const Icon = explanationIcons[index] ?? ScanLine;
            return (
              <InfoCard key={item.title} icon={Icon} title={item.title}>
                <p>{item.text}</p>
              </InfoCard>
            );
          })}
        </SlideGrid>

        <Callout variant="info" title={t.chain.actionTitle}>
          <p>{t.chain.actionText}</p>
        </Callout>

        <Callout variant="warning" title={t.common.note}>
          <p>{t.chain.note}</p>
        </Callout>
      </SlideBody>
    </SlideShell>
  );
}
