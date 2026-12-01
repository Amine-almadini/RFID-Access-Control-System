import { MapPin } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { ImageSlot } from '../../components/ui/ImageSlot';
import {
  componentDefinitions,
  type ComponentId,
} from '../../data/components';
import { useI18n } from '../../i18n';
import {
  SlideBody,
  SlideFootnote,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

function ComponentCard({ id }: { id: ComponentId }) {
  const { t } = useI18n();
  const item = t.components.items[id];
  const definition = componentDefinitions.find((entry) => entry.id === id);

  if (!definition) {
    return null;
  }

  return (
    <article
      className={`component-card${
        definition.optional ? ' component-card--optional' : ''
      }`}
    >
      <div className="component-card__media">
        <ImageSlot imageId={definition.imageId} />
      </div>
      <div className="component-card__body">
        <div className="component-card__head">
          <h3>{item.name}</h3>
          {definition.optional ? (
            <Badge variant="neutral">{t.components.optionalLabel}</Badge>
          ) : null}
        </div>
        <p className="component-card__role">{item.role}</p>
        <p className="component-card__description">{item.description}</p>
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
}

const mainComponents: ComponentId[] = ['arduino', 'rc522', 'card', 'servo'];
const otherComponents: ComponentId[] = [
  'ledGreen',
  'ledRed',
  'buzzer',
  'power',
  'lcd',
];

export function ComponentsMainSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="components">
      <SlideHeader
        sectionId="components"
        title={t.components.title}
        lead={t.components.lead}
      />
      <SlideBody>
        <div className="components-intro">
          <div>
            <h2 className="block-title">{t.components.introTitle}</h2>
            <p>{t.components.introText}</p>
          </div>
          <Badge variant="warning">{t.components.statusNote}</Badge>
        </div>

        <div className="deck-component-grid deck-component-grid--4">
          {mainComponents.map((id) => (
            <ComponentCard key={id} id={id} />
          ))}
        </div>
      </SlideBody>
    </SlideShell>
  );
}

export function ComponentsOtherSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="components">
      <SlideHeader
        sectionId="components"
        title={t.components.moreTitle}
        lead={t.components.lead}
      />
      <SlideBody>
        <div className="deck-component-grid deck-component-grid--5">
          {otherComponents.map((id) => (
            <ComponentCard key={id} id={id} />
          ))}
        </div>

        <SlideFootnote>{t.components.optionalText}</SlideFootnote>
      </SlideBody>
    </SlideShell>
  );
}
