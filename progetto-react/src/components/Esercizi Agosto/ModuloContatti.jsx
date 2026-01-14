import React, { useState } from 'react'

const ModuloContatti = () => {
    const [contatto, setContatto]=useState({
        nome:'', email:'', messaggio:''
    });
    const handleChange =({target})=>{
        // target.preventDefault(); 
        const {name,value} = target; 
        setContatto((prevContatto)=>({

            ...prevContatto,
            [name]: value}))
    }

    const handleSubmit = (event)=>{
        event.preventDefault(); 
        alert(JSON.stringify(contatto, '', 2));
    }
    return (
    <div>
        <form onSubmit={handleSubmit}>

        <div className="form-group">
            <label htmlFor="">Nome:</label>
            <input 
            type="text" 
            name='nome' 
            className='form-control' 
            value={contatto.nome}
            placeholder='Inserire il nome:'
            onChange={handleChange}/>
        </div>
        <div className='form-group'>
            <label htmlFor="">Email:</label>
            <input 
            type="email"  
            name='email'  
            className='form-control' 
            value={contatto.email}
            placeholder='Inserire indirizzo email:'
            onChange={handleChange}/>
        </div>
        <div className="form-group">
            <label htmlFor="">Messaggio:</label>
            <textarea 
            name='messaggio' 
            className='form-control'  
            value={contatto.messaggio}
            placeholder='Messaggio...'
            onChange={handleChange}></textarea>
        </div>
        <button type='submit' className='btn btn-secondary'>Invia</button>
        </form>
    </div>
  )
}

export default ModuloContatti