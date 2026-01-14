import React from 'react'
import piatti from './piatti'
const MenuRistorante = () => {
  return (
    <div>
        {piatti.map((piatto)=>(
            <li key={piatto.id}>Nome:{piatto.nome}, Prezzo:{piatto.prezzo} </li>
        ))}
    </div>
  )
}

export default MenuRistorante