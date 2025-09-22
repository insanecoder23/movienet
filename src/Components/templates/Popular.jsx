import React from 'react'
import  { useEffect, useState } from 'react'
import axios from './Utils/Axios';
import { useNavigate } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component';
import Dropdown from './Dropdown';
import Topnav from './Topnav';
import Card from './Card';

function Popular() {
     let [category,setcategory] =useState("movie")
  let [duration,setduration] =useState("day")
  let [popular,setpopular] =useState([])
  let [page,setpage]=useState(1)
  let [hasMore,sethasMore]=useState(true)
    let Navigate =useNavigate();
    async function getPopular(){
  try {
    let { data } = await axios.get(`${category.toLowerCase()}/popular?page=${page}`);
   
    if (data.results.length > 0) {
      setpopular((prevState) => [...prevState, ...data.results]);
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
    setpopular([]);
    getPopular()    ;
  }
useEffect(()=>{
    refreshHandler();
    // getpopular()   ;
}, [category])
  return (
     <div className='w-screen h-screen '>
    <div   className='w-full mb-10  flex items-center justify-center '>
        <i onClick={()=>Navigate(-1)}
         class="ri-arrow-left-line text-white text-4xl hover:text-[#6556CD] " >
         </i>
        <h1 className='text-4xl font-semibold text-zinc-400'> popular</h1>

        <Topnav/>
        <Dropdown 
        title="category"
        option={["movie","TV","All"]}
        func={(e)=>setcategory(e.target.value)}
        />
        <div className='w-[2%]'></div>
        
    </div>
    <InfiniteScroll
      dataLength={popular.length}
      next={getPopular}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
    >
      <Card data={popular} title={category} />
    </InfiniteScroll>
    </div>
  )
}

export default Popular