import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosRequest } from "../../utils/api";

export const getCart = createAsyncThunk("cartSlice/getCart", async function () {
  try {
    let { data } = await axiosRequest.get("/Cart/get-products-from-cart");
    console.log(data);
    return data.data;
  } catch (error) {
    console.log(error);
  }
});

    
export const cartSlice = createSlice({
  name: "cartSlice",
  initialState: {
    value: 0,
    cart: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCart.fulfilled, (state, action) => {
      state.cart = action.payload;
    });
  },
});

// Action creators are generated for each case reducer function
export const {} = cartSlice.actions;

export default cartSlice.reducer;
