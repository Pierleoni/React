import React, { useState } from "react";

// Definisco componente
const SelectMarcaModello = () => {
    // Dichiaro oggetto JS 
    const modelliPerMarca =
            {bmw: ["Serie 1", "Serie 2", "Serie 3", "Serie 4", "Serie 5", "Serie 6", "Serie 7", "X1", "X2", "X3", "X4", "X5", "X6", "X7"],
            mercedes: ["Classe A", "Classe B", "Classe C", "Classe E", "Classe S", "GLA", "GLB", "GLE", "GLS"],
            audi: ["A1", "A3", "A4", "A5", "A6", "A7", "A8", "Q2", "Q3", "Q5", "Q7", "Q8"]};
    
    // Dichiaro variabile di stato come stringa vuota
    const [marca, setMarca] = useState("");
    // Dichiaro variabile di stato come stringa vuota 
    const [modello, setModello] = useState("");

    // Definisco event handler per la selezione delle marche delle auto (le chiavi dell'oggetto)
    // Prende in input il parametro target; corrisponde al valore attuale dell'evento HTML che ha generato l'evento (il tag <select>)
    const handleSelect =({target}) =>{
        // Salvo il valore di target in una varibile
        const newMarca = target.value;
        
        console.log(newMarca);
        // Aggiorno la prima variabile di stato tramite setter state passandolgi come argomento la variabile newMarca
        setMarca(newMarca);
        
    };

    // Event handler che gestisce la visualizzazione del modello selezionato
    // Prende in input il parametro target; corrisponde al valore attuale dell'evento HTML che ha generato l'evento (il tag <select>)
    const handleModello = ({target})=>{
        // Salvo il valore dell' event object target in una varibile 
        const newModello = target.value;
        // Aggiorno il valore della variaible di stato modello 
        setModello(newModello);

    };
    return (
    <>
        <meta charSet="UTF-8" />
        <title>Selezione dipendente</title>
        <link
            href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
            rel="stylesheet"
            integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH"
            crossOrigin="anonymous"
        />
        <div className="container mt-5">
        <div className="row mb-3">
            <div className="col">
            <label htmlFor="marca" className="form-label">
                Seleziona la marca:
            </label>
            <select id="marca" name="marca" className="form-select" onChange={handleSelect}>
                <option value="" >Seleziona marca</option>
                <option value="bmw">BMW</option>
                <option value="mercedes">Mercedes</option>
                <option value="audi">Audi</option>
            </select>
            </div>
        </div>
        <div className="row">
            <div className="col">
            <label htmlFor="modello" className="form-label">
                Seleziona il modello:
            </label>
            <select
                id="modello"
                name="modello"
                className="form-select"
                // Se marca non è selezionata (quindi è una stringa vuota)
                disabled={!marca}
                onChange={handleModello}
                
            >
                <option value="">Seleziona modello</option>
                {/* Se marca è truthy e corrisponde al chiave dell'oggetto modelliPerMarca
                Itero sui valori e sugli indici degli array associati ad ogni marca
                E creo per ogni elemento un tag option */}
                {marca&&modelliPerMarca[marca].map((m,index)=>(
                    <option key={index} value={m}>{m}</option>
                    ))}
            </select>
            <br />
            <div>
                {/* Se la varibile modello è truthy genero un tag p  */}
                {modello&&<p>Hai selezionato {modello}</p>}
            </div>
            </div>
        </div>
        </div>
    </>
);
};

export default SelectMarcaModello;
