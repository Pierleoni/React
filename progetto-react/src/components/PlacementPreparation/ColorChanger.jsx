import React, { useState } from 'react'

export const ColorChanger = () => {
    // Dichiaro variabile di stato color inizializzata come colore nero
    const [color, setColor] = useState("black")
    
    // Dichiaro event handler per gestire il cambio di stato 
    const handleClick = ()=>{
        // Aggiorno coloro prendendo il suo valore attuale 
        // E se il valore attuale è nero allora lo aggiorno in rosso
        // Se è rosso lo aggiorno a nero
        setColor(prev=>(prev === "black"?"red": "black"))
    }

    return (
    <div>
        {/* L'elemento h4 si ancora alla variaible di stato color */}
        <h4 style={{color: color}}>Il mio testo</h4>
        {/* In questo modo; trmaite event listener su button, al click del bottone aggiorno la variabile di stato  */}
        <button type='button'  className='btn btn-warning' onClick={handleClick}>Cambia colore del testo</button>
    </div>
    )
}
