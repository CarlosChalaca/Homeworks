import { configureStore } from "@reduxjs/toolkit";
import firebaseReducer from "./FirebaseSlice";

export const store = configureStore({
  reducer: {
    firebase: firebaseReducer,
  },
});