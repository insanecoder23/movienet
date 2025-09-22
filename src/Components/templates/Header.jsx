import React from 'react'

function Header({data}) {
  return (
    <div
     style={{
  background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(https://image.tmdb.org/t/p/original${data?.backdrop_path || data?.profile_path})`,
  backgroundPosition: "upper" ,
  backgroundSize: "cover"
}}

      className='w-full h-[50vh] '
    >

    </div>
  )
}

export default Header