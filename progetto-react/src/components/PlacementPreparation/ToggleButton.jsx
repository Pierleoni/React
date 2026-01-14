import React, { useState } from 'react'
/* 
Creare un componente React che si abilita tra 'ON' e 'OFF' quando un bottone viene cliccato
*/
const ToggleButton = () => {
    // Dichiaro variabile di stato e la inizializzo a false
    const [isOn, setIsOn] = useState(false); 

    // Dichiaro variabile di stato e la inizializzo come stringa con valore "OFF"
    const [showMsg, setShowMsg] = useState("OFF")
    // Event handler che gestisce l'aggiornamento della variabile di stato booleana (da false a true e viceversa) 
    const handleClick = ()=>{
        // Aggiorno lo stato prendendo il suo valore attuale: 
        // Se il suo valore attuale è true allora diventa false e se è false diventa true
        setIsOn(prev=>!prev); 
        // Aggiorno lo stato prendendo il suo valore attuale: 
        // Se il valore attuale è uguale a "OFF" viene aggiornato a "ON"
        setShowMsg(prev=>(prev === "OFF"? "ON": "OFF"))
    }
    return (
    <div>
        {/* Se isOn = false AND showMsg uguale a "OFF": 
            Viene visualizzato un paragrafo con il valore corrente dello stato showMsg
            Altrimenti viene visualizzato un altro paragrafo con il valore corrente aggiornato della variabile di stato showMsg*/}
        
        <div>{!isOn&&showMsg === "OFF"? <p>Initially: {showMsg}</p>: <p>After clicking the button: {showMsg}</p>}</div>
        {console.log(isOn)}
        {/* L'event listenr onClick richiama l'event handler handleClick */}
        <button className="btn btn-warning" onClick={handleClick}>Clicca qui</button>
    </div>
    )
}

export default ToggleButton