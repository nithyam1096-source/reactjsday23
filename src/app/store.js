import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/users/userSlice";
import loggerMiddleware from "../middleware/loggerMiddleware";
import promiseMiddleware from "../middleware/promiseMiddleware";

export const store = configureStore({
  reducer: {
    users: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      loggerMiddleware,
      promiseMiddleware
    ),
});