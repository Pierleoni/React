import React, { useState } from 'react'
/* 
Creare un form React con un campo di input e un bottone di submit che logga il valore di input nella console
*/

const InputForm = () => {
    // Dichiaro variabile di stato inzializzata come stringa vuota
    const [inputValue, setInputValue] = useState("React")
    const[showMsg, setShowMsg] = useState(false)
    // Event handler che gestisce il submit dei dati 
    // Prende in input 'e'; cioè l'elemento html che ha scatenato l'evento
    const handleSumbit = (e)=>{
        // Evito il ricarimento della pagina allo scatenarsi dell'evento 
        e.preventDefault(); 
        // Al click del bottone viene visualizzato un messaggio di alert 
        alert("Dati inviati");
        // Stampo in console il valore del campo di input 
        console.log(inputValue);
    }
    return (
        <div>
            
            <form onSubmit={handleSumbit}>
                <div className="form-group">
                <label htmlFor="InputText">Scrivi qui: </label>
                <input type="text" value={inputValue} className="form-control" placeholder='Digita il testo...'  onChange={(e)=>setInputValue(e.target.value)}/>
                <button type= "submit" className='btn btn-primary' id= "InputText">Invia</button>
                </div>
                </form>
                
        </div>
    )
}

export default InputForm