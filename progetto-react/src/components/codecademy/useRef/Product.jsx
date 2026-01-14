import React, { useRef, useState } from 'react'
// Vediamo ora diversi casi d'uso: 
// Dichiaro componente Product
const Product = () => {
    // Dichiaro e inizializzo variabile di stato a 10; rappresenta il prezzo corrente del prodotto
    const [currentPrice, setCurrentPrice] = useState(10); 
    // Dichiaro e inizializzo variabile di stato con la prima variabile di stato; rappresenta il prezzo precedente del prodotto
    // const [previousPrice, setPreviousPrice] = useState(currentPrice); 

    // Ora supponiamo che la complessita di questo componenten aumenti a discapito della performance 
    // Perché, come abbiamo gia detto, troppi useState portano a re-rendering non voluti ne necessari rendendo il componente più lento 
    // e portando a possibili bug,  quindi aumentando il rischio  di lagging e comportamenti non voluti 
    // Quindi è coretto che currentPrice sia uno useState; perché ogni volta che cambiamo il prezzo volgiamo che il nostro componente si aggiorni con il prezzo corrente 
    // Mentre per il prezzo precedente del prodotto sarebbe meglio evitare ogni volta un re-render del componente, quindi è meglio usare un refs
    
    // Salvo in una variabile un ref, cioè l’oggetto restituito da useRef, la cui proprietà current è inizializzata con il valore di stato currentPrice al primo render.
    const previousPrice = useRef(currentPrice); //previousPrice = {current: currentPrice}

    // Event handler che gestisce il cambio di prezzo del prodotto al click del bottone
    const changePrice = ()=>{
        // Aggiorno la seconda variabile di stato in base al prezzo corrente del prodotto
        // Questi perché al click del bottone il prezzo corrente diventa il prezzo precedente 
        // setPreviousPrice(currentPrice); 
        
        // Anziche usare un setter state cambiamo manualmente il valore dell'oggetto ref 
        previousPrice.current = currentPrice; 

        // Aggiorno la variabile currentPrice: 
        // L'aggiornamento avviene generando un numero randomicamente da 0 a 100 e arrotondandolo come numero intero 
        setCurrentPrice(Math.round(Math.random()*100)); 
        // Da notare, come detto in precedenza, che React esegue il re-render del componente dopo aver accumulato 
        // le due modifiche e ricalcola il componente una volta sola 


    }; 
    
  return (
    <div>
        <div>
            {/* Restituisco un elemento button con event listener onClick il cui valore è la chiamata dell'event handler changePrice */}
            <button className="btn btn-success" onClick={changePrice}>Cambia Prezzo</button>
            {/* Restituisco tre elementi span 
            I primi 2 visualizzano le due variabili di stato aggiornate*/}
            <br /><span>Prezzo corrente: {currentPrice}</span>
            {/* <br /><span>Prezzo Precedente: {previousPrice}</span> */}

            {/* Renderizzo il valore della proprietà current di previousPrice */}
            <br /><span>Prezzo Precedente: {previousPrice.current}</span>
            {/* Il terzo elemento in base alla condizione se currentPrice è maggiore di previousPrice: 
            Visualizza la differenza tra questi due valori */}
            {/* <br /><span>Incremento/Decremento: {currentPrice>previousPrice?`⬆️ ${currentPrice-previousPrice}`: `⬇️ ${currentPrice-previousPrice}`}</span> */}
            {/* Se il valore della variabile di stato currentPrice è maggiore del valore della proprieta current dell'oggetto ref: 
            Rendenrizza una freccia in alto con il risultato della differenza tra questi due
            Altrimenti renderizza una freccia che punta verso il basso sempre con il risultato della differenza tra currentPrice e current */}
            <br /><span>Incremento/Decremento: {currentPrice>previousPrice.current?`⬆️ ${currentPrice-previousPrice.current}`: `⬇️ ${currentPrice-previousPrice.current}`}</span>
        </div>
    </div>
  )
}

export default Product;