import React, { useEffect, useState } from 'react'
// Dichiaro una costante in cui salvo la stringa per l'endpoint per l'api per il jsnoplaceholder
const API_URL = "https://jsonplaceholder.typicode.com/photos?_limit=10";
const GalleriaFoto = () => {
  // Dichiaro stato e lo inizializzo come array vuoto 
  const [foto, setFoto] = useState([]); 
  // Dichiaro stato e lo inizializzo come booleano a true 
  const [staCaricando, setStaCaricando] = useState(true); 
  // Dichiaro stato e lo inizializzo a null 
  const [errore, setErrore] = useState(null); 
  // Uso useEffect 
  useEffect(()=>{
    // Al suo interno dichiaro funzione async/await 
    const caricaFoto = async ()=>{
      // Gestisco il tutto con un blocco try-catch
      // Nel blocco try 
      try {
        // Dichiaro una variabile che corrsiponde alla risposta 
        // E gli assengo la fetch await verso l'endpoint
        // siccome fetch restituisce una promise non dati con await si aspetta che la promise passi dallo stato di pending allo stato di fullfilled

        const response = await fetch(API_URL);
        // Se la promise non è risolta, quindi è passata dallo stato di pending allo stato di rejected
        if(!response.ok){
          // Viene lanciato un errore con relativo status code 
          throw new Error(`Errore HTTP: ${response.status}`);
        }
        // Dichiaro variabile che rappresenta la risposta in formato json
        // Difatti gli viene assegnata un altra operazione asincrona con await che corrisponde 
        // Alla risposta sotto formato json
        const result = await response.json();
        // Aggiorno il valore corrente di foto con la variabile result 
        setFoto(result);
        // Aggiorno il valore corrente di staCaricando da true a false
        setStaCaricando(false);
      } catch (error) {
        // Nel catch aggiorno il valore corrente dello stato errore
        // Con il messaggio di errore che viene catturato 
        setErrore(error.message); 
        // E aggiorno il valore corrente di staCaricando a false
        setStaCaricando(false); 
      }
      };
      // Invoco la funzione asincrona 
      void caricaFoto();
      // Uso una dependency array vuota perché cosi le foto vengono caricate solo al primo mount del componente 
    },[]);
    // Se staCaricando e truthy
    if(staCaricando){
      // Restituisco questo messaggio di caricamento 
      return <p>Caricamento in corso...</p>
    }
    // Se lo stato errore è truthy 
    if(errore){
      // Restituisco questo messaggio di errore 
      return <p className='text-danger'>Errore: {errore}</p>
    }
  return (
    <div className="d-flex flex-wrap gap-3">
      {/* Itero sull'array foto e per ciascun elemento  */}
      {foto.map((f) => (
        // Restiuisco una immagine indicizzata per il proprio id 
        <div key={f.id} className="card" style={{ width: "10rem" }}>
          <img src={f.thumbnailUrl} className="card-img-top" alt={f.title} />
          <div className="card-body">
            {/* Con il titolo */}
            <p className="card-text">{f.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default GalleriaFoto