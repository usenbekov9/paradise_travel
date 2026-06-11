import { FiSun, FiMoon } from 'react-icons/fi';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { THEME_KEY } from '../../utils/constants';
import { useEffect } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage(THEME_KEY, 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggle = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <button
      onClick={toggle}
      className="p-2.5 rounded-xl glass hover:bg-white/90 transition-all duration-300"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <FiMoon className="w-5 h-5 text-text" />
      ) : (
        <FiSun className="w-5 h-5 text-accent" />
      )}
    </button>
  );
}
