/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react'
import Sidenav from './templates/Sidenav'
import Topnav from './templates/Topnav'
import Header from './templates/Header'
import axios from "./templates/Utils/Axios"
import Horizontalcard from './Horizontalcard'
import Dropdown from './templates/Dropdown'


function Home() {
let [wallpaper,setwallpaper] =useState(null);
let [trending, settrending] = useState(null);
let [category,setcategory]= useState("all")
async function getwalpaper(){
  try {
    let { data } = await axios.get(`/trending/all/day`);
    console.log(data)
      const randomdata = data.results[(Math.random() * data.results.length).toFixed()];
      setwallpaper(randomdata);
    }
  catch (error) {
    console.log(error)
    
  }
  
}
async function getTrending(){
  try {
    let { data } = await axios.get(`/trending/${category}/day`);
   
      settrending(data.results);
    }
  catch (error) {
    console.log(error)
    
  }
  
}
//  console.log(wallpaper)
 useEffect(()=>{
  getTrending();
  ! wallpaper && getwalpaper();

},[category]);
// console.log(wallpaper)
  return  wallpaper && trending ?(
<>
    <Sidenav />
    <div className='w-[80%]  h-full overflow-x-hidden '>
      <Topnav />
       <Header data={wallpaper}/>
        <div className='my-4 flex justify-between'>
           <h1 className='text-5xl  ml-10 mt-5 font-semibold text-zinc-200'>
             Trending 
           </h1>
           <Dropdown title="Filter" option={["tv","Movie","all"]} func={(e)=>setcategory(e.target.value)}/>
             </div> 
      <Horizontalcard data={trending} func={category}/> 
    </div>

    </>
  ): <h1>not</h1>
}

export default Home