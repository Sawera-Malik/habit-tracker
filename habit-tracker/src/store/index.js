import { configureStore } from "@reduxjs/toolkit";
import habitReducer from "./habitSlice";
import userReducer from "./userSlice";

const store = configureStore({
  reducer: {
    habits: habitReducer,
    user: userReducer
  }
});

export default store;
