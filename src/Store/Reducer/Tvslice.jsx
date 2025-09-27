  import { createSlice } from '@reduxjs/toolkit'
export const Tvslice = createSlice({
  name: 'tv',
   initialState: {
    info: null
    },
   reducers: {
        loadtv:(state,action)=>{
            state.info= action.payload;
        },
        removetv:(state,action)=>{
            state.info=null;
        }
   },
});
export const { loadtv ,removetv } = Tvslice.actions

export default Tvslice.reducer