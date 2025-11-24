import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';

import designers from './deigners/reducer'
import utils from './utils/reducer'
import logs from './logs/reducer'
import status from'./status/reducer'
import orders from'./orders/reducer'
import dashboard from'./dashboard/reducer'
import googleSheet from'./connectGoogleSheet/reduce'
import logsAdmin from './logsAdmin/reducer'
export const store = configureStore({
  reducer: {
    designers,
    utils,
    logs,
    status,
    orders,
    googleSheet,
    dashboard,
    logsAdmin
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({
    serializableCheck: false,
  }),
})
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
