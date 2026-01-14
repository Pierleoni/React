import React, { useState } from 'react'
/* 
Crea un componente che renderizza un paragrafo con un colore 
a caso ogni volta che un bottone viene cliccato
*/
const RandomColor = () => {
    // Dichiaro variaible di stato inizializzata come stringa vuota
    const [color, setColor] = useState(""); 
    // Event handler che gestisce il cambio del colore del testo randomicamente quando il bottone viene cliccato
    const handleClick = ()=>{
        // Dichiaro un array di  colori 
        const colors = ["red", "green", "blue", "purple", "aqua"]
        // Dichiaro una variaible in cui salvo la genrezione di un indice casuale: 
            // Math.random: genera un numero tra 0 e 1
            // Questo numero lo moltiplico per la lunghezza dell'array; ottenendo un valore compreso tra 0 e colors.length - 1
            // Infine applico Math.floor per ottenere un numero intero
        const randomIndex = Math.floor(Math.random()*colors.length);
        // Aggiorno la variaible di stato accedendo agli indici casuali dell'array colors
        setColor(colors[randomIndex])
    }
  return (
    <div>
        <p style={{color: color}}>Testo con colori random</p>
        <button onClick={handleClick}>Clicca per cambiare colore</button>
    </div>
  )
}

export default RandomColor