import React from 'react'

/* 
Scrivi un componente React che visualizzi un saluto in base 
all'ora corrente (ad esempio, "Buongiorno", "Buon pomeriggio").
*/

const GreetingByHour = () => {
    // Nella variaibile hours salvo l'oggetto Date ed estrapolo l'ora
    // L'oggetto Date usa la time zone del browser e fa visualizzare una data completa come una stringa di testo 
    const hours = new Date().getHours(); 
    // Dichiaro la variaible senza inizializzarla
    let greeting; 
    // Se il clock dell'oggetto Date è minore di 12(mezzogiorno)
    if(hours<12){
        // Inizializzo greeting con la stringa Buongiorno
        greeting = "Buongiorno";
    // Se il clock dell'oggetto Date è maggiore di 18(sera)
    }else if(hours>18){
        // inizializzo gretting con la stringa Buona sera
        greeting = "Buona sera"
    }else{
        // Altrimenti inizializzo greeting con la stringa buon pomeriggio
        greeting = "Buon pomeriggio"
    }
  return (
    <div>
        {/* Renderizzo la variabile greeting */}
        <h3>{greeting}</h3>
    </div>
  )
}

export default GreetingByHour