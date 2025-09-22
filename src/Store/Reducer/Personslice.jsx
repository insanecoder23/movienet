  import { createSlice } from '@reduxjs/toolkit'
export const Personslice = createSlice({
  name: 'person',
   initialState: {
    info: null
  },
   reducers: {
        loadPerson:(state,action)=>{
            state.info= action.payload;
        },
        removePerson:(state,action)=>{
            state.info=null;
        }
   },
});
export const { loadPerson ,removePerson } = Personslice.actions

export default Personslice.reducer