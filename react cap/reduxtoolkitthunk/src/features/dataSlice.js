// src/features/dataSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk for API call
export const fetchData = createAsyncThunk(
  "data/fetchData",
  async () => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    const data = await response.json();
    return data;
  }
);

const dataSlice = createSlice({
  name: "data",

  initialState: {
    data: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      // API call started
      .addCase(fetchData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // API success
      .addCase(fetchData.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })

      // API failed
      .addCase(fetchData.rejected, (state) => {
        state.loading = false;
        state.error = "Error fetching data";
      });
  },
});

export default dataSlice.reducer;