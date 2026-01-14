/* 
Introduzione allo styling delle applicazioni React

Lo styling è un aspetto fondamentale di 
qualsiasi applicazione React, 
poiché può influenzare l’esperienza utente 
e contribuire a creare un’identità distintiva per l’applicazione.

Man mano che un’applicazione cresce in complessità, 
il modo in cui vengono gestiti gli stili diventa sempre più importante. 
È quindi essenziale scegliere l’approccio corretto per mantenere gli stili organizzati 
e facili da gestire.

In questa lezione verranno trattate le basi dello styling in React, 
incluse le diverse strategie e tecniche disponibili.
Si inizierà analizzando lo styling inline e lo styling tramite oggetti JavaScript,
spiegando le regole di sintassi specifiche di React.
Successivamente verranno introdotti i CSS Modules, 
mostrando come utilizzarli per rendere gli stili modulari e riutilizzabili.

Al termine della lezione, 
avrai una solida base sullo styling in React e le competenze necessarie 
per stilizzare i componenti in modo manutenibile, scalabile e ordinato.

==============================================
Stili inline e variabili oggetto per lo stile
==============================================

Esistono diversi modi per applicare stili in React. 
Questo esercizio si concentra su due approcci specifici: 
stili inline e oggetti di stile memorizzati in variabili.

Uno stile inline è uno stile scritto direttamente come attributo di un elemento JSX, ad esempio:

<h1 style={{ color: 'red' }}>Hello world</h1>


Nota l’uso delle doppie parentesi graffe:

le parentesi graffe esterne indicano 
a React che il contenuto deve essere interpretato come JavaScript

le parentesi graffe interne definiscono un oggetto JavaScript letterale

Tuttavia, l’uso degli stili inline può diventare rapidamente disordinato 
se si devono applicare molti stili.

Un’alternativa più pulita consiste nel salvare lo stile in un oggetto JavaScript, 
assegnato a una variabile, 
e poi utilizzare tale variabile come valore dell’attributo style.

Ad esempio, è possibile inizializzare un oggetto di stile nel seguente modo:

const darkMode = {
  color: 'white',
  background: 'black'
};


Successivamente, l’oggetto può essere passato direttamente al componente:

<h1 style={darkMode}>Hello world</h1>


Questo approccio rende il codice più leggibile, 
riutilizzabile e facile da mantenere, soprattutto 
quando gli stili diventano più complessi.
*/
/* 
=====================
Sintassi degli stili
=====================

Quando si applicano stili ai componenti utilizzando JSX, 
è importante tenere presenti alcune regole specifiche.

Proprio come quando si accede alle proprietà CSS tramite l’oggetto style del DOM in JavaScript, 
in React i nomi delle proprietà CSS devono essere scritti in camelCase:

const styles = {
  marginTop: '20px',
  backgroundColor: 'green'
};


Questo perché il trattino (-) è un operatore riservato in JavaScript. 
Se si scrivesse background-color, 
il trattino verrebbe interpretato come un segno di sottrazione.
Di conseguenza, 
React adotta la stessa convenzione dell’oggetto style del DOM 
e utilizza il camelCase per i nomi delle proprietà.

Per quanto riguarda i valori degli stili, 
in JavaScript essi sono quasi sempre stringhe. 
Anche quando il valore è numerico, è necessario usare una stringa per specificare l’unità di misura, ad esempio:

'450px'

'20%'

Se invece si assegna un valore numerico senza specificare l’unità, 
React assume automaticamente l’unità px. 
Ad esempio, per impostare una dimensione del font di 30 pixel:

{ fontSize: 30 }


Se si desidera utilizzare un’unità diversa da px, è necessario usare una stringa:

{ fontSize: "2em" }


È comunque possibile specificare esplicitamente 'px' come stringa, 
anche se in questo caso è ridondante.

Esistono infine alcune proprietà di stile 
per le quali React non aggiunge automaticamente px, 
ma si tratta di casi particolari in cui l’uso dei pixel non è comune; 
pertanto, nella pratica quotidiana, non rappresentano un problema significativo.
*/



/* 
=======================
Fogli di stile multipli
=======================


Sebbene gli stili inline e le variabili oggetto per lo stile siano metodi validi 
per applicare stili in React, 
con la crescita dell’applicazione può diventare difficile 
mantenere l’organizzazione e tenere traccia di tutti gli stili applicati.

Un modo efficace per rendere gli stili modulari, organizzati e riutilizzabili 
è creare fogli di stile separati per ogni componente.

È possibile importare un foglio di stile utilizzando la parola chiave import:

import './App.css';


Tuttavia, se si utilizzano più fogli di stile che contengono classi 
con lo stesso nome, possono verificarsi collisioni di nomi 
e quindi conflitti di stile.
===============
CSS Modules
===============
Una soluzione a questo problema è l’utilizzo dei CSS Modules.
Importando un foglio di stile come modulo, 
gli stili saranno disponibili solo per il componente che li importa.

Questo avviene automaticamente perché React (tramite il build tool) 
genera nomi di classe univoci per ogni modulo. 
In questo modo non è più necessario preoccuparsi di tenere traccia dei nomi 
delle classi utilizzate nei vari fogli di stile.

Per utilizzare i CSS Modules, 
è necessario nominare il file CSS secondo questo formato:

!NomeComponente.module.css


Questo indica che il file deve essere trattato come un CSS Module.

Successivamente, il file deve essere importato nel componente corrispondente:

import styles from './NomeComponente.module.css';


A seguito di questo import, l’oggetto styles conterrà tutte le classi definite 
nel file NomeComponente.module.css.
È possibile accedere alle classi tramite la dot notation:

<div className={styles.divStyle}></div>


È importante notare che in React si utilizza l’attributo className e non class, 
poiché class è una parola riservata di JavaScript. 
React utilizza quindi className per evitare conflitti.

Considerazioni finali

React non impone un metodo specifico per definire gli stili, ma l’uso dei CSS Modules è considerato una best practice, poiché rispetta la filosofia compositiva di React e favorisce codice più manutenibile, scalabile e privo di conflitti.
*/

import React from 'react'

const StyleDemo = () => {
  const myStyle = {
  background: 'lightblue',
  color: 'darkblue',
  // Aggiungo 2 variabili marginTop e fontSize
  // Ora cambiamo i valori di queste 2 variabili con valori numerici
  marginTop: 100,
  fontSize: 50
}
  return (
    <>
      <h1 style={{background: "ligthgreen", color: "darkgreen"}}>Style This With Inline Styling</h1>
      <h1 style={myStyle}>Style This With Style Object Variable</h1>
      <button style={myStyle}>button</button>
    </>
  )
}

export default StyleDemo;



function AttentionGrabber() {
  return (
    <>
      <h1>Hi! Welcome to my portfolio.</h1>
      <p>I'm a developer who likes designing user-friendly websites.</p>
    </>
  )
}

export {AttentionGrabber};