import React, { useEffect, useRef, useState } from 'react'
// All'inizio abbiamo imparato come primo Hook lo useState in ReactJS
/* 
Come ad esempio avere stati diversi per le diverse operazioni in React.
Questo metodo è funzionale, pratico e scalabile.
Tuttavia quando si scrive tanto codice può risultare verboso e inefficiente anche perché 
ogni volta che eseguiamo una operazione, come ad esempio su un controlled input, in React ogni volta 
il componente viene re-renderizzato e quando si hanno più variabili di stato che gestiscono diversi elementi JSX 
essi vengono renderizzati portando il componente ad essere re-renderizzati per il numero di useState dentro di esso. 
Questo diventa poco gestibile, sopratutto quando abbiamo immagini, grafiche o qualsiasi altra cosa che sia intensivo a livello computazionale,
e imporvissamente il nostro codice genererà un qualche errore portando a visualizzare questi errori o in console o sulla pagina browser stessa.
Ma si possono avere anche comportamenti inaspettati e non voluti come il lagging della pagina. 
Per questo ci viene in aiuto lo useRef(). 
Sia lo useState che lo useRef sono entrmabi due hooks per storare valori ma con delle differenze importanti benché apparentemente si assomigliano molto

*/

// Vediamo un esempio con lo useState :
// Dichiaro componente useState
const UseState = () => {
    // DIchiaro e inizializzo variabile di stato a zero
    const [cont, setCont] = useState(0);
    // Dichiaro una funzione di decremento del contatore
    function decrement(){
        // Richiamo il setter state per aggiornare lo stato della variabile cont
        setCont(prev=>{
            // Se il valore attuale è uguale a 0 
            if(prev ===0){
                // Loggo in console questo template literal
                console.log(`Il contatore è ${cont}`);
                // E restituisco 0 
                return 0;
            }
            // In caso contrario restituisco il valore atttuale dello stato decrementato di una unita
            return prev-1; 
        })
    }
  return (
    <div className='d-flex flex-nowrap gap-4 items-center justify-content-center'>
        <h6>Count: {cont}</h6>
        <br />
        {/* Tramite event listener sull bottone di incremento; 
        ogni volta che clicco su questo bottone lo stato della variabile 
        si aggiorna e il valore attuale viene incrementato di una unità */}
        <button className='p-2' onClick={()=>setCont(prev=>prev+1)}>Incrementa</button>
        <br /><button className='p-2' onClick={decrement}>Decrementa</button>
    </div>
  )
}

// Invece di usare uno useState usiamo lo useRef
export const UsingUseRef=()=>{
    // Se riscrivessi il mio codice in questo modo ogni volta che clicco il bottone il valore del contatore rimane a 0 
    // Questo è la prima grande differenza con lo useState: 
    // Nello useState ogni volta che il valore della variabile viene aggornato, esso re-renderizza il componente tramite la variabile di stato stessa
    // Nello useRef invece: se il valore della proprietà current cambia il componente non viene re-renderizzato 
    // Difatti se continuassimo a cliccare sui bottoni di incremento e decremento il componente non verrà rendereizzato neanche una volta e il valore di current rimarrà a zero 
    
    const counterRef = useRef(0); //counterRef = {current:0} 
    console.log(counterRef.current)
    function decrement() {
        if (counterRef.current<0){
            console.log(`Il valore del contatore è ${counterRef.current}`)
            return 0; 
        }
        counterRef.current-=1; 
    }
    return(
        <div>
            <h6>
                {counterRef.current}
            </h6>
            {/*  Quindi quando andiamo a modificare un Ref, come in questo punto, 
            stiamo  modificando direttamente un valore che non ha nulla a che vedere con il sistema dello stato di React
            Questo perché lo useRef, a differenza dello useState, 
            non fornisce una funzione che aggiorna il valore della variabile corrente.
            Questa differenza è cruciale per alcune ragioni: 
            1. I refs vivono fuori il ciclo del rendering in React(dentro questo insieme abbiamo hooks come useState, useEffect, useMemo, useCallBack)
            2. Quindi possiamo vedere i refs come useState che NON CAUSANO il re-render dei componenti 
            Una similitudine è che i valori delle variabili di questi due hooks persisteranno attraverso i render: 
            ovvero sia lo useState che lo useRef "ricordano" i valori tra i render, perché React li memorizza internamente al di fuori della funzione.
            CIoè Le variabili locali dichiarate nella funzione del componente vengono ricreate da zero, perdendo il loro valore precedente.
            es: const x = 0; // ad ogni re-render x torna a 0
            
            Mentre 
            const [count, setCount] = useState(0); // count persiste tra render
            const renderCount = useRef(0); // renderCount.current persiste tra render
            Quindi i valori delle due variabili di questi Hooks non vengono azzerati quando il componente viene rieseguito 

            */}
            <br /><button  className='btn btn-danger' onClick={()=>counterRef.current+=1}>Incrementa</button><br />
            <br /><button className='btn btn-danger' onClick={decrement}>Decrementa</button>
        </div>
    );
}

