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
  <div className='w-full h-[8vh]  relative flex justify-start items-center'>
        <i className="ri-search-line ml-[20vw] text-zinc-200 text-3xl"></i>
        <input onChange={(e)=> setquery(e.target.value)} 
        value={query}
  className='w-[30vw] uppercase text-red-500 bg-neutral-200 rounded-md p-1 outline-none border-none' 
        type="text" 
        placeholder='serach '
         />
        <i onClick={()=>setquery("")} 
        className="ri-close-fill text-white" ></i>
  <div className='w-[50%] max-h-[50vh]  overflow-y-auto z-auto ml-[15vw] hover:bg-zinc-300 duration-300 bg-neutral-200 absolute top-[100%]'>
        {searches.map((s,idx)=>(
            <Link key={idx} className='w-full p-2 flex justify-start items-center border-b-2 border-zinc-100'>
              <img 
              className='w-[8vw] h-[8vh] mr-2 object-cover rounded-md'
                src={`https://image.tmdb.org/t/p/original${s.backdrop_path ||s.poster_path}`} 
                alt="" />
              <span className='font-semibold leading-none '>{s.name || s.title}</span>
            </Link>
        ))}
  
      </div>
    </div>
  )
}

export default Topnav