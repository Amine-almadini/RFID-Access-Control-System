import { Cpu, DoorOpen, ScanLine, Send } from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Callout } from '../components/ui/Callout';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionIntro } from '../components/ui/SectionIntro';
import { FunctionalChain } from '../components/diagrams/FunctionalChain';

export function ChainSection() {
  const { t } = useI18n();
  const explanationIcons = [ScanLine, Cpu, Send, DoorOpen];

  return (
    <section className="section-page" aria-labelledby="chain-title">
      <SectionIntro
        number={sectionNumber('chain')}
        title={t.chain.title}
        lead={t.chain.lead}
      />

      <FunctionalChain />

      <div className="section-block">
        <h2 className="block-title">{t.chain.explanationTitle}</h2>
        <div className="card-grid card-grid--4">
          {t.chain.explanation.map((item, index) => {
            const Icon = explanationIcons[index] ?? ScanLine;
            return (
              <InfoCard key={item.title} icon={Icon} title={item.title}>
                <p>{item.text}</p>
              </InfoCard>
            );
          })}
        </div>
      </div>

      <Callout variant="info" title={t.chain.actionTitle}>
        <p>{t.chain.actionText}</p>
      </Callout>

      <Callout variant="warning" title={t.common.note}>
        <p>{t.chain.note}</p>
      </Callout>
    </section>
  );
}
