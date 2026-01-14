/*
================================================================
Separazione tra Container Components e Presentational Components
================================================================
Nel corso dello sviluppo di applicazioni React, 
è frequente imbattersi in componenti che assumono troppe responsabilità, diventando progressivamente complessi e difficili da mantenere.
Per affrontare questo problema, 
React mette a disposizione diversi pattern di progettazione 
che aiutano a organizzare il codice in modo più chiaro e modulare.

Uno di questi pattern consiste nel: 
*separare la logica applicativa dal rendering dell’interfaccia.

In particolare, se un componente:

- gestisce uno o più stati

- esegue calcoli basati sulle props

- contiene logica applicativa complessa

allora non dovrebbe occuparsi anche del rendering del JSX.
=============================
Perché separare i componenti
=============================
Suddividere un componente complesso in più componenti più semplici permette di:

1. ridurre la complessità del codice

2. migliorare la leggibilità

3. facilitare il riutilizzo dei componenti

4. rendere il codice più semplice da testare e manutenere

La soluzione consiste nell’adottare una distinzione 
chiara tra componenti con responsabilità diverse.

=======================================
Il pattern Container / Presentational
=======================================

Il pattern si basa sulla separazione dei componenti in due categorie principali:

1. Container Components (Stateful)

*I container component sono responsabili della logica dell’applicazione. 
In particolare:

!- mantengono e aggiornano lo stato

!- eseguono eventuali calcoli o trasformazioni dei dati

!- passano dati e funzioni ai componenti figli tramite props

Questi componenti non si concentrano sull’aspetto grafico, 
ma sul comportamento dell’applicazione.

2. Presentational Components (Stateless)

I presentational component hanno il solo compito di:

!- ricevere dati tramite props

!- renderizzare il JSX

!- mostrare l’interfaccia utente

Non gestiscono stato complesso né logica applicativa, e per questo risultano:

più semplici

più riutilizzabili

più facili da comprendere

==============================
Creare un Container Component
===============================

Separare un container component da un presentational component è una pratica molto diffusa 
e consigliata nello sviluppo di applicazioni React.

La parte funzionale di un componente — come la gestione dello stato o i calcoli basati sulle props — 
può essere estratta in un container component, detto anche componente stateful.

Il container component ha due responsabilità fondamentali:

?1. Gestire lo stato
!Creare, aggiornare e mantenere lo stato necessario al funzionamento del componente.

?2. Fornire i dati ai componenti presentational
!Passare lo stato e le funzioni di aggiornamento ai componenti figli tramite le props.

Benefici della separazione

Grazie a questa struttura:

- la logica applicativa rimane centralizzata e controllata

- i componenti presentational restano puliti e focalizzati sull’interfaccia

- l’applicazione risulta più scalabile e manutenibile
*/

import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

// Dichiaro array contenente url di immagini
const GUINEAPATHS = [
    "https://content.codecademy.com/courses/React/react_photo-guineapig-1.jpg",
    "https://content.codecademy.com/courses/React/react_photo-guineapig-2.jpg",
    "https://content.codecademy.com/courses/React/react_photo-guineapig-3.jpg",
    "https://content.codecademy.com/courses/React/react_photo-guineapig-4.jpg",
];

