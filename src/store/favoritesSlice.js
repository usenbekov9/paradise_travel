import { createSlice } from '@reduxjs/toolkit';
import { FAVORITES_KEY } from '../utils/constants';
import { getFromStorage, saveToStorage } from '../utils/localStorage';

const initialState = {
  ids: getFromStorage(FAVORITES_KEY, []).map(String),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action) {
      const id = String(action.payload);
      if (!state.ids.includes(id)) {
        state.ids.push(id);
        saveToStorage(FAVORITES_KEY, state.ids);
      }
    },
    removeFavorite(state, action) {
      const id = String(action.payload);
      state.ids = state.ids.filter((fid) => fid !== id);
      saveToStorage(FAVORITES_KEY, state.ids);
    },
    toggleFavorite(state, action) {
      const id = String(action.payload);
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((fid) => fid !== id);
      } else {
        state.ids.push(id);
      }
      saveToStorage(FAVORITES_KEY, state.ids);
    },
    clearFavorites(state) {
      state.ids = [];
      saveToStorage(FAVORITES_KEY, []);
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } =
  favoritesSlice.actions;

export const selectFavoriteIds = (state) => state.favorites.ids;
export const selectIsFavorite = (id) => (state) =>
  state.favorites.ids.includes(String(id));
export const selectFavoritesCount = (state) => state.favorites.ids.length;

export const selectFavoriteTours = (state) => {
  const ids = state.favorites.ids;
  return state.tours.items.filter((tour) => ids.includes(String(tour.id)));
};

export default favoritesSlice.reducer;
