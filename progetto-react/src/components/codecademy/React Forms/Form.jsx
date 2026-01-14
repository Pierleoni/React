import React from "react";
/*
=============== 
Form in React
================

Pensa a come funzionano i form in un ambiente tradizionale non React.
Un utente inserisce dei dati nei campi di input di un form, 
ma il server non ne è a conoscenza.
Il server rimane “all’oscuro” finché l’utente non preme il pulsante Submit, 
che invia tutti i dati del form al server in un’unica volta.

In React, così come in molti altri ambienti JavaScript, 
questo non è l’approccio migliore.

Il problema riguarda l’intervallo di tempo in cui il form “crede” 
che l’utente abbia inserito un certo valore, mentre il server “crede” 
che ne abbia inserito un altro.
Cosa succede se, durante questo intervallo, 
un’altra parte dell’applicazione ha bisogno di conoscere ciò che l’utente ha digitato?
Potrebbe interrogare il form o il server e ottenere due risposte diverse.

In un’applicazione JavaScript complessa, 
con molte parti interdipendenti, 
questo tipo di disallineamento può facilmente causare errori e comportamenti imprevisti.

In un form React, 
l’obiettivo è fare in modo che lo stato dell’applicazione 
(e quindi il “server” o la logica centrale) sia informato di ogni nuovo carattere inserito o cancellato, non appena l’evento avviene.

In questo modo, l’interfaccia grafica rimane sempre sincronizzata con il resto dell’applicazione.


===================
Input e onChange
===================


Vediamo come vengono gestiti i form in React.

In un normale form HTML, lo stato del form è solitamente gestito dal browser.
Il server non viene aggiornato finché l’utente non preme il pulsante submit.

In React, invece, il funzionamento è leggermente diverso.
In un form React, lo stato del form può essere gestito direttamente dal componente,
e gli aggiornamenti vengono attivati dall’evento onChange.

Quando l’utente interagisce con un campo di input, 
ad esempio inserendo o cancellando dei caratteri, 
l’evento onChange viene eseguito e aggiorna lo stato del componente.

Questo meccanismo consente al componente di riflettere immediatamente qualsiasi modifica effettuata dall’utente e di aggiornare di conseguenza la vista.

Vediamo ora nel dettaglio come funziona.

*/

// Siccome se renderizziamo questo componente non accade nulla scriviamo un event handler per gestire l'inserimento/la cancellazione dei valori nel campo di input
const Input = ()=>{
    
    const [userInput, setUserInput] = useState("");

    const handleUserInput = (e)=>{
        setUserInput(e.target.value);
    }
    return (
    
    <>
    {/* 
    Aggiornare il valore di un input

    Quando un utente digita nel campo <input>, 
    viene generato un evento change, che richiama la funzione handleUserInput(). 
    Questo è corretto.

    La funzione handleUserInput() 
    imposta la variabile di stato userInput con il testo attualmente 
    presente nel campo <input>. Anche questo è corretto.

    Tuttavia, c’è un problema: 
    puoi aggiornare userInput quanto vuoi, ma il valore dell’input (value) 
    non si aggiornerà automaticamente se non viene esplicitamente 
    collegato allo stato.

    In React, la prop 'value' di un elemento <input> viene utilizzata 
    per controllare il valore dell’input 
    e mantenerlo sincronizzato con lo stato del componente. 
    Senza impostare la prop value, le modifiche effettuate dall’utente 
    non sarebbero pienamente gestite dallo stato del componente, 
    causando incoerenze e potenziali bug nel tempo.

    Per garantire che il valore dell’input 
    corrisponda sempre allo stato del componente, è necessario:

    impostare la prop value sull’input

    usare l’evento onChange per aggiornare lo stato con il nuovo valore

    Quando lo stato viene aggiornato, 
    il componente viene renderizzato nuovamente e la prop value dell’input 
    assume il nuovo valore presente nello stato.

    In questo modo, 
    lo stato del componente diventa la “fonte di verità” (source of truth) 
    per il valore dell’input, 
    assicurando che i dati del form siano sempre coerenti, affidabili 
    e facilmente gestibili o inviabili.

    Ad esempio, in un form di login con campi email e password, 
    si imposterebbe la prop value per entrambi gli input e si aggiornerebbe 
    lo stato ogni volta che l’utente digita un nuovo valore. 
    Così facendo, i dati del form restano sempre sincronizzati con l’input 
    dell’utente.
    */}
      <div className={styles.emailContainer}>
        <h2>Let's stay in touch.</h2>
        <p>Sign up for our newsletter to stay up-to-date on the latest products, receive exclusive discounts, and connect with other programmers who share your passion for all things tech.</p>
        <form>
          <label for="email">Email: </label>
          <input id="email"  value={userInput} type="text" onChange={handleUserInput}/>
        </form>
      </div>
      <div className={styles.inputDisplay}>
        {/* mettendo l'attributo value nell'elemento <input>, ogni volta che scriviamo qualcosa nel campo il testo verra immediatamente storato nella variabile di stato */}
        <h2>Current User Input: </h2>
        <h4>{userInput}</h4>
      </div>
    </>
  );
}



/* 
============================
Controlled vs Uncontrolled
============================

Quando si lavora con i form in React, è fondamentale comprendere la differenza tra
controlled component e uncontrolled component, perché riguarda direttamente
il modo in cui React gestisce i dati inseriti dall’utente.

Partiamo dal concetto più semplice: l’uncontrolled component.

!Un uncontrolled component è un componente che gestisce autonomamente il proprio stato.
Un classico esempio è l’elemento HTML:

<input type="text" />

Questo input mantiene internamente il valore digitato dall’utente.
Se in qualsiasi momento vogliamo sapere cosa è stato scritto,
possiamo interrogare direttamente il DOM:

let input = document.querySelector('input[type="text"]');
let typedText = input.value;

In questo caso, è l’elemento <input> stesso a “ricordare” il testo inserito.
React non ha un controllo diretto su questo valore: 
si limita, eventualmente, a leggerlo.
Per questo motivo l’input è definito uncontrolled component.

Un controlled component, invece, funziona in modo opposto.

!Un controlled component non conserva al suo interno alcuno stato.
Il valore che mostra non è deciso da lui, ma viene ricevuto dall’esterno tramite le props.
In React, questo “esterno” è quasi sempre lo stato di un componente.

Quando assegniamo all’input la prop value, ad esempio:

<input value={userInput} />

!l’input smette di usare la propria memoria interna.
!Da quel momento in poi, il valore visualizzato dipende esclusivamente
!dallo stato React associato.

Ogni volta che l’utente digita un carattere:
*- si scatena l’evento onChange
*- l’evento aggiorna lo stato React
*- React ricalcola il JSX
*- l’input riceve un nuovo valore tramite la prop value

In questo scenario, React diventa l’unica fonte di verità (source of truth).
L’input non “decide” più nulla: 
si limita a mostrare ciò che React gli fornisce.

Questo è il motivo per cui parliamo di controlled component:
il componente è completamente controllato dallo stato React.

Ripensando agli esercizi svolti, la pagina si aggiornava in tempo reale
a ogni carattere digitato. Questo accade proprio perché il valore dell’input
era sincronizzato con lo stato del componente.

In sintesi:
- uncontrolled component → il dato vive nel DOM
- controlled component → il dato vive nello stato React

L’approccio controllato è quello preferito in React,
perché garantisce coerenza, prevedibilità e una gestione centralizzata dei dati.
*/





export default Input;