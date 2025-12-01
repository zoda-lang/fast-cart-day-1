import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getuser = createAsyncThunk("todos/getuser", async () => {
    try {


    } catch (error) {
        console.error(error);

    }
})


export const counterSlice = createSlice({
    name: 'todos',
    initialState: {
        value: 0,
        data: [],
    },
    reducers: {
    },
    extraReducers: (builder) => {
        builder.addCase(getuser.fulfilled, (state, action) => {
            state.data = action.payload
        })
    }
})


export const {} = counterSlice.actions

export default counterSlice.reducer