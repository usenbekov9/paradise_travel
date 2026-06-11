import { useState, useCallback } from 'react';
import { getFromStorage, saveToStorage } from '../utils/localStorage';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() =>
    getFromStorage(key, initialValue)
  );

  const setValue = useCallback(
    (value) => {
      setStoredValue((prev) => {
        const next = value instanceof Function ? value(prev) : value;
        saveToStorage(key, next);
        return next;
      });
    },
    [key]
  );

  return [storedValue, setValue];
}
