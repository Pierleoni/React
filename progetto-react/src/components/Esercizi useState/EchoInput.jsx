import React, { useState } from 'react'

// Definisco componente
const EchoInput = () => {
    // Dichiaro useState 
    const [text, setText] = useState("")
    // Dichiaro event handler per gestire il testo scritto nel campo di input 
    // target è l'elemento HTML che ha generato l'evento (<input />)
    const handleChange = ({target})=>{
        // target.value → è il valore attuale del campo di input, cioè ciò che l'utente ha digitato fino a quel momento.
        const newText = target.value;
        // Stampo il valore di newText per debug
        console.log(newText);
        // Aggiorno il valore attuale del campo d input tramite setter state
        setText(newText);

    };
  return (
    <div className='input-group mb-3'>
        <form > 
            <label htmlFor=""></label>
            <input type="text" className = "form-control" placeholder='Scrivi qui' value={text} onChange={handleChange}/>
        </form>

    </div>
  )
}

export default EchoInput