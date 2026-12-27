import React, { useState } from 'react'
// Dichiaro componente 
const MessaggioSegreto = () => {
    // Dichiaro useState con valore corrente inizializzato a false 
    const [mostra, setMostra] = useState(false); 
  return (
    <div>
        <button 
            className='btn btn-primary' 
            // Al click inverte lo stato: mostra/nasconde il messaggio
            onClick={()=>setMostra(prev=>!prev)}>
                Mostra messaggio</button>
        {/* Se il valore corrente è truthy viene mostrato il messaggio segreto */}
        {mostra&&<p><b>Scemo chi legge</b></p>}
    </div>
  )
}

export default MessaggioSegreto