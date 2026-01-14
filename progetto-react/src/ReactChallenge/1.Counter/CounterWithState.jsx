import React, { useState } from 'react'

const CounterWithState = () => {

    const [contatore, setContatore] = useState(0); 
    function decrementa(){
        setContatore((prev)=>{
            if (prev<=0){
                return 0; 
            }
            return prev-1;
        }); 
    }; 

  return (
    <div>
        <h5></h5>
        <button className='btn btn-secondary' onClick={()=>setContatore(prev=>prev+1)}>Aumenta</button>
        <span>{contatore}</span>
        <br /><button className='btn btn-secondary' onClick={decrementa}>Diminuisci</button>
    </div>
  )
}

export default CounterWithState