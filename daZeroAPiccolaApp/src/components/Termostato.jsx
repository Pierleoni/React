import React, { useState } from 'react'

const Termostato = () => {
    const [temperatura, setTemperatura] = useState(0); 
    const increment = ()=>setTemperatura(prev=>prev+1); 
    const decrement = ()=>setTemperatura(prev=>prev-1); 
  return (
    <div className='card' style={{width:"10 rem"}}>
        <div className='card-body'>
            <h1 className='card-title'>
                La temperatura è: {temperatura}°
            </h1>
                <button className='btn btn-primary' onClick={increment}>+</button>
                <button className='btn btn-primary' onClick={decrement}>-</button>
        </div>
    </div>
  )
}

export default Termostato