import React, { useState } from "react";


const ItemTarga = ({onAddItem}) => {
    // const validTarga = /^[A-Z]{2}[0-9]{3}[A-Z]{2}$/;
    const [proprietario, setProprietario] = useState("");
    const [targa, setTarga] = useState("");
    const [modello, setModello] = useState("");
    const [assicurazione, setAssicurazione] = useState("");

    const handleSubmit =(e)=>{
        console.log(e)
        // Evito il ricariamento della pagina ogni volta che avviene l'evento di submit
        e.preventDefault(); 
        
        const nuovoItem = {
            proprietario: proprietario, 
            targa: targa,
            modello: modello,
            scadenzaAssicurazione: assicurazione
        };
        console.log(nuovoItem);
        onAddItem(nuovoItem);
        
        
        // alert(JSON.stringify(proprietario,targa,modello, assicurazione, '', 2));
        alert(JSON.stringify(proprietario, '', 2));
        alert(JSON.stringify(targa, '', 2));
        alert(JSON.stringify(modello, '', 2));
        alert(JSON.stringify(assicurazione, '', 2));


    }
    
    return (
    <div>
        <form className="form-group row" onSubmit={handleSubmit}>
        <div>
            <label htmlFor="inputProprietario" className="col-sm-2 col-form-label">Nome:</label>
            <input  id="inputProprietario" value={proprietario} type="text"  placeholder="Nome e Cognome del proprietario..."  onChange={(e)=>setProprietario(e.target.value)} />
            
            <br /><label htmlFor="inputTarga" className="col-sm-2 col-form-label">Targa:</label>
            <input id="inputTarga" type="text"  value={targa} placeholder="Numero di targa..."  onChange={(e)=>setTarga(e.target.value.toUpperCase())} />

            <br /><label htmlFor="inputModello"  className="col-sm-2 col-form-label">Modello della macchina:</label>
            <input type="text" value={modello} id="inputModello" placeholder="Digitare il modello..." onChange={(e)=>setModello(e.target.value)} />

            <br /><label htmlFor="inputAssicurazione" className="col-sm-2 col-form-label"> Data di Scadenza dell'assicurazione</label>
            <input type="date" id="inputAssicurazione" placeholder="Digitare la data"  value={assicurazione} onChange={(e)=>setAssicurazione(e.target.value)} />
        </div>
        <div>

            <br /><button type="submit" className="btn btn-primary">Invia i dati</button>
        </div>
        
        </form>
    </div>
  );
};

export default ItemTarga;
