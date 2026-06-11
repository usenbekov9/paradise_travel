import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FiMapPin, FiClock, FiStar } from 'react-icons/fi';
import FavoriteButton from './FavoriteButton';

export default function TourList({ tours }) {
  const { t } = useTranslation();

  if (tours.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500 text-lg">{t('common.noResults')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tours.map((tour) => (
        <article
          key={tour.id}
          className="flex flex-col sm:flex-row bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow"
        >
          <Link to={`/tours/${tour.id}`} className="sm:w-72 flex-shrink-0">
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-48 sm:h-full object-cover"
              loading="lazy"
            />
          </Link>
          <div className="flex-1 p-5 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                    {tour.category}
                  </span>
                  <Link to={`/tours/${tour.id}`}>
                    <h3 className="font-semibold text-xl text-text mt-2 hover:text-primary transition-colors line-clamp-2">
                      {tour.title}
                    </h3>
                  </Link>
                </div>
                <FavoriteButton tourId={tour.id} />
              </div>
              <p className="text-slate-500 mt-2 line-clamp-2">{tour.description}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <FiMapPin className="w-4 h-4 text-primary" />
                  <span className="line-clamp-1">{tour.location}</span>
                </span>
                <span className="flex items-center gap-1">
                  <FiClock className="w-4 h-4 text-primary" />
                  {tour.duration}
                </span>
                <span className="flex items-center gap-1 text-accent">
                  <FiStar className="w-4 h-4 fill-current" />
                  {tour.rating}
                </span>
              </div>
              <div className="text-2xl font-bold text-primary">
                ${tour.price}
                <span className="text-sm font-normal text-slate-400"> / {t('common.perPerson')}</span>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
