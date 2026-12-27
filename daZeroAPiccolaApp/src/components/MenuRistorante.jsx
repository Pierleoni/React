import React from 'react'
// Importo l'array di oggetti 
import piatti from '../utilities/piatti'
// Dichiaro componente 
const MenuRistorante = () => {
  return (
    <div>
        <ul className='list-group'>
            {/* Attraverso il metodo .map itero sull'array di oggetti
            e per ciacun elemento di questo array */}
            {piatti.map((p) => (
                // Lo renderizzo dentro un li di una lista 
                <li
                    // Per evitare incogruenze uso l'id all'interno dell'oggetto 
                    // Come identificatore univoco 
                    key={p.id}
                    className='list-group-item'
                    aria-current="true"
                >
                    {/* E renderizzo il nome e il prezzo per ogni singolo elemento dell'array  */}
                    {p.nome} - {p.prezzo}€
                </li>
            ))}

        </ul>
    </div>
  )
}

export default MenuRistorante