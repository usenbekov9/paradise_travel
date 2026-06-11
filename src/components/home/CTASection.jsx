import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';

export default function CTASection() {
  const { t } = useTranslation();

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 to-primary/90" />

          <div className="relative px-8 py-16 md:px-16 md:py-20 text-center text-white">
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {t('pages.home.ctaTitle')}
            </h2>
            <p className="text-white/90 text-lg max-w-xl mx-auto mb-8">
              {t('pages.home.ctaDescription')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/tours" className="btn-accent group">
                {t('common.viewAllTours')}
                <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="btn-secondary !bg-white/10 !text-white !border-white/30 hover:!bg-white/20"
              >
                {t('common.contactUs')}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
