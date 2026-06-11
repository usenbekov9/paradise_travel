import { useMemo, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppSelector } from '../app/hooks';
import { selectAllTours, selectFilters, selectPopularTours } from '../store/toursSlice';
import { selectFavoriteTours } from '../store/favoritesSlice';
import { filterTours, sortTours } from '../utils/tourHelpers';

export function translateTour(t, tour) {
  const key = `tours.items.${tour.id}`;
  return {
    ...tour,
    title: t(`${key}.title`, { defaultValue: tour.id }),
    description: t(`${key}.description`),
    location: t(`${key}.location`),
    category: t(`categories.${tour.categoryKey}`),
    duration: t(`${key}.duration`),
    highlights: t(`${key}.highlights`, { returnObjects: true }) || [],
    tips: t(`${key}.tips`, { returnObjects: true }) || [],
    activities: t(`${key}.activities`, { returnObjects: true }) || [],
    includedServices: (() => {
      const services = t(`${key}.includedServices`, { returnObjects: true });
      return Array.isArray(services) ? services : [];
    })(),
  };
}

export function useTranslateTour() {
  const { t } = useTranslation();
  return useCallback((tour) => translateTour(t, tour), [t]);
}

export function useTranslatedTours(rawTours, filters) {
  const { t, i18n } = useTranslation();

  return useMemo(() => {
    const translated = rawTours.map((tour) => translateTour(t, tour));
    const filtered = filterTours(translated, filters);
    return sortTours(filtered, filters.sortBy);
  }, [rawTours, filters, t, i18n.language]);
}

export function useFilteredTranslatedTours() {
  const rawTours = useAppSelector(selectAllTours);
  const filters = useAppSelector(selectFilters);
  return useTranslatedTours(rawTours, filters);
}

export function usePopularTranslatedTours() {
  const rawTours = useAppSelector(selectPopularTours);
  const translateTourFn = useTranslateTour();
  const { i18n } = useTranslation();

  return useMemo(
    () => rawTours.map((tour) => translateTourFn(tour)),
    [rawTours, translateTourFn, i18n.language]
  );
}

export function useFavoriteTranslatedTours() {
  const rawTours = useAppSelector(selectFavoriteTours);
  const translateTourFn = useTranslateTour();
  const { i18n } = useTranslation();

  return useMemo(
    () => rawTours.map((tour) => translateTourFn(tour)),
    [rawTours, translateTourFn, i18n.language]
  );
}
