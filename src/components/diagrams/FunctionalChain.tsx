import {
  ArrowRight,
  Cpu,
  DoorOpen,
  Power,
  RefreshCw,
  ScanLine,
  Send,
  Share2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useI18n } from '../../i18n';

interface ChainBlockProps {
  icon: LucideIcon;
  title: string;
  role: string;
  detail: string;
}

function ChainBlock({ icon: Icon, title, role, detail }: ChainBlockProps) {
  return (
    <div className="chain-block">
      <span className="chain-block__icon" aria-hidden="true">
        <Icon size={19} strokeWidth={1.8} />
      </span>
      <span className="chain-block__title">{title}</span>
      <span className="chain-block__role">{role}</span>
      <span className="chain-block__detail">{detail}</span>
    </div>
  );
}

function ChainArrow() {
  return (
    <span className="chain-arrow" aria-hidden="true">
      <ArrowRight size={20} strokeWidth={1.8} className="icon-directional" />
    </span>
  );
}

export function FunctionalChain() {
  const { t } = useI18n();

  return (
    <div className="chain" role="group" aria-label={t.chain.title}>
      <div className="chain-row">
        <div className="chain-row__label">
          <span className="chain-row__dot" aria-hidden="true" />
          {t.chain.infoTitle}
        </div>
        <div className="chain-row__flow">
          <ChainBlock
            icon={ScanLine}
            title={t.chain.acquire.title}
            role={t.chain.acquire.role}
            detail={t.chain.acquire.detail}
          />
          <ChainArrow />
          <ChainBlock
            icon={Cpu}
            title={t.chain.process.title}
            role={t.chain.process.role}
            detail={t.chain.process.detail}
          />
          <ChainArrow />
          <ChainBlock
            icon={Send}
            title={t.chain.command.title}
            role={t.chain.command.role}
            detail={t.chain.command.detail}
          />
        </div>
      </div>

      <div className="chain-row">
        <div className="chain-row__label">
          <span className="chain-row__dot chain-row__dot--energy" aria-hidden="true" />
          {t.chain.energyTitle}
        </div>
        <div className="chain-row__flow">
          <ChainBlock
            icon={Power}
            title={t.chain.power.title}
            role={t.chain.power.role}
            detail={t.chain.power.detail}
          />
          <ChainArrow />
          <ChainBlock
            icon={Share2}
            title={t.chain.distribute.title}
            role={t.chain.distribute.role}
            detail={t.chain.distribute.detail}
          />
          <ChainArrow />
          <ChainBlock
            icon={RefreshCw}
            title={t.chain.convert.title}
            role={t.chain.convert.role}
            detail={t.chain.convert.detail}
          />
        </div>
      </div>

      <div className="chain-action">
        <span className="chain-action__icon" aria-hidden="true">
          <DoorOpen size={22} strokeWidth={1.8} />
        </span>
        <div className="chain-action__body">
          <h3>{t.chain.act.title}</h3>
          <p>{t.chain.act.detail}</p>
        </div>
        <div className="chain-action__tags" aria-label={t.chain.actionTitle}>
          <span>LED</span>
          <span>Buzzer</span>
          <span>Servomoteur</span>
        </div>
      </div>
    </div>
  );
}
