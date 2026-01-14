// Questo file è il container component: 
// Gestisce lo stato e i suoi aggiornamenti e non si occupa della parte grafica 

import react, {useState,useEffect} from "react";
import { createRoot } from "react-dom/client";
// Importiamo i due presentational components creati 
import GuineaPigsForm from "../components/GuineaPigsForm";
import GuineaPigsSlideShow from "../components/GuineaPigsSlideShow"

const GUINEAPATHS = [
  "https://content.codecademy.com/courses/React/react_photo-guineapig-1.jpg",
  "https://content.codecademy.com/courses/React/react_photo-guineapig-2.jpg",
  "https://content.codecademy.com/courses/React/react_photo-guineapig-3.jpg",
  "https://content.codecademy.com/courses/React/react_photo-guineapig-4.jpg",
];

// Definisco il componente 
const GuineaPigsContainers= ()=> {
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
      {/* Ora commentiamo o conacelliamo il contenuto del return statement dentro i fragment (<></>).
      Fatto questo renderizziamo il componente padre di GuineaPigsSlideShow con le prop src e isFavorite:
        queste due props rispettivamente devono avere come valori
        1. la costante src 
        2. true; in questo modo quando currentGP è uguale a favoriteGP la condizione ternaria definita in GuineaPigsSlideShow è true, altrimenti è false*/}

        <GuineaPigsSlideShow src= {src} isFavorite={true} />

        {/* Ora sotto il componente padre GuineaPigsSlideShow renderizziamo GuineaPigsForm con le seguenti props: 
          1. favoriteGP con il valore della variabile di stato favoriteGP
          2. onSelectFavorite: invoca la funzione favoriteChangeHandler
          3. onResetFavorite: invoca la funzione resetFavoriteHandler*/}
        <GuineaPigsForm favoriteGP={favoriteGP} onSelectFavorite={favoriteChangeHandler} onResetFavorite={resetFavoriteHandler} />
      
      
      {/* <div data-testid="guineaPigsSlideShow" id="guineaPigsSlideShow">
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
          </div> */}
  </>
  );
}


export default GuineaPigsContainers;