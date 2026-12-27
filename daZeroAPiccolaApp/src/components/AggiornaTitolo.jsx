import React, { useEffect, useState } from 'react'

const AggiornaTitolo = () => {
    const [nome, setNome] = useState (""); 
    useEffect(()=>{
        if (nome===""){
            document.title = "Benvenuto"
        }else{

            document.title = `Ciao, ${nome}`
        }
    },[nome])
  return (
    <div className='input-group input-group-sm mb-3' >
        <input 
            type="text" 
            className="form-control" 
            aria-label="Nome" 
            
            placeholder='Digita qui...'
            value={nome}
            onChange={({target})=>setNome(target.value)}
        />
    </div>
  )
}

export default AggiornaTitolo