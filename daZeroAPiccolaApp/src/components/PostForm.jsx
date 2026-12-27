import React, { useState } from 'react'
// Dichiaro componente che prende tramite destrutturazione la prop aggiungiPost
const PostForm = ({ aggiungiPost }) => {
    // Dichiaro stato e lo inzializzo come oggetto con valori come stringhe vuote 
    const [form, setForm] = useState({ titolo: '', contenuto: '' });
    // Event handler per scrivere nei campi di input
    // Nella firma destruttura l'evento target
    const handleChange = ({ target }) => {
        // In questo modo estraggo due proprietà del oggetto target e le salvo in due variabili con lo stesso nome 
        // target è l'elemento HTML su cui è avvenuto l'evento, cioè l'input su cui si sta scrivendo
        const { name, value } = target;

        setForm((prev) => ({
            ...prev,// copia tutti i campi esistenti
            [name]: value // sovrascrive solo quello modificato 
        }))
    }
    // Event handler per il submit 
    // Nella firma prende l'evento: un oggetto che descrive cosa è successo
    const handleSubmit = (event) => {
        event.preventDefault(); //impedisce il ricaricamento della pagina 
        // Richiamo la funzione aggiungiPost dal padre e gli passo lo stato del componente come argomento 
        // In questo modo aggiorno l'array di post con un nuovo post
        aggiungiPost(form);
        // Richiamo il setter dello stato e svuoto i campi di input 
        setForm({ titolo: '', contenuto: '' })

    }
    return (
        <form onSubmit={handleSubmit}>
            <div className='mb-3'>
                <label
                    htmlFor="titolo"
                    className='form-label'
                >Titolo</label>
                <input type="text"
                    className='form-control'
                    id='titolo'
                    name='titolo'
                    value={form.titolo}
                    onChange={handleChange}
                />

            </div>
            <div className='mb-3'>
                <label htmlFor="contenuto"
                    className='form-label'
                >Contenuto</label>
                <textarea
                    name="contenuto"
                    id="contenuto"
                    rows={3}
                    className='form-control'
                    value={form.contenuto}
                    onChange={handleChange}
                ></textarea>
            </div>
            <button type='submit' className='btn btn-primary'>Submit</button>
        </form>
    )
}

export default PostForm