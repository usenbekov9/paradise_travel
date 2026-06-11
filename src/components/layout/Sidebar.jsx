import { useTranslation } from 'react-i18next';
import CategoryFilter from '../tours/CategoryFilter';
import PriceFilter from '../tours/PriceFilter';
import SortSelect from '../tours/SortSelect';
import { FiFilter, FiRotateCcw } from 'react-icons/fi';
import { useAppDispatch } from '../../app/hooks';
import { resetFilters } from '../../store/toursSlice';

export default function Sidebar({ className = '' }) {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  return (
    <aside className={`space-y-6 ${className}`}>
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-text flex items-center gap-2">
            <FiFilter className="w-5 h-5 text-primary" />
            {t('common.filters')}
          </h3>
          <button
            onClick={() => dispatch(resetFilters())}
            className="p-2 text-slate-500 hover:text-primary rounded-lg hover:bg-slate-50 transition-colors"
            aria-label={t('common.filters')}
            title={t('common.all')}
          >
            <FiRotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          <CategoryFilter />
          <PriceFilter />
          <SortSelect />
        </div>
      </div>
    </aside>
  );
}
