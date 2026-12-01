import {
  BookOpen,
  GraduationCap,
  Home,
  Users,
} from 'lucide-react';
import { sectionNumber } from '../data/sections';
import { teamMembers } from '../data/team';
import { useI18n } from '../i18n';
import { useNavigation } from '../navigation/NavigationContext';
import { SectionIntro } from '../components/ui/SectionIntro';

export function TeamSection() {
  const { t } = useI18n();
  const { goTo } = useNavigation();

  return (
    <section className="section-page" aria-labelledby="team-title">
      <SectionIntro
        number={sectionNumber('team')}
        title={t.team.title}
        lead={t.team.lead}
      />

      <div className="team-project">
        <div className="team-project__item">
          <span className="team-project__icon" aria-hidden="true">
            <BookOpen size={18} strokeWidth={1.8} />
          </span>
          <div>
            <span>{t.team.projectLabel}</span>
            <p>{t.meta.title}</p>
          </div>
        </div>
        <div className="team-project__item">
          <span className="team-project__icon" aria-hidden="true">
            <GraduationCap size={18} strokeWidth={1.8} />
          </span>
          <div>
            <span>{t.team.subjectLabel}</span>
            <p>{t.meta.subject}</p>
          </div>
        </div>
        <div className="team-project__item">
          <span className="team-project__icon" aria-hidden="true">
            <Users size={18} strokeWidth={1.8} />
          </span>
          <div>
            <span>{t.team.levelLabel}</span>
            <p>{t.meta.levelShort}</p>
          </div>
        </div>
      </div>

      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <article className="team-card" key={member}>

            <span className="team-card__number">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="team-card__line" aria-hidden="true" />
            <h2>{member}</h2>
            <p>{t.team.memberLabel}</p>
          </article>
        ))}
      </div>

      <div className="team-closing">
        <p className="team-closing__thanks">{t.team.thanks}</p>
        <p className="team-closing__questions">{t.team.questions}</p>
        <button
          type="button"
          className="button button--primary"
          onClick={() => goTo('home')}
        >
          <Home size={17} strokeWidth={1.9} aria-hidden="true" />
          {t.team.backHome}
        </button>
      </div>

      <p className="team-note">{t.team.note}</p>
    </section>
  );
}
