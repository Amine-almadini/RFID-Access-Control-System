import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  eyebrow?: string;
  className?: string;
}

export function InfoCard({
  icon: Icon,
  title,
  children,
  eyebrow,
  className = '',
}: InfoCardProps) {
  return (
    <article className={`info-card ${className}`.trim()}>
      <span className="info-card__icon" aria-hidden="true">
        <Icon size={19} strokeWidth={1.8} />
      </span>
      {eyebrow ? <p className="info-card__eyebrow">{eyebrow}</p> : null}
      <h3 className="info-card__title">{title}</h3>
      <div className="info-card__text">{children}</div>
    </article>
  );
}
