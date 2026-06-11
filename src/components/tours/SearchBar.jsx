import { FiSearch, FiX } from 'react-icons/fi';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setSearch, selectFilters } from '../../store/toursSlice';
import { useDebounce } from '../../hooks/useDebounce';
import { useEffect, useState } from 'react';

export default function SearchBar({ placeholder = 'Search tours, locations...' }) {
  const dispatch = useAppDispatch();
  const { search } = useAppSelector(selectFilters);
  const [localSearch, setLocalSearch] = useState(search);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    dispatch(setSearch(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const handleClear = () => {
    setLocalSearch('');
    dispatch(setSearch(''));
  };

  return (
    <div className="relative">
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      <input
        type="text"
        value={localSearch}
        onChange={(e) => setLocalSearch(e.target.value)}
        placeholder={placeholder}
        className="input-field pl-12 pr-10"
        aria-label="Search tours"
      />
      {localSearch && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Clear search"
        >
          <FiX className="w-5 h-5 text-slate-400" />
        </button>
      )}
    </div>
  );
}
