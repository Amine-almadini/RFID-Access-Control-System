import type { ReactNode } from 'react';

interface DiagramFrameProps {
  title: string;
  description?: string;
  hint: string;
  legend?: ReactNode;
  children: ReactNode;
  className?: string;
}

export function DiagramFrame({
  title,
  description,
  hint,
  legend,
  children,
  className = '',
}: DiagramFrameProps) {
  return (
    <figure className={`diagram-frame ${className}`.trim()}>
      <figcaption className="diagram-frame__caption">
        <span className="diagram-frame__title">{title}</span>
        {description ? (
          <span className="diagram-frame__description">{description}</span>
        ) : null}
      </figcaption>
      <div className="diagram-scroll">{children}</div>
      <div className="diagram-frame__footer">
        {legend ? <div className="diagram-legend">{legend}</div> : null}
        <p className="diagram-hint">{hint}</p>
      </div>
    </figure>
  );
}
