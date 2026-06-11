import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi';
import { usePageSEO } from '../hooks/usePageSEO';
import { COMPANY } from '../utils/constants';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionTitle from '../components/common/SectionTitle';
import ContactForm from '../components/contact/ContactForm';

export default function ContactPage() {
  const { t } = useTranslation();

  usePageSEO('contact');

  const contactInfo = [
    {
      icon: FiMapPin,
      title: t('pages.contact.visitUs'),
      content: t('footer.address'),
    },
    {
      icon: FiPhone,
      title: t('pages.contact.callUs'),
      content: t('footer.phone'),
      href: `tel:${COMPANY.phone.replace(/\s/g, '')}`,
    },
    {
      icon: FiMail,
      title: t('pages.contact.emailUs'),
      content: t('footer.email'),
      href: `mailto:${COMPANY.email}`,
    },
    {
      icon: FiClock,
      title: t('pages.contact.workingHours'),
      content: t('pages.contact.hours'),
    },
  ];

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">
        <Breadcrumbs items={[{ label: t('pages.contact.breadcrumb') }]} />

        <SectionTitle
          subtitle={t('pages.contact.subtitle')}
          title={t('pages.contact.title')}
          description={t('pages.contact.description')}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {contactInfo.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-5 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-text mb-1">{item.title}</h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-slate-600 hover:text-primary transition-colors"
                    >
                      {item.content}
                    </a>
                  ) : (
                    <p className="text-slate-600">{item.content}</p>
                  )}
                </div>
              </motion.div>
            ))}

            <div className="rounded-2xl overflow-hidden shadow-card h-48">
              <iframe
                title="Paradise Travel Office Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=74.55%2C42.85%2C74.65%2C42.90&layer=mapnik&marker=42.8746%2C74.5698"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
