import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePageSEO } from '../hooks/usePageSEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionTitle from '../components/common/SectionTitle';
import FeatureSection from '../components/home/FeatureSection';
import Statistics from '../components/home/Statistics';
import FAQ from '../components/common/FAQ';
import MapSection from '../components/home/MapSection';

const galleryImages = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  'https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&q=80',
  'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=400&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400&q=80',
];

export default function AboutPage() {
  const { t } = useTranslation();
  const cultureItems = t('pages.about.cultureItems', { returnObjects: true });

  usePageSEO('about');

  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative container-custom px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            {t('pages.about.heroTitle')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            {t('pages.about.heroDescription')}
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: t('pages.about.breadcrumb') }]} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionTitle
                subtitle={t('pages.about.storySubtitle')}
                title={t('pages.about.storyTitle')}
                align="left"
              />
              <div className="space-y-4 text-slate-600 leading-relaxed text-lg">
                <p>{t('pages.about.storyP1')}</p>
                <p>{t('pages.about.storyP2')}</p>
                <p>{t('pages.about.storyP3')}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className={`rounded-2xl overflow-hidden shadow-card ${
                    i === 0 ? 'col-span-2 h-48' : 'h-36'
                  }`}
                >
                  <img
                    src={img}
                    alt={`Kyrgyzstan ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Statistics />
      <FeatureSection />
      <MapSection />

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionTitle
            subtitle={t('pages.about.cultureSubtitle')}
            title={t('pages.about.cultureTitle')}
            description={t('pages.about.cultureDescription')}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.isArray(cultureItems) &&
              cultureItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-2xl p-6"
                >
                  <h3 className="font-semibold text-xl text-text mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
