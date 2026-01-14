import React, { useEffect, useState } from 'react'

const AggiornaTitolo = () => {
    const [nome, setNome] = useState(""); 
    useEffect(()=>{
        nome.length === 0? document.title = "Benvenuto":document.title = `Ciao, ${nome}!`
    },[nome])
  return (
    <div>
        <input type="text" value={nome} onChange={({target})=>setNome(target.value)} />


    </div>
  )
}

export default AggiornaTitolo