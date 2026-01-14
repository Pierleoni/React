import React, { useState } from 'react'
/* 
Crea un componente che cambia il colore di background di un <div> quando
ci si passa sopra con il mouse
*/

const HoverColor = () => {
    // Dichiaro variabile di stato e la inizializzo a false
    // const [isHovered, setIsHovered] = useState(false)

    // Event handler che gestisce il passaggio del cursore del mouse sopra la frase
    // const handleMouseEnter= () =>{
        // Aggiorno la variabile di stato a true
    //     setIsHovered(true);
    // };

    // Event handler che gestisce 
    // const handleMouseLeave = ()=>{
        // Aggiorno la variabile di stato da true a false
        // setIsHovered(false);
    // }; 

    // Dichiaro variabile che gestisce il cambio dinamico del colore della frase contenuta nell'elemento html,
    // Se isHovered = true allora il colore è rosso
    // Altrimenti se isHovered = false; il colore è nero
    // const textColor = isHovered? 'red': 'black'; 

    const [bgColor, setBgColor] = useState("black");

    return(
        <>
            <div>
                
                {/* <h1 
                style={{color: textColor}}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                >Passa sopra per cambiare colore</h1> */}
                <div style={{backgroundColor: bgColor, width: "200px", height: "100px"}}
                onMouseEnter={()=>{setBgColor("blue")}}
                onMouseLeave={()=>{setBgColor("black")}}> Hover over me!

                </div>
            </div>
        </>
    )
}

export default HoverColor