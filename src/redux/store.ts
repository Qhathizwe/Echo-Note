
import { configureStore } from "@reduxjs/toolkit";
import recordingReducer from "./slices/recordingSlice";

export const store = configureStore({
  reducer: {
    recordings: recordingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
