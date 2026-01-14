import React, { useRef, useState, useEffect } from "react";

const UseRefComponent = () => {
  const [text, setText] = useState("");
  // const [renderCountState, setRenderCountState] = useState(0);
  // useEffect(()=>{
  //     setRenderCountState(prev=>prev+1)
  //     })
  // Mettiamo di voler mostrare quante volte viene renderizzato il componente
  // La prima risposta a questa domanda sarebbe: usare un altro useState + uno useEffect per gestire i side effects del rendering del componente
  /* 
    const [renderCount, setRenderCount] = useState(0); 
    useEffect(()=>{
        setRenderCount(prev=>prev+1)
        })
    */
  // Tuttavia questo approccio presenta un problema:
  // Quando aggiorniamo lo stato questo porta il componente a re-renderizzarsi e siccome la condizione scritta nello state setter dentro lo useEffect
  // porterà sempre ad aggiornare lo stato quindi il componente stesso con un re-render immediato casuando un loop infinito.
  // Quindi per ovviare a questo problema usiamo l'Hook useRef()
  // La diffeenza tra lo useState è che lo useRef() non porta il il componente a ri-aggiornarsi quando il valore dell'hook viene cambiato
  const renderCount = useRef(0);
  // Da notare come lo useRef() torna un singolo valore, cioè oggetto
  // Lo useRef() torna un oggetto con una singola proprietà detta current
  // In questo caso: renderCount = {current: 0}
  // Quindi il valore della proprietà current,
  //! è il valore dell'inizializzazione che passiamo come argomento al momento della dichiarazione/inizializzazione.
  // Quindi andiamo a riscrivere lo useEffect:
  // Uso l'Hook useEffect per vedere quante volte il componente viene renderizzato
  // Non uso una dependency array perchè in questo modo il componente:
  // 1. Non viene montato solo al primo render([])
  // 2. Se mettessi [text] come dependency array lo useEffect viene eseguito si al primo render
  // ma anche  ogni volta che cambia text
  // Quindi lo useEffect non viene eseguito a ogni render ma solo quando cambia text +
  // Quindi ogni volta che l'utente digita qualcosa nel campo di input l'onChange aggiorna text
  // 2.1 il componente viene renderizzato
  // 2.2 Lo useEffecrt viene eseguito (perché text è stato agiornato)
  // 2.3 renderCount.current viene incrementato
  // In sostanza renderCount.current diventa un contatore delle modifiche a text, non dei render totali.
  useEffect(() => {
    // Accedo alla proprietà current dell'oggetto useRef salvata nella variabile renderCount
    // Aggiorno il valore delle proprietà current di una unità
    renderCount.current = renderCount.current + 1;
  });
  // Questo è il caso base di utilizzo dello useRef()
  // Ma il caso d'uso più comune dello useRef() è quello di referenziare elementi dentro l'HTML
  // Dichiaro variabile in cui salvo l'oggetto con proprieta current
  const inputRef = useRef();
  // funzione che logga il valore di current dell'oggetto inputRef
  function focus() {
    // Il valore di current è uguale all'elemento input del JSX
    console.log(inputRef.current);
    inputRef.current.focus();
    // Se faccessi in questo modo a ogni click del bottone verrebbe inserita questa stringa nel campo di input
    // inputRef.current.value = "Una Stringa qualunque";
  }
  const [name, setName] = useState("");
  const prevName = useRef("");
  // Un altro caso d'uso molto comune dello useRef è storare il valore precedente del nostro stato
  // In questo caso uso la dependency array con la variabile di stato name dentro perchè voglio
  useEffect(() => {
    prevName.current = name;
  }, [name]);
  return (
    <div>
      <h5>Ho renderizzato questo componente {renderCount.current} volte</h5>
      <input
        type="text"
        className="form-control"
        // Adesso ovunque il nostro inputRef
        // viene renderizzato nel documento setta la variabile inputRef uguale nel documento
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Il Testo digitato è: {text}</p>
      {/* Difatti cosi facendo vedremo il contatore aggiornarsi "all'impazzata"; ovvero il componente viene montato, renderizzarato e smontato all'infinito */}
      {/* <p>Ho renderizzato questo componente {renderCountState} volte</p> */}
      {/* Ovviamente renderizzo la prorpeità current dell'oggetto renderCount */}

      {/* Mettiamo ora che volgiamo un bottone  che al click aggiorna inputRef è fa il focus su quello che abiamo scritto nell campo di input */}

      <button className="btn btn-danger" onClick={focus}>
        Focus
      </button><br />
      {/* Expected output: 
        <input class="form-control" type="text" value="ValoreImmessoNelCampoInput">
          UseRefComponent.jsx:52:15
      */}
      <br /><div>
        {/* Difatti vediamo come appena digito un carattere nel campo di input questo 
        diventi il valore dello stato corrente, ma appena digito un nuovo carattere esso diventa il valore dello stato corrente e quello digitato prima è il valore dello stato precedente*/}

        
        <input type="text" className="form-control" value={name} onChange={({target})=>setName(target.value)} />
        {/* Se usassimo solo lo useState ogni volta che cambiamo il valore precedente dello stato in quello corrente il componente viene re-rendizzato, 
        mentre con lo useRef() questi re-render non necessari non avvengono */}
        <h6>Il mio nome  corrente: {name}. Ma il mio nome prima era: {prevName.current}</h6>
        </div>
    </div>
  );
};

export default UseRefComponent;
