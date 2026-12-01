import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Layers,
  Play,
  Radio,
  Users,
  Clock,
} from 'lucide-react';
import { teamMembers } from '../data/team';
import { useI18n } from '../i18n';
import { useNavigation } from '../navigation/NavigationContext';
import { ImageSlot } from '../components/ui/ImageSlot';

export function HomeSection() {
  const { t } = useI18n();
  const { goTo, setMode, openMenu, closeMenu } = useNavigation();

  const startPresentation = () => {
    closeMenu();
    goTo('home');
    setMode('presentation');
  };

  const explore = () => {
    setMode('exploration');
    openMenu();
  };

  return (
    <section className="hero-section" aria-labelledby="home-title">
      <div className="hero">
        <div className="hero__content">
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {t.home.eyebrow}
          </p>
          <h1 className="hero__title" id="home-title">
            {t.home.title}
          </h1>
          <p className="hero__lead">{t.home.lead}</p>
          <p className="hero__description">{t.home.description}</p>

          <div className="hero__actions">
            <button
              type="button"
              className="button button--primary button--lg"
              onClick={startPresentation}
            >
              <Play size={18} strokeWidth={2} aria-hidden="true" />
              <span>{t.home.start}</span>
              <ArrowRight
                size={18}
                strokeWidth={2}
                className="icon-directional"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              className="button button--secondary button--lg"
              onClick={explore}
            >
              <Compass size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>{t.home.explore}</span>
            </button>
          </div>

          <dl className="hero__meta">
            <div>
              <dt>
                <BookOpen size={15} strokeWidth={1.8} aria-hidden="true" />
                {t.home.metaSubject}
              </dt>
              <dd>{t.meta.subject}</dd>
            </div>
            <div>
              <dt>
                <GraduationCap size={15} strokeWidth={1.8} aria-hidden="true" />
                {t.home.metaLevel}
              </dt>
              <dd>{t.meta.levelShort}</dd>
            </div>
            <div>
              <dt>
                <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                {t.home.metaDuration}
              </dt>
              <dd>{t.meta.presentationDuration}</dd>
            </div>
            <div>
              <dt>
                <Layers size={15} strokeWidth={1.8} aria-hidden="true" />
                {t.home.metaSections}
              </dt>
              <dd>{t.home.metaSectionsValue}</dd>
            </div>
          </dl>
        </div>

        <div className="hero__visual">
          <ImageSlot imageId="hero" priority />
          <span className="hero__visual-tag">
            <Radio size={14} strokeWidth={1.8} aria-hidden="true" />
            RFID · 13,56 MHz
          </span>
        </div>
      </div>

      <div className="hero__lower">
        <div className="hero__members">
          <p className="hero__members-label">
            <Users size={16} strokeWidth={1.8} aria-hidden="true" />
            {t.home.membersLabel}
          </p>
          <ul>
            {teamMembers.map((member, index) => (
              <li key={member}>
                <span className="hero__member-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{member}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__scope">
          <p className="hero__scope-title">{t.home.scopeTitle}</p>
          <p>{t.home.scopeText}</p>
        </div>
      </div>

      <p className="hero__note">{t.home.note}</p>
    </section>
  );
}
