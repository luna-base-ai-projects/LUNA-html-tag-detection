
import { configureStore } from '@reduxjs/toolkit';
import canvasSlice from './slices/canvasSlice';
import componentsSlice from './slices/componentsSlice';
import stylesSlice from './slices/stylesSlice';
import projectSlice from './slices/projectSlice';
import uiSlice from './slices/uiSlice';
import { api } from './api';

export const store = configureStore({
  reducer: {
    canvas: canvasSlice,
    components: componentsSlice,
    styles: stylesSlice,
    project: projectSlice,
    ui: uiSlice,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(api.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
