import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { usePageSEO } from '../hooks/usePageSEO';
import { FiHome, FiCompass } from 'react-icons/fi';

export default function NotFoundPage() {
  const { t } = useTranslation();

  usePageSEO('notFound');

  return (
    <div className="min-h-[70vh] flex items-center justify-center section-padding bg-background">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="font-display text-8xl md:text-9xl font-bold text-gradient mb-4">
            404
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-text mb-4">
            {t('pages.notFound.title')}
          </h1>
          <p className="text-slate-600 text-lg max-w-md mx-auto mb-8">
            {t('pages.notFound.description')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/" className="btn-primary">
              <FiHome className="w-5 h-5" />
              {t('common.backToHome')}
            </Link>
            <Link to="/tours" className="btn-secondary">
              <FiCompass className="w-5 h-5" />
              {t('common.exploreTours')}
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
