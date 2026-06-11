import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiHeart } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleFavorite, selectIsFavorite } from '../../store/favoritesSlice';

export default function FavoriteButton({ tourId, size = 'md', className = '' }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const isFavorite = useAppSelector(selectIsFavorite(String(tourId)));

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleFavorite(String(tourId)));
  };

  return (
    <motion.button
      whileTap={{ scale: 0.85 }}
      onClick={handleClick}
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all ${
        isFavorite
          ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
          : 'glass hover:bg-white text-slate-600'
      } ${className}`}
      aria-label={t('nav.favorites')}
    >
      <FiHeart className={`${iconSizes[size]} ${isFavorite ? 'fill-current' : ''}`} />
    </motion.button>
  );
}
