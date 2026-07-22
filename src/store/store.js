import { configureStore } from "@reduxjs/toolkit";
import prefReducer from "../features/prefSlice";

export const store = configureStore({
  reducer: {
    preference: prefReducer,
  },
});
