import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

export const firebaseSlice = createSlice({
  name: "firebase",
  initialState,
  reducers: {
    setItems: (state, action) => {
      state.items = action.payload;
    },
  },
});

export const { setItems } = firebaseSlice.actions;
export default firebaseSlice.reducer;
