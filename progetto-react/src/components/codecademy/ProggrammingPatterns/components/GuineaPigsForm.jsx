import React from 'react'
// Dichiaro componente che, tramite destructuring, prende in input tre props
const GuineaPigsForm = ({favoriteGP, onSelectFavorite, onResetFavorite}) => {
  return (
    // Nel JSX incolliamo il div con l'id guineaPigsForm contenuto nel container component
    <div>
        <div data-testid="guineaPigsForm" id="guineaPigsForm">	
              <label>Choose Your Favorite Guinea Pig:
          <select className='form-select'  value={favoriteGP} onChange={onSelectFavorite}>
            <option value="0">Alex</option>
            <option value="1">Izzy</option>
            <option value="2">Brandon</option>
            <option value="3">DJ</option>
          </select>
        </label>
        <button className='btn btn-warning' onClick={onResetFavorite}>Reset Favorite</button>
          </div>
    </div>
  )
}


/*

============================================================================
Renderizzare i Presentational Component all’interno del Container Component
============================================================================

Abbiamo imparato come separare la logica in un container component 
e il JSX in un presentational component.

Ora il container component deve occuparsi di renderizzare i presentational component, 
invece di renderizzare direttamente il JSX.

Lo stato del container component viene passato ai presentational component tramite le props, 
in modo da mantenerli reattivi agli aggiornamenti dello stato.
*/

export default GuineaPigsForm;