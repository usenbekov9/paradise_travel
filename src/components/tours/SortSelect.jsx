import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setSortBy, selectFilters } from '../../store/toursSlice';
import { SORT_OPTION_KEYS } from '../../utils/constants';

export default function SortSelect() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { sortBy } = useAppSelector(selectFilters);

  return (
    <div>
      <label className="block text-sm font-semibold text-text mb-2">
        {t('common.sortBy')}
      </label>
      <select
        value={sortBy}
        onChange={(e) => dispatch(setSortBy(e.target.value))}
        className="input-field"
        aria-label={t('common.sortBy')}
      >
        {SORT_OPTION_KEYS.map((option) => (
          <option key={option.value} value={option.value}>
            {t(option.labelKey)}
          </option>
        ))}
      </select>
    </div>
  );
}
