import React, { useState } from 'react'

const MessaggioSegreto = () => {
    const [isShown, setIsShown] = useState(false);

  return (
    <div>
        <button className="btn btn-warning"onClick={()=>setIsShown(prev=>!prev)}>{!isShown?"Mostra": "Nascondi"}</button>
        {isShown&&<p><b>Questo è il messaggio segreto</b></p>}
    </div>
  )
}

export default MessaggioSegreto