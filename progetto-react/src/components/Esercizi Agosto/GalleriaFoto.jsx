import React, { useEffect, useState } from 'react'

const GalleriaFoto = () => {
    const [foto, setFoto] = useState([]); 
    const [staCaricando, setStaCaricando] = useState(true); 
    const [errore, setErrore] = useState(null); 
    const url = "https://jsonplaceholder.typicode.com/photos?_limit=10"; 

    
    useEffect(async()=>{
        try{
            const response = await fetch(url); 
            if(response.ok){
                const result = await response.json(); 
                setFoto(result); 
                setStaCaricando(false); 
            }
        }catch(err){
            setErrore(err); 
            console.log(errore); 
            setStaCaricando(false);
        }

    },[])
  return (
    <div>GalleriaFoto</div>
  )
}

export default GalleriaFoto