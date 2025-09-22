import React, { useEffect, useState } from 'react'
import Sidenav from './templates/Sidenav'
import Topnav from './templates/Topnav'
import Header from './templates/Header'
import axios from "./templates/Utils/Axios"
function Home() {
let [wallpaper,setwallpaper] =useState(null);
async function getwalpaper(){
  try {
    let { data } = await axios.get(`/trending/all/day`);
    
      const randomdata = data.results[(Math.random() * data.results.length).toFixed()];
      setwallpaper(randomdata);
    }
  catch (error) {
    console.log(error)
    
  }
}
 console.log(wallpaper)
useEffect(()=>{
 getwalpaper();
},[]);
// console.log(wallpaper)
  return (
<>
    <Sidenav />
    <div className='w-[80%] h-full'>
      <Topnav />
      <Header data={wallpaper}/>
    </div>

    </>
  )
}

export default Home