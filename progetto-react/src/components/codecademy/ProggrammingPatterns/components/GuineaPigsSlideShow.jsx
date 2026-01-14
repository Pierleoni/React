// Questo file contiene il presentational component
import React from "react";

// Dichiaro il componente e tramite destructring prende come parametri due props: src e isFavorite
const GuineaPigsSlideShow = ({ src, isFavorite }) => {
  return (
    // Ora nel Container Component dobbiamo individuare l'id guineaPigsSlideShow e copiarlo qui nel return JSX
    <div>
      {/* Fatto questo: 
      La prima prop src viene già valorizzata grazie all'attributo src dell'elemento img
      e cambiamo il valore dell'attributo className da currentGP === favoriteGP? "favorite" : ""
      in isFavorite? "favorite" : "" .
      In questo modo non si ha più l'accesso diretto alle due variabili di stato currentGP e favoriteGP */}
      {/* Perché questo: 
      Nel container component avevamo 
      className={currentGP === favoriteGP ? "favorite" : ""}
      Questa espressione: 
      - dipende direttamente da due stati
      - conosce come viene deciso se un porcellino è “preferito”
      - quindi contiene logica applicativa
      Spostando il JSX nel presentational component, questo non deve conoscere ne le due variabili di stato e ne come esse vengano gestite o aggiornate.
      Per questo motivo non si deve scrivere nel presentational component
      currentGP === favoriteGP
      
      Un presentational component: 
      - riceve solo dati già pronti 
      - riceve solo funziini già pronte 
      - non conosce lo stato 
      - e non prende decisioni di business
      Difatti qui la domanda non è più: 
      “currentGP è uguale a favoriteGP?”

      ma diventa: 
      “devo applicare la classe favorite?”

      Di conseguneza questa informazione gli arriva già risolta, sotto forma di booleano: 
      isFavorite
      
      Per questo ternario corretto è: 
      className={isFavorite ? "favorite" : ""}
      
      **Il Presentational Component non decide, visualizza.**
      */}
      <div data-testid="guineaPigsSlideShow" id="guineaPigsSlideShow">
        <h1>Cute Guinea Pigs</h1>
        <img
          alt="Guinea Pigs Slideshow"
          src={src}
          className={isFavorite ? "favorite" : ""}
        />
      </div>
    </div>
  );
};
/*
================================================
Comunicazione Parent/Child e Sibling/Sibling in React
================================================

I container component comunicano con i presentational component
passando lo stato tramite le props.
Resta però da chiarire come un presentational component possa
comunicare un cambiamento al container.

------------------------------------------------
Perché non si devono modificare direttamente le props
------------------------------------------------

Una possibile (ma errata) soluzione sarebbe modificare direttamente
le props ricevute:

function Presentational(props) {
  const buttonClickHandler = () => {
    props.isActive = !props.isActive;
  }
}

Questo approccio non è corretto perché:

- le props sono read-only
- un componente React non deve mutare i dati ricevuti
- i componenti funzionali devono comportarsi come funzioni pure

Modificare direttamente le props viola il modello di React
e rompe il flusso unidirezionale dei dati.

------------------------------------------------
Comunicazione corretta: dal presentational al container
------------------------------------------------

Affinché un presentational (stateless) component possa comunicare
un cambiamento a un container (stateful) component:

- il container deve possedere lo stato
- il container deve definire le funzioni che aggiornano lo stato
- tali funzioni vengono passate al presentational component come props

Esempio:

function Container() {
  const [isActive, setIsActive] = useState(false);

  return (
    <>
      <Presentational active={isActive} toggle={setIsActive} />
      <OtherPresentational active={isActive} />
    </>
  );
}

function Presentational(props) {
  return (
    <>
      <h1>Engines are {props.active}</h1>
      <button onClick={() => props.toggle(!props.active)}>
        Engine Toggle
      </button>
    </>
  );
}

------------------------------------------------
Spiegazione del flusso
------------------------------------------------

Nel codice sopra:

- il Container mantiene lo stato isActive
- il valore dello stato viene passato al Presentational tramite la prop active
- la funzione setIsActive viene passata tramite la prop toggle

Quando il Presentational deve richiedere una modifica dello stato:

- non modifica direttamente la prop active
- invoca la funzione toggle ricevuta dal container

Il container aggiorna lo stato e React si occupa del nuovo render.

------------------------------------------------
Comunicazione tra componenti fratelli (Sibling/Sibling)
------------------------------------------------

Questo pattern permette anche una comunicazione indiretta
tra componenti fratelli, ovvero componenti che condividono
lo stesso componente padre.

Nel nostro esempio:

- Presentational invoca toggle
- il Container aggiorna lo stato isActive
- il nuovo valore di isActive viene passato sia a Presentational
  sia a OtherPresentational

I componenti fratelli:

- non comunicano mai direttamente tra loro
- ricevono sempre i dati aggiornati dal parent

------------------------------------------------
Concetto chiave
------------------------------------------------

In React:
- i dati fluiscono dall’alto verso il basso (top-down)
- gli eventi e le richieste di modifica risalgono
  tramite funzioni passate come props

Questo principio è uno dei pilastri fondamentali
dell’architettura di React.


*/
// Andiamo quindi a definire dentro la cartella components un nuovo file GuineaPigsForm.jsx
/*

============================================================================
Renderizzare i Presentational Component all’interno del Container Component
============================================================================

Abbiamo imparato come separare la logica in un container component 
e il JSX in un presentational component.

Ora il container component deve occuparsi di renderizzare i presentational component, 
invece di renderizzare direttamente il JSX.

Lo stato del container component viene passato ai presentational component tramite le props, 
in modo da mantenerli reattivi agli aggiornamenti dello stato.
*/

export default GuineaPigsSlideShow;
