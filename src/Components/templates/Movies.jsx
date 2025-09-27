import React from 'react'
import  { useEffect, useState } from 'react'
import axios from './Utils/Axios';
import { useNavigate } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component';
import Dropdown from './Dropdown';
import Topnav from './Topnav';
import Card from './Card';

function Movies() {
  let [category,setcategory] =useState("upcoming")
  let [movie,setmovie] =useState([])
  let [page,setpage]=useState(1)
  let [hasMore,sethasMore]=useState(true)
    let Navigate =useNavigate();
    async function getMovie(){
  try {
  let { data } = await axios.get(`/movie/${category}?page=${page}`);
  //  console.log(data.results[2])
    if (data.results.length > 0) {
      setmovie((prevState) => [...prevState, ...data.results]);
      setpage(page + 1);
    } else {
      sethasMore(false);
    }
  } catch (error) {
    console.log('API error:', error);
  }
}

  function refreshHandler(){
    setpage(1);
    setmovie([]);
    getMovie()    ;
  }
useEffect(()=>{
    refreshHandler();
   
}, [category])
  return (
    <div className='w-screen h-screen '>
    <div   className='w-full mb-10  flex items-center justify-center '>
        <i onClick={()=>Navigate(-1)}
         class="ri-arrow-left-line text-white text-4xl hover:text-[#6556CD] " >
         </i>
        <h1 className='text-4xl font-semibold text-zinc-400'> movie</h1>

        <Topnav/>
  <Dropdown 
  title="category"
  option={["top_rated","upcoming","now_playing"]}
  func={(e)=>setcategory(e.target.value)}
  />
        <div className='w-[2%]'></div>
        
    </div>
    <InfiniteScroll
      dataLength={movie.length}
      next={getMovie}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
    >
      <Card data={movie} title="movie" />
    </InfiniteScroll>
    </div>
  )
}

export default Movies