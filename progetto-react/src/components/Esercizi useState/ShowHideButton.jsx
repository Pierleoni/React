import React, { useState } from 'react'

const ShowHideButton = () => {
    const [text, setText] = useState(false)


  return (
    <div>
        <p>Questo è il testo {text ? 'Mostra' : 'Nascondi'}</p>
        <button type='button' className="btn btn-succcess" onClick={() => setText(true)}>
        Mostra
        </button>
        <button type="button" className="btn btn-succcess" onClick={() => setText(false)}>
        Nascondi
        </button>
    </div>
  )
}

export default ShowHideButton