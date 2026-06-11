import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loadTours, selectToursStatus, selectToursError } from '../store/toursSlice';
import { useFilteredTranslatedTours } from '../hooks/useTranslatedTour';
import { usePageSEO } from '../hooks/usePageSEO';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SectionTitle from '../components/common/SectionTitle';
import SearchBar from '../components/tours/SearchBar';
import Sidebar from '../components/layout/Sidebar';
import TourGrid from '../components/tours/TourGrid';
import TourList from '../components/tours/TourList';
import Pagination from '../components/common/Pagination';
import SkeletonLoader from '../components/common/SkeletonLoader';
import { FiGrid, FiList, FiAlertCircle } from 'react-icons/fi';

const ITEMS_PER_PAGE = 9;

export default function ToursPage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const tours = useFilteredTranslatedTours();
  const status = useAppSelector(selectToursStatus);
  const error = useAppSelector(selectToursError);
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);

  usePageSEO('tours');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadTours());
    }
  }, [dispatch, status]);

  useEffect(() => {
    setCurrentPage(1);
  }, [tours.length]);

  const totalPages = Math.ceil(tours.length / ITEMS_PER_PAGE);
  const paginatedTours = tours.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="section-padding bg-background min-h-screen">
      <div className="container-custom">
        <Breadcrumbs items={[{ label: t('pages.tours.breadcrumb') }]} />

        <SectionTitle
          subtitle={t('pages.tours.subtitle')}
          title={t('pages.tours.title')}
          description={t('pages.tours.description')}
          align="left"
        />

        {status === 'failed' && (
          <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl mb-6">
            <FiAlertCircle className="w-5 h-5 flex-shrink-0" />
            <div>
              <p className="font-medium">{t('errors.loadTours')}</p>
              <p className="text-sm">{error}</p>
              <button
                onClick={() => dispatch(loadTours())}
                className="text-sm underline mt-1 hover:no-underline"
              >
                {t('common.retry')}
              </button>
            </div>
          </div>
        )}

        <div className="mb-6">
          <SearchBar placeholder={t('common.search')} />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <Sidebar className="lg:w-72 flex-shrink-0" />

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <p className="text-slate-600">
                {status === 'loading' ? (
                  t('common.loadingTours')
                ) : (
                  <>
                    {t('common.showing')}{' '}
                    <span className="font-semibold text-text">{tours.length}</span>{' '}
                    {t('common.tours')}
                  </>
                )}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' ? 'bg-primary text-white' : 'glass hover:bg-white'
                  }`}
                  aria-label={t('common.gridView')}
                >
                  <FiGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list' ? 'bg-primary text-white' : 'glass hover:bg-white'
                  }`}
                  aria-label={t('common.listView')}
                >
                  <FiList className="w-5 h-5" />
                </button>
              </div>
            </div>

            {status === 'loading' ? (
              <SkeletonLoader count={6} />
            ) : paginatedTours.length === 0 ? (
              <div className="text-center py-16 glass rounded-2xl">
                <p className="text-slate-500 text-lg">{t('common.noResults')}</p>
              </div>
            ) : viewMode === 'grid' ? (
              <TourGrid tours={paginatedTours} />
            ) : (
              <TourList tours={paginatedTours} />
            )}

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
