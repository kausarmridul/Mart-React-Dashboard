import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  showNav: "closed",
};

const prefSlice = createSlice({
  name: "preference",
  initialState,
  reducers: {
    showNavDiv: (state) => {
      state.showNav = state.showNav === "open" ? "closed" : "open";
    },
  },
});

export const { showNavDiv } = prefSlice.actions;
export default prefSlice.reducer;
