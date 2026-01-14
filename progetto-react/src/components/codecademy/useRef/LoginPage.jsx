import React, {useRef, useState} from 'react'

// Un altro scenraio è quello del componente per effettuare il login dell'account
// Molte persone l ho farebbero con lo useState
// Il che non è sbagliato ma neanche l'idea migliore, poiché ad ogni valore e/o carattere che inseriamo nei campi di input 
// Questo casua un re-render del componente 
// DI conesguenza possiamo usare una refs per i singoli campi di input

const LoginPage = () => {
    // const [userName, setUserName] = useState(''); 
    // const [password, setPassword] = useState(''); 
    const userNameRef = useRef(null); 
    const passwordRef = useRef(null); 
    const handleSubmit = (e) =>{
        e.preventDefault(); 
        // const userName = userNameRef.current; 
        // In questo modo accedo al valore dell' oggetto che ha scatenato l'evento 
        const userName = userNameRef.current?.value; 
        
        // const password = passwordRef.current; 
        const password = passwordRef.current?.value; 
        
        console.log("Submit:", {userName, password});
        
    }
  return (
    <div>
        <form className='form-group'onSubmit={handleSubmit}>
            <label htmlFor="">User Name:</label>
            {/* <input 
            type="text" 
            className='form-control' 
            placeholder='Inserire il nome utente...'
            onChange={({target})=>setUserName(target.value)}/> */}
            
            <input 
            type="text" 
            className='form-control' 
            placeholder='Inserire il nome utente...'
            // Questo è un modo per linkare il riferimento all'oggetto ref con l'event object tuttavia esiste un modo più smeplice, elegante  e meno stupido di farlo
            // onChange={(e)=>(userNameRef.current = e.target.value)}
            ref={userNameRef}
            
            />
            <br /><label htmlFor="">Password: </label>
            {/* <input 
            type="password" 
            className='form-control' 
            placeholder='Inserire la password'
            onChange={({target})=>setPassword(target.value)} */}
            <input 
            type="password" 
            className='form-control' 
            placeholder='Inserire la password'

            // onChange={(e)=>(passwordRef.current = e.target.value)}
            ref={passwordRef}
            ></input>
            <button type='submit' className='btn btn-primary'>Invia</button>
            
        </form>
    </div>
  )
}

export default LoginPage