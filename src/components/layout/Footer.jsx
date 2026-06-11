import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { NAV_LINK_KEYS, COMPANY, SOCIAL_LINKS } from '../../utils/constants';

const socialIcons = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  tiktok: FaTiktok,
  youtube: FaYoutube,
};

export default function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  const tourLinks = [
    { key: 'issykKul', path: '/tours' },
    { key: 'sonKul', path: '/tours' },
    { key: 'alaArcha', path: '/tours' },
    { key: 'horseRiding', path: '/tours' },
  ];

  return (
    <footer className="bg-text text-white">
      <div className="container-custom section-padding !pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">P</span>
              </div>
              <span className="font-display font-bold text-xl">{t('brand.name')}</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-4">{t('footer.description')}</p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = socialIcons[social.id];
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-lg bg-gradient-to-br ${social.color} flex items-center justify-center hover:opacity-90 transition-opacity`}
                    aria-label={t(`social.${social.id}`)}
                  >
                    {Icon && <Icon className="w-5 h-5" />}
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {NAV_LINK_KEYS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-primary transition-colors"
                  >
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/favorites" className="text-slate-400 hover:text-primary transition-colors">
                  {t('nav.favorites')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.popularTours')}</h4>
            <ul className="space-y-2 text-slate-400">
              {tourLinks.map((link) => (
                <li key={link.key}>
                  <Link to={link.path} className="hover:text-primary transition-colors">
                    {t(`footer.tourLinks.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">{t('footer.contactTitle')}</h4>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href={`tel:${COMPANY.phone.replace(/\s/g, '')}`} className="hover:text-primary transition-colors">
                  {t('footer.phone')}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-primary transition-colors">
                  {t('footer.email')}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
          <p>
            &copy; {currentYear} {t('brand.name')}. {t('footer.copyright')}
          </p>
          <div className="flex gap-6">
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">
              {t('footer.privacy')}
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-primary transition-colors">
              {t('footer.terms')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
