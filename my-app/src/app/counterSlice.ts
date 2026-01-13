import { createSlice } from "@reduxjs/toolkit";
import { GetTodo, User } from "../api/api";

interface CounterState {
  data: User[];
  isLoading: boolean;
}

const initialState: CounterState = {
  data: [],
  isLoading: false,
};

export const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(GetTodo.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(GetTodo.fulfilled, (state, action) => {
        state.data = action.payload;
        state.isLoading = false;
      })
      .addCase(GetTodo.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export default counterSlice.reducer;
