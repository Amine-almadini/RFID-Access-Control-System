import { useI18n } from '../../i18n';

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__identity">
          <p className="site-footer__project">{t.footer.project}</p>
          <p className="site-footer__subject">{t.footer.subject}</p>
        </div>
        <p className="site-footer__note">{t.footer.note}</p>
        <p className="site-footer__diagrams">{t.footer.diagrams}</p>
      </div>
    </footer>
  );
}
