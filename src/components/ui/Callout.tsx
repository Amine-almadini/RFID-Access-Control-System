import { AlertTriangle, Info } from 'lucide-react';
import type { ReactNode } from 'react';

interface CalloutProps {
  title?: string;
  children: ReactNode;
  variant?: 'info' | 'warning' | 'neutral';
}

export function Callout({
  title,
  children,
  variant = 'info',
}: CalloutProps) {
  const Icon = variant === 'warning' ? AlertTriangle : Info;

  return (
    <div className={`callout callout--${variant}`} role="note">
      <span className="callout__icon" aria-hidden="true">
        <Icon size={18} strokeWidth={1.8} />
      </span>
      <div className="callout__body">
        {title ? <p className="callout__title">{title}</p> : null}
        <div className="callout__text">{children}</div>
      </div>
    </div>
  );
}
