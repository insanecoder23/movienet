import { configureStore } from '@reduxjs/toolkit'
import movieReducer from "./Reducer/Movieslice"
import tvReducer from "./Reducer/Tvslice"
import personReducer from "./Reducer/Personslice"
const store = configureStore({
  reducer: {
    movie:movieReducer,
    tv:tvReducer,
    person:personReducer,
  }
});

export default store;
// import { configureStore } from '@reduxjs/toolkit'

// export default configureStore({
//   reducer: {}
// }) ye bhi tariqa thik hai woh bhi thik  hai