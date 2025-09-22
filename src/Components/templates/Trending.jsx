import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Topnav from './Topnav';
import Dropdown from './Dropdown';
import axios from './Utils/Axios';
// import axios from "axios"
import Card from './Card';
  import InfiniteScroll from 'react-infinite-scroll-component';

function Trending() {
  let [category,setcategory] =useState("all")
  let [duration,setduration] =useState("day")
  let [trending,settrending] =useState([])
  let [page,setpage]=useState(1)
  let [hasMore,sethasMore]=useState(true)
    let Navigate =useNavigate();
async function getTrending(){
  try {
    let { data } = await axios.get(`/trending/${category.toLowerCase()}/${duration.toLowerCase()}?page=${page}`);
   
    if (data.results.length > 0) {
      settrending((prevState) => [...prevState, ...data.results]);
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
    settrending([]);
    // getTrending()    ;
  }
useEffect(()=>{
    refreshHandler();
    getTrending()   ;
}, [category ,duration])
  return  ( 
    <div className='w-screen h-screen '>
    <div  className='w-full mb-10   flex items-center justify-center '>
        <i onClick={()=>Navigate(-1)}
         class="ri-arrow-left-line text-white text-4xl hover:text-[#6556CD] " >
         </i>
        <h1 className='text-4xl    font-semibold text-zinc-400'> Trending</h1>

        <Topnav />
        <Dropdown 
        title="category"
        option={["movie","TV","All"]}
        func={(e)=>setcategory(e.target.value)}
        />
         <Dropdown 
        title="duration"
        option={["week","night"]}
        func={(e)=>setcategory(e.target.value)}
        />
        <div className='w-[2%]'></div>
       
    </div>
    <InfiniteScroll
      dataLength={trending.length}
      next={getTrending}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
    >
      <Card data={trending} title="trending" />
    </InfiniteScroll>
    </div>
  )
}

export default Trending