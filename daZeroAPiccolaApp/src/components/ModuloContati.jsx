import React, { useState } from 'react'
// Dichiaro il componente
const ModuloContati = () => {
    // Dichiaro stato e lo inzializzo come oggetto con valori a stringhe vuote 
    const [form, setForm] = useState({nome:'', email:'',messaggio:''});
    // Dichiaro event handler che destruttura l'evento target in ingresso 
    const handleChange = ({target})=>{
        // In questo modo estraggo due proprietà del oggetto target e le salvo in due variabili con lo stesso nome 
        // target è l'elemento HTML su cui è avvenuto l'evento, cioè l'input su cui si sta scrivendo
        const {name,value} = target; 
        setForm((prev)=>({
            ...prev,// copia tutti i campi esistenti
            [name]:value // sovrascrive solo quello modificato
        }))
    }
    const handleSubmit = (event)=>{
        event.preventDefault();// evita il ricaricamento della pagina 
        console.log(form);
    }
  return (
    <form>
        <div className='mb-3'>
            <label htmlFor="nome" className='form-label'>Nome</label>
            <input 
            id="nome"
            name='nome'
            type="text" 
            className='form-control'
            value={form.nome}
            onChange = {handleChange}
            />
        </div>
        <div className='mb-3'>
            <label htmlFor="email" className='form-label'>Email</label>
            <input 
            id='email' 
            name='email'
            type="email" 
            className='form-control'
            value={form.email}
            onChange = {handleChange}
            />
        </div>
        <div className='mb-3'>
            <label htmlFor="messaggio" className='form-label'>Messaggio</label>
            <textarea 
            name="messaggio" 
            className='form-control' 
            id="messaggio" 
            value={form.messaggio}
            onChange = {handleChange}
            rows={3}></textarea>
        </div>
        <button type='submit' className='btn btn-primary' onClick={handleSubmit}>Submit</button>
    </form>
  )
}

export default ModuloContati