// Riscriviamo il nostro componente con lo useRef e con lo useState
export const ToogleButton = ()=>{
    // Dichiaro variabile in cui inizializzo il valore corrente dell'oggetto a 0
    const counterRef = useRef(0); //counterRef = {current:0}
    // Dichiaro e inizializzo variabilie di stato a false; serve per aggiornare lo stato del bottone per commutare il bottone del conteggio 
    const [toogleButton, setToogleButton] = useState(false); 
    console.log(counterRef.current); 
    return(
        <div>
            {/* Restituisco un header con il numero di click sul primo bottone */}
            <h5>Count: {counterRef.current}</h5>
            {/* Restituisco un primo elemento button che al click aggiorna di una unità la proprietà current 
            Ovviamente in questo caso il componente non viene re-renderizzato*/}
            <button className='btn btn-danger' onClick={()=>(counterRef.current++)}>Increment</button><br />
            {/* Restituisco un elemento button che al click del bottone commuta il conteggio.
            In questo caso ogni volta che si clicca su questo bottone il componente viene re-renderizzato */}
            <button className='btn btn-warning' onClick={()=>setToogleButton(prev=>!prev)}>Attiva il conteggio</button>

        </div>
    )
}

/* 
Analogia della bottiglia: 
useState → ogni volta che bevi un sorso e aggiorni lo stato, 
    React prende la bottiglia nuova con il livello aggiornato e ri-renderizza il componente.

    - Il nuovo livello d’acqua (valore dello state) è quello dell’ultimo sorso.

    - React tiene traccia del livello precedente anche se il componente viene rieseguito.

    - Se invece “ricarichi la pagina”, torni alla bottiglia iniziale piena (stato iniziale).

useRef → la bottiglia è la stessa oggetto fisico che tieni a portata di mano.

    - Puoi bere quanto vuoi (modificare .current) senza cambiare la bottiglia, 
        quindi senza ri-renderizzare il componente.

    - Il livello dell’acqua persiste tra i render, 
        ma React non reagisce visivamente perché il ref non triggera render.

Punto chiave

Con useState, lo stato è “la bottiglia che cambia livello e fa rifare il componente”, quindi ogni aggiornamento fa ri-render.

Con useRef, lo stato è “la bottiglia che tieni sul tavolo”, puoi cambiare il livello senza far rifare il componente, ma il valore persiste tra i render.
*/


// Un altra grande differenza tra lo useState e lo useRef è che la variabile dello useRef non può essere usata 
// per la dependency array nello useEffect
export const AnotherCount = () =>{
    const [count, setCount] = useState(0); 
    const counterRef = useRef(0); 
    function decremento() {
        setCount((prev)=>{
            if(prev<=0){
                return 0; 
            }
            return prev-1; 
        })
    }
    // Dichiaro un effetto che ogni volta che i due bottoni vengono cliccati 
    // E la vaiabile count si aggiorna compare questo alert
    // useEffect(()=>{
    //     alert("Questo è un side effect");
    // },[count]); 

    // Stessa cosa del precedente useEffect ma nella dependecy array uso la variabile dello useRef
    // Come possiamo notare: il messaggio di alert viene visualizzato la prima volta ma quando inizio a incrementare o decrementare count non viene più visualizzato
    // Benchè in pratica sembra la stessa cosa di scrivere una dependecy array vuoto, in relatà concettualmente è diverso
    // useEffect(()=>{
    //     alert("Che n'te fidi che d'è uno side effect");
    //  React React non osserva il contenuto di un ref, ma l’identità dell’oggetto.
    //  useRef(0) restituirà sempre 0 tra i diversi render 
    //  Anche se si prova a fare counterRef.current++;
    //  l’oggetto non cambia, cambia solo la proprietà current.
    //  Anche se si accedesse alla proprietà current dell'oggetto sarebbe comunque un errore
    //  .current non è reattivo
    //  React non può sapere quando cambia
    //  Il valore viene letto solo al render, non quando lo modifichi
    // },[counterRef]);
    return(
        <div>
            <h5>Count: {count}</h5>
            <button onClick={()=>setCount(prev=>prev+1)}>Incrementa il valore</button><br />
            <br /><button onClick={decremento}>Decrementa il valore</button>
        </div>
    )
}


