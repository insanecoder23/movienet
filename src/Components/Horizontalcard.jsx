import React from 'react'
import Dropdown from './templates/Dropdown'
import { Link } from 'react-router-dom'

function Horizontalcard({data}) {
  return  (
    <div className='w-full h-[40vh]  p-5'>
      <div className='w-[100%] overflow-y-hidden flex'>
         {data.map((d,i)=>(
          
         <div key={i} className='min-w-[15%] mr-5  my-10  bg-zinc-900 '>
           <Link to={`/${d.media_type }/details/${d.id}`}><img className='w-full h-[45%] object-cover' src={`https://image.tmdb.org/t/p/original${d.backdrop_path || d.profile_path || d.poster_path }`}  alt="" /> 
      </Link> 
          <h1 className='w-[70%] p-2 text-xl font-black text-white'>
            {d.title || d.original_name || d.original_title}
            </h1>
          
            <p className='w-[90%]  p-2  text-white'>
                {d.overview ? d.overview.slice(0, 100) : "No description"}
              <span className="text-blue-200"> more </span>
            </p>
          </div> 
      
    ))}
    
 </div>

    </div>
  )
}

export default Horizontalcard