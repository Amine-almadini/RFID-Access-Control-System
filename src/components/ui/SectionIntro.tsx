interface SectionIntroProps {
  number: string;
  title: string;
  lead: string;
}

export function SectionIntro({ number, title, lead }: SectionIntroProps) {
  return (
    <header className="section-intro">
      <div className="section-intro__meta">
        <span className="section-intro__number">{number}</span>
        <span className="section-intro__rule" aria-hidden="true" />
        <span className="section-intro__kicker">PE · 1STE</span>
      </div>
      <h1 className="section-intro__title">{title}</h1>
      <p className="section-intro__lead">{lead}</p>
    </header>
  );
}
