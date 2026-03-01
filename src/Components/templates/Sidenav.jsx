import React from 'react'
import { Link } from 'react-router-dom'


function Sidenav(){
  return (
<div className='w-[20%] h-full  p-5 bg-transparent border-r-[2px] border-zinc-600'>
        <h1 className='text-white'>
        <i className="text-5xl text-blue-200 ri-tv-fill mr-3"></i>
        <span className='text-2xl  font-[satoshi]' >THE PLATFORM</span>
        </h1>
        <nav className='mt-10 mb-5 px-5 flex flex-col gap-2 text-purple-500 font-[Asimovian] text-[1.3vw]'>
            <h1 className='mb-4   text-yellow-200'> New Feed</h1>
            <hr  className='w-full text-zinc-600 mb-5'/>
           <Link to="/Trending" className='hover:bg-green-100 rounded-md p-3 hover:text-red-300 duration-500'>
           <i className=" mr-2  ri-bard-line"></i>
           Trending</Link>
           <Link to="/Popular" className='hover:bg-green-100 rounded-md p-3 hover:text-red-300 duration-500 '>
           <i className=" mr-2 ri-fire-line"></i>
           Popular</Link>
           <Link to="/Movies" className='hover:bg-green-100 rounded-md p-3 hover:text-red-900 duration-500'>
           <i className=" mr-2 ri-film-line"></i>
           Movies</Link>
           <Link to="/Tvshow" className='hover:bg-green-100 rounded-md p-3 hover:text-red-900 duration-500'>
           <i className=" mr-2 ri-tv-2-fill"></i>
           Tv Show</Link>
           <Link to="people"  className='hover:bg-green-100 rounded-md p-3 hover:text-red-900 duration-500'>
           <i className=" mr-2 ri-team-line"></i>
           People</Link>
           
        </nav>
        <hr className='text-zinc-600' />
                <nav className='mt-10 mb-5 px-5 flex flex-col gap-2 text-purple-500 font-[Asimovian] text-[1.3vw]'>
            <h1 className='mb-4 text-xl -my-3 text-green-500'> Website Information </h1>
           <Link  className='hover:bg-green-100 rounded-md p-3 hover:text-[#50d71e] duration-500'>
        <i className=" mr-2 ri-contacts-fill"></i>     
           Contact </Link>
           <Link  className='hover:bg-green-100 rounded-md p-3 -my-5 hover:text-red-900 duration-500'>
           <i className=" mr-2 ri-team-line"></i>
           About
           </Link>
        </nav>
</div>
  )
}

export default Sidenav