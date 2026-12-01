import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'blue'
  | 'dark'
  | 'neutral'
  | 'warning'
  | 'success'
  | 'danger'
  | 'outline';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({
  children,
  variant = 'blue',
  className = '',
}: BadgeProps) {
  return (
    <span className={`badge badge--${variant} ${className}`.trim()}>
      {children}
    </span>
  );
}
