/* eslint-disable no-unused-vars */
import React from 'react'

function Dropdown({title,option,func}) {
  return (
    <div className='select bg-zinc-200 w-1/8  mt-4 rounded-full p-3'> 
    <select defaultValue="0" onChange={func} name ="format"  id="formate">
        <option value="0" disabled>
            {title}
        </option>
        {option.map((o,i)=>(
            <option  value={o}>{o.toUpperCase()}</option>
        ))}
    </select>
    
    </div>
  )
}

export default Dropdown