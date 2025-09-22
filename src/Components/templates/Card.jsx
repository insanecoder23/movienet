import React from 'react'
import { Link } from 'react-router-dom'

function Card({data,title}) {
  // console.log(title)
  return (Array.isArray(data)) ? (
    <div className='flex flex-wrap px-4 bg-[#1F1E24] w-full'>
      {data.map((d, i) => (
        <Link to={`/${d.media_type || title}/details/${d.id}`} className='w-[22vw] mr-[2%] mb-[2%]' key={i}>
          <img
            className='h-[40vh] object-cover w-full'
            src={`https://image.tmdb.org/t/p/original${d?.backdrop_path ||d?.poster_path || d?.profile_path}`}
            alt=""
          />
          <h1 className='text-2xl text-zinc-400 mt-3 font-semibold'>
            {d.title || d.original_name || d.original_title}
          </h1>
        </Link>
      ))}
    </div>
  ) : <p>not</p> 
}

export default Card