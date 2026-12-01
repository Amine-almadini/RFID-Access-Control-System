import {
  ArrowRight,
  Clock,
  GraduationCap,
  Radio,
  Users,
} from 'lucide-react';
import { ImageSlot } from '../../components/ui/ImageSlot';
import { teamMembers } from '../../data/team';
import { useI18n } from '../../i18n';
import { SlideShell } from '../SlideKit';

export function CoverSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="home" variant="cover">
      <div className="cover">
        <div className="cover__content">
          <p className="eyebrow cover__eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {t.home.eyebrow}
          </p>
          <h1 className="cover__title">{t.meta.title}</h1>
          <p className="cover__lead">{t.home.lead}</p>
          <p className="cover__description">{t.home.description}</p>

          <ul className="cover__meta">
            <li>
              <GraduationCap size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{t.meta.subject}</span>
              <strong>{t.meta.levelShort}</strong>
            </li>
            <li>
              <Clock size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{t.home.metaDuration}</span>
              <strong>{t.meta.presentationDuration}</strong>
            </li>
            <li>
              <Radio size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>RFID</span>
              <strong>13,56 MHz</strong>
            </li>
          </ul>

          <div className="cover__members">
            <p className="cover__members-label">
              <Users size={16} strokeWidth={1.8} aria-hidden="true" />
              {t.home.membersLabel}
            </p>
            <ul>
              {teamMembers.map((member, index) => (
                <li key={member}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {member}
                </li>
              ))}
            </ul>
          </div>

          <p className="cover__hint">
            {t.common.next}
            <ArrowRight
              size={18}
              strokeWidth={2}
              className="icon-directional"
              aria-hidden="true"
            />
            <span>{t.presentation.keyboardHint}</span>
          </p>
        </div>

        <div className="cover__visual">
          <ImageSlot imageId="hero" priority />
          <div className="cover__scope">
            <p>{t.home.scopeTitle}</p>
            <span>{t.home.scopeText}</span>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
