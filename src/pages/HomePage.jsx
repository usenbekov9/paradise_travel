import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { loadTours, selectToursStatus } from '../store/toursSlice';
import { usePopularTranslatedTours } from '../hooks/useTranslatedTour';
import { usePageSEO } from '../hooks/usePageSEO';
import Hero from '../components/home/Hero';
import FeatureSection from '../components/home/FeatureSection';
import Statistics from '../components/home/Statistics';
import TestimonialSection from '../components/home/TestimonialSection';
import Gallery from '../components/gallery/Gallery';
import CTASection from '../components/home/CTASection';
import MapSection from '../components/home/MapSection';
import SectionTitle from '../components/common/SectionTitle';
import TourGrid from '../components/tours/TourGrid';
import SkeletonLoader from '../components/common/SkeletonLoader';
import { FiArrowRight } from 'react-icons/fi';

export default function HomePage() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const popularTours = usePopularTranslatedTours();
  const status = useAppSelector(selectToursStatus);

  usePageSEO('home');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadTours());
    }
  }, [dispatch, status]);

  return (
    <>
      <Hero />

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle
            subtitle={t('pages.home.popularSubtitle')}
            title={t('pages.home.popularTitle')}
            description={t('pages.home.popularDescription')}
          />
          {status === 'loading' ? (
            <SkeletonLoader count={6} />
          ) : (
            <>
              <TourGrid tours={popularTours} />
              <div className="text-center mt-10">
                <Link to="/tours" className="btn-primary group inline-flex">
                  {t('common.viewAllTours')}
                  <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <FeatureSection />
      <Statistics />
      <TestimonialSection />
      <Gallery />
      <MapSection />
      <CTASection />
    </>
  );
}
