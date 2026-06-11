import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiX, FiHeart } from 'react-icons/fi';
import { useAppSelector } from '../../app/hooks';
import { selectFavoritesCount } from '../../store/favoritesSlice';
import { NAV_LINK_KEYS } from '../../utils/constants';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function MobileMenu({ isOpen, onClose }) {
  const { t } = useTranslation();
  const favoritesCount = useAppSelector(selectFavoritesCount);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-text/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] glass shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-200/50">
              <span className="font-display font-bold text-xl text-text">Menu</span>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                aria-label={t('nav.closeMenu')}
              >
                <FiX className="w-6 h-6" />
              </button>
            </div>

            <div className="p-5 border-b border-slate-200/50">
              <LanguageSwitcher />
            </div>

            <nav className="p-5 space-y-1 flex-1">
              {NAV_LINK_KEYS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl font-medium transition-all ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }
                >
                  {t(link.labelKey)}
                </NavLink>
              ))}
              <Link
                to="/favorites"
                onClick={onClose}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-all"
              >
                <FiHeart className="w-5 h-5" />
                {t('nav.favorites')}
                {favoritesCount > 0 && (
                  <span className="ml-auto bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {favoritesCount}
                  </span>
                )}
              </Link>
            </nav>

            <div className="p-5 mt-auto">
              <Link to="/tours" onClick={onClose} className="btn-primary w-full text-center">
                {t('nav.bookTour')}
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
