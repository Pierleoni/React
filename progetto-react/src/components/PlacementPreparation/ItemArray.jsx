import React from 'react'

const ItemArray = () => {
    // Dichiaro array di stringhe 
    const items = ['Apple', 'Banana', 'Cherry']; 
  return (
    <div>

        <ul>
        {/* Itero su ciascun elemento dell'array e i loro indici */}
        {items.map((item,index)=>(
            // Restiruisco per ogni elemento dell'array un elemento li
                <li
                // Indicizzo ogni elemento li in base all'indice poichè è una lista statica 
                // se fosse un alista dinamica indicizzerei per l'elemento stesso. 
                key={index}
                
                >
                    {item} // ritorno gli elementi della lista
                </li>
            
        ))}
        </ul>
    </div>
  )
}

export default ItemArray