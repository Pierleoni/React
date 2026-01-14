import React, { useRef } from 'react'

const CounterWithoutState = () => {
    const counterRef = useRef(0); 
    console.log(counterRef.current); 
    const decrementa = ()=>{
        if(counterRef.current<=0){
            console.log(`Il valore del contatore è: ${counterRef.current}`); 
            return 0; 

        }
        counterRef.current-=1;
        
    }; 
    const incrementa = ()=>{
        counterRef.current+=1; 
        console.log(`Il valore del contatore è: ${counterRef.current}`)

    }
  return (
    <div>
        <h6>Valore Contatore: {counterRef.current>0?`${counterRef.current++}`: 0}</h6>
        <br /><button className='btn btn-primary' onClick={incrementa} >Incrementa</button>
        <br /><button className='btn btn-primary' onClick={decrementa} >Decrementa</button>
    </div>
  )
}

export default CounterWithoutState