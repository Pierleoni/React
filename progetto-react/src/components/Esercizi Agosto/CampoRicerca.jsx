import React, {useState} from 'react'

const CampoRicerca = () => {
    const [testoRicerca, setRicerca] = useState(""); 

  return (
    <div>
        <input type="text" value={testoRicerca}  onChange={({target})=>setRicerca(target.value)}/>
        <p>Stai cercando: {testoRicerca}</p>
    </div>
  )
}

export default CampoRicerca