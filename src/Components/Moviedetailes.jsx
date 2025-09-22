import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { asyncloadmovie, removemovie } from '../Store/actions/movieActions';
import { useParams } from 'react-router-dom';

function Moviedetailes() {
   let  {id}=useParams()
   console.log(id)
  const dispatch = useDispatch();
  useEffect(()=>{
  dispatch(asyncloadmovie(id))
  return ()=>{
    dispatch(removemovie());
  }
  },[])
//  let {info} = useSelector((Movie)=>Movie.image)

  
  return (
    <div>Moviedetailes</div>
  )
}

export default Moviedetailes