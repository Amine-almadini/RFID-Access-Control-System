import type { ReactNode } from 'react';
import { sectionNumber, type SectionId } from '../data/sections';
import { useI18n } from '../i18n';

type SlideVariant = 'default' | 'cover' | 'diagram' | 'end';

interface SlideShellProps {
  sectionId: SectionId;
  children: ReactNode;
  variant?: SlideVariant;
  className?: string;
}

export function SlideShell({
  sectionId,
  children,
  variant = 'default',
  className = '',
}: SlideShellProps) {
  const { t } = useI18n();

  return (
    <section
      className={`slide slide--${variant} ${className}`.trim()}
      aria-label={t.nav.items[sectionId]}
    >
      <div className="slide__decor" aria-hidden="true">
        <span className="slide__decor-grid" />
        <span className="slide__decor-glow" />
      </div>
      {children}
      <footer className="slide__footer">
        <span className="slide__footer-project">{t.meta.title}</span>
        <span className="slide__footer-meta">
          {t.meta.subject} · {t.meta.levelShort}
        </span>
      </footer>
    </section>
  );
}

interface SlideHeaderProps {
  sectionId: SectionId;
  title: string;
  lead?: string;
  aside?: ReactNode;
  titleId?: string;
}

export function SlideHeader({
  sectionId,
  title,
  lead,
  aside,
  titleId = 'slide-title',
}: SlideHeaderProps) {
  const { t } = useI18n();

  return (
    <header className="slide__header">
      <p className="slide__eyebrow">
        <span className="slide__eyebrow-num">{sectionNumber(sectionId)}</span>
        <span className="slide__eyebrow-rule" aria-hidden="true" />
        <span className="slide__eyebrow-section">{t.nav.items[sectionId]}</span>
        {aside ? <span className="slide__eyebrow-aside">{aside}</span> : null}
        <span className="slide__eyebrow-brand">PE · 1STE</span>
      </p>
      <h1 className="slide__title" id={titleId}>
        {title}
      </h1>
      {lead ? <p className="slide__lead">{lead}</p> : null}
    </header>
  );
}

export function SlideBody({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`slide__body ${className}`.trim()}>{children}</div>;
}

export function SlideGrid({
  cols,
  children,
  className = '',
}: {
  cols: 2 | 3 | 4 | 5;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`slide-grid slide-grid--${cols} ${className}`.trim()}>
      {children}
    </div>
  );
}

export function SlideSection({
  title,
  children,
  className = '',
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`slide-section ${className}`.trim()}>
      <h2 className="slide-section__title">{title}</h2>
      {children}
    </div>
  );
}

export function SlideRefList({
  items,
  className = '',
}: {
  items: ReadonlyArray<{ ref: string; title: string; text: string }>;
  className?: string;
}) {
  return (
    <ul className={`slide-ref-list ${className}`.trim()}>
      {items.map((item) => (
        <li key={item.ref}>
          <span className="slide-ref-list__ref">{item.ref}</span>
          <div className="slide-ref-list__body">
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function SlideFootnote({ children }: { children: ReactNode }) {
  return <p className="slide-footnote">{children}</p>;
}

export function SlideDiagram({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`slide-diagram ${className}`.trim()}>{children}</div>
  );
}
