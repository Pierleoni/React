import React from 'react'
/* 
Crea un componente che prende due props (firstName e lastName),
e fa visualizzare il nome per intero
*/
const FullName = ({firstName, lastName}) => {
  return (
    <div>
        <h5>Full Name: {firstName} {lastName}</h5>
    </div>
  )
}

export default FullName