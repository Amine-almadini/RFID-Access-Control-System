import { MapPin } from 'lucide-react';
import { componentDefinitions } from '../data/components';
import { sectionNumber } from '../data/sections';
import { useI18n } from '../i18n';
import { Badge } from '../components/ui/Badge';
import { Callout } from '../components/ui/Callout';
import { ImageSlot } from '../components/ui/ImageSlot';
import { SectionIntro } from '../components/ui/SectionIntro';

export function ComponentsSection() {
  const { t } = useI18n();

  return (
    <section className="section-page" aria-labelledby="components-title">
      <SectionIntro
        number={sectionNumber('components')}
        title={t.components.title}
        lead={t.components.lead}
      />

      <div className="components-intro">
        <div>
          <h2 className="block-title">{t.components.introTitle}</h2>
          <p>{t.components.introText}</p>
        </div>
        <Badge variant="warning">{t.components.statusNote}</Badge>
      </div>

      <div className="component-grid">
        {componentDefinitions.map((definition) => {
          const item = t.components.items[definition.id];

          return (
            <article
              className={`component-card${
                definition.optional ? ' component-card--optional' : ''
              }`}
              key={definition.id}
            >
              <div className="component-card__media">
                <ImageSlot imageId={definition.imageId} />
              </div>
              <div className="component-card__body">
                <div className="component-card__head">
                  <h3>{item.name}</h3>
                  {definition.optional ? (
                    <Badge variant="neutral">
                      {t.components.optionalLabel}
                    </Badge>
                  ) : null}
                </div>
                <p className="component-card__role">{item.role}</p>
                <p className="component-card__description">
                  {item.description}
                </p>
                <div className="component-card__place">
                  <MapPin size={15} strokeWidth={1.9} aria-hidden="true" />
                  <div>
                    <span>{t.components.placeLabel}</span>
                    <p>{item.place}</p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="section-block">
        <div className="optional-panel">
          <h2 className="block-title">{t.components.optionalTitle}</h2>
          <p>{t.components.optionalText}</p>
        </div>
      </div>

      <Callout variant="warning" title={t.common.status}>
        <p>{t.components.statusNote}</p>
      </Callout>

      <Callout variant="info" title={t.common.note}>
        <p>{t.components.note}</p>
      </Callout>
    </section>
  );
}
