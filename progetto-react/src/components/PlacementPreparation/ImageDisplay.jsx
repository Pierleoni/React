import React from 'react'
/* 
Crea un componente che visualizza un'immagine da un determinato URL hardcoded utilizzando props.
*/

const ImageDisplay = ({imageUrl}) => {
    return (
        <div>
            <h4>An image is displayed on the screen. </h4>
            <img src={imageUrl} alt="" /> Hover over me!
        </div>
    )
}

export default ImageDisplay