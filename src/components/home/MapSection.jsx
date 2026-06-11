import { motion } from 'framer-motion';
import { FiMapPin } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../common/SectionTitle';
import { MAP_DESTINATIONS } from '../../utils/constants';

export default function MapSection() {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('pages.home.mapSubtitle')}
          title={t('pages.home.mapTitle')}
          description={t('pages.home.mapDescription')}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden shadow-card aspect-[16/9] max-h-[500px]"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80)',
            }}
          />
          <div className="absolute inset-0 bg-primary/20" />

          {MAP_DESTINATIONS.map((dest, index) => (
            <motion.div
              key={dest.nameKey}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="absolute group"
              style={{ left: dest.x, top: dest.y, transform: 'translate(-50%, -50%)' }}
            >
              <div className="relative">
                <div className="w-4 h-4 bg-accent rounded-full ring-4 ring-accent/30 animate-pulse" />
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="glass px-3 py-1.5 rounded-lg whitespace-nowrap text-sm font-medium text-text flex items-center gap-1">
                    <FiMapPin className="w-3 h-3 text-primary" />
                    {t(dest.nameKey)}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
