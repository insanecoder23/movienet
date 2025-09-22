import React from 'react'
import { Link } from 'react-router-dom'

function Header({data}) {
  console.log(data)
  return (
    <>
    <div 
      style={{
        background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(https://image.tmdb.org/t/p/original${data?.backdrop_path || data?.profile_path || ''})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat"
      }}
     className='w-full h-[50vh] flex flex-col justify-end p-[6%] '>
    
        <div className='w-[75vw] font-semibold  top-[18vw] text-white '>
          <h1 className="text-5xl ml-2">{data.title || data.name }</h1>
          <p className='text-1xl   mb-2  text-white '>{data.overview.slice(0,200)}</p>
          <Link className='w-[2vw] hover:bg-red-500 duration-1000 calci p-2 mt-5 ml-4 rounded-md bg-purple-500'>Explore More</Link>
          
        </div>
    </div>
   </>
  )

}
export default Header