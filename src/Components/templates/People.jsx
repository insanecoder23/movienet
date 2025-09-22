import React from 'react'
import  { useEffect, useState } from 'react'
import axios from './Utils/Axios';
import { useNavigate } from 'react-router-dom'
import InfiniteScroll from 'react-infinite-scroll-component';
import Dropdown from './Dropdown';
import Topnav from './Topnav';
import Card from './Card';

function People() {
     let [category,setcategory] =useState("/popular")
  let [people,setpeople] =useState([])
  let [page,setpage]=useState(1)
  let [hasMore,sethasMore]=useState(true)
    let Navigate =useNavigate();
    async function getPeople(){
  try {
    let { data } = await axios.get(`person/${category}?page=${page}`);
   
    if (data.results.length > 0) {
      setpeople((prevState) => [...prevState, ...data.results]);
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
    setpeople([]);
    getPeople()    ;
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
        <h1 className='text-4xl font-semibold text-zinc-400'> people</h1>

        <Topnav/>
        {/* <Dropdown 
        title="category"
        option={["airing_today","on_the_air"," top_rated"]}
        func={(e)=>setcategory(e.target.value)}
        /> */}
        <div className='w-[2%]'></div>
        
    </div>
    <InfiniteScroll
      dataLength={people.length}
      next={getPeople}
      hasMore={hasMore}
      loader={<h4>Loading...</h4>}
    >
      <Card data={people} title="person" />
    </InfiniteScroll>
    </div>
  )
}

export default People