import React, { useState } from 'react'
// Dichiaro componente 
const CampoRicerca = () => {
    // Dichiaro useState con currentState inizializzato a stringa vuota 
    const [testoRicerca, setTestoRicerca] = useState("");
    // Dichiaro event listener dove tramite destrutturazione prendo l'evento target
    const handleChange = ({target})=>{
        // Dichiaro nuova costante e gli assegno il valore digitato, quello che scatena l'evento
        const newTestoRicerca = target.value; 
        // Dopodiche richiamo il setter dello useState e aggiorno il valore corrente dello stato con il valore digitato ovvero quello che scatena l'evento 
        setTestoRicerca(newTestoRicerca)
    }
  return (
    <>
    <div className='input-group mb-3'>
        <input 
            type="text" 
            className='form-control' 
            placeholder='Cerca qui...'
            // Per fare un controlled input aggancio il valore della casella di input con il valore corrente dello stato 
            value={testoRicerca}
            
            onChange={handleChange}
        />
    </div>
        <p>Stai cercando: {testoRicerca}</p>
    </>
  )
}

export default CampoRicerca