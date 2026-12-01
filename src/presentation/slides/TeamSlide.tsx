import { BookOpen, GraduationCap, Users } from 'lucide-react';
import { teamMembers } from '../../data/team';
import { useI18n } from '../../i18n';
import {
  SlideBody,
  SlideFootnote,
  SlideHeader,
  SlideShell,
} from '../SlideKit';

export function TeamSlide() {
  const { t } = useI18n();

  return (
    <SlideShell sectionId="team" variant="end">
      <SlideHeader
        sectionId="team"
        title={t.team.title}
        lead={t.team.lead}
      />
      <SlideBody>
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
        </div>

        <SlideFootnote>{t.team.note}</SlideFootnote>
      </SlideBody>
    </SlideShell>
  );
}
