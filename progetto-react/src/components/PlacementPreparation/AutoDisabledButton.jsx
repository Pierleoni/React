import React, { useState } from 'react'

/* 
Crea un bottone che viene disabilitato dopo che è stato cliccato
*/



const AutoDisabledButton = () => {
    // Dichiaro variabile di stato inizializzata a false
    const [isDisabled, setIsDisabled] = useState(false);
  return (
    <div>
        {/* L'attributo 'disabled' è un attributo booleano: 
            questo attributo serve per impedire all'utente di utilizzare l'elemento 
            fino a quando non viene soddisfatta una condizione.
        Difatti disabled ha come valore la variabile di stato che come valore corrente è false.
        L'event linstenr onClick aggiorna, tramite setter state, il valore corrente della variabile di stato a true e disabilita il bottone una volta cliccato */}
        <button className="btn btn-secondary" disabled = {isDisabled} onClick={()=>setIsDisabled(true)}>Clicca per disabilitare</button>
    </div>
  )
}

export default AutoDisabledButton