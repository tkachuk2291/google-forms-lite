import { configureStore } from '@reduxjs/toolkit';
import { api } from '../api/api';
import builderReducer from '../features/builder/builderSlice';
import fillerReducer from '../features/filler/fillerSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    builder: builderReducer,
    filler: fillerReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
