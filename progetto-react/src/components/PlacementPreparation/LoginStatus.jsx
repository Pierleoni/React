import React, { useState } from 'react'
/* 
Scrivi un componente React che visualizzi in modo condizionale "Logged In" (Accesso effettuato) o "Logged Out"  in base a uno stato booleano hardcoded.
*/
const LoginStatus = () => {
    // Dichiaro variabile statica, e la inizializzo a false
    // const isLogin=false;

    // Dichiaro variabile di stato e la inizializzo a false
    const [isLogin, setIsLogin] = useState(false); 
    

    
    
  return (
    
    <div>
        {/* Se isLogin è false; mostra Logged out, altrimenti mostra Logged in */}
        {!isLogin? 'Logged out(false)': 'Logged In(true)'}
        {/* L'event listener onClick gestisce il cambio di stato: 
            Prende il valore attuale di isLogin; se isLogin = true al click del pulsante diventa false e viceversa*/}
        <br /><button className='btn btn-primary' onClick={()=>{setIsLogin(prev=>!prev)}}>Clicca per cambiare stato</button>
    </div>
  );
};

export default LoginStatus;