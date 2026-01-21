import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  restaurantData: [],
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    restaurantData: (state, action) => {
      state.restaurantData = action.payload ;
    }

  },
});

// Action creators are generated for each case reducer function
export const { setRestaurantData } = appSlice.actions;

export default appSlice.reducer;
