import React, { useState } from 'react'

const ChangeText = () => {
    const [color, setColor] = useState("")
    const divStyle = {color: color}
    return (
    <div>
        <h1 style={divStyle} >Ciao, Mondo</h1>
        <button onClick={()=>setColor("Red")}>Rosso</button>
        <button onClick={()=>setColor("Blue")}>Blue</button>
        <button onClick={()=>setColor("Violet")}>Violet</button>
    </div>
    )
}

export default ChangeText