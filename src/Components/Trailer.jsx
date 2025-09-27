import React from 'react'
import ReactPlayer from 'react-player'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'

function Trailer() {
  let { pathname } = useLocation()

  const category = pathname.includes("movie") ? "movie" : "tv"
  const ytvideos = useSelector((state) => state[category]?.info?.videos)

  console.log("Video data:", ytvideos)

  return (
    <div className='w-full h-screen  z-[100] flex items-center justify-center absolute top-0 left-0 bg-black'>
               <ReactPlayer
          url={`https://www.youtube.com/watch?v=${ytvideos.key}`}
          controls
          playing={false}
          width="80%"
          height="80%"
        />
    </div>
  )
}

export default Trailer
