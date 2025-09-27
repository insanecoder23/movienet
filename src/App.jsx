/* eslint-disable no-unused-vars */
import React from 'react'
import { Route, Routes, useParams } from 'react-router-dom'
import Home from './Components/Home'
import LocomotiveScroll from 'locomotive-scroll';
import Trending from './Components/templates/Trending';
import Popular from './Components/templates/Popular';
import Movies from './Components/templates/Movies';
import Tvshow from './Components/templates/Tvshow';
import People from './Components/templates/People';
import Moviedetailes from './Components/Moviedetailes';
import Tvdetailes from './Components/Tvdetailes';
import Persondetailes from './Components/Persondetailes';
import Trailer from './Components/Trailer';

function App() {
  let {media_type,id}=useParams();
  const scroll = new LocomotiveScroll();
  return (
    <div className='w-full h-screen bg-[#1F1E24] flex'>
  <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/trending" element={<Trending />} />
  <Route path="/popular" element={<Popular />} />
  <Route path="/Movies" element={<Movies />} />
  <Route path="/Tvshow" element={<Tvshow />} />
  <Route path="/People" element={<People />} />
  <Route path="/movie/details/:id" element={<Moviedetailes />}>
  <Route path={`/movie/details/:id/trailer`} element={<Trailer />} />
</Route>
  <Route path="/tv/details/:id" element={<Tvdetailes />} >
  <Route path={`/tv/details/:id/trailer`} element={<Trailer />} />
  </Route>
  <Route path="/person/details/:id" element={<Persondetailes />} />
</Routes>
    </div>
  )
}

export default App