import React, { useRef, useState } from 'react'

const Chronometer = () => {
    const [toogle, setToogle] =useState(false); 
    const [reset, setReset] = useState(); 
    const hoursRef = useRef(0); 
    const minutesRef = useRef(0); 
    const secondsRef = useRef(0); 
    // TODO: Implementare l'avvio/pausa del cronometro e il reset del display + la visualizzazione del tempo in stile cronometro

  return (
    <div className='card text-center'>
      <div className='card-header'>
        <h3></h3>
      </div>
      <div className='card-body gap-4'>
        <button className='btn btn-primary' onClick={()=>setToogle(prev=>!prev)}>{!toogle? "Start": "Pause"}</button>
        <button className='btn btn-primary'>Reset</button>
      </div>
    </div>
  )
}

export default Chronometer