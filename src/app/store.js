import { configureStore } from '@reduxjs/toolkit';
import toursReducer from '../store/toursSlice';
import favoritesReducer from '../store/favoritesSlice';

export const store = configureStore({
  reducer: {
    tours: toursReducer,
    favorites: favoritesReducer,
  },
});
