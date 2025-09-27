import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncloadtv, removetv } from "../Store/actions/Tvaction";
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import Horizontalcard from './Horizontalcard';
function Tvdetailes() {
  let  {id}=useParams()
     let {pathname}=useLocation()
    //  console.log(pathname)
    //  console.log(id,media_type)
     let Navigate=useNavigate();
    const dispatch = useDispatch();
   
    
    useEffect(()=>{
    dispatch(asyncloadtv(id))
    return ()=>{
      dispatch(removetv()); 
    }
    },[id,dispatch])
   let {info} = useSelector((state) => state.tv)
    
let firstWithPoster = [];
if (Array.isArray(info)) {
  firstWithPoster = info.filter(item => item.poster_path !== null);
}
console.log(firstWithPoster);

   return info ? (
    <div style={{
        background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(https://image.tmdb.org/t/p/original${info.detail?.backdrop_path})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat"
      }}
       className='w-full  realtive opacity-[100%]  h-[185vh] p-10'>
        <nav className='w-full flex gap-10  text-zinc-200'>
          <Link onClick={()=>Navigate(-1)} className='hpver:text-[#6556CD] ml-10  ri-arrow-left-line'>
          </Link>
            <a href="">
              <i
               class='ri-external-link-fill'></i>
            </a>
            <a href="">
              <i class="ri-earth-fill">
              </i>
            </a>
            <a href="">imdb</a>

        </nav>
        <div className='w-full flex my-5  gap-5 '>
          <img className=" w-[20vw] h-[43vh] ml-7 my-6" src={`https://image.tmdb.org/t/p/original${info.detail?.backdrop_path}`} alt="" />
          <div className='w-full ' >
            <h1 className='text-5xl text-white font-semibold my-4'>{info.detail.original_title }</h1>
            <div className='w-[5vw] h-[5vw] my-4 text-white  gap-4 bg-red-100 rounded-full  flex text-black'>
              <h1 className='text-[36px] my-[10px] mx-[18px] text-center font-semibold text-yellow-500'>{((info.detail.vote_average)*10).toFixed()}</h1>
            <h2 className='text-2xl -my-1 ml-2 text-white font-semibold'>user Score</h2>
            <h1 className='text-1xl ml-5 mt-5 whitespace-nowrap'>{info.detail.release_date}</h1>
            <h1 className='mt-5 ml-5'>{info.detail.runtime}min</h1>
            </div>
        <h1 className='text-3xl font-semibold text-white'>Overview</h1>
        <h3 className='text-white'>{info.detail.overview}</h3>
        <h1 className='text-white text-3xl my-5 font-bold'>tv Translate</h1>
        <h1 className='text-white'>{info.translations.join(" , ")}</h1>
        <Link to={`${pathname}/trailer`}
 className='bg-blue-500 gap-2 rounded-md p-2 ml-10'>
       <i class="ri-arrow-right-fill text-white inline-block my-6   ">play video</i>
        </Link>
        <hr className='text-white w-full'  />
            </div>
        </div>
        <div className='w-full h-[32vh] overflow-x-auto flex items-center justify-center
        gap-3 p-2'>
      {info.detail.seasons.map((d,i)=>(
        <img  className=" w-full h-full object-cover " src={`https://image.tmdb.org/t/p/original${d?.backdrop_path ||d?.poster_path || d?.profile_path}`}
            alt=""/>
      ))}
      </div>
      <Horizontalcard   data={info.recommendation.length > 0 ? info.recommendation : info.similar}/>
        <Outlet/>
       </div>

      
  ) : <h1>Loading</h1>
}

export default Tvdetailes