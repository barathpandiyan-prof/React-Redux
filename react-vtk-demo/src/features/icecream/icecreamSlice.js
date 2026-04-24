import { createSlice } from '@reduxjs/toolkit'
import {ordered as cakeOrdered } from '../cake/cakeSlice'

const initialState = {
    numberOfIcecreams : 20
}

const iceCreamSlice = createSlice({
    name : 'icecream',
    initialState,
    reducers : {
        ordered: (state) => {
            state.numberOfIcecreams--
        },

        restocked: (state,action) => {
            state.numberOfIcecreams += action.payload
        },

    },
    extraReducers : (builder) => {
        builder.addCase( cakeOrdered, (state) => {
            state.numberOfIcecreams--
        } )
    }
})

export default iceCreamSlice.reducer
export const {ordered, restocked} = iceCreamSlice.actions

// module.exports = {
//     reducer : iceCreamSlice.reducer,
//     actions : iceCreamSlice.actions
// }