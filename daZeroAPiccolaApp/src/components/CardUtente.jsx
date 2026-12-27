import React from 'react'

const CardUtente = (props) => {
  return (
    <div className = "card" style={{width:"18 rem"}}>
        <img className = "card-img-top" style={{width:80, height:80, objectFit:"cover"}} src={props.imgUrl} alt="Avatar utente" />
        <div className='card-body'>

        <h2 className='card-title'>{props.nome}</h2>
        <p className='card-text'>{props.email}</p>
        </div>

    </div>
  )
}

export default CardUtente