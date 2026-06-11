import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTours, fetchTourById } from '../services/tourApi';
import { filterTours, sortTours } from '../utils/tourHelpers';
import { PRICE_RANGE_KEYS } from '../utils/constants';

const defaultFilters = {
  search: '',
  category: 'all',
  priceRange: PRICE_RANGE_KEYS[0],
  sortBy: 'default',
};

export const loadTours = createAsyncThunk('tours/loadTours', async (_, { rejectWithValue }) => {
  try {
    return await fetchTours();
  } catch (error) {
    return rejectWithValue(error.message || 'Failed to load tours');
  }
});

export const loadTourById = createAsyncThunk(
  'tours/loadTourById',
  async (id, { rejectWithValue }) => {
    try {
      return await fetchTourById(id);
    } catch (error) {
      return rejectWithValue(error.response?.status === 404 ? 'Tour not found' : 'Failed to load tour');
    }
  }
);

const initialState = {
  items: [],
  selectedTour: null,
  status: 'idle',
  detailStatus: 'idle',
  error: null,
  detailError: null,
  filters: { ...defaultFilters },
};

const toursSlice = createSlice({
  name: 'tours',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.filters.search = action.payload;
    },
    setCategory(state, action) {
      state.filters.category = action.payload;
    },
    setPriceRange(state, action) {
      state.filters.priceRange = action.payload;
    },
    setSortBy(state, action) {
      state.filters.sortBy = action.payload;
    },
    resetFilters(state) {
      state.filters = { ...defaultFilters, priceRange: { ...PRICE_RANGE_KEYS[0] } };
    },
    clearSelectedTour(state) {
      state.selectedTour = null;
      state.detailStatus = 'idle';
      state.detailError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadTours.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadTours.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadTours.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(loadTourById.pending, (state) => {
        state.detailStatus = 'loading';
        state.detailError = null;
      })
      .addCase(loadTourById.fulfilled, (state, action) => {
        state.detailStatus = 'succeeded';
        state.selectedTour = action.payload;
      })
      .addCase(loadTourById.rejected, (state, action) => {
        state.detailStatus = 'failed';
        state.detailError = action.payload;
      });
  },
});

export const {
  setSearch,
  setCategory,
  setPriceRange,
  setSortBy,
  resetFilters,
  clearSelectedTour,
} = toursSlice.actions;

export const selectAllTours = (state) => state.tours.items;
export const selectToursStatus = (state) => state.tours.status;
export const selectToursError = (state) => state.tours.error;
export const selectSelectedTour = (state) => state.tours.selectedTour;
export const selectDetailStatus = (state) => state.tours.detailStatus;
export const selectDetailError = (state) => state.tours.detailError;
export const selectFilters = (state) => state.tours.filters;

export const selectFilteredTours = (state) => {
  const { items, filters } = state.tours;
  const filtered = filterTours(items, filters);
  return sortTours(filtered, filters.sortBy);
};

export const selectPopularTours = (state) => {
  return [...state.tours.items]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
};

export default toursSlice.reducer;
