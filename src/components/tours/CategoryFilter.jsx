import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setCategory, selectFilters } from '../../store/toursSlice';
import { CATEGORY_KEYS } from '../../utils/constants';

export default function CategoryFilter() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { category } = useAppSelector(selectFilters);

  return (
    <div>
      <label className="block text-sm font-semibold text-text mb-2">
        {t('common.categories')}
      </label>
      <select
        value={category}
        onChange={(e) => dispatch(setCategory(e.target.value))}
        className="input-field"
        aria-label={t('common.categories')}
      >
        {CATEGORY_KEYS.map((key) => (
          <option key={key} value={key}>
            {t(`categories.${key}`)}
          </option>
        ))}
      </select>
    </div>
  );
}
