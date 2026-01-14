import React, { useState } from 'react'
import { Count } from '../codecademy/spiegazioneHooks/Hook/useEffect'

const Contatore = () => {
    //  Dichiaro variabile di stato e la inzializzo a 0
    const [count, setCount] = useState(0)
  return (
    <div>
        {/* Se count è falsy(cioè 0): 
          Visualizzo il paragrafo p con il valore iniziale dello stato
          Altrimenti visualizzo un altro paragrafo p con il valore aggiornato*/}
        {!count?<p>Initially: {count}</p>: <p>Count: {count}</p> }
        {/* Su button tramite event listener onClick; prendo il valore attuale di count e lo aggiorno di 1.
        In questo modo al click del bottone il valore dello stato si aggiorna di una unità*/}
        <button type ="button" className="btn btn-warning" onClick={()=>setCount(prev=>prev+1)}>Increment</button>
    </div>
  )
}

export default Contatore;