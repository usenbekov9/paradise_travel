import { useTranslation } from 'react-i18next';
import { FiMapPin, FiClock, FiStar, FiCheck } from 'react-icons/fi';
import FavoriteButton from './FavoriteButton';
import ReviewList from '../reviews/ReviewList';
import BookingForm from './BookingForm';

export default function TourDetails({ tour }) {
  const { t } = useTranslation();
  const galleryImages = tour.gallery || [tour.image];
  const includedServices = tour.includedServices || [];

  return (
    <div className="space-y-10">
      <div className="relative rounded-2xl overflow-hidden h-64 md:h-96 shadow-card">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-text/60 to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <span className="inline-block glass-dark px-3 py-1 rounded-full text-sm font-semibold mb-3">
            {tour.category}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold">{tour.title}</h1>
        </div>
        <div className="absolute top-4 right-4">
          <FavoriteButton tourId={tour.id} size="lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8 min-w-0">
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
              <FiMapPin className="w-5 h-5 text-primary" />
              <span className="font-medium">{tour.location}</span>
            </div>
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
              <FiClock className="w-5 h-5 text-primary" />
              <span className="font-medium">{tour.duration}</span>
            </div>
            <div className="flex items-center gap-2 glass px-4 py-2 rounded-xl">
              <FiStar className="w-5 h-5 text-accent fill-accent" />
              <span className="font-medium">
                {tour.rating} ({tour.reviews} {t('common.reviews')})
              </span>
            </div>
          </div>

          <div>
            <h2 className="font-semibold text-2xl text-text mb-4">{t('common.aboutTour')}</h2>
            <p className="text-slate-600 leading-relaxed text-lg">{tour.description}</p>
          </div>

          {includedServices.length > 0 && (
            <div>
              <h2 className="font-semibold text-2xl text-text mb-4">{t('common.whatsIncluded')}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {includedServices.map((service) => (
                  <div
                    key={service}
                    className="flex items-center gap-3 p-3 rounded-xl bg-primary/5"
                  >
                    <FiCheck className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-text font-medium">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-semibold text-2xl text-text mb-4">{t('common.photoGallery')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {galleryImages.map((img, i) => (
                <div key={i} className="aspect-video rounded-xl overflow-hidden shadow-card">
                  <img
                    src={img}
                    alt={`${tour.title} ${i + 1}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>

          <ReviewList />
        </div>

        <div className="lg:col-span-1">
          <div className="glass rounded-2xl p-6 sticky top-24 shadow-card">
            <div className="text-center mb-6 pb-6 border-b border-slate-200">
              <span className="text-slate-500">{t('common.pricePerPerson')}</span>
              <div className="text-4xl font-bold text-primary mt-1">${tour.price}</div>
            </div>
            <BookingForm tourTitle={tour.title} tourPrice={tour.price} />
          </div>
        </div>
      </div>
    </div>
  );
}