// Un altra differenza tra questi due hooks: 
// La setter function di uno useState non può essere chiamata nel corpo principale del componente
export const LastCounter = ()=>{
    const [counter, setCounter] = useState(0); 
    // Ipotizziamo che per n motivi si decicda di chiamare la setter function dello stato 
    // Nel corpo del componente al di fuori di qualsiasi contensto(event handlers o altro tipo di funzioni)
    // Questo può portare a loop infiniti
    // Difatti se proviamo a renderizzare il componente in App.jsx questo genera un errore in console perchè: 
    /* 
    1. React esegue LastCounter()

    2. Viene chiamato setCounter(...)

    3. setCounter aggiorna lo stato

    4. Aggiornamento di stato → nuovo render

    5. React riesegue LastCounter()

    6. setCounter(...) viene chiamato di nuovo

    7. Loop infinito

    ⚠️ Ogni volta che il componente renderizza, stai aggiornando lo stato
    */

    // setCounter(prev=>prev+1); 

    const counterRef = useRef(0); 
    console.log(counterRef.current++); 

    return(
        
        <div>
            {/* Questo è il modo consono per usare lo useRef, 
            difatti questo hooks torna utile per vedere quante volte viene renderizzato il componente */}
            {/* <h5>Count: {counter}</h5> */}
            <h5>{counterRef.current}</h5>

            <button onClick={()=>setCounter(prev=>prev+1) }>Incrementa</button>
            {/* <button onClick={()=>counterRef.current+=1}>Incrementa</button> */}
        </div>
    )
}


// Un’importante differenza tra useState e useRef riguarda il momento
// in cui il valore viene aggiornato.
//
// L’aggiornamento dello stato tramite la setter function di useState
// non è immediato: React lo schedula e lo applica nel render successivo.
// Per questo motivo, subito dopo una chiamata a setState, il valore
// dello stato è ancora quello del render corrente.
//
// Al contrario, la modifica di una ref avviene in modo immediato:
// aggiornare la proprietà .current cambia il valore nello stesso
// stack di esecuzione e non provoca alcun re-render del componente.

const AsyncUpdateAndSyncUpdate = ()=>{
    const [contatore, setContatore] = useState(0); 
    // Se guardiamo attentamente questo event handler vediamo 
    // 1. il console.log() stampa il valore precedente, non quello aggiornato 
    // 2. Questo accade perché setContatore non aggiorna immediatamente la variabile contatore 
    // 3. React schedula l'aggiornamento di stato 
    // 4. L'aggiornamento verrà applicato nel render successivo
    // Quindi durante la stessa esecuzione della funzione, 
    // la variabile `contatore` mantiene ancora il valore del render corrente.
    // Quindi L’aggiornamento dello stato è deferred (rimandato) e batchato da React, non immediato.
    // [!NOTE] Batchato in React si intende: 
        // raggruppa più aggiornamenti di stato che avvengono nello stesso contesto di esecuzione
        // e li applica insieme in un unico re-render.
        // Quindi non esegue un re-render per ogni setState 
        // Ma accumula più modifiche e ricalcola il componente una sola volta 
        // Quindi possiamo anche dire che: 
        //React raggruppa più aggiornamenti di stato che avvengono nello stesso contesto di esecuzione
        // e li applica insieme in un unico re-render.
    const handleClick = ()=>{
        setContatore(prev=>prev+1);
        console.log(`Il contatore con lo 'useState' è: ${contatore}` ); 
    }; 

    // Dall'altro canto se usiamo lo useRef 
    // I riferimenti vengono aggiornati immediatamente 
    const contatoreRef = useRef(0); 
    const handleClick2 = ()=>{
        // Questo aggiorna il valore della proprietà current 
        // Tuttavia come visto in precedenza non viene applicato nessun re-render per le caratteristiche dello useRef
        // Il valore è disponibile nello stesso stack di esecuzione 
        contatoreRef.current+=1; 
        console.log(`Il contatore con lo 'useRef' è: ${contatoreRef.current+1}`)
    }
    return(
        <>
        
            <div>
                <h5>Contatore con lo useState: {contatore}</h5>
                <button className='btn btn-primary' onClick={handleClick}>Bottone useState</button>
            </div>
            <div>
                <h5>Contatore con lo useRef: {contatoreRef.current}</h5>
                <button className='btn btn-primary' onClick={handleClick2}>Bottone useRef</button>
            </div>
        </>
    )
}
export default UseState;