  import { createSlice } from '@reduxjs/toolkit'
export const Movieslice = createSlice({
  name: 'movie',
   initialState: {
    info: null
  },
   reducers: {
        loadmovie:(state,action)=>{
            state.info= action.payload;
        },
        removemovie:(state,action)=>{
            state.info=null;
        }
   },
});
export const { loadmovie ,removemovie } = Movieslice.actions

export default Movieslice.reducer