import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncloadPerson, removePerson } from '../Store/actions/Personaction';
import { Link, Outlet, useLocation, useNavigate, useParams } from 'react-router-dom';
import Horizontalcard from './Horizontalcard';

function Persondetailes() {
  let  {id}=useParams()
       let {pathname}=useLocation()
       let Navigate=useNavigate();
      const dispatch = useDispatch();
     let {info} = useSelector((state) => state.person)
      
      useEffect(()=>{
      dispatch(asyncloadPerson(id))
      return ()=>{
        dispatch(removePerson()); 
      }
      },[id,dispatch])    
  return (
    <>
    <div className='w-screen  flex h-[100vw] bg-zinc-900 p-5' >
      <div className='p-10  flex  flex-col gap-2 '><img 
            className='h-[40vh]  w-[25vw] object-cover '
            src={`https://image.tmdb.org/t/p/original/${info?.detail.profile_path}`}
            
          alt=""
          />
          <nav className=' flex gap-10 mr-5   text-zinc-200'>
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
 
      <h1 className='text-white text-2xl font-bold mt-4 ml-4 '>Also know as</h1>
           <p className='text-zinc-200 mb-5 ml-4'> {(info?.detail.also_known_as)}</p> 
           <h1  className='ml-4  font-[sain-satoshi] text-3xl'>Birth place {info?.detail.birthday} <br />
             Death place {info?.detail.deathday}</h1>
          
    </div>
    <div className=' text-white w-[80vw]  overflow-hidden h-screen my-10 mr-5'>
      <h1 className='text-5xl  font-semibold'>Biography</h1>
      <p className='text-1xl mt-3 text-zinc-400'>{info?.detail.biography}</p>
      <Horizontalcard data={info?.combinedCredits?.cast || []} />
    </div>

  </div>
  {/* <div className='w-screen h-screen bg-red-200'></div>   */}
  </>
  )
}

export default Persondetailes