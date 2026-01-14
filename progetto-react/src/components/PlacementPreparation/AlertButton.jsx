import React from 'react'

const AlertButton = () => {
    const handleClick = (event)=>{
        event.preventDefault();
        alert("Button Clicked!");
        console.log("Button Clicked!");
    }
  return (
    <div>
        <button type='button' className='btn btn-info' onClick={handleClick}>Clicca qui</button>
    </div>
  )
}

export default AlertButton