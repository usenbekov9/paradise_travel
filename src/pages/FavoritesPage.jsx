import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loadTours, selectToursStatus } from '../store/toursSlice';
import { clearFavorites } from '../store/favoritesSlice';
import { useFavoriteTranslatedTours } from '../hooks/useTranslatedTour';
import { usePageSEO } from '../hooks/usePageSEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionTitle from '../components/common/SectionTitle';
import TourGrid from '../components/tours/TourGrid';
import SkeletonLoader from '../components/common/SkeletonLoader';
import { FiHeart, FiTrash2 } from 'react-icons/fi';

export default function FavoritesPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const favoriteTours = useFavoriteTranslatedTours();
  const status = useAppSelector(selectToursStatus);

  usePageSEO('favorites');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadTours());
    }
  }, [dispatch, status]);

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">
        <Breadcrumbs items={[{ label: t('pages.favorites.breadcrumb') }]} />

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <SectionTitle
            subtitle={t('pages.favorites.subtitle')}
            title={t('pages.favorites.title')}
            description={t('pages.favorites.description')}
            align="left"
          />
          {favoriteTours.length > 0 && (
            <button
              onClick={() => dispatch(clearFavorites())}
              className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium transition-colors self-start"
            >
              <FiTrash2 className="w-5 h-5" />
              {t('common.clearAll')}
            </button>
          )}
        </div>

        {status === 'loading' ? (
          <SkeletonLoader count={3} />
        ) : favoriteTours.length === 0 ? (
          <div className="text-center py-20 glass rounded-2xl">
            <FiHeart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text mb-2">
              {t('pages.favorites.emptyTitle')}
            </h3>
            <p className="text-slate-500 mb-6">{t('pages.favorites.emptyText')}</p>
            <Link to="/tours" className="btn-primary">
              {t('common.browseTours')}
            </Link>
          </div>
        ) : (
          <TourGrid tours={favoriteTours} />
        )}
      </div>
    </div>
  );
}
