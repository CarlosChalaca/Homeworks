import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface StackState {
  items: number[];
}

const initialState: StackState = {
  items: [],
};

export const stackSlice = createSlice({
  name: "stack",
  initialState,
  reducers: {
    push: (state, action: PayloadAction<number>) => {
      state.items.push(action.payload);
    },
    pop: (state) => {
      state.items.pop();
    },
    clear: (state) => {
      state.items = [];
    },
  },
});

export const { push, pop, clear } = stackSlice.actions;
export default stackSlice.reducer;
