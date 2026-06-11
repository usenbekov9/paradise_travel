import { useTranslation } from 'react-i18next';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setPriceRange, selectFilters } from '../../store/toursSlice';
import { PRICE_RANGE_KEYS } from '../../utils/constants';

export default function PriceFilter() {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { priceRange } = useAppSelector(selectFilters);

  return (
    <div>
      <label className="block text-sm font-semibold text-text mb-2">
        {t('common.priceRange')}
      </label>
      <div className="space-y-2">
        {PRICE_RANGE_KEYS.map((range) => (
          <label
            key={range.value}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
              priceRange.value === range.value
                ? 'bg-primary/10 border border-primary/30'
                : 'hover:bg-slate-50 border border-transparent'
            }`}
          >
            <input
              type="radio"
              name="priceRange"
              value={range.value}
              checked={priceRange.value === range.value}
              onChange={() => dispatch(setPriceRange(range))}
              className="w-4 h-4 text-primary accent-primary"
            />
            <span className="text-sm font-medium text-text">{t(range.labelKey)}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