// Definisco il componente 
const GuineaPigs= ()=> {
    // Dichiaro e inizializzo due variabili di stato a 0 
    const [currentGP, setCurrentGP] = useState(0);
	const [favoriteGP, setFavoriteGP] = useState(0);
    // Dichiaro una variabili src in cui salvo l'elemento estratto dell'array di urls
    // Notare come per accedere all'elemento, cioè all'immagine dell'array, uso la variabile di stato currentGP; 
    // Essa rappresenta il porcellino d'india corrente, cioè quello scelto dall'utente
	const src = GUINEAPATHS[currentGP];

    // Event handler che gestisce la selezione dei porcellini d'india
    // prende in input l'event object
  const favoriteChangeHandler = (event) => {
    // Tramite setter state aggiorna la seconda variabile di stato prendendo l'elemento che ha scatenato l'evento (cioè <select>)
    // e converte il valore dell'evento da una stringa a un intero
    setFavoriteGP(parseInt(event.target.value));
  }

    // Event handler che gestisce il reset del procellino d'india scelto
  const resetFavoriteHandler = () => {
    setFavoriteGP(0);
  }

    // QUesto useEffect viene eseguito una sola volta subito dopo il primo render del componente ([])
  useEffect(() => {
        // Imposta un intervallo in modo tale che
        // si attiva dopo 5 secondi e aggiorna lo stato currentGP
		const intervalId = setInterval(() => {
            // prevGP è il valore attuale dello stato non il valore corrente 
            // In questo modo si evitano valori "stale"
			setCurrentGP(prevGP => {
                // Incrementa l'indice di 1 
				const nextGP = prevGP + 1;
                // E ricomincia da 0 quando si raggiunge la fine dell'array
                // In sostanza ogni 5 secondi cambia il valore di currentGP e di conseguenza cambia src 
                // Quindi l’immagine del porcellino d’India visualizzata viene aggiornata automaticamente
				return nextGP % GUINEAPATHS.length;
			});
		}, 5000)
        // Cleanup dell'effetto
        // Questa funzione di pulizia viene eseguita quando il componente viene smontato 
        // oppure prima di una nuova esecuzione dell’effetto (qui non accade, perché [])
        // Serve per fermare l'intervallo, evitare memory leak e impedire aggiornamenti di stato su componenti non più montati
		return () => clearInterval(intervalId);
	}, []);


	return (
    <>
      <div data-testid="guineaPigsSlideShow" id="guineaPigsSlideShow">
        <h1>Cute Guinea Pigs</h1>
        <img alt="Guinea Pigs Slideshow" src={src} className={currentGP === favoriteGP? "favorite" : ""}/>
      </div>
		  <div data-testid="guineaPigsForm" id="guineaPigsForm">	
			  <label>Choose Your Favorite Guinea Pig:
          <select value={favoriteGP} onChange={favoriteChangeHandler}>
            <option value="0">Alex</option>
            <option value="1">Izzy</option>
            <option value="2">Brandon</option>
            <option value="3">DJ</option>
          </select>
        </label>
        <button onClick={resetFavoriteHandler}>Reset Favorite</button>
		  </div>
  </>
  );
}

// Ora copia e incolliamo questo componente in un nuovo file chiamato GuineaPigsContainer.jsx
export default GuineaPigs;


/* 
===================================
Creare un Presentational Component
====================================

Ora che abbiamo creato un container component e separato la logica, 
possiamo creare un presentational component (detto anche stateless)
per renderizzare lo slideshow dei porcellini d’India.

Il compito esclusivo di un presentational component è contenere JSX.
Deve essere un componente esportato e non deve renderizzarsi da solo, 
perché un presentational component viene sempre renderizzato da un container component.

========================================
Struttura di un Presentational Component
========================================

Ad esempio, 
supponiamo di avere due componenti chiamati Presentational e Container.

Il file Presentational.js deve esportare la funzione del componente 
(oppure una classe, se applicabile):

function Presentational( ...props ) {
  // corpo del componente
}

export default Presentational;

Uso del Presentational Component nel Container

Il file Container.js deve importare il componente presentational:

import Presentational from './Presentational.js';

function Container() {
  // renderizza il componente Presentational
}

Nota importante sulle props

È importante comprendere che, 
anche se un presentational component non mantiene uno stato interno, 
ciò non significa che non sia reattivo.

Come lo stato, 
anche una modifica delle props può causare una variazione del JSX renderizzato.

In altre parole:

il presentational component non gestisce la logica

ma reagisce ai dati che riceve tramite le props

Questo rafforza la separazione delle responsabilità e rende il codice:
1. più semplice 
2. leggibile 
3. manutenibile.

Quindi adesso andiamo a creare il nostro Presentational Component in un nuvo file chiamato GuineaPigsSlideShow
*/

