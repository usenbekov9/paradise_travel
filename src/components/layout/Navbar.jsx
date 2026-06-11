import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { FiHeart, FiMenu } from 'react-icons/fi';
import { useAppSelector } from '../../app/hooks';
import { selectFavoritesCount } from '../../store/favoritesSlice';
import { NAV_LINK_KEYS } from '../../utils/constants';
import MobileMenu from './MobileMenu';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSwitcher from '../common/LanguageSwitcher';

export default function Navbar() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const favoritesCount = useAppSelector(selectFavoritesCount);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'glass shadow-glass py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <div className="hidden sm:block">
              <span className={`font-display font-bold text-lg ${isScrolled ? 'text-text' : 'text-white'}`}>
                {t('brand.shortName')}
              </span>
              <span className={`font-display font-bold text-lg text-primary ml-1 ${isScrolled ? '' : 'text-accent'}`}>
                Kyrgyzstan
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINK_KEYS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all ${
                    isActive
                      ? isScrolled
                        ? 'text-primary bg-primary/10'
                        : 'text-white bg-white/20'
                      : isScrolled
                        ? 'text-slate-600 hover:text-primary hover:bg-slate-50'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {t(link.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:block" />
            <ThemeToggle />
            <Link
              to="/favorites"
              className={`relative p-2.5 rounded-xl transition-all ${
                isScrolled ? 'glass hover:bg-white/90' : 'bg-white/10 hover:bg-white/20'
              }`}
              aria-label={t('nav.favorites')}
            >
              <FiHeart className={`w-5 h-5 ${isScrolled ? 'text-text' : 'text-white'}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {favoritesCount}
                </span>
              )}
            </Link>
            <Link to="/tours" className="hidden md:inline-flex btn-primary text-sm !py-2.5 !px-5">
              {t('nav.bookTour')}
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2.5 rounded-xl ${
                isScrolled ? 'glass' : 'bg-white/10'
              }`}
              aria-label={t('nav.openMenu')}
            >
              <FiMenu className={`w-6 h-6 ${isScrolled ? 'text-text' : 'text-white'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
