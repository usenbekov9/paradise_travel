import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiMapPin, FiClock, FiStar } from 'react-icons/fi';
import FavoriteButton from './FavoriteButton';

export default function TourCard({ tour, index = 0 }) {
  const { t } = useTranslation();

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300"
    >
      <Link to={`/tours/${tour.id}`} className="block relative">
        <div className="relative h-52 overflow-hidden">
          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-text/40 to-transparent" />
          <div className="absolute top-3 right-3">
            <FavoriteButton tourId={tour.id} />
          </div>
          <span className="absolute bottom-3 left-3 glass px-3 py-1 rounded-full text-xs font-semibold text-text">
            {tour.category}
          </span>
        </div>

        <div className="p-5">
          <div className="flex items-center gap-1 text-accent mb-2">
            <FiStar className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold">{tour.rating}</span>
            <span className="text-slate-400 text-sm">
              ({tour.reviews} {t('common.reviews')})
            </span>
          </div>

          <h3 className="font-semibold text-lg text-text mb-2 group-hover:text-primary transition-colors line-clamp-1">
            {tour.title}
          </h3>

          <p className="text-slate-500 text-sm mb-4 line-clamp-2 leading-relaxed">
            {tour.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 mb-4">
            <span className="flex items-center gap-1">
              <FiMapPin className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="line-clamp-1">{tour.location}</span>
            </span>
            <span className="flex items-center gap-1">
              <FiClock className="w-4 h-4 text-primary flex-shrink-0" />
              {tour.duration}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div>
              <span className="text-2xl font-bold text-primary">${tour.price}</span>
              <span className="text-slate-400 text-sm"> / {t('common.perPerson')}</span>
            </div>
            <span className="text-primary font-semibold text-sm group-hover:underline">
              {t('common.aboutTour')} →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
