/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import axios from "./Utils/Axios";
import { Link } from 'react-router-dom'

function Topnav() {
   let [query,setquery]=useState("");
   let [searches,setsearches]=useState([]);
 
  async function getSearch(){
        try {
       let {data}=await axios.get(`/search/multi?query=${query}`)
            console.log(data.results)
            setsearches(data.results)
        } catch (error){
        console.log(error)
            
        }
    }
    useEffect(()=>{ 
        getSearch();
    }, [query]);
  return (
    <div className='w-full h-[10vh] flex relative justify-center items-center'>
        <i className="ri-search-line  text-zinc-200 text-3xl"></i>
        <input onChange={(e)=> setquery(e.target.value)} 
        value={query}
        className='w-[30vw]  uppercase text-red-500 bg-neutral-200 rounded-md p-3 outline-none border-none' 
        type="text" 
        placeholder='serach '
         />
        <i className="ri-close-fill"></i>
      <div className='w-[50%] max-h-[50vh]   overflow-y-auto hover:bg-zinc-300  duration-300 bg-neutral-200  absolute top-[100%] '>
        {searches.map((s,idx)=>(
            <Link key={idx} className='  w-[100%] p-10 flex justify-start items-center border-b-[2px] border-zinc-100'>
    <img  className='w-[10vw] h-[10vh]  mr-3 object-covered rounded-md'
    src={`https://image.tmdb.org/t/p/original${s.backdrop_path || s.profile_path}`} alt="" />
    <span className='font-semibold' >{s.name || s.title}</span>
    </Link>
        ))}
  
      </div>
    </div>
  )
}

export default Topnav