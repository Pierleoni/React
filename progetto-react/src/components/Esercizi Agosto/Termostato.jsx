import React, { useState } from 'react'

const Termostato = () => {
    const [temperatura, setTemperatura] = useState(0)
  return (
    <div>
        <h1>{temperatura}</h1>
        <button className='btn btn-success' onClick={()=>setTemperatura(prev=>prev+1)}>+</button>
        <button className='btn btn-success'onClick={()=>setTemperatura(prev=>prev-1)}>-</button>
        
    </div>
  )
}

export default Termostato