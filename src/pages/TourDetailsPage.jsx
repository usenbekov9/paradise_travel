import { useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  loadTourById,
  clearSelectedTour,
  selectSelectedTour,
  selectDetailStatus,
  selectDetailError,
} from '../store/toursSlice';
import { translateTour } from '../hooks/useTranslatedTour';
import { usePageSEO } from '../hooks/usePageSEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import TourDetails from '../components/tours/TourDetails';
import Loader from '../components/common/Loader';
import { FiAlertCircle, FiArrowLeft } from 'react-icons/fi';

export default function TourDetailsPage() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const rawTour = useAppSelector(selectSelectedTour);
  const status = useAppSelector(selectDetailStatus);
  const error = useAppSelector(selectDetailError);

  const tour = useMemo(
    () => (rawTour ? translateTour(t, rawTour) : null),
    [rawTour, t, i18n.language]
  );

  usePageSEO('tourDetails');
  useEffect(() => {
    if (tour?.title) {
      document.title = t('seo.tourDetails.title', { tour: tour.title });
      const meta = document.querySelector('meta[name="description"]');
      if (meta) {
        meta.setAttribute(
          'content',
          t('seo.tourDetails.description', { tour: tour.title })
        );
      }
    }
  }, [tour?.title, t]);

  useEffect(() => {
    dispatch(loadTourById(id));
    return () => dispatch(clearSelectedTour());
  }, [dispatch, id]);

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">
        <Breadcrumbs
          items={[
            { label: t('pages.tours.breadcrumb'), path: '/tours' },
            { label: tour?.title || t('common.aboutTour') },
          ]}
        />

        {status === 'loading' && <Loader text={t('common.loading')} />}

        {status === 'failed' && (
          <div className="text-center py-16">
            <FiAlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-text mb-2">
              {error === 'Tour not found' ? t('errors.tourNotFound') : t('common.error')}
            </h2>
            <p className="text-slate-600 mb-6">{error}</p>
            <Link to="/tours" className="btn-primary inline-flex">
              <FiArrowLeft className="w-5 h-5" />
              {t('common.browseTours')}
            </Link>
          </div>
        )}

        {status === 'succeeded' && tour && <TourDetails tour={tour} />}
      </div>
    </div>
  );
}
